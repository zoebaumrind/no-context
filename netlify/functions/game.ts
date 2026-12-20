import { getStore } from "@netlify/blobs";
import { makePlayer, makeRoom, joinRoom, act, view, type Room, type Player } from "../../lib/game";

/*
 * Multiplayer room API for no context!
 *
 * Storage: Netlify Blobs with strong consistency.
 *  - `room/{CODE}`                         the shared room state (written with conditional writes)
 *  - `rec/{CODE}/j/{playerId}`            one record per player who joined
 *  - `rec/{CODE}/a/{game}/{round}/{id}`   one record per answer
 *  - `rec/{CODE}/v/{game}/{round}/{id}`   one record per vote
 *
 * The moments where everyone acts at once (joining, answering, voting) each get
 * their own record, written with `onlyIfNew`, so no player can ever overwrite
 * another. Every request then merges any records the room state is still missing
 * and saves it with `onlyIfMatch`. If a merge is ever lost, the next request
 * (clients poll every couple of seconds) repairs it from the per-player records.
 */

const headers = { "Cache-Control": "no-store" };
const respond = (body: unknown, status = 200) => Response.json(body, { status, headers });
const codeChars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(6)), (x) => codeChars[x % codeChars.length]).join("");
const roomKey = (code: string) => `room/${code}`;
const pause = () => new Promise((res) => setTimeout(res, 30 + Math.random() * 90));
const clone = <T>(x: T): T => structuredClone(x);

type Store = ReturnType<typeof getStore>;
type JoinRecord = { player: Player; at: number };
type ActionRecord = { playerId: string; payload: any; at: number };

const roundPrefix = (code: string, kind: "a" | "v", r: Room) => `rec/${code}/${kind}/${r.game ?? 0}/${r.round}/`;

/** Read the records under `prefix` whose id (last key segment) is not already merged. */
async function readRecords<T>(store: Store, prefix: string, skip: (id: string) => boolean): Promise<{ key: string; data: T }[]> {
  const { blobs } = await store.list({ prefix });
  const rows = await Promise.all(
    blobs.filter((b) => !skip(b.key.slice(prefix.length))).map(async (b) => ({ key: b.key, data: (await store.get(b.key, { type: "json" })) as T | null }))
  );
  return rows.filter((x): x is { key: string; data: T } => x.data != null);
}

/** Apply any joins, answers and votes that are stored but not yet in the room. Returns true if it changed anything. */
async function merge(store: Store, code: string, r: Room): Promise<boolean> {
  let changed = false;
  if (r.phase === "lobby") {
    const joins = (await readRecords<JoinRecord>(store, `rec/${code}/j/`, (id) => r.players.some((p) => p.id === id))).sort((a, b) => a.data.at - b.data.at);
    for (const { data } of joins) {
      if (r.players.some((p) => p.id === data.player.id)) continue;
      try { joinRoom(r, clone(data.player)); changed = true; } catch { /* name taken or room full: ignored */ }
    }
  }
  for (const kind of ["a", "v"] as const) {
    const phase = kind === "a" ? "write" : "vote";
    if (r.phase !== phase || !r.current) continue;
    const recs = (await readRecords<ActionRecord>(store, roundPrefix(code, kind, r), (id) => Boolean(kind === "a" ? r.current!.answers[id] : r.current!.votes[id]))).sort((a, b) => a.data.at - b.data.at);
    for (const { data } of recs) {
      if (r.phase !== phase) break;
      const done = kind === "a" ? r.current.answers[data.playerId] : r.current.votes[data.playerId];
      const p = r.players.find((x) => x.id === data.playerId);
      if (done || !p) continue;
      try { act(r, p, data.payload); changed = true; } catch { /* stale or invalid: ignored */ }
    }
  }
  return changed;
}

/** Read the room, merge pending records, optionally apply `mutate`, and save with a conditional write. */
async function update(store: Store, code: string, mutate?: (r: Room) => boolean | void): Promise<Room> {
  for (let i = 0; i < 15; i++) {
    const row = await store.getWithMetadata(roomKey(code), { type: "json" });
    if (!row) throw Error("Room not found. Check the code.");
    const r = row.data as Room;
    let changed = await merge(store, code, r);
    if (mutate && mutate(r) !== false) changed = true;
    if (!changed) return r;
    const res = await store.setJSON(roomKey(code), r, { onlyIfMatch: row.etag, metadata: { updated: Date.now() } });
    if (res.modified) return r;
    await pause();
  }
  throw Error("The room is busy, please try again.");
}

export default async (req: Request) => {
  if (req.method !== "POST") return respond({ error: "Use POST." }, 405);
  try {
    const a = (await req.json()) as any;
    const store = getStore({ name: "no-context-rooms", consistency: "strong" });

    if (a.action === "create") {
      const p = makePlayer(a.name, a.avatar, a.status);
      for (let i = 0; i < 8; i++) {
        const code = newCode();
        const r = makeRoom(code, p);
        const res = await store.setJSON(roomKey(code), r, { onlyIfNew: true, metadata: { updated: Date.now() } });
        if (res.modified) return respond({ token: p.token, room: view(r, p) });
      }
      throw Error("Could not create a room. Please try again.");
    }

    const code = String(a.code ?? "").toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) throw Error("Enter a valid six-character room code.");

    if (a.action === "join") {
      const p = makePlayer(a.name, a.avatar, a.status);
      const current = await update(store, code);
      joinRoom(clone(current), clone(p)); // validates: lobby open, not full, name free
      await store.setJSON(`rec/${code}/j/${p.id}`, { player: p, at: Date.now() } satisfies JoinRecord, { onlyIfNew: true });
      const r = await update(store, code);
      const me = r.players.find((x) => x.id === p.id);
      if (!me) {
        await store.delete(`rec/${code}/j/${p.id}`);
        joinRoom(r, p); // re-throws the real reason (someone grabbed the name or the last spot)
        throw Error("Could not join the room. Please try again.");
      }
      return respond({ token: p.token, room: view(r, me) });
    }

    const r0 = await update(store, code);
    const p = r0.players.find((x) => x.token === a.token);
    if (!p) return respond({ error: "Your player session expired. Return to the lobby." }, 401);
    if (a.action === "state") return respond({ room: view(r0, p) });

    if (a.action === "submit" || a.action === "vote") {
      act(clone(r0), clone(p), a); // validate against the current state first
      const kind = a.action === "submit" ? "a" : "v";
      const payload = a.action === "submit"
        ? { action: "submit", round: a.round, answer: a.answer }
        : { action: "vote", round: a.round, guesses: a.guesses };
      await store.setJSON(`${roundPrefix(code, kind, r0)}${p.id}`, { playerId: p.id, payload, at: Date.now() } satisfies ActionRecord, { onlyIfNew: true });
      const r = await update(store, code);
      return respond({ room: view(r, r.players.find((x) => x.id === p.id)!) });
    }

    // Host-only and lobby actions (start, next, restart, leave): one person at a time.
    if (a.action === "leave" && r0.phase === "lobby") await store.delete(`rec/${code}/j/${p.id}`);
    let error: unknown = null;
    const r = await update(store, code, (room) => {
      const me = room.players.find((x) => x.id === p.id);
      if (!me) { error = Error("Your player session expired. Return to the lobby."); return false; }
      try { act(room, me, a); } catch (e) { error = e; return false; }
    });
    if (error) throw error;
    return respond({ room: view(r, r.players.find((x) => x.id === p.id) ?? p) });
  } catch (e) {
    return respond({ error: e instanceof Error ? e.message : "Something went wrong." }, 400);
  }
};

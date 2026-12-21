import assert from "node:assert/strict";
import { act,makePlayer,makeRoom,joinRoom,view } from "../lib/game";
import { decoyNames } from "../lib/prompts";
for(const n of [2,3,8]){
 const ps=Array.from({length:n},(_,i)=>makePlayer("buddy"+i,"✿",""));
 const r=makeRoom("ABC123",ps[0]);for(const p of ps.slice(1))joinRoom(r,p);
 assert.throws(()=>act(r,ps[1],{action:"start"}));
 act(r,ps[0],{action:"start"});
 for(let round=1;round<=5;round++){
  assert.equal(r.round,round);
  for(const p of ps){act(r,p,{action:"submit",round,answer:"Answer from "+p.name});if(r.phase==="write")assert.equal(view(r,ps[0]).entries.length,0)}
  assert.equal(r.phase,"vote");assert.equal(r.current!.entries.length,n===2?5:n);
  for(const p of ps){
   const v=view(r,p); assert(!JSON.stringify(v).includes(p.token));assert(v.entries.every(e=>!("author" in e)));assert.equal(v.entries.length,n===2?4:n-1);
   const guesses=Object.fromEntries(r.current!.entries.filter(e=>e.author!==p.id&&!e.author.startsWith("ghost")).map(e=>[e.id,e.author]));
   act(r,p,{action:"vote",round,guesses});
  }
  assert.equal(r.phase,"reveal");
  assert.equal(view(r,ps[0]).entries.length,n===2?5:n);
  assert.equal(ps[0].score,round*(n-1));
  act(r,ps[0],{action:"next"});
 }
 assert.equal(r.phase,"finish");assert.equal(ps[0].score,5*(n-1));
 act(r,ps[0],{action:"restart"});assert.equal(r.phase,"lobby");assert(ps.every(p=>p.score===0));
 console.log("PASS: five full rounds, privacy and scoring,",n,"players");
}
{
 // Two-player decoys get believable, unique screen names that never clash with a real player.
 const a=makePlayer("jess.xo","✿",""),b=makePlayer("maya","★","");
 const r=makeRoom("XYZ789",a);joinRoom(r,b);
 assert.equal(view(r,a).ghosts.length,0); // decoys are picked when the game starts
 act(r,a,{action:"start"});
 const g=view(r,a).ghosts;
 assert.equal(g.length,3);assert.equal(new Set(g.map(x=>x.name)).size,3);
 assert(g.every(x=>x.name!=="jess.xo"&&x.name!=="maya"&&x.avatar&&x.avatar!==a.avatar&&x.avatar!==b.avatar));
 console.log("PASS: two-player decoys",g.map(x=>x.name).join(", "));
}
{
 // Decoys copy the real players' naming style.
 const r=makeRoom("DAD123",makePlayer("Mark","✿",""));joinRoom(r,makePlayer("Zoe","★",""));act(r,r.players[0],{action:"start"});
 const g=view(r,r.players[0]).ghosts.map(x=>x.name);
 assert(g.every(n=>/^[A-Z][a-z]+$/.test(n)),"plain capitalized names: "+g);
 const r2=makeRoom("SCR123",makePlayer("sk8r_boi","✿",""));joinRoom(r2,makePlayer("xx.zoe.xx","★",""));act(r2,r2.players[0],{action:"start"});
 assert(view(r2,r2.players[0]).ghosts.every(x=>decoyNames.includes(x.name)),"screen-name style");
 console.log("PASS: decoys match naming style",g.join(", "));
}
{
 // Fooling points: a wrong guess about your answer earns you a point.
 const [a,b,c]=["ana","ben","cal"].map(n=>makePlayer(n,"✿",""));
 const r=makeRoom("FOOL11",a);joinRoom(r,b);joinRoom(r,c);
 assert.equal(new Set(r.players.map(p=>p.avatar)).size,3,"each buddy gets their own icon");
 act(r,a,{action:"start"});
 for(const p of [a,b,c])act(r,p,{action:"submit",round:1,answer:"from "+p.name});
 const id=(p:typeof a)=>r.current!.entries.find(e=>e.author===p.id)!.id;
 act(r,a,{action:"vote",round:1,guesses:{[id(b)]:c.id,[id(c)]:b.id}}); // a gets both wrong
 act(r,b,{action:"vote",round:1,guesses:{[id(a)]:a.id,[id(c)]:c.id}}); // b gets both right
 act(r,c,{action:"vote",round:1,guesses:{[id(a)]:a.id,[id(b)]:b.id}}); // c gets both right
 assert.deepEqual([a.score,b.score,c.score],[0,3,3]); // b: 2 right + fooled a; c: 2 right + fooled a
 const v=view(r,a);assert.equal(Object.keys(v.votes).length,3);assert.equal(v.fooled[b.id],1);
 // Votes stay hidden until the reveal.
 act(r,a,{action:"next"});assert.equal(Object.keys(view(r,a).votes).length,0);
 // Skip: the host can move on after a short wait; others have to wait longer.
 act(r,a,{action:"submit",round:2,answer:"hi"});act(r,b,{action:"submit",round:2,answer:"yo"});
 assert.throws(()=>act(r,a,{action:"skip",round:2}),/more time/);
 r.phaseAt=Date.now()-30_000;assert.throws(()=>act(r,b,{action:"skip",round:2}),/more time/);
 act(r,a,{action:"skip",round:2});assert.equal(r.phase,"vote");assert.equal(r.current!.entries.length,2);
 assert.deepEqual(r.current!.votes,{}); // c has a's and b's answers to guess, a and b each have one
 r.phaseAt=Date.now()-61_000;act(r,c,{action:"skip",round:2});assert.equal(r.phase,"reveal");
 r.phaseAt=Date.now()-61_000;act(r,b,{action:"next"});assert.equal(r.round,3); // host went AFK
 for(let round=3;round<=5;round++){for(const p of [a,b,c])act(r,p,{action:"submit",round,answer:"x"+p.name});
  for(const p of [a,b,c])act(r,p,{action:"vote",round,guesses:Object.fromEntries(r.current!.entries.filter(e=>e.author!==p.id).map(e=>[e.id,e.author]))});act(r,a,{action:"next"})}
 const s=view(r,a).stats;assert.equal(r.phase,"finish");assert(s[b.id].right>=8&&s[a.id].fooled===0);
 console.log("PASS: fooling points, reveal votes, skipping, awards stats");
}
{
 // Two players: picking a decoy gives your friend a point; decoys are 3 of 6 at random.
 const a=makePlayer("zoe","✿",""),b=makePlayer("mark","✿","");
 const r=makeRoom("TWO222",a);joinRoom(r,b);assert.notEqual(a.avatar,b.avatar);act(r,a,{action:"start"});
 act(r,a,{action:"submit",round:1,answer:"zoe here"});act(r,b,{action:"submit",round:1,answer:"mark here"});
 assert.equal(r.current!.entries.length,5);
 const decoy=r.current!.entries.find(e=>e.author.startsWith("ghost"))!;
 act(r,a,{action:"vote",round:1,guesses:{[decoy.id]:b.id}}); // zoe falls for a decoy
 act(r,b,{action:"vote",round:1,guesses:{[r.current!.entries.find(e=>e.author===a.id)!.id]:a.id}});
 assert.deepEqual([a.score,b.score],[0,2]); // mark: 1 right + fooled zoe
 console.log("PASS: two-player fooling points");
}

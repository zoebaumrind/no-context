# no context!

**Everybody's online. Nobody's being honest.**

An original, browser-based party game for 2–8 friends, inspired by the look and feel of early-2000s instant messaging.

[Play no context!](https://no-context-game.netlify.app)

![The no context! sign-on screen, with illustrated buddy icons, pastel desktop and anonymous messages](docs/game-screenshot.jpg)

## The idea

What if a group chat became a game of guessing who your friends really are? Players invent funny answers, try to imitate each other, and identify the people behind anonymous messages. The game explores how shared cultural references, humor and friendship can make a simple prompt entertaining.

## Origin

This project started as my entry for Handshake's [Create a Multiplayer Game](https://app.joinhandshake.com/learn/create-a-multiplayer-game-8d7d59b5/mission_step_cmssgy0di000y1ztkbjrpbt5r) mission. The challenge: build a game that people on separate devices can play together, with rules a new player can follow without explanation, live at a public URL.

I took that brief further: an original concept and aesthetic, a 40-prompt question bank organized into four categories, a strategy layer for how players answer, and a multiplayer backend built to handle everyone acting at once.

## How to play

1. Choose a screen name, buddy icon and optional away message.
2. Create a room and share its six-character code or invite link with friends.
3. Answer the prompt privately. Every answer is a strategic choice:
   - **Answer honestly** and hope your friends don't recognize your personality.
   - **Impersonate another player** so everyone pins your answer on them.
   - **Go completely off the rails** so your answer is impossible to predict.
4. Match each anonymous response to its author.
5. Earn one point per correct guess, plus one point for every friend who guesses wrong about your answer. After five rounds, the highest score wins, and the final screen hands out awards: best detective, most mysterious and open book.

With two players, three decoy buddies slip in prewritten answers. Their names copy the real players' style (if your dad signs on as "Mark", the decoys look like "Jen" and "Steve"), and their answers are written to sound like a friend typing, picked at random from six per question. Each player taps their friend's answer out of four options; one tap locks it in. With three or more players, only real answers are used.

The reveal shows who guessed what ("Mark guessed you", "Jamie fell for it"), so the best moment of the round happens out loud.

![A two-player round: writing an answer, picking your friend's message out of four, and the reveal](docs/round.gif)

| The reveal | The final screen |
| --- | --- |
| ![Reveal screen showing each answer's author and who guessed what](docs/reveal-screenshot.png) | ![Game over screen with awards and the final scoreboard](docs/awards-screenshot.png) |

## Prompt categories

Every prompt uses the same mechanic; only the subject changes. The game has 40 prompts across four categories, and every game includes one from each category plus a wildcard.

| | Category | Example |
| --- | --- | --- |
| ✿ | `personality_check.txt` · Personal & chaotic | What would your FBI agent be most concerned about? |
| ♫ | `pop_culture.mp3` · Pop culture & entertainment | Which reality show would you immediately get eliminated from? |
| ☻ | `internet_history.log` · Chronically online | What would your notes app apology say? |
| ? | `hypothetical.exe` · Absurd hypotheticals | You've been banned from an IKEA. What did you do? |

## Design

- A nostalgic chat-room aesthetic using lavender, bubblegum pink, sky blue and acid lime.
- Retro dialogue windows, custom buddy icons, away messages, and animated identity reveals.
- Responsive layouts for laptop and mobile browsers; synthesized AIM-style sounds (on by default, toggle in the top bar).
- Motion throughout: screens slide in between phases, prompts pop, messages stagger in, scores bump when they change.
- Every player gets their own buddy icon, and invite links unfurl with a custom preview card in group chats.
- Refreshing drops you back into your game; closing the tab offers a one-tap rejoin.
- A single mechanic and simple scoring, rather than a collection of minigames.
- Each prompt card is tagged with its category file name, in keeping with the desktop theme.

## Architecture

| Layer | Technology |
| --- | --- |
| Client | React, TypeScript, CSS (built with Vite) |
| API | Netlify Function (`netlify/functions/game.ts`), server-side game reducer |
| Shared state | Netlify Blobs, strong consistency, conditional writes |
| Hosting | Netlify |
| Testing | Automated reducer tests, concurrent API games, two-browser QA |

```text
Players' browsers
       │  POST /.netlify/functions/game · state polling
       ▼
Netlify Function
       │  validates each action and player token
       ▼
Netlify Blobs ── one record per join / answer / vote + shared room state
```

The server owns the room, game phases, randomized question order, anonymous answers, votes and scores. The frontend polls for updates, so separate devices see the same game. Correct-answer identities are not sent to voters before the reveal.

Concurrency: the moments when everyone acts at once (joining, answering, voting) each write their own record with `onlyIfNew`, so no player can overwrite another. Every request merges any missing records into the shared room state and saves it with `onlyIfMatch`. If a merge is ever lost, the next poll repairs it from the per-player records.

## Publish on Netlify

1. Go to https://app.netlify.com/drop and sign in (free account).
2. Drag in `netlify-ready-game.zip` (or the unzipped folder). Netlify installs dependencies and runs `npm run build` automatically.
3. Wait for the status to turn green, open the URL, and play with a friend on another device.

No GitHub, Terminal, environment variables, API keys or database setup required. Netlify Blobs is provisioned automatically.

## Run locally (optional)

```bash
npm ci
npx netlify-cli dev
```

### Tests

```bash
npm test
npm run typecheck
npm run build
```

## Project structure

```text
src/
  App.tsx                   Sign-on, lobby and game UI
  globals.css               Original visual system
  main.tsx                  App entry point
lib/
  game.ts                   Game rules, scoring and data visibility
  prompts.ts                Prompt categories, questions, decoy answers and names
netlify/functions/
  game.ts                   Multiplayer room API
tests/game.test.ts          Game logic tests
docs/                       Screenshots
netlify.toml                Build and publish settings
```

## Current limitations and next steps

- If someone goes quiet mid-round, the host can skip ahead after 20 seconds (anyone can after 60), but there's no way yet to remove a player from a game in progress.

- Test on more physical phones and with larger groups of real players.
- Add more prompts, let the host choose categories, add new avatar choices and accessibility checks.
- Decoy answers are curated, not live AI-generated.
- The public demo is built for casual play, not large-scale production use. Room content is stored server-side; avoid submitting sensitive personal information.

## Hosting

This version runs on Netlify (Functions + Blobs) at [no-context-game.netlify.app](https://no-context-game.netlify.app). The original demo was hosted on ChatGPT Sites with a Cloudflare Worker and D1. GitHub Pages alone can't run the multiplayer backend.

## Credits

Concept, creative direction and gameplay design: Zoe Baumrind. Created in response to the Handshake [Create a Multiplayer Game](https://app.joinhandshake.com/learn/create-a-multiplayer-game-8d7d59b5/mission_step_cmssgy0di000y1ztkbjrpbt5r) mission. Built collaboratively with ChatGPT, iterating on the rules, aesthetic, multiplayer implementation and testing; ported to Netlify with Claude.

Third-party tooling is credited under its respective licenses. No project-wide open-source license has been selected.

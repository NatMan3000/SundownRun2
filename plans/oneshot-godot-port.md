---
type: plan
title: OneShot - Sundown Run in Godot
description: Done spec and one-shot prompt for a Codex (GPT-6.3-Astra) build that ports Sundown Run II to Godot in its own repo and pushes the look and feel well past the web version
created: 2026-12-18
status: ready
mode: deep
target: GPT-6.3-Astra via Codex, effort persistent
---

# OneShot - Sundown Run in Godot

## His words

Nathan, 18 Dec 2026: "My goal now is a prompt that I will give to a new agent with that prompts goal for the agent to make this game visually (and any other way) a lot better by porting it to godot engine and whatever else would make it great. I don't know the best way to prompt it in order to get the best results and to push it as far as possible, and then beyond. The game is already very good, but i really want to push the new ChatGPT model to see what it is capable of producing. Obviously I don't want to damage the current game in any way, so this would all need to be done in a separate worktree, or even new project. So, give me that prompt."

## Checklist

- A1 reader: Josh (12) plays it and increasingly builds it; Nathan plays with him. Josh's laptop is Windows with an integrated GPU; the web copy also runs on an iPhone. - ✅ `CLAUDE.md`, SR1 build-prompt session log
- A2 why: a capability test of the new ChatGPT model, and a better game for Josh. - ✅ his words
- B1 picture of done: ❓ asked
- B2 bar: SR2 as it is today is the floor (screens and measurements taken from it); reference class goes up from "best three.js showcase" to shipped stylised racers. - ⚠️ guessed
- B3 reject on sight: anything that drives worse than SR2 (the feel standard cost many rounds), or a look that loses the Neon Sundown identity. - ⚠️ guessed from `CONSTITUTION.md` §1, §3
- C1 scope: ❓ asked (parity vs single-player showpiece)
- C2 weight: a new repo, SR2 read-only. A worktree buys nothing: no shared code across engines. - ✅ decided
- D4 widths/states: 1920x1080 desktop; quality presets down to Josh's integrated GPU. Phone depends on Q1.
- E1 ground truth: track files (`tracks/*.json` + `tracks/README.md`) are the content; `src/track/build.ts` is the road builder to port; `CONSTITUTION.md` §3 feel numbers; `src/vehicle/tuning.ts`. - ✅
- E2 rulings: music keeps the original procedural band for drive moods (atom #32323); no decorative gates/arches (SR1 prompt); tracks are data; Josh's knob file. - ✅
- F1 flopped: volcano theme, gates/arches/gantries, radio voices, wind whistle (SR1 brainstorm); the newer house mix (thin kick, lost bass). - ✅
- F2 reuse: SR2 source as the reference for every system; its probe and track checks as the model of verification. - ✅
- G1 tiebreak: feel over look, look over feature count; 60 fps over effects. - ⚠️ guessed from `CONSTITUTION.md` §2
- G2 stop and ask: nothing in SR2's repo or online copy, no deploy, no posting (Codex guard blocks deploys anyway). - ✅ `kb/codex-cli.md`
- H1 proof: Godot headless screenshots and frame-time captures, scripted demo drive, physics probes ported from `tracks:check --physics`. - ⚠️
- H2 output: `~/Dev/SundownRun3` (own git repo, Forgejo remote only when Nathan sets one up). - ⚠️ name assumed
- I1 env: Godot 4.8 stable (10 Dec 2026, secondary sources), not installed; `brew install --cask godot`. Codex 0.178, gpt-6.3-astra offers low..max, ultra (auto delegation), persistent (long-running). - ✅ [live] `models_cache.json`

## Pre-mortem

1. Ports the code line by line into GDScript and ends up with SR2 in a new engine and nothing better. Closed by: the goal says the port is the means, a big step up is the end, with checkable bars.
2. Spends the whole run on parity (editor, relay, library) and never lifts the look. Asked as Q2; closed by phase order.
3. Uses Godot's stock VehicleBody3D and loses the feel SR2 took weeks to tune. Closed by: port the raycast car and the feel standard's numbers, prove each with a scripted test.
4. Builds for the web export and caps itself at the Compatibility renderer. Asked as Q1.
5. Generic "neon" asset-store look (glow on everything, flat purple). Closed by: Constitution §1 art direction travels, plus named rejects.
6. Touches SR2 (edits, a deploy, the relay). Closed by: SR2 read-only, a separate folder and repo, no deploys.

## Interview

- D1-D4 and Q1 (platforms, scope, assets, picture of done) were withdrawn. Nathan, 18 Dec 2026: "I don't really want it to create a new game from scratch. I like the game how it is. I just want to see what this model can do for an existing game. So I don't want to constrain it too much, I just want to give it enough technical detail in order to know what it's aiming for."
- Result: the same game at full parity, the platform and the approach are the model's call, outside assets allowed with a credits log, and Josh's Windows laptop is the one hard target.

## Cold read

- Read 1 (Sonnet, 18 Dec 2026): fixed in the prompt: section 2 effect bans are WebGL-only, parity checklist built from source into PROGRESS.md, drawn-track match proved by sample points against SR2's builder, ghosts in their own format, editor in-game with the same pieces, title music exception, "about" thresholds from SR2's checks, Windows export path, no login or paid asset sites. Left to the builder on purpose (Nathan: "I don't want to constrain it too much"): port idiom, physics engine, knob file shape, audio method, renderer. No second read: the fixes were small and the rest is deliberately open.

## Prompt

Run it in a T3 Codex thread rooted at `~/Dev/SundownRunGodot` (an empty git repo, made 18 Dec 2026), on GPT-6.3-Astra, Full access (it has to install Godot and run builds), effort `persistent`. Paste everything inside the block.

```text
## What this is

Sundown Run II is a 3D neon synthwave driving game I've been building with my son Josh (12) since October. He plays it, draws his own tracks in its road editor, and is starting to change its code. It's a browser game (Vite, React 19, TypeScript, three.js through react-three-fiber, Rapier physics, about 105k lines), and we like it as it is.

I want to see what you can do with an existing game. Port Sundown Run II to Godot and make it better in every way you can, the look above all: the same game, driven the same way on the same tracks, but looking and sounding like a game you'd buy rather than a browser demo. How you get there is up to you. Push it as far as you can, then keep going.

## Where things are

- The game: `~/Dev/SundownRun2`. It's read-only for you: never edit, build, install in, run scripts in, commit to or push it. Josh plays it, and its online copy deploys from it.
- Your project: `~/Dev/SundownRunGodot`, an empty git repo made for this. Everything you make goes here.
- To run, build or measure the web version, clone it into your project: `git clone ~/Dev/SundownRun2 reference/sr2` (`reference/` is gitignored), then `bun install` in the clone. The clone leaves out the GitHub key on purpose: never copy `github-token.txt` from the original.

## Read first

All in `~/Dev/SundownRun2`:
- `CLAUDE.md`: architecture, the folder map, and the engine gotchas that each cost a rework.
- `CONSTITUTION.md`: section 1 is the art direction, section 2 the performance budget, section 3 the feel standard (how the car must drive, with numbers), and section 7 is every change Josh and I made after playing it. It's the most precise description of the game there is.
- `tracks/README.md` and `tracks/*.json`: the track format and the five tracks.
- `TASKS.md`, `kb/dev-handles.md` (the URL switches and `window.__game` / `__dev` / `__perf` handles for driving and measuring the web build) and `kb/commands.md`.
- `.claude/rules/sr2-track-editor-gotchas.md`: the road builder's traps.

## What "the same game" means

- Every track is still one file in SR2's format, and loads and plays from that file. A track Josh draws in either version plays in the other, on the same road: sample points along each built road (position, bank, width) should match what SR2's builder makes from the same file, run in the clone. Ghosts and records can use your own format. The road builder (`src/track/build.ts` and its neighbours: the banked ribbon, loops, wall rides, tunnels, bridges, the terrain blended up to the road) is the hardest part to port and the most important to get right.
- It drives the same. Constitution section 3 and `src/vehicle/tuning.ts` are the spec, and they took weeks of playing to settle. Driven side by side, a lap of any track should feel the same, or better in a way you can name.
- Anything a player can do in SR2 they can do in yours: every mode, the Ai racers, the stunt park, tricks, the ghost, rewind, the garage, music, settings, the road editor (in the game, with the same pieces) and multiplayer. Build the full list from SR2's source and `TASKS.md` at the start, and keep it in `PROGRESS.md` as your parity checklist. For multiplayer, the best result is a Godot car and a browser car in the same LAN room, speaking SR2's wire protocol (`src/net/protocol.ts`; the relay's brain is `server/relayCore.ts`).
- The same controls (the table in section 3): keyboard and Xbox controller, whichever was touched last wins.
- Josh's door: `src/core/config.ts` is his knob file, every value a player can feel, commented for a 12-year-old. Keep that: one plain-language knob file he can open and change in the Godot editor. Use GDScript unless you have a strong reason not to, because he's learning to code on this.
- The same identity: Neon Sundown (section 1). Better, not different. Keep the colour meanings (cyan player, magenta track, amber caution, mint boost, violet pickups). For music, we preferred SR2's original procedural band to the newer house mix for driving, so keep its sound there; the title screen uses the house sound.

## Where "better" is

That's your call, and it's the point of this. Godot can do things the browser version can't: the Forward+ renderer with global illumination, volumetric fog, screen-space reflections on the wet road, neon that actually lights what's around it, GPU particles, decals, real shadows, temporal upscaling, compositor effects, and Jolt physics. Free-licensed assets (CC0 and similar) and your own image generation are allowed: list every outside asset in `CREDITS.md` with its source and licence. Sound, menus, HUD and game feel are all in scope too.

What we've already rejected: glow on everything so nothing reads, flat purple gradients, unlit black voids, pure primary colours, decorative gates, arches or gantries over the road, a volcano theme, and radio voices.

## Technical facts

- Godot isn't installed. 4.8 stable reportedly came out on 10 Dec 2026: check, and use the newest stable. Before you pick a renderer, check what its web export supports.
- Machines: this Mac (Apple M5 Max) and Josh's Windows laptop, which has an integrated GPU. He plays on the laptop, so a Windows export is required and it must hold 60 fps on some preset there. Web and phone are optional, because SR2 keeps serving those.
- Performance: section 2's effect bans, light count and draw-call caps were set for WebGL in a browser, so they don't bind you; its 60 fps line does. Hold 60 fps at 1920x1080 on this Mac at your top preset, with presets that step down for Josh's laptop.
- Ports, if you run the clone: preview servers and a test relay on 5220-5239. Not 5201-5203, which belong to the live game. Skip any asset site that needs a login or payment.
- It's a long job. Keep `PROGRESS.md` in your repo, written so you can pick the work up cold after a context reset, and `DECISIONS.md`, with one line per big call and why. Commit as you go. There's no remote, which is fine.

## Proof

Show it, don't claim it:
- A comparison page (`docs/compare/index.html`) with pairs of screenshots: each track at the same spot and time of day in SR2 (from the clone, with `bun run probe`) and in yours, at sundown and at night.
- Frame times for a scripted demo lap of every track at each preset on this Mac.
- The section 3 feel checks as automated tests that run from the command line with no window open, with the same numbers (the handbrake tap settling, braking mid-corner, landings, loops and wall rides, the 180), plus every track loading from its file and the Ai finishing a lap. Where section 3 says "about", take the threshold from SR2's own checks and tuning.
- A Windows build exported to `export/windows/` (gitignored; unsigned is fine).
- Before you report, hand the comparison page and this whole section to a fresh agent that didn't write the code, have it try to prove each line false, and fix what it finds. Anything you couldn't prove is reported as unproven.
- Only Josh and I can test the controller feel and the game on Josh's laptop: say exactly what we should try.

## Judgement

- Feel beats looks, looks beat feature count, 60 fps beats any one effect.
- Decide everything else yourself, note it in `DECISIONS.md`, and carry on. Don't stop to ask.
- Stop only before anything that would touch `~/Dev/SundownRun2` or its online copy, publish or deploy anywhere, post to GitHub, or spend money.

## When you finish

A short report: what you built, the path to the comparison page, the frame-time table, where it's at parity and where it isn't yet, where it's honestly worse than SR2, and what you'd do next. In anything I read: no em dashes or en dashes, and write "Ai", not "AI".
```

## Misses after the run

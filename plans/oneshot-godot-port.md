---
type: plan
title: OneShot - Sundown Run in Godot
description: Done spec and one-shot prompt for a Codex (GPT-6.3-Astra) build that ports Sundown Run II to Godot in its own repo and pushes the look and feel well past the web version
created: 2026-12-18
status: ready
mode: deep
target: GPT-6.3-Astra via Codex, Persistent mode (/goal)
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

- Nathan, 18 Dec 2026, after the first draft: "Doesn't matter about licensed assets, this is just a private project not for wider release. It seems like you suggested cross play between the current and new, but that is not a requirement. The josh learning to code thing is not really a requirement either." Cut: CREDITS.md, the Godot-to-browser multiplayer line, the knob file and GDScript lines.

- D1-D4 and Q1 (platforms, scope, assets, picture of done) were withdrawn. Nathan, 18 Dec 2026: "I don't really want it to create a new game from scratch. I like the game how it is. I just want to see what this model can do for an existing game. So I don't want to constrain it too much, I just want to give it enough technical detail in order to know what it's aiming for."
- Result: the same game at full parity, the platform and the approach are the model's call, any assets allowed, and Josh's Windows laptop is the one hard target.

## Cold read

- Read 1 (Sonnet, 18 Dec 2026): fixed in the prompt: section 2 effect bans are WebGL-only, parity checklist built from source into PROGRESS.md, drawn-track match proved by sample points against SR2's builder, ghosts in their own format, editor in-game with the same pieces, title music exception, "about" thresholds from SR2's checks, Windows export path, no login or paid asset sites. Left to the builder on purpose (Nathan: "I don't want to constrain it too much"): port idiom, physics engine, knob file shape, audio method, renderer. No second read: the fixes were small and the rest is deliberately open.

## Research: prompting GPT-6.3-Astra (18 Dec 2026)

Read through a fetch agent; quotes are from its report, not checked word for word.
- Goal shape: Outcome, Constraints, Verification; in Codex CLI `/goal` turns on Persistent mode on supported models, and "the goal text becomes both the first prompt and the completion criteria" [web, learn.chatgpt.com/docs/long-running-work].
- Prune: start with the result, not steps; keep "the one or two boundaries that matter most" [web, learn.chatgpt.com/docs/prompting, summarised page].
- Persistent mode: up to 24 h on one task, effort fixed while on, "can use substantially more tokens" [web, developers.openai.com/api/docs/guides/persistent-reasoning; learn.chatgpt.com/docs/whats-new/gpt-63-astra].
- Weakness: "more likely to continue past warnings or take actions beyond what the user had asked it to do" [web, openai.com/index/introducing-gpt-6-3-astra]. Hence two hard boundaries, stated with their reason.
- Afterlight (OpenAI's own game build): "Ask for a version you can play early"; say up front what changes at runtime, because a later doorway forced a full lighting rebake; screenshots with where you stood and which way you looked [web, developers.openai.com/blog/building-afterlight-with-astra].
- Void Explorer: generate reference images of the look before building; build test hooks early (named scenes, state and frame counters, scripted journeys with the real controls); the human judges feel and look, the model measures [web, developers.openai.com/blog/how-to-build-games-with-astra].
- Secondary reports: leads WebDev Arena for games and 3D; trails Fable 5.2 and Gemini 4 Neon on LiveBench long-running agentic tasks [web, neurohive.io, artificialanalysis.ai; not checked].

## Prompt

Run it on GPT-6.3-Astra in Persistent mode, so it can work for up to a day on its own. In an interactive `codex` session rooted at `~/Dev/SundownRunGodot` (an empty git repo, made 18 Dec 2026), type `/goal` and paste the block as the goal: OpenAI's Codex docs say the goal text is both the first prompt and the completion criteria. In a T3 Codex thread, pick effort `persistent` instead (it is in the model's effort list here; not yet tried in T3). Full access, so it can install Godot and run builds. Persistent mode uses usage limits much faster.

```text
## Outcome

Sundown Run II is a 3D neon synthwave driving game I've built with my son Josh (12) since October. It's a browser game (Vite, React 19, TypeScript, three.js through react-three-fiber, Rapier physics, about 105k lines), and we like it as it is.

I want to see what you can do with an existing game. Port it to Godot as native Mac and Windows apps, and make it look and sound like a game you'd buy rather than a browser demo. It stays the same game: the same tracks, the same feel in the hand, and everything a player can do now. Make it better in every way you can find, the look above all. How you do it is your call. Push it as far as you can, then keep going.

Get a playable build of one track running early, so I can drive it and steer you, then widen out to the whole game.

## Context

Read these in `~/Dev/SundownRun2`: `CLAUDE.md`; `CONSTITUTION.md` (section 1 is the art direction, section 3 the feel standard with numbers, section 7 every change we made after playing it); `tracks/README.md` and the five `tracks/*.json`; `TASKS.md`; `kb/dev-handles.md`; `kb/commands.md`; `.claude/rules/sr2-track-editor-gotchas.md`.

What has to carry over:
- Tracks are data: each one is a single file in SR2's format, and the game builds the whole world from it. Built from the same file, your road is the same road: sample points along it (position, bank, width) match what SR2's builder makes, run in a clone. The road builder (`src/track/build.ts` and its neighbours: the banked ribbon, loops, wall rides, tunnels, bridges, terrain blended up to the road) is the hardest part to port.
- Built while the game runs, not ahead of time: time of day runs from sundown to night as a setting, and the road editor makes new tracks in the game. So the lighting can't rest on a bake made ahead of time for fixed scenes. Work out what can be baked and what has to react.
- It drives the same: section 3 and `src/vehicle/tuning.ts` are the spec, and they took weeks of playing to settle.
- Everything a player can do: build the full list from SR2's source and `TASKS.md` at the start, and keep it in `PROGRESS.md` as your parity checklist. That covers the modes, the Ai racers, the stunt park, tricks, the ghost, rewind, the garage, music, settings, the road editor (in the game, with the same pieces) and LAN multiplayer between copies of yours. Ghosts and records can use your own format.
- The controls in section 3's table: keyboard and Xbox controller, whichever was touched last wins.
- The identity: Neon Sundown (section 1). Better, not different. Keep the colour meanings: cyan player, magenta track, amber caution, mint boost, violet pickups. For music, keep the sound of SR2's original procedural band for driving; the title screen uses the house sound.
- Already rejected: glow on everything so nothing reads, flat purple gradients, unlit black voids, pure primary colours, decorative gates, arches or gantries over the road, a volcano theme, and radio voices.

Where better is: that's your call, and it's the point of this. Godot can do what the browser can't: the Forward+ renderer with global illumination, volumetric fog, reflections on the wet road, neon that actually lights what's around it, GPU particles, decals, real shadows, temporal upscaling, compositor effects, and Jolt physics. Any assets are fine, downloaded or generated: this is a private project that will never be released. Before you build the look, take SR2 screenshots and use your image generator to make reference images of the target (sundown, night, boosting, inside a tunnel, the garage), then judge your own renders against them.

Technical facts:
- Godot 4.8 stable is installed (`godot` on the PATH, `/Applications/Godot.app`; `godot --version` gives 4.8.stable.official.6b1d9928d). Its export templates aren't installed yet.
- Machines: this Mac (Apple M5 Max) and Josh's Windows laptop, which has an integrated GPU. He plays on the laptop, so a Windows export is required, and it must hold 60 fps on some preset there.
- Section 2's effect bans, light count and draw-call caps were set for WebGL in a browser, so they don't bind you; its 60 fps line does. Hold 60 fps at 1920x1080 on this Mac at your top preset.
- Build your test hooks early, the way SR2 has `__dev`, `?cam=` and `?demo=1`: named scenes (each track at a set spot and time of day), state and frame-time counters, and scripted drives that use the real controls.
- Split the work among agents where it helps.
- If you run the clone, use ports 5220-5239. 5201-5203 belong to the live game.

## Constraints

1. `~/Dev/SundownRun2` is read-only: never edit, build, install in, run scripts in, commit to or push it, because Josh plays it and its online copy deploys from it. To run or measure the web version, clone it into your project (`git clone ~/Dev/SundownRun2 reference/sr2`; `reference/` is gitignored), and never copy `github-token.txt`.
2. Nothing leaves this Mac: no publishing, deploying, posting to GitHub or any site, and no paid services or asset sites that need a login. Stop and ask before any of those.

Everything else, decide, note it in `DECISIONS.md` with why, and carry on. If an approach gets stuck, change approach and keep going.

## Done when

Each line is shown, not claimed:
- A comparison page (`docs/compare/index.html`): pairs of screenshots, SR2 (from the clone, with `bun run probe`) beside yours, every track at the same spot, heading and time of day, at sundown and at night, with your reference images alongside.
- A frame-time table: a scripted demo lap of every track at each preset on this Mac, 60 fps held at the top preset.
- The section 3 feel checks as automated tests, run from the command line with no window open, with the same numbers: the handbrake tap settling, braking mid-corner, landings, loops and wall rides, the 180. Where section 3 says "about", take the threshold from SR2's own checks and tuning. Plus every track loading from its file, its road matching SR2's sample points, and the Ai finishing a lap.
- Every item on the `PROGRESS.md` parity checklist working, or listed as not done.
- A Windows build exported to `export/windows/` (gitignored; unsigned is fine).
- Before you report, hand the comparison page and this section to a fresh agent that didn't write the code, have it try to prove each line false, and fix what it finds. Anything you couldn't prove is reported as unproven.

## Working

It's a long job. Keep `PROGRESS.md` so you can pick the work up cold after a context reset, and commit as you go (there's no remote, which is fine). When I send a message mid-run after playing a build, fold it in and carry on.

## When you finish

A short report: what you built, the path to the comparison page, the frame-time table, where it's at parity and where it isn't yet, where it's honestly worse than SR2, and exactly what Josh and I should try with a controller and on his laptop, since only we can test those. In anything I read: no em dashes or en dashes, and write "Ai", not "AI".
```

## Misses after the run

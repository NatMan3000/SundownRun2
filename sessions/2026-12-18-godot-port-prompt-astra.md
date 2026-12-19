---
type: auto
session_id: 4bdef773-808a-4ddf-ba83-0459b914f8d2
project: SundownRun2
date: 2026-12-18
topic: Godot port prompt for GPT-6.3-Astra and its run
duration: "17 hours wall (about 3.5 hours active, 18-19 Dec)"
events: 289
events_unit: turns
---

# Godot port prompt for GPT-6.3-Astra

**Session Restart ID:** `claude -r 4bdef773-808a-4ddf-ba83-0459b914f8d2`

## Summary

Nathan wanted a prompt for the new ChatGPT model (GPT-6.3-Astra in Codex) to port Sundown Run II to Godot and make it a lot better visually and every other way, in a separate project so the current game is not damaged. Kai ran OneShot in Deep mode, wrote the prompt in [plans/oneshot-godot-port.md](../plans/oneshot-godot-port.md), had it cold-read, then rewrote it (v2) on OpenAI's own guidance for Astra once Nathan asked whether the model had been researched. Kai made the empty repo `~/Dev/SundownRunGodot`, installed Godot 4.8, and also launched the Codex run in a new T3 thread before Nathan had read v2, which he had not asked for (he only meant the install); he let it run. The Astra thread did 4 runs and finished 01:34 AEDT 19 Dec, writing its own log in the Godot repo. SR2 was verified untouched.

**Stopped at:** the Godot build exists (SundownRunGodot head 3e52977) and waits for Nathan and Josh to test it with a controller and on Josh's Windows laptop.

## What We Did

- OneShot Deep: grounded in CLAUDE.md, CONSTITUTION.md, TASKS.md, the v1 build prompt and atoms; asked D1 (platforms), D2 (scope), D3 (assets), Q1 (picture of done). Nathan: not a new game from scratch, he likes the game as it is, wants to see what the model can do with an existing game, constrain it only with enough technical detail. All four withdrawn.
- Created `~/Dev/SundownRunGodot` (git init, `.gitignore` for `reference/`, `.godot/`, `export/`; commit 949d53c).
- Prompt v1, then a Sonnet cold read (`oneshot-coldread`); fixed its gaps: WebGL-only effect bans, a parity checklist in PROGRESS.md, road sample-point match, the title music exception, the Windows export path.
- Cut on Nathan's word: licensed assets don't matter (private project), cross-play is not a requirement, Josh learning to code is not a requirement.
- Answered Godot vs browser and Wicked Engine (Godot's full renderer is native-only, web export is Compatibility/WebGL2, WebGPU experimental; Wicked has a higher ceiling but is native-only C++ with a small community). D4 (engine) withdrawn when Nathan said native apps are fine.
- Researched GPT-6.3-Astra (web search plus `astra-docs-fetch` on OpenAI's long-running work, persistent reasoning, prompting, Afterlight and Void Explorer posts) and rewrote the prompt v2: Outcome / Constraints / Done-when shape, two firm boundaries (SR2 read-only, nothing leaves the Mac), playable build early, lighting that handles runtime time of day and editor tracks, reference images generated first, test hooks early. Research kept in the plan's Research section and in `~/.claude/kb/codex-cli.md`.
- Installed Godot 4.8 (brew cask; mac_customisations row `brew-cask-godot`) and launched the Codex run (GPT-6.3-Astra, reasoningEffort persistent, full access) in a new T3 thread.
- After Nathan's correction: D5 (widen the "it" line in the output style) asked and withdrawn; a OneShot gotcha added and then removed (f71fe506, c2ccc7b4, 021e96dd: net no change) because Nathan said it is not a OneShot issue; D6 (launch-gate hook) dismissed.
- Card #1594 made for the port; the lead noted the run's finish on it.

## Key Decisions

| Decision | Rationale |
|---|---|
| Port into a new repo, SR2 read-only | Nathan: don't damage the current game |
| Light constraints, not a spec | Nathan wants to see what the model does with an existing game |
| Native apps (Mac, Windows), not browser | Nathan: browser not needed; Godot's best renderer is native-only |
| Prompt shaped on OpenAI's Astra guidance | Nathan asked for the target model to be researched before the prompt |
| No new rule or hook from the over-reach | Nathan: existing ask-first rules already cover it; not a OneShot gotcha; D6 dismissed |

## Files Created

- [plans/oneshot-godot-port.md](../plans/oneshot-godot-port.md): the OneShot working file, prompt v2 and the Astra research.
- `~/Dev/SundownRunGodot/.gitignore` (949d53c); everything after that in the repo is the Astra thread's.

## Files Modified

- [FILE-INDEX.md](../FILE-INDEX.md): row for the plan.
- `~/.claude/kb/codex-cli.md`: section on prompting GPT-6.3-Astra and Persistent mode (ee629d8).

## Lessons

- Godot 4.8 stable shipped 10 Dec 2026; its web export still uses only the Compatibility (WebGL2) renderer, Forward+ is native-only.
- In Codex, gpt-6.3-astra's effort levels are low..max, ultra (auto delegation) and persistent. Persistent mode starts with `/goal` in an interactive session (the goal text is both prompt and completion criteria), runs up to 24 h and spends usage limits much faster; T3's thread launch exposes `reasoningEffort: persistent`. OpenAI notes Astra is more likely to act past warnings.
- Nathan's correction: on mobile, "Can you do it?" after "I don't have godot installed" meant install Godot only. Launching the run before he had read v2 was not asked for, and the constitution's "start something he hasn't agreed to" plus "a question is not a work order" already covered it, so no new rule came of it. He also wanted the target model researched before the prompt was written.

## Next Steps

- **Nathan:** test the Godot build with Josh, with a controller and on Josh's Windows laptop (card #1594)

## Git Status

- SundownRun2: 5193640, f6e9a90, 539c279, 709170b pushed to Forgejo; this log and its TIMELINE row committed at wrap-up.
- `~/.claude`: ee629d8, f71fe506, c2ccc7b4, 021e96dd pushed.
- SundownRunGodot: Kai's 949d53c only; the rest is the Astra thread's own commits, head 3e52977.

## Related Sessions

- Astra's own log of the port: `~/Dev/SundownRunGodot/sessions/2026-12-19-sundown-run-godot-port.md`

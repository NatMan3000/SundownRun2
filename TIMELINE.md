---
type: index
title: SundownRun2 timeline
description: Milestones, oldest first
created: 2026-10-02
---

# Timeline

| Date | Event | Details |
|------|-------|---------|
| 2026-10-01 | [**Sundown Run Two orchestrated build**](sessions/2026-10-01-sundown-run-two-orchestrated-build.md) | Clean-room rebuild from empty repo: lead + 9 owned-area workers + hands-off checkers; all systems playable, ~198 commits; Rocket League style cars; car physics on loops/banks still in flight. |
| 2026-10-02 | [Playtest fixes and overnight polish](sessions/2026-10-02-playtest-fixes-overnight-polish.md) | Josh issues #1-#8 closed, rewind, Windows flicker fix, reverse lights, stunts 2, handbrake; done criteria pass; music on unmerged branch |
| 2026-10-02 | [**Hold-to-rewind and bonnet cam ride the car**](sessions/2026-10-02-rewind-bonnet-cam-report-ui-audio-cluster.md) | 4-session wave: rewind (#6) and bonnet cam (#7A) landed; Report a problem typing fix (#7B) and high-speed white-noise diagnosis (road hiss) delivered as patches. |
| 2026-10-02 | [**Editor drawing tools, stunt park, 80s music**](sessions/2026-10-02-editor-tools-stunt-park-music-cluster.md) | 4-worker wave: Bend/Straight/Curve tools with road-height fix, copies keep banking and walls; seeded stunt park on every track; music upgrade made opt-in (classic default). |
| 2026-10-03 | Thread resolved: ⚑ Check the Sundown Run II music tomorrow: the original band sound restored (branch music-classic), renders in scratchpad/music | Nathan listened 3 Oct and said merge: music-classic merged to main (2de6107), pushed, :5203 rebuilt from it |
| 2026-10-04 | Thread resolved: Sundown Run II tunnels (GitHub #9 part 3) | All three stages landed and live: tunnel piece and tube 118a4f8, crossing tunnels + car dimming 9a74e9e, Height tool + fitting + footprint a11a3bc, echo f863534, 3D footprint 4099e62, deterministic fit 308ca90 |
| 2026-10-03 | [**Playtest round: editor rework, tunnels live, blow-off audio**](sessions/2026-10-03-playtest-round-editor-tools-tunnels.md) | Lead plus about 20 workers: editor6-16 (ramps, Fix it, 3D editing, safe new-track save), tunnels stages 1-3 in the Height tool, brakes rescaled, rally blow-off, bridge slopes, track sharing via GitHub |
| 2026-10-03 | [**Handbrake 180s, reverse lights, stunt speed signs, classic music**](sessions/2026-10-03-handbrake-reverse-lights-stunt-signs-classic-music-cluster.md) | 4-worker wave landed: released slides keep going and 180s at 40-80 km/h; reverse lights plus ground-following screen-space glow; speed signs and HUD cue on every launch; original band back by default, house opt-in. |
| 2026-10-05 | [**Ember Pass built-in track + bridge-foot fix**](sessions/2026-10-03-playtest-round-editor-tools-tunnels.md) | tunnel4 (2a0e71c) ends the outer-lane jolt at bridge feet and makes batch physics checks match single runs; Ember Pass, a 3.64 km dusk figure-eight using every new feature, is the fourth built-in. |
| 2026-10-06 | [**README: step-by-step Windows and Mac install**](sessions/2026-10-06-readme-windows-mac-install.md) | Git/Bun/clone/run steps per OS, troubleshooting table, ZIP-can't-update note, Mac `touch ~/.zshrc` fix for Bun PATH (09e6b35, 0670874). |
| 2026-10-21 | [Agent worktrees cleared: 29 to 2](../../.claude/sessions/2026-10-21-upkeep-due-list-worked-through.md) | 27 stale worktrees removed after a reverse-apply patch check (D15), patches kept in data/; tunnel work and test tracks kept; 159 MB to 12 MB. |
| 2026-11-02 | Thread resolved: Finish Sundown Run II build | Xbox pad tested by Nathan in a two-computer multiplayer session, 2 Nov 2026: works |
| 2026-11-02 | [Multiplayer playtest fixes: results on finish, host laps, leave a round](sessions/2026-11-02-multiplayer-fixes-hunt-turns.md) | Two-computer playtest with Josh: results open on finish, host's Laps rules, leaving a round frees G, tag hunter boost (f49de83-a44cb35). |
| 2026-11-02 | [**Hunt Turns mode and Thunder Bowl arena**](sessions/2026-11-02-multiplayer-fixes-hunt-turns.md) | Crown Rush rejected; take-turns hunting with 6 m reach and a tag pulse, runner scores tricks, a catch pays 500 and wipes 15 s; protocol v5 (f8ff09c, 36d52cc). |
| 2026-11-03 | Thread resolved: Sundown Run II online (Cloudflare) | Proven 3 Nov: Nathan on his phone hotspot and a second player on the home network raced through sundown.nathans-lab.fyi with no noticeable lag |
| 2026-11-03 | Thread resolved: Hunt Turns points playtest | Nathan 3 Nov: drifts count for runners, crash props don't; shipped a5340fc and deployed online |
| 2026-11-03 | [**Sundown Run II online: Cloudflare relay and cloud track library**](sessions/2026-11-03-online-cloudflare-track-library.md) | Worker + Durable Object relay behind Access at sundown.nathans-lab.fyi; same-track fix for downloaded tracks; cloud library under the Access login (8467003-bd34906). |
| 2026-11-04 | [**Phone touch controls and icon live, landscape iPhone pass under way**](sessions/2026-11-04-phone-controls-landscape-pass.md) | Drivable on a real iPhone (085600a); gate on main; lanes merged on phone/integrate awaiting a fresh check as of 04:02 AEDT 5 Nov. |
| 2026-11-05 | [**Road Editor works on a phone, live**](sessions/2026-11-05-road-editor-phone-phase-b.md) | All ten Phase B pieces on layout C; a lost WebGL context no longer blanks the page; two play bugs; audit 4 must-fixes incl. the key Vite served (a6234ad4). |
| 2026-11-17 | [New online player: Jagstarlord888](sessions/2026-11-17-online-access-new-player.md) | Added to the Sundown Players Access policy by Nathan in the Cloudflare dashboard; HomeLab cloudflare.md mirrored (7e2cfcc). |
| 2026-12-18 | [Godot port prompt; GPT-6.3-Astra builds SundownRunGodot](sessions/2026-12-18-godot-port-prompt-astra.md) | OneShot prompt v2 on OpenAI Astra guidance; Godot 4.8 installed; Astra ported SR2 to native Mac/Windows apps in a new repo (3e52977). SR2 untouched. |

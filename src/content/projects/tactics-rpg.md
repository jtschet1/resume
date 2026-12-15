---
title: Untitled Tactics RPG
summary: A turn-based tactics RPG in Unity 6, with grid battles, a charge-time turn order, classless ability mixing, a campaign fought across a war map, and head-to-head versus play.
years: 2026 – present
role: Solo project
status: in progress
callout: Preview coming soon
highlights:
  - "Charge-time turns, high ground and facing on an isometric grid"
  - "No classes: any character can mix abilities from any school"
  - "Lockstep online versus over Unity Netcode"
tags: [C#, Unity 6, Netcode for GameObjects, Python, Procedural generation]
cover: ../../assets/projects/tactics-rpg.jpg
coverAlt: Illustration of an isometric battle. Blue and red units stand on a grid of grass and dirt tiles, the active unit's move range is highlighted, and a charge-time turn order bar runs across the top.
featured: true
order: 4
---

## The game

A turn-based tactics RPG in the tradition of *Final Fantasy Tactics*, built in **Unity 6**:

- **Grid battles with height and facing.** High ground adds damage, a unit's jump limits where it can climb, and attacks from the side or back hit harder, so positioning matters every turn.
- **Charge-time turn order.** There are no rounds. Each unit's speed fills its charge time (CT), and whoever reaches 1000 acts next and keeps the remainder, so fast units get more turns.
- **No classes.** Any character can mix abilities from any school, equipping two actives and three passives, so a party is built from scratch rather than picked from a menu.
- **A campaign across a war map.** A prince's war is fought place by place across the Vale, with story scenes, deployment, battles and saves in between, and an advisor suggesting where to strike next.
- **The Arena.** Squads built to a skill-point budget, hand-made challenges, and **versus** matches between two players, on one screen or online.

## How it's built

- **Content as data.** Every ability, passive, status effect and skill tree is defined in C# content tables, one per school of magic or combat. A Unity editor tool generates the game's assets from them, so the tables are the design document.
- **A generated world.** Python tools generate the land of the Vale and a battlefield for each of its 34 places, and editor menus turn them into Unity assets. Generated files are never edited by hand.
- **Deterministic online play.** Versus runs in lockstep over Unity's Netcode for GameObjects and Multiplayer Services: both machines run the same simulation, and only the players' commands are sent between them.
- **Balance by simulation.** With no player base yet, a simulator runs large batches of AI-versus-AI battles between plausible squads and reports which abilities the winners carried, so tuning starts from data rather than guesswork.
- **Documentation that keeps up.** A story bible, a roadmap, an architecture review and per-system design docs live in the repo next to the code, and stay current as the game changes.

## Where it stands

It's an early but complete vertical slice, playable from the main menu through the war map, a story scene, deployment and combat, then saving and back to the map. Over 500 C# files and 350 commits in, it's now being playtested and its war map reworked. A playable preview is coming soon.

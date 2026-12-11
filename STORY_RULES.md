# ONE PIECE: THE SECOND SUN — Story Rules & Continuity Bible

These rules govern every future chapter, update, and story decision. Read this file before writing or changing story content.

## 1. Core premise
- This is a long-form One Piece fan adventure planned for 1,000 chapters.
- Akuma is an original character who exists inside the established One Piece world alongside canon characters, pirates, Marines, islands, and events.
- Keep the story engaging, coherent, character-driven, and clean. Avoid filler, repetitive scenes, rushed developments, and power fantasy shortcuts.
- Use original prose and dialogue. Do not copy passages or dialogue from the manga or anime.

## 2. Canon characters and recruitment
- Start at the beginning of Luffy's journey in the East Blue.
- Luffy must recruit every Straw Hat naturally, in the recognizable canon sequence, with proper introductions, motivations, arcs, and recruitment moments.
- Never spawn the whole Straw Hat crew together or skip a recruitment.
- Canon characters should retain recognizable personalities, goals, relationships, and important story milestones.
- Akuma's presence may add new interactions and side plots, but must not casually erase or replace major canon events.
- Keep Akuma's route distinct when needed so Luffy's journey can unfold naturally. Their paths should cross at believable times.

## 3. Akuma's starting point and progression
- Akuma begins as an unknown independent swordsman in the East Blue.
- At the start he has no crew, no bounty, no Devil Fruit power, and no confirmed Haki.
- His starting weapon is a blackened nodachi. His swordsmanship begins at a basic level.
- He earned his small sailing boat, the Daybreak, through work at Dawn Island's shipyard.
- Tessa, a shipwright from Dawn Island, is an early ally.
- Akuma's future role aboard the Straw Hats is Vanguard. This is an additional role, not a replacement for any existing crew role. It includes scouting dangerous places, handling enemy commanders, protecting the crew, infiltration, and operating independently during large battles.
- Akuma must earn every improvement through training, experience, choices, and consequences. No sudden unexplained power-ups, free legendary gear, or instant mastery.
- Bounty, reputation, allies, enemies, skills, Haki, and any Devil Fruit developments must progress gradually and be justified by events. Do not assign a bounty just because a chapter ends.

## 4. Story structure and pacing
- Maintain chronological continuity across chapters, locations, travel time, injuries, possessions, relationships, promises, and world events.
- Give characters meaningful dialogue and distinct voices. Avoid making everyone speak the same way.
- Use a balance of adventure, humor, emotion, exploration, mystery, action, and quieter character moments.
- Fights must have clear stakes and believable outcomes. Akuma should not win every encounter.
- Choices should matter where the story interface offers them, but choices must not break essential canon recruitment milestones.
- Track unresolved plot threads and pay them off later.

## 5. Current continuity at the end of Chapter 2
- Akuma has left the shipyard with the Daybreak, a small sailing boat he earned from Tessa.
- Affiliation: Independent. Bounty: ฿0, not wanted.
- Weapon: blackened nodachi. Combat: basic swordsmanship.
- Devil Fruit: none confirmed. Haki: none awakened or confirmed.
- Tessa is an ally on Dawn Island.
- Akuma's next step is sailing into the East Blue.
- Luffy and Zoro have left Shells Town together after the Morgan incident. Preserve Luffy's natural recruitment of Zoro.

## 6. Current continuity at the end of Chapter 4
- Akuma sailed from Shells Town to Gullstone Key during a storm.
- He helped lighthouse keeper Orin restore the lighthouse lamp and received replacement rope for the Daybreak.
- Akuma learned that Luffy and Zoro were heading toward Orange Town. Akuma is approaching the region by a separate route and has not met them yet.
- Akuma remains independent, with ฿0 bounty, a blackened nodachi, basic swordsmanship, no confirmed Devil Fruit or Haki, and the Daybreak.
- Chapter 4 offers the player a choice for Akuma's next move. The saved choice is stored locally under `secondSunChapter4Choice`.

## 7. Current continuity at the end of Chapter 5
- For Chapter 5, Akuma took the direct route toward Orange Town but stayed near the outskirts rather than entering the main harbor.
- He helped residents evacuate to a safer storehouse/cellar while Buggy's crew controlled the town.
- Akuma learned that the straw-hatted boy and his swordsman companion were in town, and heard that a young woman was moving independently there. The story identifies her as Nami in the world-moves callout, but Akuma has not met her or Luffy.
- Akuma did not join the central fight or change Luffy's canon events. Luffy and Zoro's Orange Town events continue naturally.
- Akuma remains independent, bounty ฿0, with the Daybreak, blackened nodachi, basic swordsmanship, and no confirmed Devil Fruit or Haki.
- New contacts: several unnamed Orange Town residents and a dockworker. Supplies: food. The Daybreak was checked and secured.
- Chapter 5 assumes the direct-route option because the player did not provide a saved Chapter 4 choice in chat. Future chapters should use the user's actual choices when provided.

## 8. Current continuity at the end of Chapter 6
- Akuma met Luffy and Zoro in Orange Town after the town began recovering. Nami was traveling with them for practical reasons, but has not yet made a lasting crew commitment.
- Akuma truthfully described helping residents evacuate; he did not claim credit for defeating Buggy.
- Luffy invited Akuma to sail with them. Akuma declined for now, saying he wants to discover what kind of captain he can become. Luffy accepted without pressure.
- Luffy, Zoro, and Nami departed Orange Town together toward the route leading to Syrup Village. Preserve Nami's canon gradual trust and eventual Arlong Park resolution; do not treat her as a fully committed Straw Hat yet.
- Akuma remains independent, bounty ฿0, with the Daybreak, blackened nodachi, basic swordsmanship, and no confirmed Devil Fruit or Haki.
- New contacts: Monkey D. Luffy, Roronoa Zoro, and Nami. Supplies remain basic food and provisions.

## 9. Website and file rules — IMPORTANT
- All story chapters must remain inside ONE file: `index.html`.
- Never create separate chapter HTML files, chapter folders, or one-file-per-chapter pages.
- Add each new chapter to the existing `index.html`, in chronological order, without deleting or rewriting earlier chapters unless explicitly asked.
- Keep the existing mobile-friendly design and working chapter navigation/choice behavior.
- Update chapter labels and navigation carefully when adding chapters.
- This `STORY_RULES.md` file is only the continuity reference. It does not contain chapters; all actual chapter content stays in `index.html`.

## 10. UI and interaction rules
- Keep a mobile-friendly chapter tab bar that links to every chapter section in the single `index.html`.
- Add a new chapter tab whenever a chapter is added, and keep tab labels and section IDs synchronized.
- UI effects should stay lightweight, readable, and performant on lower-end phones. Respect `prefers-reduced-motion`.
- Keep chapter choice buttons and local saving functional. Do not break or overwrite existing saved-choice keys.

## 11. Workflow before every update
1. Read this file and fetch the latest `index.html` from the repository before editing.
2. Review existing chapters and status panels to avoid duplicates or continuity errors.
3. Append the next chapter to the same `index.html`; preserve all previous chapters.
4. Update the story status and chapter navigation when appropriate.
5. Commit the changes to the repository's `main` branch.
6. Check the Vercel deployment and report honestly whether it is building or ready.

## 12. Chapter quality checklist
- Does the chapter continue from the exact previous ending?
- Are canon events and recruitment order respected?
- Does Akuma's strength remain earned and consistent?
- Are travel, time, possessions, bounty, and relationships consistent?
- Does the chapter move the story forward without rushing?
- Is all chapter content still in the single `index.html`?

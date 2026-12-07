# ResiCraft: Black Wilt Invasion

ResiCraft: Black Wilt Invasion is a Minecraft Bedrock Edition add-on that introduces the Black Wilt, a sinister bacteria infection that spreads among hostile mobs. The Wilted Mob spreads the contagion by attacking other hostile mobs, turning them grayish, granting them sunlight immunity and continuous regeneration, and making them mutate over time into stronger, faster and more dangerous forms across three mutation stages: Wilted, Mutated and Primal.

## Features
- **Wilted Mob** (`blackwilt:wilted_mob`): a gray, undead-style creature that spawns naturally on the surface of overworld biomes, is fire immune, does not burn in sunlight, and hunts players and villagers within 24 blocks.
- **Infection mechanic**: when a Wilted Mob hits a hostile mob (zombies, skeletons, spiders, creepers, pillagers, husks, drowned, wither skeletons, zombie villagers and vindicators), the victim has a 25% chance of becoming infected.
- **Gray, sunken look**: infected mobs are periodically marked with a darkness pulse that gives them a gray, withered appearance.
- **Sunlight immunity**: infected mobs continuously regenerate and never burn in daylight.
- **Mutation over time**: every 5 minutes, infected mobs advance one mutation stage, up to Stage 3:
  - Stage 1 *Wilted*: +4 max health, slightly faster, 5 attack damage
  - Stage 2 *Mutated*: +10 max health, faster, 7 attack damage
  - Stage 3 *Primal*: +18 max health, fastest, 10 attack damage
- **Custom model and spawn egg**: the Wilted Mob ships with its own low-poly humanoid geometry, texture reference, render controller and a dark gray spawn egg.

## Install
1. Download the add-on containing the two packs: `BlackWilt_BP` (behavior pack) and `BlackWilt_RP` (resource pack).
2. On any device running Minecraft Bedrock Edition (Windows, Android, iOS, consoles), open the `.mcaddon` file - Minecraft imports both packs automatically.
3. Create or edit a world and enable both the Black Wilt behavior pack and the resource pack in the world settings.
4. Enable the Beta APIs experiment if your Minecraft version requires it (the script module uses `@minecraft/server` 2.9.0).
5. Start the world. A chat message confirms that the Black Wilt is active.

## Use
1. Let night fall: Wilted Mobs spawn naturally on the surface in overworld biomes (packs of 1-2, difficulty easy or higher).
2. You can also summon one manually with `/summon blackwilt:wilted_mob` or use its dark spawn egg from the creative inventory.
3. Let Wilted Mobs fight other hostile mobs - each melee hit has a 25% chance to infect the victim.
4. Watch infected mobs: they turn gray, regenerate, stop fearing sunlight, and mutate to the next stage every 5 minutes, growing stronger with each stage.
5. Fight back or contain the outbreak - Primal-stage mobs hit hard (10 damage) and move fast, so gear up before spreading the Wilt on purpose.

## Notes
- Players and villagers are never infected; the bacteria only spreads to hostile mobs hit by a Wilted Mob.
- The gray coloring uses a periodic darkness effect pulse as a visual marker; for a fully custom gray skin, replace the texture at `textures/entity/wilted_mob` in the resource pack.
- Requires Minecraft Bedrock Edition 1.26.40 or newer.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/05b2196b-4b8b-4d58-84c1-3e5dc73915c5?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=05b2196b-4b8b-4d58-84c1-3e5dc73915c5

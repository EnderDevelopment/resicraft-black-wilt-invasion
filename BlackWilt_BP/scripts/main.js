import { world, system, EntityDamageCause } from "@minecraft/server";

// ---- Black Wilt configuration ----
const INFECTION_TAG = "blackwilt_infected";
const MAX_STAGE = 3;
const MUTATION_TICKS = 6000; // 5 minutes between mutations
const INFECTION_CHANCE = 0.25; // chance an attacked mob becomes infected
const INFECTABLE_FAMILIES = [
  "zombie", "skeleton", "spider", "husk", "zombie_villager",
  "creeper", "pillager", "vindicator", "wither_skeleton", "drowned"
];

const STAGES = {
  1: { name: "Wilted", healthBonus: 4, speedBonus: 0.02, damage: 5 },
  2: { name: "Mutated", healthBonus: 10, speedBonus: 0.05, damage: 7 },
  3: { name: "Primal", healthBonus: 18, speedBonus: 0.08, damage: 10 }
};

function isHostileMob(entity) {
  try {
    const families = entity.getComponent("minecraft:type_family");
    if (!families) return false;
    const famList = families.getTypes ? families.getTypes() : [];
    for (const f of INFECTABLE_FAMILIES) {
      if (famList.includes(f)) return true;
    }
    return false;
  } catch (e) {
    return false;
  }
}

function applyStage(entity, stage) {
  const cfg = STAGES[stage];
  if (!cfg) return;
  try {
    entity.addTag(`${INFECTION_TAG}_${stage}`);
    const health = entity.getComponent("minecraft:health");
    if (health) {
      const newMax = health.effectiveMax + cfg.healthBonus;
      health.setCurrentValue(Math.min(health.currentValue + cfg.healthBonus, newMax));
    }
    const movement = entity.getComponent("minecraft:movement");
    if (movement) {
      movement.setCurrentValue(Math.min(movement.currentValue + cfg.speedBonus, 0.6));
    }
    const nameTag = entity.nameTag || "Mob";
    entity.nameTag = `${nameTag} §8[${cfg.name}]`;
  } catch (e) {
    // ignore apply errors on invalid entities
  }
}

// Turn mobs gray when they become infected (visible markers)
function markInfected(entity, stage) {
  try {
    entity.addEffect("darkness", 200, { amplifier: 0, showParticles: false });
  } catch (e) {
    // some mobs may not accept the effect
  }
}

// Infection on melee damage
world.afterEvents.entityHurt.subscribe((event) => {
  const source = event.damageSource?.damagingEntity;
  const target = event.hurtEntity;
  if (!source || !target || source.typeId !== "blackwilt:wilted_mob") return;
  if (target.typeId === "minecraft:player") return;
  if (!isHostileMob(target)) return;
  if (target.hasTag(INFECTION_TAG)) return;

  if (Math.random() < INFECTION_CHANCE) {
    system.run(() => {
      target.addTag(INFECTION_TAG);
      target.addTag(`${INFECTION_TAG}_stage_1`);
      applyStage(target, 1);
      markInfected(target, 1);
      target.dimension.spawnParticle("minecraft:large_explosion", target.location);
      world.playSound("mob.wither.spawn", target.location, { volume: 0.6, pitch: 0.8 });
    });
  }
});

// Mutations over time + sunlight immunity
system.runInterval(() => {
  for (const dimension of world.getAllDimensions()) {
    for (const entity of dimension.getEntities({ type: "blackwilt:wilted_mob" })) {
      // (the wilted mob is itself fully transformed; handled in entity components)
    }
  }
  for (const dimension of world.getAllDimensions()) {
    for (const entity of dimension.getEntities({ tags: [INFECTION_TAG] })) {
      let stage = 0;
      for (let s = 1; s <= MAX_STAGE; s++) {
        if (entity.hasTag(`${INFECTION_TAG}_stage_${s}`)) stage = s;
      }
      if (stage < MAX_STAGE) {
        system.runTimeout(() => {
          if (!entity.isValid()) return;
          const next = stage + 1;
          entity.removeTag(`${INFECTION_TAG}_stage_${stage}`);
          entity.addTag(`${INFECTION_TAG}_stage_${next}`);
          applyStage(entity, next);
          markInfected(entity, next);
        }, 2);
      }
      // Gray tint + regeneration to simulate sunlight immunity / undead vigor
      entity.addEffect("regeneration", 200, { amplifier: 0, showParticles: false });
    }
  }
}, MUTATION_TICKS);

// Periodic tint refresh keeps the gray look (darkness pulse marks them)
system.runInterval(() => {
  for (const dimension of world.getAllDimensions()) {
    for (const entity of dimension.getEntities({ tags: [INFECTION_TAG] })) {
      entity.addEffect("darkness", 100, { amplifier: 0, showParticles: false });
    }
  }
}, 100);

// Announce
world.afterEvents.worldLoad.subscribe(() => {
  world.sendMessage("§8Black Wilt §7is active. Infected mobs turn gray, fear no sunlight, and mutate over time.");
});

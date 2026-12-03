// items.js - Définition de 70 types d'items pour VoxelPrime
export const SPECIAL_ITEMS = {
  DIAMOND_PICKAXE: { id: "DIAMOND_PICKAXE", name: "Pioche en diamant", type: "tool", miningSpeed: 4.5, color: "#4deeea" },
  DIAMOND_SWORD: { id: "DIAMOND_SWORD", name: "Épée en diamant", type: "weapon", damage: 8, color: "#4deeea" },
  GOLDEN_APPLE: { id: "GOLDEN_APPLE", name: "Pomme dorée", type: "food", heal: 8, color: "#ffd700" },
  TELEPORT_STAFF: { id: "TELEPORT_STAFF", name: "Bâton de téléportation", type: "wand", color: "#c066ff" },
  SPAWN_PIG: { id: "SPAWN_PIG", name: "Œuf : Cochon", type: "spawn", mob: "cochon", color: "#f0a5a8" },
  SPAWN_SHEEP: { id: "SPAWN_SHEEP", name: "Œuf : Mouton", type: "spawn", mob: "mouton", color: "#e5e5e5" },
  SPAWN_COW: { id: "SPAWN_COW", name: "Œuf : Vache", type: "spawn", mob: "vache", color: "#6b4c35" },
  SPAWN_ZOMBIE: { id: "SPAWN_ZOMBIE", name: "Œuf : Zombie", type: "spawn", mob: "zombie", color: "#4e7c44" },
  SPAWN_CREEPER: { id: "SPAWN_CREEPER", name: "Œuf : Creeper", type: "spawn", mob: "creeper", color: "#50a848" },
  SPAWN_GOLEM: { id: "SPAWN_GOLEM", name: "Œuf : Golem de fer", type: "spawn", mob: "golem", color: "#c9c4bc" }
};

for (let i = 1; i <= 60; i++) {
  SPECIAL_ITEMS[`ITEM_${i}`] = {
    id: `ITEM_${i}`,
    name: `Item #${i}`,
    type: "misc",
    color: "#a8a8a8"
  };
}
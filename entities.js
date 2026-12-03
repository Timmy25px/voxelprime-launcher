// blocks.js - Définition de 150 types de blocs pour VoxelPrime
export const BLOCK_DEFS = (() => {
  const defs = {
    0: { name: "Air", solid: false, transparent: true, hardness: 0 },
    1: { name: "Bloc d'herbe", solid: true, transparent: false, hardness: 0.6, tex: [0, 1, 2], biomeTintTop: true, biomeTintSideOverlay: true },
    2: { name: "Terre", solid: true, transparent: false, hardness: 0.5, tex: [2, 2, 2] },
    3: { name: "Roche", solid: true, transparent: false, hardness: 1.4, tex: [3, 3, 3] },
    4: { name: "Pierres", solid: true, transparent: false, hardness: 1.5, tex: [4, 4, 4] },
    5: { name: "Sable", solid: true, transparent: false, hardness: 0.5, tex: [5, 5, 5] },
    6: { name: "Grès", solid: true, transparent: false, hardness: 0.9, tex: [6, 6, 6] },
    7: { name: "Terre cuite ocre", solid: true, transparent: false, hardness: 1.1, tex: [7, 7, 7] },
    8: { name: "Terre cuite rouge", solid: true, transparent: false, hardness: 1.1, tex: [8, 8, 8] },
    9: { name: "Bloc de neige", solid: true, transparent: false, hardness: 0.4, tex: [9, 9, 9] },
    10: { name: "Glace compacte", solid: true, transparent: true, hardness: 0.5, tex: [10, 10, 10] },
    11: { name: "Eau", solid: false, liquid: true, transparent: true, hardness: 99, tex: [11, 11, 11] },
    12: { name: "Lave", solid: false, liquid: true, transparent: false, emissive: true, hardness: 99, tex: [12, 12, 12] },
    13: { name: "Bûche de chêne", solid: true, transparent: false, hardness: 1.1, tex: [14, 13, 14] },
    14: { name: "Bûche de bouleau", solid: true, transparent: false, hardness: 1.1, tex: [14, 15, 14] },
    15: { name: "Bûche de sapin", solid: true, transparent: false, hardness: 1.1, tex: [14, 16, 14] },
    16: { name: "Planches de chêne", solid: true, transparent: false, hardness: 0.9, tex: [17, 17, 17] },
    17: { name: "Feuilles", solid: true, transparent: true, hardness: 0.25, tex: [18, 18, 18], biomeTintAll: true },
    18: { name: "Minerai de charbon", solid: true, transparent: false, hardness: 1.8, tex: [19, 19, 19] },
    19: { name: "Minerai de fer", solid: true, transparent: false, hardness: 2.0, tex: [20, 20, 20] },
    20: { name: "Minerai d'or", solid: true, transparent: false, hardness: 2.2, tex: [21, 21, 21] },
    21: { name: "Minerai de diamant", solid: true, transparent: false, hardness: 2.6, tex: [22, 22, 22] },
    22: { name: "Minerai d'émeraude", solid: true, transparent: false, hardness: 2.6, tex: [23, 23, 23] },
    23: { name: "Pierre lumineuse", solid: true, transparent: false, emissive: true, hardness: 0.5, tex: [24, 24, 24] },
    24: { name: "Obsidienne", solid: true, transparent: false, hardness: 4.5, tex: [25, 25, 25] },
    25: { name: "Lanterne d'âme", solid: true, transparent: false, emissive: true, hardness: 0.6, tex: [26, 26, 26] },
    26: { name: "TNT", solid: true, transparent: false, hardness: 0.2, tex: [28, 27, 28] },
    27: { name: "Verre", solid: true, transparent: true, hardness: 0.3, tex: [29, 29, 29] },
    28: { name: "Briques", solid: true, transparent: false, hardness: 1.6, tex: [30, 30, 30] },
    29: { name: "Pierres moussues", solid: true, transparent: false, hardness: 1.5, tex: [31, 31, 31] },
    30: { name: "Bedrock", solid: true, transparent: false, hardness: 999, tex: [32, 32, 32] },
    31: { name: "Cactus", solid: true, transparent: false, hardness: 0.4, tex: [33, 33, 33] },
    32: { name: "Cristal éthéré", solid: true, transparent: true, emissive: true, hardness: 0.7, tex: [34, 34, 34] },
    33: { name: "Établi", solid: true, transparent: false, hardness: 1.0, tex: [35, 36, 17] },
    34: { name: "Abîmes", solid: true, transparent: false, hardness: 3.0, tex: [25, 32, 25] }
  };

  for (let i = 35; i < 150; i++) {
    defs[i] = {
      name: `Bloc #${i}`,
      solid: true,
      transparent: false,
      hardness: 1.0,
      tex: [3, 3, 3]
    };
  }
  return defs;
})();
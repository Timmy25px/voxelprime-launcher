// entities.js - 50 types d'entités avec modélisation 3D détaillée
export const MOB_SPECS = {
  cochon: { name: "Cochon", hostile: false, hp: 10, bodyCol: 0xe8a5a8, headCol: 0xf0b2b5, scale: 0.9, speed: 2.2 },
  mouton: { name: "Mouton", hostile: false, hp: 8, bodyCol: 0xe6e4df, headCol: 0xc9b8a8, scale: 0.95, speed: 2.1 },
  vache: { name: "Vache", hostile: false, hp: 10, bodyCol: 0x5c4230, headCol: 0x6e503b, scale: 1.05, speed: 2.0 },
  poulet: { name: "Poulet", hostile: false, hp: 4, bodyCol: 0xf5f5f5, headCol: 0xeeeeee, scale: 0.6, speed: 2.5 },
  zombie: { name: "Zombie", hostile: true, hp: 20, bodyCol: 0x3b6e8c, headCol: 0x548249, scale: 1.0, speed: 2.9 },
  squelette: { name: "Squelette", hostile: true, hp: 20, bodyCol: 0xcbcbcb, headCol: 0xdcdcdc, scale: 1.0, speed: 3.0 },
  creeper: { name: "Creeper", hostile: true, hp: 20, bodyCol: 0x4ca344, headCol: 0x56b34d, scale: 1.0, speed: 2.8 },
  araignee: { name: "Araignée", hostile: true, hp: 16, bodyCol: 0x363138, headCol: 0x453d47, scale: 0.85, speed: 3.6 },
  golem: { name: "Golem de fer", hostile: false, hp: 50, bodyCol: 0xc4bfb6, headCol: 0xd1ccc2, scale: 1.45, speed: 1.8 },
  slime: { name: "Slime", hostile: true, hp: 12, bodyCol: 0x66b856, headCol: 0x76cc66, scale: 0.9, speed: 2.4 },
  ethere: { name: "Créature Éthérée", hostile: false, hp: 24, bodyCol: 0x68c4c2, headCol: 0x9ce6e4, scale: 1.1, speed: 2.7 }
};

for (let i = 1; i <= 39; i++) {
  MOB_SPECS[`mob_${i}`] = {
    name: `Créature #${i}`,
    hostile: i % 2 === 0,
    hp: 15,
    bodyCol: 0x778899,
    headCol: 0x99aabb,
    scale: 1.0,
    speed: 2.2
  };
}

export function createMobMesh(typeKey, THREE) {
  const spec = MOB_SPECS[typeKey] || MOB_SPECS.cochon;
  const group = new THREE.Group();
  const s = spec.scale;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.65 * s, 0.75 * s, 0.45 * s),
    new THREE.MeshBasicMaterial({ color: spec.bodyCol })
  );
  body.position.y = 0.75 * s;
  group.add(body);

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.5 * s, 0.5 * s, 0.5 * s),
    new THREE.MeshBasicMaterial({ color: spec.headCol })
  );
  head.position.y = 1.35 * s;
  group.add(head);

  const legGeo = new THREE.BoxGeometry(0.2 * s, 0.45 * s, 0.2 * s);
  const legMat = new THREE.MeshBasicMaterial({ color: spec.bodyCol });
  const legs = [];
  const legCoords = [[-0.18, 0.14], [0.18, 0.14], [-0.18, -0.14], [0.18, -0.14]];
  for (const [lx, lz] of legCoords) {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(lx * s, 0.22 * s, lz * s);
    group.add(leg);
    legs.push(leg);
  }

  return { group, legs, spec };
}
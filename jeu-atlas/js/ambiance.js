/* L'Atlas perdu — ce qui donne son caractère à chaque lieu : arbres, plantes, soleil, brume, choses qui volent.
   T, Y, A, a, B : ce que devient cette lettre de la carte (au hasard dans la liste). loin : la forêt du pourtour. bord : grands décors autour.
   fleur : remplace les fleurs. soleil : [couleur, force, x, y, z]. ciel : [lumière du haut, lumière du bas, force]. brume : [début, fin].
   poses : décors posés entre deux cases, qui ne bloquent jamais le passage. fleur, eau (roseaux, nénuphars) : plantes en plus.
   vol : [petales | feuilles | neige | braises | lucioles | pollen, couleur, nombre]. */
export const LIEUX = {
  village: { vol: ['pollen', '#fff3b8', 40] },
  gare: { poses: [[8.5, 1.5], [8.5, 5.5], [15.5, 8.5], [23.5, 8.5]].map((p) => ['lampadaire', ...p]), T: ['bouleau', 'sapin'], loin: ['sapin', 'bouleau', 'sapin'], soleil: ['#e8ecff', 2.1, -6, 12, 7], ciel: ['#dfe8f5', '#7d8f6a', 2], brume: [13, 32], vol: ['pollen', '#ffffff', 50] },
  marche: { T: ['pommier', 'arbre_automne'], A: ['pommier'], a: ['arbre_automne'], loin: ['pommier', 'arbre_automne', 'arbre'], B: ['buisson', 'citrouilles'], soleil: ['#ffd89a', 3.3, -8, 10, 6], vol: ['feuilles', '#f0a040', 26] },
  tour: { T: ['pin'], Y: ['pin'], A: ['cypres'], a: ['pin'], loin: ['pin', 'pin', 'cypres'], soleil: ['#ffc98a', 3.4, -10, 8, 5], ciel: ['#ffe6cf', '#7f7a4a', 1.5], vol: ['pollen', '#ffe0a0', 40] },
  mine: { T: ['cactus', 'arbre_brule'], Y: ['cactus'], A: ['cactus'], a: ['cactus'], loin: ['cactus', 'cactus', 'arbre_brule'], bord: ['mesa'], B: ['cactus', 'rocher_ocre'], R: ['rocher_ocre'], soleil: ['#ffcf8f', 3.7, -7, 11, 5], ciel: ['#ffe9cc', '#a8743c', 1.5], vol: ['pollen', '#ffd9a0', 46] },
  forge: { T: ['arbre_brule'], Y: ['arbre_brule'], A: ['arbre_brule'], a: ['arbre_brule'], loin: ['arbre_brule', 'arbre_brule', 'sapin_roux'], bord: ['lave'], B: ['lave'], R: ['lave', 'rocher'], soleil: ['#ff9a5c', 3.2, -9, 8, 4], ciel: ['#ffc4a0', '#4a2a20', 1.35], brume: [15, 36], vol: ['braises', '#ff8a2a', 60] },
  port: { poses: [['filets', 7.5, 14.5, 0.3], ['filets', 8.5, 3.5, -0.2]], T: ['palmier'], Y: ['palmier'], A: ['pin'], a: ['palmier'], loin: ['palmier', 'palmier', 'pin'], B: ['buisson', 'filets'], soleil: ['#fff0c8', 3.6, -6, 13, 6], ciel: ['#d4f0ff', '#c9b070', 1.6], vol: ['pollen', '#ffffff', 30] },
  chantier: { T: ['bouleau', 'arbre'], loin: ['bouleau', 'arbre', 'arbre'], bord: ['souche'], B: ['souche'], vol: ['pollen', '#f3d9a8', 60] },
  relais: { R: ['rocher_neige'], vol: ['neige', '#ffffff', 170], soleil: ['#eaf2ff', 2.7, -6, 11, 7], ciel: ['#dfeaff', '#b9c4d6', 1.7] },
  boulangerie: { T: ['olivier'], Y: ['cypres'], A: ['cypres'], a: ['cypres'], loin: ['cypres', 'olivier', 'olivier'], B: ['lavande'], fleur: 'lavande', soleil: ['#ffdc9e', 3.4, -9, 9, 6], ciel: ['#fff0dc', '#b09850', 1.5], vol: ['pollen', '#fff1b0', 50] },
  ecluse: { T: ['saule'], Y: ['peuplier'], A: ['peuplier'], a: ['peuplier'], loin: ['peuplier', 'saule', 'arbre'], eau: true, vol: ['pollen', '#eaffd0', 40] },
  lac: { R: ['rocher_neige'], bord: ['cristal'], vol: ['neige', '#e4dcff', 110], soleil: ['#d9ccff', 2.6, -9, 9, 6], ciel: ['#d8d4ff', '#8f8ac0', 1.75] },
  jardin: { T: ['cerisier'], Y: ['cerisier'], A: ['cypres'], a: ['cerisier'], loin: ['cerisier', 'cerisier', 'arbre'], B: ['buisson', 'lavande'], fleur: 'lavande', vol: ['petales', '#ffc4d6', 80] },
  auberge: { T: ['arbre_automne'], Y: ['arbre_automne'], loin: ['arbre_automne', 'sapin_roux', 'arbre_automne', 'pommier'], B: ['citrouilles'], eau: true, soleil: ['#ffb36b', 3.4, -11, 7, 4], ciel: ['#ffdcc0', '#7a6a3c', 1.45], vol: ['feuilles', '#e8742a', 44] },
  bazar: { T: ['palmier'], Y: ['olivier'], A: ['palmier'], a: ['palmier'], loin: ['palmier', 'palmier', 'cypres', 'olivier'], B: ['cactus', 'buisson'], soleil: ['#ffb870', 3.5, -11, 8, 4], ciel: ['#ffe0c4', '#b0803c', 1.45], vol: ['lucioles', '#ffd36b', 36] },
  enclos: { T: ['pommier'], Y: ['peuplier'], loin: ['pommier', 'arbre', 'peuplier'], vol: ['pollen', '#ffffff', 40] },
  champs: { T: ['peuplier'], Y: ['pommier'], loin: ['peuplier', 'peuplier', 'pommier'], B: ['buisson', 'citrouilles'], eau: true, soleil: ['#ffd68a', 3.5, -9, 9, 6], vol: ['pollen', '#ffeaa0', 60] },
  foire: { T: ['lampions'], Y: ['cerisier'], loin: ['lampions', 'arbre', 'cerisier'], soleil: ['#ffd0a8', 3.1, -8, 10, 6], ciel: ['#ffe4f0', '#8f8a5a', 1.6], vol: ['petales', '#ffe066', 60] },
  chateau: { poses: [[12.5, 2.5], [15.5, 2.5], [12.5, 16.5], [15.5, 16.5]].map((p) => ['lampadaire', ...p]), T: ['cypres'], Y: ['bouleau'], loin: ['cypres', 'bouleau', 'arbre'], B: ['buisson', 'lavande'], fleur: 'lavande', vol: ['lucioles', '#fff0a8', 40] },
};
export const loinDe = (n) => ({ arbre: 'arbre_loin', arbre_automne: 'arbre_loin_roux' }[n] || (/^(palmier|cypres|olivier|pin|bouleau|saule|cerisier|pommier|peuplier|arbre_brule|cactus|lampions)$/.test(n) ? n + '_loin' : n));
export const modeles = (L) => { const s = new Set(); 'TYAaBR'.split('').forEach((k) => (L[k] || []).forEach((n) => { s.add(n); s.add(loinDe(n)); })); (L.loin || []).forEach((n) => s.add(loinDe(n))); (L.bord || []).forEach((n) => s.add(n)); (L.poses || []).forEach((p) => s.add(p[0])); if (L.fleur) s.add(L.fleur); if (L.eau) { s.add('roseaux'); s.add('nenuphars'); } return s; };

/* Ce qui vole reste toujours autour du joueur */
export const VOL = {
  pollen: { taille: 0.07, haut: 2.6, bouge: (p, i, t, dt) => { p.x += Math.sin(t * 0.5 + i) * dt * 0.12; p.y += Math.cos(t * 0.7 + i * 2) * dt * 0.1; } },
  lucioles: { taille: 0.12, haut: 1.8, bouge: (p, i, t, dt) => { p.x += Math.sin(t * 0.8 + i * 1.7) * dt * 0.35; p.z += Math.cos(t * 0.6 + i) * dt * 0.3; p.y += Math.sin(t * 1.4 + i * 3) * dt * 0.18; } },
  petales: { taille: 0.11, haut: 5, bouge: (p, i, t, dt) => { p.x += (0.35 + Math.sin(t * 1.3 + i) * 0.4) * dt; p.y -= (0.4 + (i % 5) * 0.06) * dt; p.z += Math.cos(t + i) * 0.2 * dt; } },
  feuilles: { taille: 0.14, haut: 5, bouge: (p, i, t, dt) => { p.x += (0.5 + Math.sin(t * 1.8 + i) * 0.7) * dt; p.y -= (0.5 + (i % 4) * 0.1) * dt; } },
  neige: { taille: 0.09, haut: 6, bouge: (p, i, t, dt) => { p.x += (0.15 + Math.sin(t * 0.9 + i) * 0.25) * dt; p.y -= (0.7 + (i % 6) * 0.09) * dt; } },
  braises: { taille: 0.08, haut: 4, bouge: (p, i, t, dt) => { p.x += Math.sin(t * 1.5 + i) * 0.35 * dt; p.y += (0.45 + (i % 5) * 0.12) * dt; } },
};

/* L'Atlas perdu — habillage des épreuves et des leçons : bandeau et frise du lieu, paysage derrière, personnage qui réagit, jalons, réussite.
   Ne touche jamais au contenu d'une épreuve : tout est autour. Si ce fichier manque, le jeu garde son cadre simple. */
(function () {
  'use strict';
  const { h } = Atlas, calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Lieux. bois : [haut, bas] du bandeau (toujours foncé, titre clair) ; or : liseré ; teinte : plateau des boutons ;
     ciel, sol : paysage ; formes : [gauche, droite, petites au fond] ; grains : couleurs de la réussite ; grain : leur forme. */
  const L = {
    village: { bois: ['#7a4a26', '#54301a'], or: '#e6b84a', teinte: '#f3e4c0', ciel: ['#8fd0f2', '#dff3fb'], sol: ['#7cc652', '#4f9a3c'], formes: ['chene', 'maison', 'chene'], frise: 'bois' },
    gare: { bois: ['#2f5a55', '#1c3c39'], or: '#d9b25a', teinte: '#dcebe6', ciel: ['#a9c8d8', '#e6eef2'], sol: ['#6fb04c', '#3f7d3a'], formes: ['sapin', 'signal', 'sapin'], frise: 'rail' },
    marche: { bois: ['#96432a', '#6b2c1a'], or: '#ffd27a', teinte: '#fbe6cf', ciel: ['#ffcf96', '#fff0d6'], sol: ['#c8d868', '#8f9f3a'], formes: ['chene', 'etal', 'maison'], frise: 'store', store: ['#d9482b', '#fff4e0'] },
    tour: { bois: ['#6a5a4a', '#443829'], or: '#f0b64c', teinte: '#f0e6d2', ciel: ['#f6b877', '#ffe9c4'], sol: ['#9ccf6a', '#5f8f3e'], formes: ['pin', 'tour', 'pin'], frise: 'creneau' },
    mine: { bois: ['#6b4426', '#3f2716'], or: '#e8a13a', teinte: '#f3dfc2', ciel: ['#e8a765', '#fbdcaa'], sol: ['#c98a4a', '#8a5226'], formes: ['cactus', 'roche', 'roche'], frise: 'rail' },
    forge: { bois: ['#4a4f57', '#2a2d33'], or: '#ff8a3d', teinte: '#ece4de', ciel: ['#a83f22', '#f59a5a'], sol: ['#4a4032', '#2a231c'], formes: ['engrenage', 'cheminee', 'cheminee'], frise: 'rivet', grains: ['#ff8a2a', '#ffc53d', '#ff5a1f'], grain: 'rond' },
    port: { bois: ['#1f5f86', '#123f5c'], or: '#f2dfae', teinte: '#dff0f8', ciel: ['#7cc9f0', '#e2f6ff'], sol: ['#3a9ccc', '#1d6a9a'], formes: ['palmier', 'voile', 'voile'], frise: 'vague' },
    chantier: { bois: ['#8a5a1e', '#5a3910'], or: '#ffd43b', teinte: '#f8ebcb', ciel: ['#f3dc9c', '#fff6dc'], sol: ['#b98a55', '#8a6238'], formes: ['grue', 'maison', 'maison'], frise: 'alerte' },
    relais: { bois: ['#4a5f86', '#2c3d5e'], or: '#dbe8ff', teinte: '#e4edf9', ciel: ['#9db8d8', '#eaf3fb'], sol: ['#f4f9fd', '#c3d4e6'], formes: ['sapin', 'chalet', 'sapin'], frise: 'glace', neige: 1, grains: ['#ffffff', '#a5d8ff', '#d0ebff'], grain: 'flocon' },
    boulangerie: { bois: ['#8f5426', '#613514'], or: '#ffd98a', teinte: '#faecd0', ciel: ['#ffd29a', '#fff3da'], sol: ['#e2c765', '#b3913a'], formes: ['cypres', 'four', 'cypres'], frise: 'store', store: ['#d98a2b', '#fff8e6'] },
    ecluse: { bois: ['#2b6b5a', '#17443a'], or: '#e2cf8a', teinte: '#dcefe8', ciel: ['#a6d9f0', '#eaf8fb'], sol: ['#4fa8c4', '#2a7590'], formes: ['saule', 'roue', 'saule'], frise: 'vague' },
    lac: { bois: ['#574c94', '#372f66'], or: '#cfc6ff', teinte: '#eae6fb', ciel: ['#8f86cf', '#dcd6fb'], sol: ['#dfe6fb', '#a7b2e0'], formes: ['cristal', 'cristal', 'sapin'], frise: 'glace', neige: 1, grains: ['#ffffff', '#cfc6ff', '#9ee7f0'], grain: 'flocon' },
    jardin: { bois: ['#3c7446', '#234b2c'], or: '#ffc9dc', teinte: '#e4f3dd', ciel: ['#cdeccb', '#f6fff0'], sol: ['#8fd07a', '#4f9a52'], formes: ['cerisier', 'cypres', 'cerisier'], frise: 'feuille', grains: ['#ffb3c9', '#ffd9e5', '#ff8fb0'], grain: 'petale' },
    auberge: { bois: ['#7d3b1d', '#50230f'], or: '#ffb347', teinte: '#f9e4cc', ciel: ['#f2a45e', '#ffe0b4'], sol: ['#b3a045', '#7a6a28'], formes: ['chene', 'chalet', 'chene'], roux: 1, frise: 'feuille', grains: ['#e8742a', '#f0a040', '#c2451c'], grain: 'petale' },
    bazar: { bois: ['#722a7c', '#481650'], or: '#ffc94d', teinte: '#f7e3cd', ciel: ['#e8793f', '#ffd08a'], sol: ['#d9a75c', '#a5713a'], formes: ['palmier', 'dome', 'dome'], frise: 'store', store: ['#b5307a', '#ffc94d'] },
    enclos: { bois: ['#4a7a2c', '#2d5218'], or: '#fff0b8', teinte: '#e8f3d8', ciel: ['#a5d8f5', '#eefaff'], sol: ['#9ccf62', '#5f9a3a'], formes: ['chene', 'grange', 'chene'], frise: 'bois' },
    champs: { bois: ['#8a6a1c', '#5c450e'], or: '#ffe066', teinte: '#f8efc8', ciel: ['#ffdf94', '#fff8de'], sol: ['#e0b94a', '#a98526'], formes: ['peuplier', 'moulin', 'peuplier'], frise: 'ble' },
    foire: { bois: ['#a82255', '#6f1236'], or: '#ffe066', teinte: '#fde6ee', ciel: ['#f59ac0', '#ffe9d2'], sol: ['#a5d86e', '#649a3e'], formes: ['tente', 'manege', 'tente'], frise: 'store', store: ['#e03131', '#ffffff'] },
    chateau: { bois: ['#2c4a8a', '#182c58'], or: '#f2c94c', teinte: '#e6ebf8', ciel: ['#9db4ea', '#eef1fc'], sol: ['#9cc48a', '#5f8f58'], formes: ['cypres', 'donjon', 'cypres'], frise: 'creneau' },
  };

  /* ---- Formes du paysage (pied en 0,0 ; environ 300 de haut) */
  const melange = (a, b, t) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`; };
  const D = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, R = (x, y, w, H, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="${r}" fill="${f}"/>`;
  const boule = (v, c = '#6b4527') => R(-13, -130, 26, 135, c, 6) + C(-50, -165, 58, v[1]) + C(52, -160, 60, v[1]) + C(0, -215, 74, v[0]) + C(-24, -238, 30, v[2]);
  const F = {
    chene: (t) => boule(t.roux ? ['#d8702a', '#b9501c', '#f0a040'] : ['#4f9a3c', '#3a7d32', '#7cc652']),
    cerisier: () => boule(['#f59ab8', '#e8799f', '#ffd0de'], '#5a3a34'),
    sapin: (t) => R(-10, -50, 20, 55, '#5a3d28') + [[-40, 95, 120], [-110, 80, 110], [-180, 60, 110]].map(([y, w, H]) => D(`M0,${y - H} L${w},${y} L${-w},${y} Z`, '#2f6b4a') + (t.neige ? D(`M0,${y - H} L${w * 0.42},${y - H * 0.58} L${w * 0.12},${y - H * 0.66} L${-w * 0.1},${y - H * 0.52} L${-w * 0.42},${y - H * 0.58} Z`, '#f4f9fd') : '')).join(''),
    pin: () => D('M-12,5 L-4,-190 L10,-190 L14,5 Z', '#8a5536') + [[0, -230, 95, 40], [-60, -200, 60, 28], [66, -196, 62, 28]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${b > 30 ? '#4f8a45' : '#3a7040'}"/>`).join(''),
    cypres: () => R(-7, -30, 14, 35, '#6b4527') + D('M0,-300 C46,-190 46,-60 0,-22 C-46,-60 -46,-190 0,-300 Z', '#2f6b4a') + D('M0,-300 C-46,-190 -46,-60 0,-22 C-14,-100 -14,-200 0,-300 Z', '#3f8558'),
    peuplier: () => R(-8, -50, 16, 55, '#6b4527') + D('M0,-310 C60,-220 62,-90 0,-40 C-62,-90 -60,-220 0,-310 Z', '#8fae3c') + D('M0,-310 C-60,-220 -62,-90 0,-40 C-22,-120 -22,-220 0,-310 Z', '#a9c654'),
    palmier: () => D('M-14,5 C-8,-90 6,-160 34,-228 L50,-222 C28,-150 16,-80 16,5 Z', '#a47a4a') + [[-130, -40], [-105, 40], [-60, -95], [30, -110], [110, -50], [120, 30], [70, 70]].map(([x, y], i) => D(`M42,-228 Q${42 + x * 0.5},${-228 + y * 0.5 - 46} ${42 + x},${-228 + y + 30} Q${42 + x * 0.5},${-228 + y * 0.5 - 12} 42,-228 Z`, i % 2 ? '#3f8f45' : '#5fae4c')).join(''),
    saule: () => D('M-18,5 C-10,-80 -10,-120 -4,-170 L14,-170 C12,-120 12,-60 22,5 Z', '#6b4f30') + D('M0,-262 C96,-262 122,-180 116,-60 C104,-90 98,-104 88,-124 C86,-84 78,-70 70,-50 C64,-100 56,-120 44,-136 C10,-150 -10,-150 -44,-136 C-56,-120 -64,-100 -70,-50 C-78,-70 -86,-84 -88,-124 C-98,-104 -104,-90 -116,-60 C-122,-180 -96,-262 0,-262 Z', '#8fbf56'),
    cactus: () => R(-24, -230, 48, 235, '#4f8a55', 24) + D('M-24,-120 h-34 v-54 a15,15 0 0 0 -30,0 v64 a22,22 0 0 0 22,22 h42 Z', '#3f7a4a') + D('M24,-90 h34 v-74 a15,15 0 0 1 30,0 v84 a22,22 0 0 1 -22,22 h-42 Z', '#3f7a4a') + C(0, -232, 11, '#ff6b9a'),
    roche: () => D('M-120,5 L-96,-120 L-60,-140 L-50,-220 L30,-240 L54,-150 L92,-130 L120,5 Z', '#b5622f') + D('M-96,-120 L-60,-140 L64,-140 L92,-130 L98,-100 L-101,-92 Z', '#d98d52') + D('M-50,-220 L30,-240 L36,-214 L-54,-196 Z', '#d98d52'),
    engrenage: () => { let s = ''; for (let i = 0; i < 10; i++) s += `<rect x="-17" y="-262" width="34" height="36" rx="5" fill="#3a3f47" transform="rotate(${i * 36} 0 -135)"/>`; return s + C(0, -135, 100, '#4a5058') + C(0, -135, 66, '#343940') + C(0, -135, 24, '#ff8a3d'); },
    cheminee: () => D('M-46,5 L-32,-240 L32,-240 L46,5 Z', '#5a3a30') + R(-40, -262, 80, 26, '#7a4a3a', 4) + C(16, -294, 24, 'rgba(255,220,200,.35)') + C(46, -330, 34, 'rgba(255,220,200,.25)') + R(-14, -80, 28, 40, '#ffb347', 14),
    maison: () => R(-80, -130, 160, 135, '#f3e2bd') + D('M-104,-122 L0,-232 L104,-122 Z', '#b8492e') + R(-20, -72, 40, 77, '#6b4527', 5) + R(-62, -100, 28, 30, '#8fd0f2', 3) + R(34, -100, 28, 30, '#8fd0f2', 3),
    chalet: (t) => R(-86, -110, 172, 115, '#8a5a35') + [-90, -66, -42, -18].map((y) => R(-86, y, 172, 4, '#6b4527')).join('') + D('M-122,-96 L0,-226 L122,-96 L100,-96 L0,-200 L-100,-96 Z', t.neige ? '#f7fbff' : '#7a3b1d') + D('M-100,-96 L0,-200 L100,-96 Z', '#a8703f') + R(-22, -70, 44, 75, '#5a3720', 4) + C(0, -132, 17, '#ffd98a'),
    grange: () => R(-94, -130, 188, 135, '#a83a2a') + D('M-108,-126 L-66,-196 L0,-232 L66,-196 L108,-126 Z', '#6b2a1e') + R(-34, -86, 68, 91, '#7a2a1e', 3) + D('M-34,-86 L34,5 M34,-86 L-34,5', 'none', 'stroke="#f3e2bd" stroke-width="7"') + C(0, -168, 15, '#f3e2bd'),
    etal: () => R(-90, -150, 10, 155, '#6b4527') + R(80, -150, 10, 155, '#6b4527') + R(-94, -66, 188, 52, '#8a5a35', 4) + [-60, -20, 20, 60].map((x, i) => C(x, -74, 17, ['#e8590c', '#f2c230', '#5fae3f', '#d9302c'][i])).join('') + [0, 1, 2, 3, 4, 5].map((i) => D(`M${-108 + i * 36},-160 L${-92 + i * 31},-212 L${-61 + i * 31},-212 L${-72 + i * 36},-160 a18,16 0 0 1 -36,0 Z`, i % 2 ? '#fff4e0' : '#d9482b')).join(''),
    signal: () => R(-7, -230, 14, 235, '#3a4450') + R(-34, -10, 68, 15, '#3a4450', 4) + R(-28, -290, 56, 100, '#2b333c', 14) + C(0, -262, 16, '#e03131') + C(0, -218, 16, '#51cf66'),
    tour: () => D('M-58,5 L-46,-240 L46,-240 L58,5 Z', '#a89b86') + D('M-58,5 L-46,-240 L-18,-240 L-22,5 Z', '#bdb19c') + D('M-72,-236 L0,-324 L72,-236 Z', '#2f5fa8') + R(-14, -190, 28, 46, '#4a3a2a', 14) + R(-17, -56, 34, 61, '#4a3a2a', 16),
    donjon: () => R(-100, -170, 200, 175, '#b9b3a8') + [-110, 66].map((x) => R(x, -236, 44, 241, '#cfc9bd') + D(`M${x - 8},-232 L${x + 22},-304 L${x + 52},-232 Z`, '#2c4a8a')).join('') + [-60, -28, 4, 36].map((x) => R(x, -188, 22, 22, '#b9b3a8')).join('') + R(-26, -76, 52, 81, '#4a3a2a', 26) + D('M22,-304 v0', '#000'),
    voile: () => D('M-110,-34 L112,-34 L84,5 L-82,5 Z', '#8a5a35') + R(-5, -250, 10, 220, '#6b4527') + D('M10,-246 C92,-190 96,-110 90,-58 L10,-58 Z', '#fffaf0') + D('M-10,-226 C-66,-180 -76,-120 -72,-58 L-10,-58 Z', '#e8590c'),
    grue: () => R(-10, -290, 20, 295, '#e0a020') + R(-60, -296, 210, 16, '#f2b92c') + R(-64, -296, 34, 40, '#5a6470', 3) + D('M0,-330 L-50,-292 M0,-330 L120,-292', 'none', 'stroke="#8a6a1c" stroke-width="5"') + R(117, -282, 4, 90, '#3a4450') + R(92, -192, 54, 40, '#b8492e', 3),
    four: () => D('M-92,5 V-80 A92,92 0 0 1 92,-80 V5 Z', '#c9764a') + D('M-46,5 V-44 A46,46 0 0 1 46,-44 V5 Z', '#3a2018') + D('M-30,5 C-26,-40 -6,-30 0,-62 C8,-30 26,-40 30,5 Z', '#ffa02e') + R(-20, -236, 40, 70, '#a85a34', 4),
    roue: () => { let s = ''; for (let i = 0; i < 8; i++) s += `<rect x="-5" y="-262" width="10" height="262" fill="#7a5230" transform="rotate(${i * 22.5} 0 -131)"/>`; return s + `<circle cx="0" cy="-131" r="106" fill="none" stroke="#8a5c34" stroke-width="16"/><circle cx="0" cy="-131" r="64" fill="none" stroke="#6b4527" stroke-width="9"/>` + C(0, -131, 17, '#4a2f14'); },
    cristal: () => D('M-20,5 L-46,-190 L0,-286 L44,-180 L24,5 Z', '#a9c8ff') + D('M0,-286 L44,-180 L24,5 L4,5 Z', '#7f9df0') + D('M-30,5 L-108,-110 L-92,-150 L-50,-104 Z', '#c7b8ff') + D('M30,5 L104,-88 L92,-134 L46,-94 Z', '#c7b8ff'),
    dome: () => R(-84, -130, 168, 135, '#f0d2a0') + D('M-70,-130 C-92,-214 -30,-226 0,-282 C30,-226 92,-214 70,-130 Z', '#8a2f8f') + R(-3, -312, 6, 34, '#ffc94d') + C(0, -312, 9, '#ffc94d') + D('M-28,5 V-62 Q0,-112 28,-62 V5 Z', '#5a2a5c') + R(-122, -210, 26, 215, '#e6c18a', 4) + D('M-126,-208 Q-109,-258 -92,-208 Z', '#8a2f8f'),
    moulin: () => D('M-60,5 L-40,-190 L40,-190 L60,5 Z', '#f3e2bd') + D('M-50,-186 Q0,-256 50,-186 Z', '#b8492e') + [20, 110, 200, 290].map((a) => `<g transform="translate(0 -188) rotate(${a})">${R(-4, -130, 8, 130, '#6b4527')}${R(4, -126, 30, 96, '#fffaf0', 3)}</g>`).join('') + C(0, -188, 11, '#6b4527') + R(-17, -58, 34, 63, '#6b4527', 5),
    tente: () => [0, 1, 2, 3, 4, 5].map((i) => D(`M0,-250 L${-130 + i * 43.3},-110 L${-86.7 + i * 43.3},-110 Z`, i % 2 ? '#fff' : '#e03131') + R(-118 + i * 39.3, -112, 39.6, 117, i % 2 ? '#fff' : '#e03131')).join('') + R(-3, -292, 6, 46, '#6b4527') + D('M3,-292 L44,-277 L3,-262 Z', '#ffd43b'),
    manege: () => { let s = D('M-62,5 L0,-150 L62,5', 'none', 'stroke="#7048e8" stroke-width="13"'); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, x = Math.cos(a) * 106, y = -152 + Math.sin(a) * 106; s += `<line x1="0" y1="-152" x2="${x}" y2="${y}" stroke="#a88be8" stroke-width="5"/>` + C(x, y, 19, ['#ffd43b', '#ff6b6b', '#4dabf7', '#51cf66'][i % 4]); } return s + '<circle cx="0" cy="-152" r="106" fill="none" stroke="#7048e8" stroke-width="8"/>' + C(0, -152, 15, '#ffd43b'); },
  };
  const paysage = (t) => {
    const [a, b, c] = t.formes, [s0, s1] = t.sol, pose = (f, x, y, e, o = 1) => `<g transform="translate(${x} ${y}) scale(${e})" opacity="${o}">${F[f](t)}</g>`;
    return `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="cdc" x2="0" y2="1"><stop stop-color="${t.ciel[0]}"/><stop offset=".75" stop-color="${t.ciel[1]}"/></linearGradient><linearGradient id="cds" x2="0" y2="1"><stop stop-color="${s0}"/><stop offset="1" stop-color="${s1}"/></linearGradient></defs><rect width="1200" height="800" fill="url(#cdc)"/>
      <circle cx="1040" cy="120" r="62" fill="#fff" opacity=".45"/><g fill="#fff" opacity=".55"><ellipse cx="150" cy="110" rx="90" ry="24"/><ellipse cx="205" cy="92" rx="54" ry="26"/><ellipse cx="820" cy="58" rx="100" ry="22"/></g>
      ${D('M0,470 C200,390 420,470 640,430 S1040,380 1200,450 V800 H0 Z', melange(s0, t.ciel[1], 0.55))}${[40, 190, 1010, 1160].map((x, i) => pose(c, x, 470 + (i % 2) * 14, 0.42, 0.8)).join('')}
      ${D('M0,560 C260,500 480,580 720,540 S1060,520 1200,560 V800 H0 Z', melange(s0, t.ciel[1], 0.25))}${pose(a, 70, 640, 0.95)}${pose(b, 1128, 640, 0.95)}
      ${D('M0,650 C220,610 460,680 700,640 S1080,620 1200,660 V800 H0 Z', 'url(#cds)')}${pose(a, 24, 806, 0.6)}${pose(c, 1186, 812, 0.62)}</svg>`;
  };

  /* ---- Frises (bande sous le bandeau, répétée) */
  const FRISE = {
    store: (t) => [48, 14, D('M0,0 H24 V5 a12,9 0 0 1 -24,0 Z', t.store[0]) + D('M24,0 H48 V5 a12,9 0 0 1 -24,0 Z', t.store[1])],
    vague: (t) => [40, 12, D('M0,0 H40 V5 C34,13 26,13 20,6 C14,0 6,0 0,5 Z', t.bois[1]) + D('M0,5 C6,0 14,0 20,6 C26,13 34,13 40,5', 'none', `stroke="${t.or}" stroke-width="2"`)],
    rail: (t) => [22, 11, R(6, 0, 9, 11, '#7a5230', 1) + R(0, 2, 22, 2.4, '#b8bec6') + R(0, 7, 22, 2.4, '#8a929c')],
    rivet: (t) => [28, 11, R(0, 0, 28, 11, '#6a717b') + R(0, 0, 28, 2, '#8d95a0') + C(14, 6, 3, '#c3c9d1')],
    alerte: () => [28, 10, R(0, 0, 28, 10, '#ffd43b') + D('M0,10 L10,0 H24 L14,10 Z', '#2b2b2b')],
    glace: () => [46, 17, D('M0,0 H46 V3 L41,11 L36,4 L29,16 L22,4 L16,9 L11,4 L6,14 L0,3 Z', '#eef6ff') + D('M29,16 L25,9 L30,4 Z M6,14 L3,8 L8,4 Z', '#b9d3f5')],
    feuille: (t) => [36, 13, R(0, 0, 36, 3, t.bois[1]) + D('M3,3 q9,-1 8,9 q-9,-1 -8,-9 Z', t.roux ? '#e8742a' : '#5fae4c') + D('M20,3 q-8,1 -6,9 q8,-2 6,-9 Z', t.roux ? '#f0a040' : '#8fd07a') + C(29, 6, 3.2, t.or)],
    ble: () => [26, 13, R(0, 0, 26, 3, '#5c450e') + [6, 13, 20].map((x) => D(`M${x},2 q4,5 0,10 q-4,-5 0,-10 Z`, x === 13 ? '#f2c94c' : '#d9a72c')).join('')],
    creneau: (t) => [30, 11, R(0, 0, 30, 4, t.bois[1]) + R(4, 4, 15, 7, t.bois[1]) + R(0, 0, 30, 1.6, t.or)],
    bois: (t) => [44, 9, R(0, 0, 44, 9, '#a9743f') + R(0, 7, 44, 2, '#7a4a26') + R(41, 0, 3, 9, '#7a4a26')],
  };
  const uri = (w, H, s) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${H}" viewBox="0 0 ${w} ${H}">${s}</svg>`)}")`;

  /* ---- Qui pose l'épreuve ? Le gardien, ou l'habitant le plus proche de l'objet touché */
  const qui = (def, key, kind) => {
    if (!def.objects) return null;
    if (kind === 'gardien') return def.objects.find((o) => o.kind === 'gardien');
    if (kind !== 'enigme') return null;
    const o = def.objects.find((x) => x.enigme === key), n = (def.npcs || []).filter((x) => x.name && (!x.when || x.when()));
    return o && n.length ? n.map((x) => [Math.hypot(x.x - o.x, x.y - o.y), x]).sort((a, b) => a[0] - b[0])[0][1] : null;
  };
  const tete = (n) => { try { return Atlas.portrait(n.look ? 'look:' + JSON.stringify(n.look) : String(n.t)); } catch (e) { return null; } };

  /* Grains du lieu qui tombent (réussite) */
  const PETIT = { petale: 'border-radius:80% 0 80% 0;width:13px;height:13px', rond: 'border-radius:50%;width:9px;height:9px;box-shadow:0 0 8px currentColor', flocon: 'border-radius:50%;width:10px;height:10px;box-shadow:0 0 6px #fff' };
  const pluie = (t, n) => {
    if (calme()) return;
    const c = h('div', { class: 'confetti' }), cs = t.grains || ['#ffd43b', '#ff6b6b', '#4dabf7', '#51cf66', '#f783ac'];
    for (let i = 0; i < n; i++) { const k = cs[i % cs.length]; c.append(h('i', { style: `left:${Math.random() * 100}%;background:${k};color:${k};${PETIT[t.grain] || ''};animation-delay:${(Math.random() * 0.6).toFixed(2)}s;animation-duration:${(1.4 + Math.random()).toFixed(2)}s` })); }
    document.getElementById('ui').append(c); setTimeout(() => c.remove(), 3200);
  };

  let ouverts = 0;
  /* P : panneau du moteur ; renvoie { debut, rate, gagne, fin } */
  Atlas.cadre = function (P, { regionId, key, kind, def }) {
    const t = L[regionId] || L.village, pan = P.el.querySelector('.panel'), G = kind === 'gardien', st = P.el.style;
    P.el.classList.add('decor'); if (G) P.el.classList.add('decor-gardien');
    [['--b0', t.bois[0]], ['--b1', t.bois[1]], ['--or', G ? '#ffd76a' : t.or], ['--teinte', t.teinte]].forEach(([a, b]) => st.setProperty(a, b));
    const [w, H, s] = FRISE[t.frise](t);
    st.setProperty('--frise', uri(w, H, s)); st.setProperty('--frise-h', H + 'px');
    P.el.prepend(h('div', { class: 'decor-fond', html: paysage(t) }));
    P.head.after(h('div', { class: 'frise' }));
    const titre = P.head.querySelector('h2'), n = qui(def, key, kind), im = kind === 'lecon' ? Atlas.portrait && tete({ t: 'pi' }) : n && tete(n);
    const nom = h('small', {}, kind === 'lecon' ? def.chapter || '' : n && !titre.textContent.includes(n.name) ? n.name : def.name), jalons = h('span', { class: 'jalons', role: 'img' });
    titre.append(h('span', { class: 'sous' }, nom, jalons));
    const medaille = im ? h('div', { class: 'medaille' }, h('img', { src: im, alt: '' })) : null;
    if (medaille) P.head.prepend(medaille);
    let fait = 0, vu = null, fini = false;
    const bouge = (c) => { if (medaille) { medaille.classList.remove('oui', 'non'); void medaille.offsetWidth; medaille.classList.add(c); } };
    /* « Question 1 sur 2 », « Étape 1 / 2 »… au début de la consigne → jalons */
    const lire = () => {
      if (fini) return;
      const c = P.body.querySelector('.consigne'), m = c && /^\s*(?:[A-ZÉ][A-Za-zéèê’' ]{2,16} )?(\d) ?(?:\/|sur) ?(\d)(?= *[—·:,)])/.exec(c.textContent);
      const k = m ? +m[1] : 0, N = m ? +m[2] : 0;
      if (!m || N < 2 || N > 6 || k > N) { if (jalons.childElementCount && vu !== c) jalons.innerHTML = ''; vu = c; return; }
      if (vu === c && k > fait) { pan.classList.remove('avance'); void pan.offsetWidth; pan.classList.add('avance'); bouge('oui'); }
      vu = c; fait = k; jalons.innerHTML = ''; jalons.setAttribute('aria-label', `Étape ${k} sur ${N}`);
      for (let i = 1; i <= N; i++) jalons.append(h('i', { class: i < k ? 'fait' : i === k ? 'ici' : '' }));
    };
    /* La figure prend exactement la place qui reste, pour éviter de faire défiler, et sans bandes vides sur les côtés */
    const ajuster = () => {
      const figs = [...P.body.querySelectorAll('.enigme-content svg.puz')].filter((s) => s.viewBox.baseVal && s.viewBox.baseVal.width);
      if (!figs.length) return;
      figs.forEach((s) => { s.style.width = s.style.maxHeight = ''; s.dataset.ajuste = 1; });
      const trop = () => P.body.scrollHeight - P.body.clientHeight, rap = (s) => s.viewBox.baseVal.width / s.viewBox.baseVal.height;
      const taille = (s, H) => { s.style.maxHeight = 'none'; s.style.width = Math.round(H * rap(s)) + 'px'; };
      const mes = figs.map((s) => { const b = s.getBoundingClientRect(); return [s, Math.min(b.height, b.width / rap(s)), b.width]; });
      mes.forEach(([s, H, w]) => { if (H * rap(s) < w - 8) taille(s, H); });
      const [g, H] = mes.sort((a, b) => b[1] - a[1])[0], t0 = trop();
      if (t0 <= 0) return;
      const mini = Math.min(H, Math.max(290, innerHeight * 0.34));
      taille(g, Math.max(mini, H - t0 - 2));
      if (trop() >= t0) { if (H * rap(g) < mes[0][2] - 8) taille(g, H); else g.style.width = g.style.maxHeight = ''; } // ce n'est pas elle qui dépasse
    };
    const oeil = new MutationObserver(() => { lire(); if (P.body.querySelector('.enigme-content svg.puz:not([data-ajuste])')) ajuster(); });
    addEventListener('resize', ajuster);
    oeil.observe(P.body, { childList: true, subtree: true, characterData: true });
    if (G && !calme()) {
      const e = h('div', { class: 'entree' }, im ? h('img', { src: im, alt: '' }) : null, h('div', {}, h('small', {}, 'Gardien'), h('b', {}, n ? n.name : def.name)));
      P.el.append(e); setTimeout(() => e.remove(), 1900);
    }
    ouverts++; Atlas.sousEpreuve = true;
    return {
      debut() { fait = 0; vu = null; lire(); ajuster(); },
      rate(coeurs) { const c = P.head.querySelectorAll('.heart')[coeurs]; if (c) c.classList.add('casse'); bouge('non'); },
      gagne() { fini = true; jalons.querySelectorAll('i').forEach((i) => { i.className = 'fait'; }); bouge('oui'); pan.classList.add('gagne'); pluie(t, G ? 80 : 44); },
      sceau: () => h('span', { class: 'sceau' }, G ? 'Gardien vaincu' : 'Réussi'),
      fin() { oeil.disconnect(); removeEventListener('resize', ajuster); ouverts = Math.max(0, ouverts - 1); Atlas.sousEpreuve = ouverts > 0; },
    };
  };
  Atlas.cadre.lieux = L;
})();

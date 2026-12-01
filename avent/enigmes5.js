/* =========================================================
   CALENDRIER DE L'AVENT — énigmes propres à la 5e (cases 2 à 24), plus dures, type Kangourou.
   Elles remplacent celles de enigmes.js quand la page a <body data-niveau="5"> (la case 1 reste commune).
   Les réponses et les corrections ne sont PAS ici : elles sont sur le serveur du suivi, dans private/avent5.php.
   Changer une énigme = changer les deux. Fichier identique dans les sites de 6e et de 5e.
   ========================================================= */
(function () {
  'use strict';
  const C = window.AventCouleurs;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const rad = (d) => (d * Math.PI) / 180;
  const E = {};

  /* un arc d'angle de centre V, de a0 à a1 degrés (repère de l'écran : y vers le bas) */
  function arc(F, V, a0, a1, r, coul) {
    const p = (a) => [V[0] + r * Math.cos(rad(a)), V[1] + r * Math.sin(rad(a))];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return F.e('path', { d: `M${V[0]} ${V[1]} L${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`, fill: coul, 'fill-opacity': 0.25, stroke: coul, 'stroke-width': 2 });
  }
  function bulle(F, x, y, lignes, w) {
    w = w || 120;
    const h = 14 + lignes.length * 17;
    F.e('rect', { x: x - w / 2, y, width: w, height: h, rx: 10, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 });
    F.e('path', { d: `M${x - 8} ${y + h} L${x} ${y + h + 12} L${x + 8} ${y + h} Z`, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 });
    F.e('rect', { x: x - 9, y: y + h - 2, width: 18, height: 4, fill: '#fff' });
    lignes.forEach((l, i) => F.t(x, y + 22 + i * 17, l, { 'font-size': 13.5, 'font-weight': 600 }));
  }
  const gros = (F, x, y, txt, taille, coul) => F.t(x, y, txt, { 'font-size': taille || 30, 'font-weight': 700, fill: coul || C.ink });

  /* ---------- 2 · Les chaussettes dans le noir ---------- */
  E[2] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Dans un tiroir : 10 chaussettes rouges et 10 vertes.', 'Dans le noir, combien dois-tu en prendre, au minimum,', 'pour être sûr d\'avoir 2 chaussettes vertes ?']);
    F.e('rect', { x: 70, y: 92, width: 340, height: 178, rx: 10, fill: '#3b2a1e', stroke: C.bois, 'stroke-width': 6 });
    F.e('rect', { x: 205, y: 252, width: 70, height: 12, rx: 6, fill: C.or });
    const sock = (x, y, c) => F.e('path', { d: `M${x} ${y} h14 v24 q0 8 -8 8 h-14 q-7 0 -7 -7 q0 -7 7 -7 h8 Z`, fill: c, stroke: 'rgba(0,0,0,.35)', 'stroke-width': 1 });
    range(20).forEach((i) => sock(98 + (i % 10) * 31, 112 + Math.floor(i / 10) * 62 + (i % 2) * 8, i % 3 === 1 || i % 4 === 0 ? C.vert : C.rouge));
  } };

  /* ---------- 3 · L'horloge aux chiffres jumeaux ---------- */
  E[3] = { type: 'nombre', h: 280, draw(F) {
    F.consigne(['Cette horloge affiche les heures de 00:00 à 23:59.', 'Combien de fois par jour affiche-t-elle', 'quatre chiffres identiques, comme 11:11 ?']);
    F.e('rect', { x: 110, y: 100, width: 260, height: 130, rx: 18, fill: '#1d2230', stroke: C.gris, 'stroke-width': 5 });
    F.t(240, 192, '11:11', { 'font-size': 76, 'font-weight': 700, fill: '#ff5a4e', 'font-family': '"Courier New", monospace' });
    F.ic.etoile(92, 104, 14); F.ic.boule(392, 222, 12, C.vert);
  } };

  /* ---------- 4 · Le patron du cube ---------- */
  E[4] = { type: 'choix', h: 300, draw(F) {
    F.consigne(['Lequel de ces patrons permet de fabriquer un cube ?']);
    const s = 24;
    const pat = {
      A: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
      B: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 0]],
      C: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
      D: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]],
    };
    const pos = { A: [40, 70], B: [270, 70], C: [40, 186], D: [270, 186] };
    Object.keys(pat).forEach((k) => {
      const [x0, y0] = pos[k];
      gros(F, x0 + 6, y0 + 30, k, 22, C.rouge);
      pat[k].forEach(([c, r]) => F.e('rect', { x: x0 + 30 + c * s, y: y0 + 8 + r * s, width: s, height: s, fill: '#fbe3e1', stroke: C.rouge, 'stroke-width': 2 }));
    });
  }, options: ['A', 'B', 'C', 'D'].map((k) => ({ k, label: 'Patron ' + k })) };

  /* ---------- 5 · Les triangles du sapin ---------- */
  E[5] = { type: 'nombre', h: 320, draw(F) {
    F.consigne(['Combien de triangles vois-tu dans ce sapin ?']);
    const S = [240, 52], A = [96, 292], B = [384, 292], yh = 202;
    const onAB = (t) => [A[0] + (B[0] - A[0]) * t, A[1]];
    const P = onAB(1 / 3), Q = onAB(2 / 3);
    const k = (yh - S[1]) / (A[1] - S[1]), at = (X) => [S[0] + (X[0] - S[0]) * k, yh];
    F.e('path', { d: `M${S} L${A} L${B} Z`, fill: '#e1f4e7', stroke: C.vertF, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    F.e('path', { d: `M${S} L${P} M${S} L${Q} M${at(A)} L${at(B)}`, stroke: C.vertF, 'stroke-width': 3 });
    F.e('rect', { x: 226, y: 292, width: 28, height: 22, fill: C.bois });
    F.ic.etoile(240, 46, 16);
  } };

  /* ---------- 6 · Numéroter un livre ---------- */
  E[6] = { type: 'nombre', h: 290, draw(F) {
    F.consigne(['Pour numéroter les pages d\'un livre de la page 1', 'à la page 120, combien de chiffres faut-il écrire en tout ?']);
    F.e('path', { d: 'M240 96 Q170 76 92 90 V262 Q170 248 240 268 Z', fill: '#fffaf0', stroke: C.bois, 'stroke-width': 3 });
    F.e('path', { d: 'M240 96 Q310 76 388 90 V262 Q310 248 240 268 Z', fill: '#fffaf0', stroke: C.bois, 'stroke-width': 3 });
    range(5).forEach((i) => { F.e('line', { x1: 110, y1: 118 + i * 24, x2: 220, y2: 122 + i * 24, stroke: '#d9d2c2', 'stroke-width': 3 }); F.e('line', { x1: 260, y1: 122 + i * 24, x2: 370, y2: 118 + i * 24, stroke: '#d9d2c2', 'stroke-width': 3 }); });
    F.t(160, 250, '119', { 'font-size': 18, 'font-weight': 700 }); F.t(320, 250, '120', { 'font-size': 18, 'font-weight': 700 });
  } };

  /* ---------- 7 · La bûche ---------- */
  E[7] = { type: 'choix', h: 270, draw(F) {
    F.consigne(['Léo mange 1/3 de la bûche, puis 1/4 de ce qui reste,', 'puis la moitié de ce qui reste encore.', 'Quelle fraction de la bûche reste-t-il ?']);
    F.e('rect', { x: 80, y: 120, width: 300, height: 90, rx: 40, fill: '#7a4a2a' });
    F.e('ellipse', { cx: 380, cy: 165, rx: 24, ry: 45, fill: '#b07a4f', stroke: '#5c3519', 'stroke-width': 3 });
    F.e('ellipse', { cx: 380, cy: 165, rx: 12, ry: 24, fill: 'none', stroke: '#5c3519', 'stroke-width': 2 });
    range(5).forEach((i) => F.e('path', { d: `M${110 + i * 55} 130 q15 30 0 70`, fill: 'none', stroke: '#5c3519', 'stroke-width': 2, opacity: 0.6 }));
    F.ic.sapin(200, 128, 34); F.ic.boule(150, 116, 8, C.rouge);
  }, options: [[1, 4], [1, 6], [1, 12], [5, 12], [1, 3]].map(([n, d]) => ({ k: n + '/' + d, frac: [n, d] })) };

  /* ---------- 8 · Les parallèles ---------- */
  E[8] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Les droites (d) et (d\') sont parallèles.', 'Combien mesure l\'angle x, en degrés ?']);
    const yA = 90, yB = 250, A = [100, yA], P = [214.3, 170], B = [147.2, yB];
    F.e('line', { x1: 40, y1: yA, x2: 440, y2: yA, stroke: C.bleu, 'stroke-width': 3 });
    F.e('line', { x1: 40, y1: yB, x2: 440, y2: yB, stroke: C.bleu, 'stroke-width': 3 });
    F.t(440, yA - 8, '(d)', { 'font-size': 15, fill: C.bleu, 'text-anchor': 'end' }); F.t(440, yB - 8, '(d\')', { 'font-size': 15, fill: C.bleu, 'text-anchor': 'end' });
    arc(F, A, 0, 35, 34, C.rouge); arc(F, B, -50, 0, 30, C.vert); arc(F, P, 130, 215, 26, C.or);
    F.e('path', { d: `M${A} L${P} L${B}`, fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    F.t(160, yA + 26, '35°', { 'font-size': 16, 'font-weight': 700, fill: C.rouge });
    F.t(200, yB - 12, '50°', { 'font-size': 16, 'font-weight': 700, fill: C.vert });
    F.t(176, 176, 'x', { 'font-size': 20, 'font-weight': 700, fill: '#a77a08' });
  } };

  /* ---------- 9 · La boîte de chocolats ---------- */
  E[9] = { type: 'nombre', h: 280, draw(F) {
    F.consigne(['Si je range mes chocolats par 2, par 3, par 4, par 5 ou par 6,', 'il en reste toujours exactement 1. J\'en ai plus de 1.', 'Combien ai-je de chocolats, au minimum ?']);
    F.ic.cadeau(220, 262, 170, C.rouge);
    F.t(220, 208, '?', { 'font-size': 54, 'font-weight': 700, fill: '#fff' });
    F.e('circle', { cx: 380, cy: 236, r: 17, fill: '#5c3519', stroke: '#3a200d', 'stroke-width': 2 });
    F.t(380, 200, 'il en reste 1', { 'font-size': 15, 'font-weight': 700, fill: C.rouge });
  } };

  /* ---------- 10 · L'atelier des lutins ---------- */
  E[10] = { type: 'nombre', h: 280, draw(F) {
    F.consigne(['3 lutins emballent 3 cadeaux en 3 minutes.', 'Combien de cadeaux 6 lutins emballent-ils en 6 minutes ?', '(ils travaillent tous à la même vitesse)']);
    [80, 140, 200].forEach((x, i) => F.ic.lutin(x, 150, 24, [C.rouge, C.vert, C.bleu][i]));
    [80, 140, 200].forEach((x, i) => F.ic.cadeau(x, 250, 36, [C.bleu, C.rouge, C.vert][i]));
    F.e('circle', { cx: 340, cy: 180, r: 62, fill: '#fff', stroke: C.ink, 'stroke-width': 4 });
    F.e('path', { d: 'M340 180 L340 128 A52 52 0 0 1 356.1 130.5 Z', fill: C.or, opacity: 0.5 });
    F.e('line', { x1: 340, y1: 180, x2: 340, y2: 132, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    F.t(340, 270, '3 min', { 'font-size': 18, 'font-weight': 700 });
  } };

  /* ---------- 11 · Le triangle dans le rectangle ---------- */
  E[11] = { type: 'nombre', h: 330, draw(F) {
    F.consigne(['Le rectangle mesure 12 cm sur 8 cm. P est un point', 'quelconque du côté du haut.', 'Quelle est l\'aire du triangle coloré, en cm² ?']);
    const x0 = 90, y0 = 100, k = 25, P = [x0 + 4.5 * k, y0];
    F.e('rect', { x: x0, y: y0, width: 12 * k, height: 8 * k, fill: '#fff', stroke: C.ink, 'stroke-width': 3 });
    F.e('path', { d: `M${P} L${x0} ${y0 + 8 * k} L${x0 + 12 * k} ${y0 + 8 * k} Z`, fill: C.rouge, 'fill-opacity': 0.35, stroke: C.rouge, 'stroke-width': 2.5 });
    F.e('circle', { cx: P[0], cy: P[1], r: 5, fill: C.ink }); F.t(P[0], P[1] - 8, 'P', { 'font-size': 17, 'font-weight': 700 });
    F.t(x0 + 6 * k, y0 + 8 * k + 20, '12 cm', { 'font-size': 15, 'font-weight': 700 });
    F.t(x0 + 12 * k + 26, y0 + 4 * k + 5, '8 cm', { 'font-size': 15, 'font-weight': 700 });
  } };

  /* ---------- 12 · Les trois pesées ---------- */
  E[12] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Combien pèsent ensemble une boule, un sapin', 'et une étoile, en kg ?']);
    const bo = (x, y) => F.ic.boule(x, y, 14, C.rouge), sa = (x, y) => F.ic.sapin(x, y + 22, 48), et = (x, y) => F.ic.etoile(x, y, 18);
    [[bo, sa, '10 kg'], [sa, et, '13 kg'], [bo, et, '9 kg']].forEach(([a, b, t], i) => {
      const y = 92 + i * 70;
      F.e('rect', { x: 100, y: y - 28, width: 280, height: 56, rx: 12, fill: '#f3f6fa', stroke: '#c5ccd8' });
      a(150, y); F.t(200, y + 9, '+', { 'font-size': 28, 'font-weight': 700 }); b(250, y);
      F.t(330, y + 9, '= ' + t, { 'font-size': 22, 'font-weight': 700, fill: C.bleu });
    });
  } };

  /* ---------- 13 · Pairs moins impairs ---------- */
  E[13] = { type: 'nombre', h: 250, draw(F) {
    F.consigne(['Calcule (sans tout additionner !) :']);
    F.e('rect', { x: 40, y: 70, width: 400, height: 140, rx: 14, fill: '#fff8e1', stroke: C.or, 'stroke-width': 3 });
    F.t(240, 120, '(2 + 4 + 6 + … + 98 + 100)', { 'font-size': 24, 'font-weight': 700, fill: C.vertF });
    F.t(240, 178, '− (1 + 3 + 5 + … + 97 + 99)', { 'font-size': 24, 'font-weight': 700, fill: C.rouge });
  } };

  /* ---------- 14 · Les rectangles de la tablette ---------- */
  E[14] = { type: 'nombre', h: 280, draw(F) {
    F.consigne(['Combien de rectangles (carrés compris) vois-tu', 'dans cette tablette de chocolat ?']);
    const x0 = 120, y0 = 84, s = 80;
    F.e('rect', { x: x0 - 6, y: y0 - 6, width: 3 * s + 12, height: 2 * s + 12, rx: 8, fill: '#3a200d' });
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      F.e('rect', { x: x0 + c * s + 3, y: y0 + r * s + 3, width: s - 6, height: s - 6, rx: 6, fill: '#6b3d1f', stroke: '#8a5a32', 'stroke-width': 3 });
    }
  } };

  /* ---------- 15 · La moyenne ---------- */
  E[15] = { type: 'nombre', h: 280, draw(F) {
    F.consigne(['Après 4 contrôles, Inès a 12 de moyenne.', 'Après le 5e contrôle, sa moyenne passe à 13.', 'Quelle note a-t-elle eue au 5e contrôle ?']);
    range(5).forEach((i) => {
      const x = 70 + i * 72;
      F.e('rect', { x, y: 110, width: 60, height: 74, rx: 6, fill: '#fff', stroke: i === 4 ? C.rouge : C.gris, 'stroke-width': 2.5 });
      F.t(x + 30, 130, 'n° ' + (i + 1), { 'font-size': 13, fill: C.gris });
      F.t(x + 30, 168, i === 4 ? '?' : '…', { 'font-size': 26, 'font-weight': 700, fill: i === 4 ? C.rouge : C.gris });
    });
    F.t(240, 236, 'moyenne : 12  →  13', { 'font-size': 20, 'font-weight': 700, fill: C.bleu });
  } };

  /* ---------- 16 · La ronde des lutins ---------- */
  E[16] = { type: 'nombre', h: 340, draw(F) {
    F.consigne(['Chaque lutin dit toujours la vérité, ou ment toujours.', 'Chacun dit : « Mes deux voisins mentent ! »', 'Combien de lutins, au maximum, disent la vérité ?']);
    const cx = 240, cy = 214, R = 92, col = [C.rouge, C.vert, C.bleu, C.or, '#7a5cc7'];
    F.e('circle', { cx, cy, r: R, fill: 'none', stroke: '#c5ccd8', 'stroke-width': 3, 'stroke-dasharray': '6 6' });
    range(5).forEach((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; F.ic.lutin(cx + R * Math.cos(a), cy + R * Math.sin(a) - 10, 22, col[i]); });
    bulle(F, 400, 78, ['Mes deux voisins', 'mentent !'], 130);
  } };

  /* ---------- 17 · Somme des chiffres ---------- */
  E[17] = { type: 'nombre', h: 250, draw(F) {
    F.consigne(['Combien y a-t-il de nombres de trois chiffres', 'dont la somme des chiffres est égale à 5 ?']);
    F.e('rect', { x: 120, y: 90, width: 240, height: 110, rx: 14, fill: '#fff', stroke: C.vert, 'stroke-width': 3 });
    F.t(240, 140, '104', { 'font-size': 40, 'font-weight': 700, fill: C.vertF });
    F.t(240, 182, '1 + 0 + 4 = 5 ✔', { 'font-size': 20, 'font-weight': 600 });
    F.ic.boule(96, 108, 12, C.rouge); F.ic.boule(384, 188, 12, C.bleu);
  } };

  /* ---------- 18 · L'étoile ---------- */
  E[18] = { type: 'nombre', h: 320, draw(F) {
    F.consigne(['Quelle est la somme des 5 angles colorés,', 'aux pointes de l\'étoile, en degrés ?']);
    const cx = 240, cy = 190, R = 120;
    const S = range(5).map((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    const ordre = [0, 2, 4, 1, 3];
    ordre.forEach((i, n) => {
      const V = S[i], a = S[ordre[(n + 4) % 5]], b = S[ordre[(n + 1) % 5]];
      const ang = (Q) => Math.atan2(Q[1] - V[1], Q[0] - V[0]) * 180 / Math.PI;
      let a0 = ang(a), a1 = ang(b); if (((a1 - a0) % 360 + 360) % 360 > 180) [a0, a1] = [a1, a0];
      if (a1 < a0) a1 += 360;
      arc(F, V, a0, a1, 30, [C.rouge, C.vert, C.bleu, C.or, '#7a5cc7'][n]);
    });
    F.e('path', { d: 'M' + ordre.map((i) => S[i].join(' ')).join(' L') + ' Z', fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  } };

  /* ---------- 19 · Le chiffre des unités ---------- */
  E[19] = { type: 'nombre', h: 250, draw(F) {
    F.consigne(['On multiplie 7 par lui-même : 7 × 7 × 7 × … × 7', '(le nombre 7 est écrit 2026 fois).', 'Quel est le chiffre des unités du résultat ?']);
    F.e('rect', { x: 60, y: 102, width: 360, height: 92, rx: 14, fill: '#fff', stroke: C.bleu, 'stroke-width': 3 });
    F.t(240, 160, '7 × 7 × 7 × … × 7 = …?', { 'font-size': 30, 'font-weight': 700, fill: C.bleu });
    F.t(240, 228, '2026 fois', { 'font-size': 16, fill: C.gris });
  } };

  /* ---------- 20 · Par 3 ou par 5 ---------- */
  E[20] = { type: 'nombre', h: 270, draw(F) {
    F.consigne(['Combien de nombres entiers de 1 à 100 sont divisibles', 'par 3 ou par 5 (ou par les deux) ?']);
    range(30).forEach((i) => {
      const n = i + 1, x = 60 + (i % 10) * 37, y = 90 + Math.floor(i / 10) * 44;
      const d3 = n % 3 === 0, d5 = n % 5 === 0;
      F.e('rect', { x, y, width: 32, height: 34, rx: 6, fill: d3 && d5 ? '#efe3fb' : d3 ? '#fbe3e1' : d5 ? '#e1f4e7' : '#fff', stroke: '#c5ccd8' });
      F.t(x + 16, y + 23, String(n), { 'font-size': 14, 'font-weight': 600 });
    });
    F.t(240, 240, '… jusqu\'à 100', { 'font-size': 16, fill: C.gris });
  } };

  /* ---------- 21 · Le gros cube peint ---------- */
  E[21] = { type: 'nombre', h: 330, draw(F) {
    F.consigne(['On peint en rouge toutes les faces de ce gros cube,', 'puis on le découpe en 64 petits cubes.', 'Combien de petits cubes ont exactement 1 face rouge ?']);
    const n = 4, s = 34, ox = 140, oy = 92, dx = 0.5 * s, dy = -0.5 * s;
    const quad = (pts, fill) => F.e('path', { d: 'M' + pts.map((p) => p.join(' ')).join(' L') + ' Z', fill, stroke: '#7a1d1b', 'stroke-width': 1.5 });
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = ox + i * s, y = oy + 60 + j * s;
      quad([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], '#e0605b');
      const tx = ox + i * s + j * dx, ty = oy + 60 + j * dy;
      quad([[tx, ty], [tx + s, ty], [tx + s + dx, ty + dy], [tx + dx, ty + dy]], '#f08a84');
      const rx = ox + n * s + i * dx, ry = oy + 60 + j * s + i * dy;
      quad([[rx, ry], [rx + dx, ry + dy], [rx + dx, ry + dy + s], [rx, ry + s]], '#b83a35');
    }
  } };

  /* ---------- 22 · Les boules premières ---------- */
  const NB22 = [1, 2, 9, 11, 15, 17, 21, 23, 27, 29, 31, 39, 41, 49, 51, 57, 59, 91];
  E[22] = { type: 'clic', h: 330, draw(F) {
    F.consigne(['Touche toutes les boules qui portent un nombre premier,', 'et seulement elles.']);
    F.e('path', { d: 'M30 70 Q240 110 450 70', fill: 'none', stroke: C.vertF, 'stroke-width': 4 });
    NB22.forEach((n, i) => {
      const x = 62 + (i % 6) * 71, y = 120 + Math.floor(i / 6) * 70;
      const g = F.e('g', {});
      F.e('rect', { x: x - 4, y: y - 32, width: 8, height: 6, fill: C.gris }, g);
      const b = F.e('circle', { cx: x, cy: y, r: 26, fill: '#fff', stroke: C.bleu, 'stroke-width': 3 }, g);
      const t = F.t(x, y + 7, String(n), { 'font-size': 20, 'font-weight': 700, fill: C.bleu }, g);
      F.clic('n' + n, g, { on: () => { b.setAttribute('fill', C.or); b.setAttribute('stroke', '#a77a08'); t.setAttribute('fill', '#fff'); },
        off: () => { b.setAttribute('fill', '#fff'); b.setAttribute('stroke', C.bleu); t.setAttribute('fill', C.bleu); } });
    });
  } };

  /* ---------- 23 · Les étiquettes menteuses ---------- */
  E[23] = { type: 'choix', h: 300, draw(F) {
    F.consigne(['Les trois étiquettes sont toutes fausses.', 'Dans la boîte « Mélange », on tire une étoile.', 'Que contient la boîte « Boules » ?']);
    [['Boules', 90], ['Étoiles', 240], ['Mélange', 390]].forEach(([nom, x], i) => {
      F.ic.cadeau(x, 260, 110, [C.rouge, C.vert, C.bleu][i]);
      F.e('rect', { x: x - 50, y: 186, width: 100, height: 30, rx: 6, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 });
      F.t(x, 207, nom, { 'font-size': 16, 'font-weight': 700 });
    });
    F.ic.etoile(440, 150, 16);
    F.e('path', { d: 'M418 172 Q404 168 398 176', fill: 'none', stroke: C.ink, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
  }, options: [{ k: 'boules', label: 'Des boules' }, { k: 'etoiles', label: 'Des étoiles' }, { k: 'melange', label: 'Un mélange' }] };

  /* ---------- 24 · Le triangle magique ---------- */
  E[24] = { type: 'nombre', h: 340, draw(F) {
    F.consigne(['Place les nombres de 1 à 6 dans les ronds (un par rond),', 'pour que les trois côtés aient la même somme.', 'Quelle est la plus grande somme possible ?']);
    const A = [240, 112], B = [100, 310], Cc = [380, 310];
    const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    F.e('path', { d: `M${A} L${B} L${Cc} Z`, fill: '#e1f4e7', stroke: C.vertF, 'stroke-width': 4, 'stroke-linejoin': 'round' });
    [A, B, Cc, mid(A, B), mid(B, Cc), mid(Cc, A)].forEach((P) => F.e('circle', { cx: P[0], cy: P[1], r: 24, fill: '#fff', stroke: C.rouge, 'stroke-width': 3 }));
  } };

  window.AventEnigmes5 = E;
})();

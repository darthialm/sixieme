/* =========================================================
   CALENDRIER DE L'AVENT — les 24 énigmes (figures seulement)
   Les réponses et les corrections ne sont PAS ici (le dépôt du site est public) :
   elles sont sur le serveur du suivi, dans private/avent.php. Changer une énigme = changer les deux.
   Fichier identique dans les sites de 6e et de 5e.

   Chaque énigme : { type: 'nombre' | 'choix' | 'clic', h (hauteur de la figure), draw(F), options? }
   F : petits outils de dessin SVG (voir avent.js) — F.e(tag, attrs, parent), F.t(x, y, texte, attrs),
       F.consigne([lignes]), F.clic(id, élément), F.ic.sapin(…)…
   ========================================================= */
(function () {
  'use strict';
  const C = { rouge: '#c8312f', vert: '#1f7a4d', vertF: '#145a36', or: '#e0aa1e', bleu: '#2f6fb5', ink: '#1d2230', givre: '#dbe9f4', bois: '#8a5a32', gris: '#9aa3b2' };
  const range = (n) => Array.from({ length: n }, (_, i) => i);

  /* faces d'un dé : positions des points dans un carré 0..1 */
  const PIPS = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]],
    5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] };

  const E = {};

  /* ---------- 1 · Les carrés du cadeau ---------- */
  E[1] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Combien de carrés vois-tu en tout ?']);
    const x0 = 165, y0 = 100, s = 50;
    F.e('rect', { x: x0, y: y0, width: 150, height: 150, fill: '#fbe3e1', stroke: C.rouge, 'stroke-width': 4, rx: 2 });
    for (const i of [1, 2]) {
      F.e('line', { x1: x0 + i * s, y1: y0, x2: x0 + i * s, y2: y0 + 150, stroke: C.rouge, 'stroke-width': 4 });
      F.e('line', { x1: x0, y1: y0 + i * s, x2: x0 + 150, y2: y0 + i * s, stroke: C.rouge, 'stroke-width': 4 });
    }
    F.e('ellipse', { cx: 222, cy: 76, rx: 20, ry: 11, fill: 'none', stroke: C.or, 'stroke-width': 5, transform: 'rotate(-20 222 76)' });
    F.e('ellipse', { cx: 258, cy: 76, rx: 20, ry: 11, fill: 'none', stroke: C.or, 'stroke-width': 5, transform: 'rotate(20 258 76)' });
    F.e('circle', { cx: 240, cy: 82, r: 6, fill: C.or });
  } };

  /* ---------- 2 · Les balances ---------- */
  function balance(F, cx, y, gauche, droite) {
    F.e('line', { x1: cx, y1: y, x2: cx, y2: y + 75, stroke: C.bois, 'stroke-width': 5 });
    F.e('path', { d: `M${cx - 28} ${y + 85} L${cx} ${y + 70} L${cx + 28} ${y + 85} Z`, fill: C.bois });
    F.e('line', { x1: cx - 90, y1: y, x2: cx + 90, y2: y, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    F.e('circle', { cx, cy: y, r: 5, fill: C.or });
    for (const [px, items] of [[cx - 80, gauche], [cx + 80, droite]]) {
      F.e('line', { x1: px, y1: y, x2: px - 34, y2: y + 50, stroke: C.gris, 'stroke-width': 1.5 });
      F.e('line', { x1: px, y1: y, x2: px + 34, y2: y + 50, stroke: C.gris, 'stroke-width': 1.5 });
      F.e('path', { d: `M${px - 40} ${y + 50} Q${px} ${y + 66} ${px + 40} ${y + 50} Z`, fill: '#c9d3e0', stroke: C.ink, 'stroke-width': 1.5 });
      const w = items.length * 26;
      items.forEach((it, i) => it(px - w / 2 + 13 + i * 26, y + 49));
    }
  }
  E[2] = { type: 'nombre', h: 330, draw(F) {
    F.consigne(['Combien de boules faut-il pour équilibrer le sapin ?']);
    const sap = (x, b) => F.ic.sapin(x, b, 38), et = (x, b) => F.ic.etoile(x, b - 14, 13), bo = (x, b) => F.ic.boule(x, b - 10, 10, C.rouge);
    balance(F, 125, 85, [sap], [et, et]);
    balance(F, 355, 85, [et], [bo, bo, bo]);
    balance(F, 240, 215, [sap], [(x, b) => F.t(x, b - 8, '?', { 'font-size': 30, 'font-weight': 700, fill: C.rouge })]);
  } };

  /* ---------- 3 · Symétrie ---------- */
  E[3] = { type: 'clic', h: 300, draw(F) {
    F.consigne(['Touche les cases à colorier pour que la droite rouge', 'soit un axe de symétrie de la figure.']);
    const s = 34, x0 = 104, y0 = 76;
    const gauche = ['3,0', '2,1', '3,1', '1,2', '3,2', '0,3', '1,3', '2,3', '3,3', '3,4', '2,5', '3,5'];
    for (const r of range(6)) for (const c of range(8)) {
      const on = gauche.includes(c + ',' + r);
      const rect = F.e('rect', { x: x0 + c * s, y: y0 + r * s, width: s, height: s, fill: on ? C.vert : '#ffffff', stroke: '#c5ccd8', 'stroke-width': 1 });
      if (c >= 4) F.clic(`c${c}r${r}`, rect, { on: { fill: C.vert }, off: { fill: '#ffffff' } });
    }
    F.e('line', { x1: x0 + 4 * s, y1: y0 - 12, x2: x0 + 4 * s, y2: y0 + 6 * s + 12, stroke: C.rouge, 'stroke-width': 4, 'pointer-events': 'none' });
  } };

  /* ---------- 4 · Le calendrier ---------- */
  function feuille(F, x, y, num, jour) {
    F.e('rect', { x, y, width: 120, height: 140, rx: 10, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
    F.e('path', { d: `M${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} H${x + 110} Q${x + 120} ${y} ${x + 120} ${y + 10} V${y + 32} H${x} Z`, fill: C.rouge });
    F.t(x + 60, y + 23, 'DÉCEMBRE', { 'font-size': 14, fill: '#fff', 'font-weight': 700 });
    F.t(x + 60, y + 92, num, { 'font-size': 52, 'font-weight': 700 });
    F.t(x + 60, y + 126, jour, { 'font-size': 18, fill: jour === '?' ? C.rouge : C.ink, 'font-weight': 700 });
  }
  E[4] = { type: 'choix', h: 260, draw(F) {
    F.consigne(['Le 1er décembre 2026 est un mardi.', 'Quel jour de la semaine sera le 25 décembre ?']);
    feuille(F, 70, 90, '1', 'mardi');
    F.t(240, 170, '…', { 'font-size': 40, fill: C.gris });
    feuille(F, 290, 90, '25', '?');
    F.ic.cadeau(395, 222, 30, C.vert);
  }, options: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((j) => ({ k: j.slice(0, 3), label: j })) };

  /* ---------- 5 · Les allumettes ---------- */
  function allumette(F, x1, y1, x2, y2) {
    F.e('line', { x1, y1, x2, y2, stroke: '#e3b878', 'stroke-width': 5, 'stroke-linecap': 'round' });
    F.e('circle', { cx: x2, cy: y2, r: 4.2, fill: C.rouge });
  }
  E[5] = { type: 'nombre', h: 330, draw(F) {
    F.consigne(['1 carré : 4 allumettes. 2 carrés : 7 allumettes…', 'Combien d\'allumettes pour une rangée de 10 carrés ?']);
    const s = 40, x0 = 70;
    [[1, 85, '4'], [2, 155, '7'], [3, 225, '10']].forEach(([n, y, lab]) => {
      for (let i = 0; i < n; i++) { allumette(F, x0 + i * s + 4, y, x0 + (i + 1) * s - 4, y); allumette(F, x0 + i * s + 4, y + s, x0 + (i + 1) * s - 4, y + s); }
      for (let i = 0; i <= n; i++) allumette(F, x0 + i * s, y + s - 4, x0 + i * s, y + 4);
      F.t(300, y + 27, lab + ' allumettes', { 'font-size': 18, 'text-anchor': 'start' });
      F.t(260, y + 27, '→', { 'font-size': 20, fill: C.gris });
    });
    F.t(70, 305, '10 carrés en rangée', { 'font-size': 18, 'text-anchor': 'start' });
    F.t(260, 305, '→', { 'font-size': 20, fill: C.gris });
    F.t(300, 305, '? allumettes', { 'font-size': 18, 'text-anchor': 'start', fill: C.rouge, 'font-weight': 700 });
  } };

  /* ---------- 6 · La guirlande ---------- */
  E[6] = { type: 'nombre', h: 250, draw(F) {
    F.consigne(['La guirlande continue toujours de la même façon.', 'Combien de boules dorées parmi les 50 premières ?']);
    const motif = [C.rouge, C.rouge, C.vert, C.or, C.or, C.bleu];
    const y = (i) => 140 + 14 * Math.sin(i / 2.2);
    let d = 'M20 ' + y(-1);
    for (let i = 0; i < 18; i++) d += ` L${40 + i * 21} ${y(i) - 10}`;
    d += ` L430 ${y(18) - 10}`;
    F.e('path', { d, fill: 'none', stroke: C.vertF, 'stroke-width': 2.5 });
    for (let i = 0; i < 18; i++) {
      F.e('rect', { x: 37 + i * 21, y: y(i) - 13, width: 6, height: 4, fill: C.gris });
      F.ic.boule(40 + i * 21, y(i), 9, motif[i % 6]);
      if ([0, 5, 11, 17].includes(i)) F.t(40 + i * 21, y(i) + 30, String(i + 1), { 'font-size': 13, fill: C.gris });
    }
    F.t(452, 146, '…', { 'font-size': 28, fill: C.gris });
    F.t(240, 222, 'Les boules dorées :', { 'font-size': 15, fill: C.gris, 'text-anchor': 'end' });
    F.ic.boule(262, 217, 9, C.or);
  } };

  /* ---------- 7 · Le chiffre 1 ---------- */
  E[7] = { type: 'nombre', h: 230, draw(F) {
    F.consigne(['On écrit tous les nombres de 1 à 100.', 'Combien de fois écrit-on le chiffre 1 ?']);
    const tuiles = ['1', '2', '3', '…', '10', '11', '12', '…', '99', '100'];
    tuiles.forEach((t, i) => {
      const x = 22 + i * 44;
      if (t === '…') { F.t(x + 19, 150, '…', { 'font-size': 26, fill: C.gris }); return; }
      F.e('rect', { x, y: 110, width: 38, height: 52, rx: 6, fill: i % 2 ? '#e6f1ea' : '#fbe9e7', stroke: i % 2 ? C.vert : C.rouge, 'stroke-width': 2 });
      F.t(x + 19, 144, t, { 'font-size': t.length > 2 ? 15 : 19, 'font-weight': 700 });
    });
  } };

  /* ---------- 8 · La fraction coloriée ---------- */
  E[8] = { type: 'choix', h: 300, draw(F) {
    F.consigne(['Quelle fraction du grand carré est coloriée ?']);
    const x = 140, y = 70, c = '#3a8f62';
    F.e('rect', { x, y, width: 100, height: 100, fill: c });
    F.e('path', { d: `M${x + 100} ${y} H${x + 200} V${y + 100} Z`, fill: c });
    F.e('rect', { x: x + 50, y: y + 100, width: 50, height: 50, fill: c });
    F.e('rect', { x, y, width: 200, height: 200, fill: 'none', stroke: C.ink, 'stroke-width': 3 });
    F.e('line', { x1: x + 100, y1: y, x2: x + 100, y2: y + 200, stroke: C.ink, 'stroke-width': 2 });
    F.e('line', { x1: x, y1: y + 100, x2: x + 200, y2: y + 100, stroke: C.ink, 'stroke-width': 2 });
    F.e('line', { x1: x + 100, y1: y, x2: x + 200, y2: y + 100, stroke: C.ink, 'stroke-width': 2 });
    F.e('line', { x1: x + 50, y1: y + 100, x2: x + 50, y2: y + 200, stroke: C.ink, 'stroke-width': 1.5 });
    F.e('line', { x1: x, y1: y + 150, x2: x + 100, y2: y + 150, stroke: C.ink, 'stroke-width': 1.5 });
  }, options: ['3/8', '7/16', '1/2', '3/16', '7/12'].map((f) => ({ k: f, frac: f.split('/') })) };

  /* ---------- 9 · La pyramide de cadeaux ---------- */
  E[9] = { type: 'nombre', h: 320, draw(F) {
    F.consigne(['Chaque brique = la somme des deux briques juste en dessous.', 'Quel nombre se cache sous ★ ?']);
    const w = 76, h = 40, base = 270;
    const val = [['3', '★', '5', '2'], ['', '', ''], ['', ''], ['32']];
    val.forEach((row, k) => row.forEach((v, i) => {
      const x = 240 - (row.length * w) / 2 + i * w, y = base - k * h;
      F.e('rect', { x: x + 2, y: y + 2, width: w - 4, height: h - 4, rx: 5, fill: (i + k) % 2 ? '#fbe3e1' : '#e1f0e6', stroke: (i + k) % 2 ? C.rouge : C.vert, 'stroke-width': 2 });
      if (v) F.t(x + w / 2, y + 28, v, { 'font-size': 20, 'font-weight': 700, fill: v === '★' ? C.or : C.ink });
    }));
  } };

  /* ---------- 10 · Les dés empilés ---------- */
  function pips(F, n, m) {
    /* m = [ux, uy, vx, vy, x, y] : la face est le parallélogramme d'origine (x, y) et de côtés u et v */
    const lu = Math.hypot(m[0], m[1]), lv = Math.hypot(m[2], m[3]);
    PIPS[n].forEach(([u, v]) => F.e('ellipse', { cx: m[0] * u + m[2] * v + m[4], cy: m[1] * u + m[3] * v + m[5], rx: Math.max(2.2, 0.085 * lu), ry: Math.max(2.2, 0.085 * lv), fill: C.ink }));
  }
  E[10] = { type: 'nombre', h: 340, draw(F) {
    F.consigne(['Sur un dé, 1 et 6, 2 et 5, 3 et 4 sont sur des faces opposées.', 'Total des points des 5 faces cachées (entre les dés et sur la table) ?']);
    F.e('line', { x1: 120, y1: 320, x2: 390, y2: 320, stroke: C.bois, 'stroke-width': 4 });
    const x = 215, s = 70, dés = [[250, 6, 4], [180, 1, 2], [110, 3, 1]]; // [haut de la face avant, face avant, face de côté]
    dés.forEach(([y, av, cote]) => {
      F.e('path', { d: `M${x + s} ${y} L${x + s + 25} ${y - 20} V${y + s - 20} L${x + s} ${y + s} Z`, fill: '#e9edf3', stroke: C.ink, 'stroke-width': 2 });
      pips(F, cote, [25, -20, 0, 70, x + s, y]);
      F.e('rect', { x, y, width: s, height: s, fill: '#fff', stroke: C.ink, 'stroke-width': 2, rx: 3 });
      pips(F, av, [s, 0, 0, s, x, y]);
    });
    F.e('path', { d: `M${x} 110 L${x + s} 110 L${x + s + 25} 90 L${x + 25} 90 Z`, fill: '#f6f8fb', stroke: C.ink, 'stroke-width': 2 });
    pips(F, 5, [s, 0, 25, -20, x, 110]);
    [180, 250, 320].forEach((y) => {
      F.e('path', { d: `M150 ${y} H${x - 8} M${x - 16} ${y - 6} L${x - 6} ${y} L${x - 16} ${y + 6}`, fill: 'none', stroke: '#e07a10', 'stroke-width': 3, 'stroke-linecap': 'round' });
    });
    F.t(112, 240, 'cachées', { 'font-size': 15, fill: '#c0640a', 'font-weight': 700 });
    F.t(112, 258, '(2 + 2 + 1)', { 'font-size': 13, fill: '#c0640a' });
  } };

  /* ---------- 11 · Pliage et trou ---------- */
  function trous(F, list, g, x0, y0, u) {
    F.e('rect', { x: x0, y: y0, width: 4 * u, height: 4 * u, fill: '#fffdf4', stroke: C.ink, 'stroke-width': 2 }, g);
    for (const i of [1, 2, 3]) {
      F.e('line', { x1: x0 + i * u, y1: y0, x2: x0 + i * u, y2: y0 + 4 * u, stroke: '#e4e7ee', 'stroke-width': 1 }, g);
      F.e('line', { x1: x0, y1: y0 + i * u, x2: x0 + 4 * u, y2: y0 + i * u, stroke: '#e4e7ee', 'stroke-width': 1 }, g);
    }
    list.forEach(([a, b]) => F.e('circle', { cx: x0 + a * u, cy: y0 + b * u, r: u * 0.28, fill: C.ink }, g));
  }
  E[11] = { type: 'choix', h: 230, draw(F) {
    F.consigne(['On plie la feuille deux fois, on fait un trou, puis on déplie.', 'Que voit-on ?']);
    const bleu = { stroke: C.bleu, 'stroke-width': 4 };
    // 1 : la feuille, pli vertical, la moitié gauche passe sur la droite
    F.e('rect', { x: 30, y: 80, width: 100, height: 100, fill: '#fffdf4', stroke: C.ink, 'stroke-width': 2 });
    F.e('line', { x1: 80, y1: 80, x2: 80, y2: 180, stroke: C.bleu, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
    F.e('path', { d: 'M52 128 Q80 98 108 128', fill: 'none', stroke: C.rouge, 'stroke-width': 3 });
    F.e('path', { d: 'M100 124 L109 130 L111 119', fill: 'none', stroke: C.rouge, 'stroke-width': 3 });
    F.t(155, 136, '→', { 'font-size': 24, fill: C.gris });
    // 2 : la moitié droite (pli à gauche), pli horizontal, le haut passe en bas
    F.e('rect', { x: 180, y: 80, width: 50, height: 100, fill: '#fffdf4', stroke: C.ink, 'stroke-width': 2 });
    F.e('line', Object.assign({ x1: 180, y1: 80, x2: 180, y2: 180 }, bleu));
    F.e('line', { x1: 180, y1: 130, x2: 230, y2: 130, stroke: C.bleu, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
    F.e('path', { d: 'M205 98 Q236 130 205 162', fill: 'none', stroke: C.rouge, 'stroke-width': 3 });
    F.e('path', { d: 'M198 157 L206 163 L212 154', fill: 'none', stroke: C.rouge, 'stroke-width': 3 });
    F.t(258, 136, '→', { 'font-size': 24, fill: C.gris });
    // 3 : le petit carré (plis à gauche et en haut), le trou
    F.e('rect', { x: 285, y: 130, width: 50, height: 50, fill: '#fffdf4', stroke: C.ink, 'stroke-width': 2 });
    F.e('line', Object.assign({ x1: 285, y1: 130, x2: 285, y2: 180 }, bleu));
    F.e('line', Object.assign({ x1: 285, y1: 130, x2: 335, y2: 130 }, bleu));
    F.e('circle', { cx: 297.5, cy: 167.5, r: 6, fill: C.ink });
    F.t(362, 160, '→', { 'font-size': 24, fill: C.gris });
    F.t(410, 166, '?', { 'font-size': 44, 'font-weight': 700, fill: C.rouge });
    F.e('line', Object.assign({ x1: 150, y1: 212, x2: 175, y2: 212 }, bleu));
    F.t(182, 217, '= un pli', { 'font-size': 14, 'text-anchor': 'start', fill: C.bleu });
  }, options: [
    { k: 'A', trous: [[1.5, 1.5], [2.5, 1.5], [1.5, 2.5], [2.5, 2.5]] },
    { k: 'B', trous: [[0.5, 0.5], [3.5, 0.5], [0.5, 3.5], [3.5, 3.5]] },
    { k: 'C', trous: [[1.5, 0.5], [2.5, 0.5], [1.5, 3.5], [2.5, 3.5]] },
    { k: 'D', trous: [[0.5, 1.5], [0.5, 2.5], [3.5, 1.5], [3.5, 2.5]] },
    { k: 'E', trous: [[1.5, 3.5], [2.5, 3.5]] },
  ], optDraw(F, o, g) { trous(F, o.trous, g, 4, 4, 18); }, optBox: 80 };

  /* ---------- cases d'une figure sur quadrillage : contour ---------- */
  function contour(F, cells, x0, y0, s, attrs) {
    const set = new Set(cells.map((c) => c.join(',')));
    let d = '';
    cells.forEach(([c, r]) => {
      const x = x0 + c * s, y = y0 + r * s;
      if (!set.has(`${c},${r - 1}`)) d += `M${x} ${y}H${x + s}`;
      if (!set.has(`${c},${r + 1}`)) d += `M${x} ${y + s}H${x + s}`;
      if (!set.has(`${c - 1},${r}`)) d += `M${x} ${y}V${y + s}`;
      if (!set.has(`${c + 1},${r}`)) d += `M${x + s} ${y}V${y + s}`;
    });
    F.e('path', Object.assign({ d, fill: 'none', stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'square' }, attrs || {}));
  }
  function quadrillage(F, x0, y0, s, nc, nr) {
    for (let i = 0; i <= nc; i++) F.e('line', { x1: x0 + i * s, y1: y0, x2: x0 + i * s, y2: y0 + nr * s, stroke: '#d5dbe5', 'stroke-width': 1 });
    for (let j = 0; j <= nr; j++) F.e('line', { x1: x0, y1: y0 + j * s, x2: x0 + nc * s, y2: y0 + j * s, stroke: '#d5dbe5', 'stroke-width': 1 });
  }

  /* ---------- 12 · Le périmètre piège ---------- */
  E[12] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Quel est le périmètre de la figure ?', '(le côté d\'un carreau mesure 1)']);
    const s = 36, x0 = 114, y0 = 78;
    quadrillage(F, x0, y0, s, 7, 6);
    const cells = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [3, 2], [0, 3], [1, 3], [3, 3], [4, 3]].map(([c, r]) => [c + 1, r + 1]);
    cells.forEach(([c, r]) => F.e('rect', { x: x0 + c * s, y: y0 + r * s, width: s, height: s, fill: '#cfe7d8' }));
    quadrillage(F, x0 + s, y0 + s, s, 5, 4);
    contour(F, cells, x0, y0, s);
  } };

  /* ---------- 13 · L'aire du sapin ---------- */
  E[13] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Quelle est l\'aire du sapin, en carreaux ?']);
    const s = 30, x0 = 90, y0 = 58;
    quadrillage(F, x0, y0, s, 10, 7);
    const P = [[0, 4], [4, 0], [8, 4], [5, 4], [5, 6], [3, 6], [3, 4]].map(([a, b]) => [x0 + (a + 1) * s, y0 + (b + 0.0) * s]);
    F.e('path', { d: `M${P[3][0]} ${P[3][1]} H${P[4][0]} V${P[4][1]} H${P[5][0]} V${P[6][1]} Z`, fill: '#b07a4a', 'fill-opacity': 0.75 });
    F.e('path', { d: `M${P[0][0]} ${P[0][1]} L${P[1][0]} ${P[1][1]} L${P[2][0]} ${P[2][1]} Z`, fill: C.vert, 'fill-opacity': 0.7 });
    quadrillage(F, x0, y0, s, 10, 7);
    F.e('path', { d: 'M' + P.map((p) => p.join(' ')).join(' L') + ' Z', fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  } };

  /* ---------- 14 · Les secondes de décembre ---------- */
  E[14] = { type: 'choix', h: 220, draw(F) {
    F.consigne(['Combien de secondes dure le mois de décembre ?']);
    feuille(F, 110, 62, '31', 'jours');
    F.e('circle', { cx: 330, cy: 132, r: 62, fill: '#fff', stroke: C.ink, 'stroke-width': 4 });
    range(12).forEach((i) => { const a = i * Math.PI / 6; F.e('line', { x1: 330 + 52 * Math.sin(a), y1: 132 - 52 * Math.cos(a), x2: 330 + 58 * Math.sin(a), y2: 132 - 58 * Math.cos(a), stroke: C.ink, 'stroke-width': 3 }); });
    F.e('line', { x1: 330, y1: 132, x2: 330, y2: 84, stroke: C.rouge, 'stroke-width': 2 });
    F.e('line', { x1: 330, y1: 132, x2: 364, y2: 132, stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' });
    F.e('circle', { cx: 330, cy: 132, r: 5, fill: C.ink });
  }, options: ['744', '31 000', '44 640', '2 678 400', '267 840 000'].map((n) => ({ k: n.replace(/\s/g, ''), label: n })) };

  /* ---------- 15 · Les chemins du lutin ---------- */
  E[15] = { type: 'nombre', h: 320, draw(F) {
    F.consigne(['Le lutin va de A à B, toujours vers la droite ou vers le haut.', 'La rue barrée est fermée. Combien de chemins différents ?']);
    const s = 80, x0 = 80, yb = 270, X = (i) => x0 + i * s, Y = (j) => yb - j * s;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
      F.e('rect', { x: X(i) + 10, y: Y(j + 1) + 10, width: s - 20, height: s - 20, rx: 6, fill: '#eef3f8' });
      F.ic.maison(X(i) + s / 2, Y(j) - 18, 26);
    }
    for (let j = 0; j <= 2; j++) F.e('line', { x1: X(0), y1: Y(j), x2: X(4), y2: Y(j), stroke: '#7d8796', 'stroke-width': 7, 'stroke-linecap': 'round' });
    for (let i = 0; i <= 4; i++) F.e('line', { x1: X(i), y1: Y(0), x2: X(i), y2: Y(2), stroke: '#7d8796', 'stroke-width': 7, 'stroke-linecap': 'round' });
    // la rue fermée : de (1,1) à (2,1)
    F.e('rect', { x: X(1) + 22, y: Y(1) - 9, width: s - 44, height: 18, rx: 3, fill: '#fff', stroke: C.rouge, 'stroke-width': 2 });
    for (let k = 0; k < 3; k++) F.e('rect', { x: X(1) + 26 + k * 12, y: Y(1) - 9, width: 6, height: 18, fill: C.rouge });
    F.e('circle', { cx: X(0), cy: Y(0), r: 15, fill: C.vert }); F.t(X(0), Y(0) + 6, 'A', { 'font-size': 17, fill: '#fff', 'font-weight': 700 });
    F.e('circle', { cx: X(4), cy: Y(2), r: 15, fill: C.rouge }); F.t(X(4), Y(2) + 6, 'B', { 'font-size': 17, fill: '#fff', 'font-weight': 700 });
  } };

  /* ---------- 16 · Les poignées de main ---------- */
  E[16] = { type: 'nombre', h: 340, draw(F) {
    F.consigne(['6 lutins. Chacun serre la main de chaque autre lutin, une seule fois.', 'Combien de poignées de main en tout ?']);
    F.t(240, 330, '(touche deux lutins pour tracer un trait, si ça t\'aide)', { 'font-size': 13, fill: C.gris });
    const pts = range(6).map((i) => [240 + 115 * Math.cos(-Math.PI / 2 + i * Math.PI / 3), 185 + 95 * Math.sin(-Math.PI / 2 + i * Math.PI / 3)]);
    const traits = F.e('g', {}), lutins = F.e('g', {});
    const couleurs = [C.rouge, C.vert, C.bleu, C.or, '#8e44ad', '#d35400'];
    let choisi = null; const deja = new Map();
    pts.forEach(([x, y], i) => {
      const g = F.e('g', { style: 'cursor:pointer' }, lutins);
      const halo = F.e('circle', { cx: x, cy: y, r: 27, fill: 'transparent', stroke: 'transparent', 'stroke-width': 3 }, g);
      F.ic.lutin(x, y, 22, couleurs[i], g);
      g.addEventListener('click', () => {
        if (choisi === null) { choisi = i; halo.setAttribute('stroke', C.or); return; }
        const a = Math.min(choisi, i), b = Math.max(choisi, i);
        F.$$('circle[stroke="' + C.or + '"]', lutins).forEach((c) => c.setAttribute('stroke', 'transparent'));
        choisi = null;
        if (a === b) return;
        const k = a + '-' + b;
        if (deja.has(k)) { deja.get(k).remove(); deja.delete(k); return; }
        deja.set(k, F.e('line', { x1: pts[a][0], y1: pts[a][1], x2: pts[b][0], y2: pts[b][1], stroke: '#e07a10', 'stroke-width': 3, 'stroke-linecap': 'round' }, traits));
      });
    });
  } };

  /* ---------- 17 · Les engrenages ---------- */
  function roue(F, cx, cy, r, couleur, label) {
    const n = Math.round(r / 4.2), pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a0 = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r - 4 : r + 5, da = Math.PI / (n * 2) * 0.45;
      pts.push([cx + rr * Math.cos(a0 - da), cy + rr * Math.sin(a0 - da)], [cx + rr * Math.cos(a0 + da), cy + rr * Math.sin(a0 + da)]);
    }
    F.e('path', { d: 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z', fill: couleur, stroke: C.ink, 'stroke-width': 1.5 });
    F.e('circle', { cx, cy, r: r * 0.55, fill: '#fff', 'fill-opacity': 0.85 });
    F.t(cx, cy + 7, label, { 'font-size': label === '★' ? 24 : 20, 'font-weight': 700, fill: label === '★' ? C.or : C.ink });
  }
  E[17] = { type: 'choix', h: 300, draw(F) {
    F.consigne(['Les roues dentées qui se touchent s\'entraînent.', 'La roue 1 tourne dans le sens de la flèche. Et la roue ★ ?']);
    const G = [[90, 210, 40, '#c9d3e0', '1'], [154.95, 172.5, 35, '#f1c9c5', '2'], [224.95, 172.5, 35, '#cfe7d8', '3'], [189.95, 233.1, 35, '#f6e2a8', '4'], [295.4, 146.9, 40, '#c9d9f0', '★']];
    G.forEach(([x, y, r, c, l]) => roue(F, x, y, r, c, l));
    F.e('path', { d: 'M62 160 A58 58 0 0 1 128 166', fill: 'none', stroke: C.rouge, 'stroke-width': 4 });
    F.e('path', { d: 'M118 158 L130 167 L118 175', fill: 'none', stroke: C.rouge, 'stroke-width': 4, 'stroke-linejoin': 'round' });
  }, options: [{ k: 'horaire', label: '↻ comme les aiguilles d\'une montre' }, { k: 'anti', label: '↺ dans l\'autre sens' }, { k: 'bloque', label: '✋ elle ne peut pas tourner' }] };

  /* ---------- 18 · Les dominos ---------- */
  E[18] = { type: 'nombre', h: 330, draw(F) {
    F.consigne(['Un domino couvre 2 cases voisines (pas en diagonale).', 'Combien de dominos au maximum, sans qu’ils se chevauchent ?']);
    F.t(240, 322, '(touche deux cases voisines pour poser un domino, touche-le pour l\'enlever)', { 'font-size': 12.5, fill: C.gris });
    const s = 56, x0 = 128, y0 = 82, trou = (c, r) => (c === 0 && r === 0) || (c === 3 && r === 3);
    const pris = new Map(); const couche = F.e('g', {}); const dom = F.e('g', {});
    let sel = null;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      if (trou(c, r)) { F.e('rect', { x: x0 + c * s + 4, y: y0 + r * s + 4, width: s - 8, height: s - 8, fill: 'none', stroke: '#c5ccd8', 'stroke-dasharray': '4 4' }, couche); continue; }
      const rect = F.e('rect', { x: x0 + c * s, y: y0 + r * s, width: s, height: s, fill: '#f3ecdf', stroke: '#8a7a62', 'stroke-width': 1.5, style: 'cursor:pointer' }, couche);
      rect.addEventListener('click', () => {
        const k = c + ',' + r;
        if (pris.has(k)) return;
        if (!sel) { sel = { c, r, rect }; rect.setAttribute('fill', '#ffe38a'); return; }
        sel.rect.setAttribute('fill', '#f3ecdf');
        const voisin = Math.abs(sel.c - c) + Math.abs(sel.r - r) === 1, a = sel; sel = null;
        if (!voisin) return;
        const xa = x0 + Math.min(a.c, c) * s, ya = y0 + Math.min(a.r, r) * s, w = (Math.abs(a.c - c) + 1) * s, h = (Math.abs(a.r - r) + 1) * s;
        const g = F.e('g', { style: 'cursor:pointer' }, dom);
        F.e('rect', { x: xa + 5, y: ya + 5, width: w - 10, height: h - 10, rx: 9, fill: '#fff', stroke: C.ink, 'stroke-width': 2.5 }, g);
        F.e('line', w > h ? { x1: xa + w / 2, y1: ya + 12, x2: xa + w / 2, y2: ya + h - 12, stroke: C.ink, 'stroke-width': 1.5 } : { x1: xa + 12, y1: ya + h / 2, x2: xa + w - 12, y2: ya + h / 2, stroke: C.ink, 'stroke-width': 1.5 }, g);
        const ks = [a.c + ',' + a.r, k]; ks.forEach((x) => pris.set(x, g));
        g.addEventListener('click', () => { ks.forEach((x) => pris.delete(x)); g.remove(); });
      });
    }
  } };

  /* ---------- 19 · Chocolat et pain d'épices ---------- */
  E[19] = { type: 'nombre', h: 320, draw(F) {
    F.consigne(['Classe de 24 élèves : 15 aiment le chocolat, 12 le pain d’épices,', 'et 4 n’aiment aucun des deux. Combien aiment les deux ?']);
    F.e('rect', { x: 40, y: 64, width: 400, height: 240, rx: 14, fill: '#fbfaf6', stroke: C.ink, 'stroke-width': 2 });
    F.t(60, 88, '24 élèves', { 'font-size': 16, 'text-anchor': 'start', 'font-weight': 700 });
    F.e('circle', { cx: 195, cy: 190, r: 92, fill: '#8b5a2b', 'fill-opacity': 0.18, stroke: '#6b4420', 'stroke-width': 3 });
    F.e('circle', { cx: 290, cy: 190, r: 92, fill: '#d08a3a', 'fill-opacity': 0.18, stroke: '#a2621f', 'stroke-width': 3 });
    // tablette de chocolat + 15
    F.e('rect', { x: 66, y: 104, width: 34, height: 24, rx: 3, fill: '#6b4420' });
    F.e('path', { d: 'M77 104 V128 M89 104 V128 M66 116 H100', stroke: '#8b5a2b', 'stroke-width': 1.5 });
    F.t(83, 150, '15', { 'font-size': 20, 'font-weight': 700, fill: '#6b4420' });
    // bonhomme de pain d'épices + 12
    F.ic.painEpices(398, 116, 1, F.svg);
    F.t(398, 162, '12', { 'font-size': 20, 'font-weight': 700, fill: '#a2621f' });
    F.t(242, 199, '?', { 'font-size': 34, 'font-weight': 700, fill: C.rouge });
    F.t(410, 270, '4', { 'font-size': 22, 'font-weight': 700 });
    F.t(410, 288, 'aucun', { 'font-size': 12, fill: C.gris });
  } };

  /* ---------- 20 · La grille de Noël ---------- */
  const SYMB = ['sapin', 'etoile', 'cadeau', 'cloche'];
  function symbole(F, k, x, y, t, g) {
    if (k === 'sapin') F.ic.sapin(x, y + t * 0.42, t * 0.85, g);
    if (k === 'etoile') F.ic.etoile(x, y, t * 0.36, g);
    if (k === 'cadeau') F.ic.cadeau(x, y + t * 0.32, t * 0.62, C.rouge, g);
    if (k === 'cloche') F.ic.cloche(x, y, t * 0.6, g);
  }
  E[20] = { type: 'choix', h: 330, draw(F) {
    F.consigne(['Chaque ligne et chaque colonne a les 4 dessins, une fois chacun.', 'Quel dessin va dans la case ★ ?']);
    const s = 58, x0 = 124, y0 = 82;
    const donnes = { '0,0': 'sapin', '3,0': 'cloche', '2,1': 'sapin', '1,2': 'cloche', '0,3': 'cadeau' };
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const etoile = c === 1 && r === 1;
      F.e('rect', { x: x0 + c * s, y: y0 + r * s, width: s, height: s, fill: etoile ? '#fff4c2' : '#fff', stroke: C.ink, 'stroke-width': 2 });
      const k = donnes[c + ',' + r];
      if (k) symbole(F, k, x0 + c * s + s / 2, y0 + r * s + s / 2, s);
      if (etoile) F.t(x0 + c * s + s / 2, y0 + r * s + s / 2 + 12, '★', { 'font-size': 34, fill: C.or });
    }
  }, options: SYMB.map((k) => ({ k, label: { sapin: 'sapin', etoile: 'étoile', cadeau: 'cadeau', cloche: 'cloche' }[k] })),
  optDraw(F, o, g) { symbole(F, o.k, 40, 40, 64, g); }, optBox: 80 };

  /* ---------- 21 · La pyramide de cubes ---------- */
  E[21] = { type: 'nombre', h: 300, draw(F) {
    F.consigne(['Cette pyramide est pleine : il n\'y a aucun trou à l\'intérieur.', 'Combien de cubes faut-il pour la construire ?']);
    const s = 36, ox = 240, oy = 162;
    const P = (x, y, z) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
    const cubes = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) cubes.push([x, y, 0]);
    for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) cubes.push([x + 0.5, y + 0.5, 1]);
    cubes.push([1, 1, 2]);
    cubes.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    const poly = (pts, fill) => F.e('path', { d: 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z', fill, stroke: C.ink, 'stroke-width': 1.6, 'stroke-linejoin': 'round' });
    cubes.forEach(([x, y, z]) => {
      poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#fbe9e7');
      poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#e58f86');
      poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#c8312f');
    });
  } };

  /* ---------- 22 · Les lutins menteurs ---------- */
  function bulle(F, x, y, lignes) {
    const w = 132, h = 22 + lignes.length * 19;
    F.e('path', { d: `M${x - w / 2} ${y} h${w} v${h} h${-w / 2 + 14} l-10 16 l-4 -16 h${-w / 2 + -0 + -4 + 4} Z`, fill: '#fff', stroke: C.ink, 'stroke-width': 2, 'stroke-linejoin': 'round' });
    lignes.forEach((l, i) => F.t(x, y + 26 + i * 19, l, { 'font-size': 15 }));
  }
  E[22] = { type: 'clic', h: 330, draw(F) {
    F.consigne(['Chaque lutin dit toujours la vérité, ou ment toujours.', 'Touche le ou les lutins qui disent la vérité.']);
    const L = [['pim', 'Pim', 90, C.rouge, ['Pam ment !']], ['pam', 'Pam', 240, C.vert, ['Poum ment !']], ['poum', 'Poum', 390, C.bleu, ['Pim et Pam', 'mentent tous', 'les deux !']]];
    L.forEach(([id, nom, x, coul, dit]) => {
      bulle(F, x, 78, dit);
      const g = F.e('g', { style: 'cursor:pointer' });
      const fond = F.e('rect', { x: x - 52, y: 188, width: 104, height: 126, rx: 14, fill: '#ffffff', stroke: '#c5ccd8', 'stroke-width': 2 }, g);
      F.ic.lutin(x, 238, 34, coul, g);
      F.t(x, 302, nom, { 'font-size': 17, 'font-weight': 700 }, g);
      const badge = F.t(x, 206, '✔ VRAI', { 'font-size': 13, 'font-weight': 700, fill: 'transparent' }, g);
      F.clic(id, g, { on: () => { fond.setAttribute('fill', '#e1f4e7'); fond.setAttribute('stroke', C.vert); badge.setAttribute('fill', C.vert); },
        off: () => { fond.setAttribute('fill', '#ffffff'); fond.setAttribute('stroke', '#c5ccd8'); badge.setAttribute('fill', 'transparent'); } });
    });
  } };

  /* ---------- 23 · L'horloge dans le miroir ---------- */
  E[23] = { type: 'choix', h: 310, draw(F) {
    F.consigne(['Voici une horloge vue dans un miroir.', 'Quelle heure est-il vraiment ?']);
    const cx = 240, cy = 182;
    F.e('ellipse', { cx, cy, rx: 150, ry: 116, fill: '#dbe9f4', stroke: '#9fb3c8', 'stroke-width': 8 });
    F.e('path', { d: `M${cx - 120} ${cy - 30} L${cx - 70} ${cy - 90} M${cx - 112} ${cy + 2} L${cx - 40} ${cy - 92}`, stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.8 });
    F.e('circle', { cx, cy, r: 92, fill: '#fff', stroke: C.ink, 'stroke-width': 4 });
    range(12).forEach((i) => {
      const a = i * Math.PI / 6, r1 = i % 3 === 0 ? 72 : 80;
      F.e('line', { x1: cx + r1 * Math.sin(a), y1: cy - r1 * Math.cos(a), x2: cx + 88 * Math.sin(a), y2: cy - 88 * Math.cos(a), stroke: C.ink, 'stroke-width': i % 3 === 0 ? 5 : 2.5 });
    });
    F.e('path', { d: `M${cx - 7} ${cy - 60} L${cx + 7} ${cy - 60} L${cx} ${cy - 70} Z`, fill: C.rouge });
    const aig = (deg, l, w) => { const a = deg * Math.PI / 180; F.e('line', { x1: cx, y1: cy, x2: cx + l * Math.sin(a), y2: cy - l * Math.cos(a), stroke: C.ink, 'stroke-width': w, 'stroke-linecap': 'round' }); };
    aig(80, 48, 8); aig(240, 76, 5);
    F.e('circle', { cx, cy, r: 6, fill: C.ink });
  }, options: ['2:40', '3:20', '9:20', '9:40', '10:20'].map((h) => ({ k: h, label: h.replace(':', ' h ') })) };

  /* ---------- 24 · Le carré magique ---------- */
  E[24] = { type: 'nombre', h: 320, draw(F) {
    F.consigne(['Les nombres de 1 à 9 sont écrits une fois chacun.', 'Chaque ligne, colonne et diagonale a la même somme.', 'Quel nombre va dans la case ★ ?']);
    const s = 70, x0 = 135, y0 = 86, v = { '0,0': '2', '0,1': '9', '2,2': '8', '2,0': '★' };
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const k = v[c + ',' + r];
      F.e('rect', { x: x0 + c * s, y: y0 + r * s, width: s, height: s, fill: k === '★' ? '#fff4c2' : '#fff', stroke: C.ink, 'stroke-width': 2.5 });
      if (k) F.t(x0 + c * s + s / 2, y0 + r * s + s / 2 + 12, k, { 'font-size': 34, 'font-weight': 700, fill: k === '★' ? C.or : C.ink });
    }
    F.ic.etoile(x0 - 30, y0 + 20, 12); F.ic.boule(x0 + 3 * s + 30, y0 + 3 * s - 20, 10, C.rouge);
  } };

  window.AventEnigmes = E;
  window.AventCouleurs = C;
})();

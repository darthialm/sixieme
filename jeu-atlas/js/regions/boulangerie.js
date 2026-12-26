/* L'Atlas perdu — région 9 : La Boulangerie (Fractions 1)
   Épreuves : le couteau (fraction = quotient), la marque du pétrin (placer une fraction, souvent > 1),
   la fournée (fraction d'un nombre). Gardien : le Banquet (fraction d'un nombre, puis 3 fractions sur une règle). */
(function () {
  'use strict';
  const { h, svg: S } = Atlas;
  const VW = 800, rad = Math.PI / 180;
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
  const ppcm = (a, b) => (a * b) / pgcd(a, b);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const txt = (p, x, y, t, o = {}) => S.el('text', Object.assign({ x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 24, 'font-weight': 800, fill: '#2b1d0e', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', text: t }, o), p);
  const line = (p, a, b, o) => S.el('line', Object.assign({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, 'stroke-linecap': 'round' }, o), p);
  const boutons = (...b) => h('div', { class: 'puz-tools' }, b);

  /* Fraction avec un vrai trait, dans un texte HTML */
  const F = (n, d) => `<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .14em"><span style="display:block;padding:0 .18em;border-bottom:.09em solid currentColor">${n}</span><span style="display:block;padding:0 .18em">${d}</span></span>`;
  /* Fraction avec un vrai trait, dans un SVG (centrée en x, y) */
  const fr = (p, x, y, n, d, size = 26, o = {}) => {
    const g = S.el('g', {}, p), col = o.fill || '#2b1d0e';
    const w = Math.max(String(n).length, String(d).length) * size * 0.62 + size * 0.35;
    const t = (yy, s) => S.el('text', { x, y: yy, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': size, 'font-weight': 800, fill: col, stroke: o.halo || '#fff', 'stroke-width': size * 0.2, 'paint-order': 'stroke', text: String(s) }, g);
    t(y - size * 0.62, n); t(y + size * 0.62, d);
    S.el('line', { x1: x - w / 2, x2: x + w / 2, y1: y, y2: y, stroke: col, 'stroke-width': Math.max(2, size * 0.11), 'stroke-linecap': 'round' }, g);
    return g;
  };
  const plur = (n, a, b) => (n > 1 ? b : a);

  /* Enchaîne les manches ; pendant « Pi te montre », la fin d'une manche rend la main au moteur. */
  function manches(ctx, host, rounds, onSolved, jouer) {
    let k = 0, demo = null, vivant = true;
    ctx.onCleanup(() => { vivant = false; });
    const plus = (f, ms) => setTimeout(() => { if (vivant) f(); }, ms);
    const suite = () => {
      if (k >= rounds.length) return onSolved();
      host.innerHTML = '';
      const num = rounds.length > 1 ? `Question ${k + 1} sur ${rounds.length} — ` : '';
      jouer({
        kind: rounds[k], num, plus,
        gagne(ms = 1500) { if (demo) { const d = demo; demo = null; return plus(d, ms); } k++; plus(suite, ms); },
        demo(f) { ctx.setDemo((d) => { demo = d; f(); }); },
      });
    };
    suite();
  }

  /* ---------- tartes (angles égaux : 360° / n) ---------- */
  const pp = (cx, cy, r, a) => ({ x: cx + r * Math.cos(a * rad), y: cy + r * Math.sin(a * rad) });
  const wedge = (p, cx, cy, r, a0, a1, at) => {
    if (a1 - a0 >= 359.99) return S.el('circle', Object.assign({ cx, cy, r }, at), p);
    const A = pp(cx, cy, r, a0), B = pp(cx, cy, r, a1);
    return S.el('path', Object.assign({ d: `M${cx},${cy} L${A.x},${A.y} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${B.x},${B.y} Z` }, at), p);
  };
  const CRUST = '#8a4f17', PATE = '#f7cf6e';
  /* une tarte coupée en n parts égales ; renvoie les groupes des parts */
  function tarte(p, cx, cy, rr, n, vives) {
    S.el('circle', { cx, cy, r: rr, fill: '#d99a4e', stroke: CRUST, 'stroke-width': 3 }, p);
    const sl = [];
    for (let i = 0; i < n; i++) {
      const a0 = -90 + (i * 360) / n, a1 = -90 + ((i + 1) * 360) / n, g = S.el('g', {}, p);
      wedge(g, cx, cy, rr * 0.9, a0, a1, { fill: vives && !vives(i) ? '#efe2c0' : PATE, stroke: CRUST, 'stroke-width': n > 1 ? 2.5 : 0 });
      const m = n === 1 ? { x: cx, y: cy } : pp(cx, cy, rr * 0.55, (a0 + a1) / 2);
      S.el('circle', { cx: m.x, cy: m.y, r: rr * 0.09, fill: '#c92a2a' }, g);
      sl.push(g);
    }
    return sl;
  }
  /* une part posée sur une assiette : pointe en bas, angle 360°/n */
  const partLarg = (n, rr) => (n <= 2 ? 2 * rr : 2 * rr * Math.sin(Math.PI / n));
  function petitePart(p, cx, base, rr, n) {
    const g = S.el('g', {}, p);
    if (n === 1) { S.el('circle', { cx, cy: base - rr, r: rr, fill: PATE, stroke: CRUST, 'stroke-width': 2.5 }, g); S.el('circle', { cx, cy: base - rr, r: rr * 0.18, fill: '#c92a2a' }, g); return g; }
    wedge(g, cx, base, rr, -90 - 180 / n, -90 + 180 / n, { fill: PATE, stroke: CRUST, 'stroke-width': 2 });
    const m = pp(cx, base, rr * 0.6, -90);
    S.el('circle', { cx: m.x, cy: m.y, r: rr * 0.1, fill: '#c92a2a' }, g);
    return g;
  }

  /* ================================================================ Le couteau : a tartes pour b clients */
  function buildCouteau(ctx, host, { rounds = ['moins', 'plus'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const paires = kind === 'moins' ? (ctx.easy ? [[2, 3], [3, 4]] : [[2, 3], [3, 4], [3, 5], [2, 5], [4, 5]])
        : (ctx.easy ? [[3, 2], [4, 3]] : [[3, 2], [4, 3], [5, 3], [5, 4], [5, 2]]);
      const [a, b] = r.pick(paires);
      let n = 1, k = 1, occupe = false;
      ctx.consigne.innerHTML = `${lead}${num}Partage <b>${a} tarte${plur(a, '', 's')}</b> entre <b>${b} clients</b>. Chacun doit recevoir la <b>même part</b>, et il ne doit <b>rien rester</b>.`;
      const svg = S.root(host, VW, 500);
      S.el('rect', { width: VW, height: 500, fill: '#fbe9c8' }, svg);
      S.el('rect', { x: 0, y: 190, width: VW, height: 18, fill: '#c68642' }, svg);
      const gt = S.el('g', {}, svg), gc = S.el('g', {}, svg);
      const colW = VW / (b + 1), rt = Math.min(62, VW / (a + 1) / 2 - 8), rw = 24;
      let tranches = [];
      const dessineTartes = () => {
        gt.innerHTML = ''; tranches = [];
        for (let t = 0; t < a; t++) tranches.push(...tarte(gt, (VW / (a + 1)) * (t + 1), 98, rt, n));
        txt(gt, 400, 18, n === 1 ? 'Tartes entières' : `Chaque tarte : ${n} parts égales`, { 'font-size': 20, stroke: 'none', fill: '#6b4423' });
        txt(gt, 400, 176, `${a} × ${n} = ${a * n} part${plur(a * n, '', 's')} en tout`, { 'font-size': 18, stroke: 'none', fill: '#6b4423' });
      };
      const wg = [], plateaux = [];
      for (let j = 0; j < b; j++) {
        const x = colW * (j + 1);
        S.el('circle', { cx: x, cy: 238, r: 16, fill: '#ffd8b8', stroke: '#8a5a33', 'stroke-width': 2 }, gc);
        S.el('rect', { x: x - 19, y: 256, width: 38, height: 40, rx: 12, fill: ['#74c0fc', '#ff8787', '#8ce99a', '#ffd43b', '#b197fc'][j % 5], stroke: '#2b1d0e', 'stroke-width': 2 }, gc);
        S.el('ellipse', { cx: x, cy: 404, rx: Math.min(68, colW / 2 - 6), ry: 15, fill: '#fff', stroke: '#adb5bd', 'stroke-width': 3 }, gc);
        wg.push(S.el('g', {}, gc)); plateaux.push(x);
      }
      const dessineClient = (j) => {
        const total = a * n, cnt = clamp(total - j * k, 0, k), g = wg[j];
        g.innerHTML = '';
        const larg = partLarg(n, rw) + 3, cap = Math.max(1, Math.floor((colW - 14) / larg));
        for (let i = 0; i < cnt; i++) {
          const ligne = Math.floor(i / cap), dans = Math.min(cap, cnt - ligne * cap), c0 = i - ligne * cap;
          petitePart(g, plateaux[j] + (c0 - (dans - 1) / 2) * larg, 398 - ligne * (rw + 3), rw, n);
          const s = tranches[j * k + i];
          if (s) s.setAttribute('opacity', 0.22);
        }
        if (cnt < k) txt(g, plateaux[j], 432, `manque ${k - cnt}`, { 'font-size': 18, fill: '#c92a2a' });
      };
      const raz = () => { wg.forEach((g) => { g.innerHTML = ''; }); dessineTartes(); occupe = false; };
      dessineTartes();
      const infoN = h('b', { style: 'align-self:center;min-width:210px;text-align:center' });
      const infoK = h('b', { style: 'align-self:center;min-width:210px;text-align:center' });
      const aff = () => {
        infoN.innerHTML = n === 1 ? 'Tartes <b>entières</b> (pas coupées)' : `Chaque tarte en <b>${n}</b> parts : 1 part = ${F(1, n)}`;
        infoK.innerHTML = `Chaque client reçoit <b>${k}</b> part${plur(k, '', 's')}`;
      };
      aff();
      const chgN = (d) => { if (occupe) return; n = clamp(n + d, 1, 8); aff(); dessineTartes(); };
      const chgK = (d) => { if (occupe) return; k = clamp(k + d, 1, 12); aff(); };
      const servir = () => {
        if (occupe) return;
        occupe = true;
        const total = a * n, besoin = b * k;
        dessineTartes();
        for (let j = 0; j < b; j++) plus(() => dessineClient(j), 380 * j);
        plus(() => {
          if (total === besoin) {
            const egal = n === b ? '' : ` ${F(k, n)} = ${F(a, b)}.`;
            ctx.pi(`Chaque client reçoit ${F(a, b)} de tarte : ${a} ÷ ${b} = ${F(a, b)}.${egal} Rien ne reste !`, 'good');
            return gagne(3200);
          }
          if (total > besoin) {
            tranches.slice(besoin).forEach((s) => { const w = s.firstChild; w.setAttribute('stroke', '#e03131'); w.setAttribute('stroke-width', 5); });
            ctx.fail(`Il reste <b>${total - besoin}</b> part${plur(total - besoin, '', 's')} sur le comptoir (en rouge). Tout doit être distribué : donne plus de parts à chacun.`);
          } else {
            const complets = Math.floor(total / k);
            ctx.fail(`Il n'y a que <b>${total}</b> part${plur(total, '', 's')}, mais ${b} × ${k} = <b>${besoin}</b> sont demandées. ${b - complets} client${plur(b - complets, '', 's')} n'${plur(b - complets, 'a', 'ont')} pas toute ${plur(b - complets, 'sa', 'leur')} part${n === 1 ? '. Il faut couper les tartes !' : '.'}`);
          }
          plus(raz, 3400);
        }, 380 * b + 500);
      };
      host.append(
        boutons(h('button', { class: 'btn', onclick: () => chgN(-1) }, '−'), infoN, h('button', { class: 'btn', onclick: () => chgN(1) }, '+')),
        boutons(h('button', { class: 'btn', onclick: () => chgK(-1) }, '−'), infoK, h('button', { class: 'btn', onclick: () => chgK(1) }, '+'), h('button', { class: 'btn btn-go', onclick: servir }, '🍽 Servir')));
      ctx.pi('Choisis en combien de parts couper chaque tarte, puis combien de parts donner à chaque client.');
      ctx.setHints([
        'Chaque client doit recevoir <b>la même part</b>, et il ne doit <b>rien rester</b> sur le comptoir.',
        `Essaie de couper chaque tarte en <b>${b}</b> parts égales : ${a} × ${b} = <b>${a * b}</b> parts en tout.`,
        `${a * b} parts pour ${b} clients : ${a * b} ÷ ${b} = <b>${a}</b> parts chacun.`]);
      demo(() => {
        const ns = b / pgcd(a, b), ks = (a * ns) / b;
        const pas = () => {
          if (occupe) return plus(pas, 400);
          if (n !== ns) { chgN(Math.sign(ns - n)); return plus(pas, 600); }
          if (k !== ks) { chgK(Math.sign(ks - k)); return plus(pas, 600); }
          plus(servir, 800);
        };
        plus(pas, 600);
      });
    });
  }

  /* ================================================================ La marque du pétrin : placer p/d (souvent > 1) */
  function buildMarque(ctx, host, { rounds = ['a', 'b'], lead = '', onSolved }) {
    const r = ctx.rng, Y0 = 450, U = 130, XR = 520;
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      let d, p;
      do {
        d = kind === 'a' ? r.pick(ctx.easy ? [2, 4] : [2, 4, 4]) : r.pick(ctx.easy ? [3] : [3, 3, 6]);
        p = r.int(d + 1, 3 * d - 1);
      } while (p % d === 0 || pgcd(p, d) !== 1);
      const E = Math.floor(p / d), rr = p - E * d;
      let q = 1, m = 0, occupe = false;
      const yv = (v) => Y0 - U * v;
      ctx.consigne.innerHTML = `${lead}${num}Pose la marque à ${F(p, d)} sur la règle du pétrin. Choisis d'abord <b>en combien de parts</b> partager chaque unité.`;
      const svg = S.root(host, VW, 500);
      S.el('rect', { width: VW, height: 500, fill: '#fbe9c8' }, svg);
      S.el('rect', { x: 86, y: 36, width: 248, height: 424, rx: 14, fill: '#c68642', stroke: '#6b4423', 'stroke-width': 8 }, svg);
      S.el('rect', { x: 100, y: 50, width: 220, height: 400, fill: '#fff7e6' }, svg);
      [1, 2, 3].forEach((i) => line(svg, { x: 330, y: yv(i) }, { x: XR, y: yv(i) }, { stroke: '#b9a27a', 'stroke-width': 2, 'stroke-dasharray': '6 6' }));
      const dough = S.el('g', {}, svg), ov = S.el('g', {}, svg), tk = S.el('g', {}, svg), lab = S.el('g', {}, svg);
      const setDough = (v) => {
        dough.innerHTML = '';
        S.el('rect', { x: 104, y: yv(v), width: 212, height: Y0 - yv(v), fill: '#f3d8a0' }, dough);
        S.el('ellipse', { cx: 210, cy: yv(v), rx: 106, ry: 10, fill: '#f9e7bf' }, dough);
        [[150, 0.5], [230, 0.7], [280, 0.35]].forEach(([x, k]) => { if (v > 0.45) S.el('circle', { cx: x, cy: yv(v * k) + 8, r: 5, fill: '#ecc982' }, dough); });
      };
      const h0 = 0.12;
      setDough(h0);
      S.el('rect', { x: XR, y: 55, width: 30, height: Y0 - 55 + 8, rx: 5, fill: '#f4d58d', stroke: '#6b4423', 'stroke-width': 3 }, svg);
      for (let i = 0; i <= 3; i++) txt(svg, 574, yv(i), String(i), { 'font-size': 26 });
      txt(svg, 710, 38, 'À poser :', { 'font-size': 18, stroke: 'none', fill: '#6b4423' });
      fr(svg, 710, 92, p, d, 32, { fill: '#c92a2a' });
      const M = S.el('g', {}, svg);
      S.el('rect', { x: 330, y: -26, width: 230, height: 52, fill: 'transparent' }, M);
      line(M, { x: 335, y: 0 }, { x: XR + 30, y: 0 }, { stroke: '#e03131', 'stroke-width': 5 });
      S.el('circle', { cx: 440, cy: 0, r: 19, fill: '#e03131', stroke: '#fff', 'stroke-width': 4 }, M);
      txt(M, 440, 1, '↕', { 'font-size': 22, fill: '#fff', stroke: 'none' });
      const ticks = () => {
        tk.innerHTML = '';
        for (let i = 0; i <= 3 * q; i++) { const y = yv(i / q), u = i % q === 0; line(tk, { x: XR, y }, { x: XR + (u ? 30 : 18), y }, { stroke: '#6b4423', 'stroke-width': u ? 4 : 2.5 }); }
      };
      const lecture = () => (m % q === 0 ? String(m / q) : F(m, q));
      const place = () => {
        M.setAttribute('transform', `translate(0,${yv(m / q)})`);
        lab.innerHTML = '';
        if (m % q === 0) txt(lab, 480, yv(m / q) - 22, String(m / q), { 'font-size': 26, fill: '#c92a2a' }); else fr(lab, 480, yv(m / q) - 30, m, q, 22, { fill: '#c92a2a' });
      };
      ticks(); place();
      S.drag(M, svg, { move: (pt) => { if (occupe) return; m = clamp(Math.round(((Y0 - pt.y) / U) * q), 0, 3 * q); place(); } });
      const info = h('b', { style: 'align-self:center;min-width:250px;text-align:center' });
      const aff = () => { info.innerHTML = q === 1 ? 'Chaque unité en <b>1</b> part (entière)' : `Chaque unité en <b>${q}</b> parts : 1 part = ${F(1, q)}`; };
      aff();
      const chgQ = (dq) => {
        if (occupe) return;
        const nq = clamp(q + dq, 1, 8);
        m = (m * nq) % q === 0 ? (m * nq) / q : 0;
        q = nq; aff(); ticks(); place();
      };
      const bouge = (dm) => { if (occupe) return; m = clamp(m + dm, 0, 3 * q); place(); };
      const lancer = () => {
        if (occupe) return;
        if (q % d !== 0) return ctx.pi(`${F(p, d)}, ça se lit « ${p} parts de ${F(1, d)} ». Avec ${q} part${plur(q, '', 's')} par unité, on ne peut pas poser une part de ${F(1, d)} : change le nombre de parts.`, 'hint');
        occupe = true;
        const v = m / q, cible = p / d, pas = 26;
        let i = 0;
        const monte = () => {
          i++;
          setDough(Math.max(h0, h0 + (v - h0) * (i / pas)));
          if (i < pas) return plus(monte, 35);
          plus(verdict, 400);
        };
        const verdict = () => {
          if (m * d === p * q) {
            line(ov, { x: 100, y: yv(cible) }, { x: XR + 30, y: yv(cible) }, { stroke: '#2f9e44', 'stroke-width': 4 });
            line(ov, { x: 506, y: yv(0) }, { x: 506, y: yv(E) }, { stroke: '#1c7ed6', 'stroke-width': 9 });
            line(ov, { x: 506, y: yv(E) }, { x: 506, y: yv(cible) }, { stroke: '#e8590c', 'stroke-width': 9 });
            fr(ov, 628, 270, p, d, 30); txt(ov, 668, 270, '=', { 'font-size': 30 }); txt(ov, 693, 270, String(E), { 'font-size': 30, fill: '#1c7ed6' }); txt(ov, 718, 270, '+', { 'font-size': 30 }); fr(ov, 752, 270, rr, d, 30, { fill: '#e8590c' });
            const egal = q === d ? '' : ` ${F(m, q)} = ${F(p, d)}.`;
            ctx.pi(`La pâte monte pile ! ${F(p, d)} = ${E} + ${F(rr, d)} : ${E} unité${plur(E, '', 's')} entière${plur(E, '', 's')} et ${rr} part${plur(rr, '', 's')} de ${F(1, d)}.${egal}`, 'good');
            return gagne(3600);
          }
          const haut = m * d > p * q;
          line(ov, { x: 100, y: yv(cible) }, { x: XR + 30, y: yv(cible) }, { stroke: '#2f9e44', 'stroke-width': 4, 'stroke-dasharray': '10 7' });
          fr(ov, 740, yv(cible), p, d, 24, { fill: '#2f9e44' });
          S.el('rect', { x: 104, y: Math.min(yv(v), yv(cible)), width: 212, height: Math.abs(yv(v) - yv(cible)), fill: haut ? '#e03131' : 'none', 'fill-opacity': 0.45, stroke: haut ? 'none' : '#2f9e44', 'stroke-dasharray': '8 6', 'stroke-width': 3 }, ov);
          let ex = '';
          if (m * p === d * q) ex = ` Tu as <b>inversé</b> la fraction : ${F(p, d)} veut dire ${p} parts de ${F(1, d)}, pas ${d} parts de ${F(1, p)}.`;
          else if (rr && m * d === rr * q) ex = ` Tu as oublié ${E === 1 ? "l'unité entière" : `les ${E} unités entières`} : ${F(p, d)} dépasse 1.`;
          else ex = ` Compte ${p} parts de ${F(1, d)} à partir de 0.`;
          ctx.fail(`${haut ? 'La pâte <b>déborde</b>' : 'La pâte reste <b>trop plate</b>'} : ta marque est à ${lecture()}, ${haut ? 'plus haut' : 'plus bas'} que ${F(p, d)}.${ex}`);
          plus(() => { ov.innerHTML = ''; setDough(h0); occupe = false; }, 3600);
        };
        monte();
      };
      host.append(
        boutons(h('button', { class: 'btn', onclick: () => chgQ(-1) }, '−'), info, h('button', { class: 'btn', onclick: () => chgQ(1) }, '+')),
        boutons(h('button', { class: 'btn', onclick: () => bouge(1) }, '▲ Monter la marque'), h('button', { class: 'btn', onclick: () => bouge(-1) }, '▼ Descendre'), h('button', { class: 'btn btn-go', onclick: lancer }, '🍞 Faire monter la pâte')));
      ctx.pi('Choisis le nombre de parts par unité, puis fais glisser la marque rouge (ou utilise ▲ ▼).');
      ctx.setHints([
        `${F(p, d)} : le <b>dénominateur ${d}</b> dit en combien de parts égales on partage chaque unité.`,
        `Le <b>numérateur ${p}</b> dit combien de parts compter à partir de 0. Chaque part vaut ${F(1, d)}.`,
        `Une unité = ${d} parts. ${p} parts = ${E} unité${plur(E, '', 's')} + ${rr} part${plur(rr, '', 's')} : ${F(p, d)} = ${E} + ${F(rr, d)}.`]);
      demo(() => {
        const pas = () => {
          if (occupe) return plus(pas, 400);
          if (q !== d) { chgQ(Math.sign(d - q)); return plus(pas, 550); }
          if (m !== p) { bouge(Math.sign(p - m)); return plus(pas, 300); }
          plus(lancer, 700);
        };
        plus(pas, 600);
      });
    });
  }

  /* ================================================================ La fournée : a/b de n pains */
  function buildFournee(ctx, host, { rounds = ['a', 'b'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      let a, b, n;
      do {
        if (kind === 'dur') { b = r.pick(ctx.easy ? [4, 5] : [5, 6, 8]); a = r.int(2, b - 1); n = b * r.int(ctx.easy ? 3 : 4, ctx.easy ? 5 : 6); }
        else if (kind === 'a') { b = r.pick(ctx.easy ? [3, 4] : [2, 3, 4]); a = r.int(b > 2 ? 2 : 1, b - 1); n = b * r.int(3, ctx.easy ? 6 : 8); }
        else { b = r.pick([5, 6]); a = r.int(2, b - 1); n = b * r.int(3, ctx.easy ? 4 : 6); }
      } while (pgcd(a, b) !== 1);
      const cible = (a * n) / b;
      let p = 1, c = 1, occupe = false, cells = [];
      ctx.consigne.innerHTML = `${lead}${num}La charrette doit partir avec ${F(a, b)} de la fournée : la fournée a <b>${n} pains</b>. Fais des <b>paquets égaux</b>, puis charge les bons paquets.`;
      const svg = S.root(host, VW, 500);
      S.el('rect', { width: VW, height: 500, fill: '#fbe9c8' }, svg);
      const gt = S.el('g', {}, svg);
      S.el('rect', { x: 150, y: 400, width: 500, height: 50, rx: 8, fill: '#a0652d', stroke: '#5c3a14', 'stroke-width': 4 }, svg);
      [[230, 462], [570, 462]].forEach(([x, y]) => { S.el('circle', { cx: x, cy: y, r: 24, fill: '#5c3a14' }, svg); S.el('circle', { cx: x, cy: y, r: 9, fill: '#d9a066' }, svg); });
      line(svg, { x: 650, y: 410 }, { x: 735, y: 440 }, { stroke: '#5c3a14', 'stroke-width': 7 });
      const gcart = S.el('g', {}, svg), cartTxt = txt(svg, 400, 425, 'Charrette vide', { 'font-size': 20, fill: '#fff', stroke: 'none' });
      const dessine = () => {
        gt.innerHTML = ''; cells = [];
        const m = Math.floor(n / p), rem = n - m * p, nc = p + (rem ? 1 : 0);
        const cols = nc <= 4 ? nc : nc <= 8 ? 4 : Math.ceil(nc / 2), rows = Math.ceil(nc / cols);
        const cw = 760 / cols, ch = 295 / rows;
        for (let j = 0; j < nc; j++) {
          const lef = j === p, sel = !lef && j < c;
          const cx = 20 + cw * (j % cols) + cw / 2, cy = 12 + ch * Math.floor(j / cols) + ch / 2;
          const g = S.el('g', { style: `transition:transform 1s ease;transform:translate(${cx}px,${cy}px)` }, gt);
          S.el('rect', { x: -cw / 2 + 6, y: -ch / 2 + 6, width: cw - 12, height: ch - 12, rx: 14, fill: lef ? '#ffe3e3' : sel ? '#fff1a8' : '#fffaf0', stroke: lef ? '#e03131' : sel ? '#e8a400' : '#c8a96a', 'stroke-width': sel ? 5 : 3, 'stroke-dasharray': lef ? '8 6' : null }, g);
          const cnt = lef ? rem : m, gc = Math.max(1, Math.min(cnt, Math.floor((cw - 30) / 24))), gr = Math.ceil(cnt / gc);
          const s = Math.min(1, (ch - 58) / (gr * 17));
          for (let i = 0; i < cnt; i++) {
            const x = ((i % gc) - (gc - 1) / 2) * 24 * s, y = (Math.floor(i / gc) - (gr - 1) / 2) * 17 * s - 7;
            S.el('ellipse', { cx: x, cy: y, rx: 10 * s, ry: 6.5 * s, fill: '#d9944a', stroke: '#8a4f17', 'stroke-width': 1.5 }, g);
            S.el('ellipse', { cx: x - 2 * s, cy: y - 2 * s, rx: 5 * s, ry: 2.2 * s, fill: '#f0bd7e' }, g);
          }
          txt(g, 0, ch / 2 - 22, lef ? `reste ${cnt}` : `${cnt} pain${plur(cnt, '', 's')}`, { 'font-size': 16, fill: lef ? '#c92a2a' : '#6b4423', stroke: 'none' });
          cells.push({ g, cx, cy, lef });
        }
      };
      dessine();
      const infoP = h('b', { style: 'align-self:center;min-width:250px;text-align:center' });
      const infoC = h('b', { style: 'align-self:center;min-width:250px;text-align:center' });
      const aff = () => {
        const m = Math.floor(n / p), rem = n - m * p;
        infoP.innerHTML = rem ? `<b>${p}</b> paquet${plur(p, '', 's')} : <span style="color:#c92a2a">il reste ${rem} pain${plur(rem, '', 's')}</span>` : `<b>${p}</b> paquet${plur(p, '', 's')} de <b>${m}</b> pain${plur(m, '', 's')}`;
        infoC.innerHTML = `Je charge <b>${c}</b> paquet${plur(c, '', 's')} sur ${p}`;
      };
      aff();
      const chgP = (dp) => { if (occupe) return; p = clamp(p + dp, 1, 12); c = Math.min(c, p); aff(); dessine(); };
      const chgC = (dc) => { if (occupe) return; c = clamp(c + dc, 1, p); aff(); dessine(); };
      const charger = () => {
        if (occupe) return;
        const m = Math.floor(n / p), rem = n - m * p;
        if (rem) return ctx.fail(`${n} pains en ${p} paquets : ${m} par paquet, et il en reste <b>${rem}</b> (en rouge). Les paquets ne sont pas égaux : choisis un nombre de paquets qui <b>tombe juste</b>.`);
        occupe = true;
        const sp = Math.min(95, 400 / c), sc = Math.min(0.42, (sp - 6) / (760 / (p <= 4 ? p : p <= 8 ? 4 : Math.ceil(p / 2))));
        cells.slice(0, c).forEach((ce, t) => { ce.g.style.transform = `translate(${400 + (t - (c - 1) / 2) * sp}px,372px) scale(${Math.max(0.2, sc)})`; });
        const quant = c * m;
        plus(() => {
          cartTxt.textContent = `${quant} pains`;
          if (c * b === a * p) {
            const via = p === b ? `${n} ÷ ${b} = ${n / b}, puis ${n / b} × ${a} = ${cible}.` : `${c} paquets de ${m} = ${quant}. Et ${F(c, p)} = ${F(a, b)}.`;
            ctx.pi(`La charrette part avec <b>${cible} pains</b> : c'est ${F(a, b)} de ${n}. ${via}`, 'good');
            return gagne(3400);
          }
          const dif = quant < cible ? `Un client repart <b>sans son pain</b> : il en manque <b>${cible - quant}</b>.` : `La charrette est trop chargée : <b>${quant - cible}</b> pains de trop, il n'en reste plus assez pour les autres.`;
          const regle = p % b ? ` Pour ${F(a, b)}, partage d'abord la fournée en <b>${b}</b> paquets égaux (ou un multiple de ${b}).` : '';
          ctx.fail(`La charrette part avec <b>${quant}</b> pains : c'est ${F(c, p)} de la fournée, pas ${F(a, b)}. ${dif}${regle}`);
          plus(() => { cartTxt.textContent = 'Charrette vide'; dessine(); occupe = false; }, 3600);
        }, 1150);
      };
      host.append(
        boutons(h('button', { class: 'btn', onclick: () => chgP(-1) }, '−'), infoP, h('button', { class: 'btn', onclick: () => chgP(1) }, '+')),
        boutons(h('button', { class: 'btn', onclick: () => chgC(-1) }, '−'), infoC, h('button', { class: 'btn', onclick: () => chgC(1) }, '+'), h('button', { class: 'btn btn-go', onclick: charger }, '🛒 Charger')));
      ctx.pi('Choisis en combien de paquets égaux partager la fournée, puis combien de paquets charger.');
      ctx.setHints([
        `${F(a, b)} de ${n} : le <b>dénominateur ${b}</b> dit en combien de paquets égaux partager les ${n} pains.`,
        `${n} pains en ${b} paquets égaux : ${n} ÷ ${b} = <b>${n / b}</b> pains par paquet.`,
        `Le <b>numérateur ${a}</b> dit combien de paquets charger : ${a} × ${n / b} = <b>${cible}</b> pains.`]);
      demo(() => {
        const pas = () => {
          if (occupe) return plus(pas, 400);
          if (p !== b) { chgP(Math.sign(b - p)); return plus(pas, 450); }
          if (c !== a) { chgC(Math.sign(a - c)); return plus(pas, 550); }
          plus(charger, 800);
        };
        plus(pas, 600);
      });
    });
  }

  /* ================================================================ Le Banquet (étape 2) : 3 fractions sur la même règle */
  function buildBanquet(ctx, host, { lead = '', onSolved }) {
    const r = ctx.rng, X0 = 80, U = 320, YR = 392, LANES = [178, 240, 302], COL = ['#ff8787', '#74c0fc', '#8ce99a'];
    manches(ctx, host, ['banquet'], onSolved, ({ plus, gagne, demo }) => {
      const fam = r.pick(ctx.easy ? [4, 6] : [8, 6, 8]), dens = fam === 6 ? [3, 6] : fam === 4 ? [2, 4] : [2, 4, 8];
      const cand = [];
      dens.forEach((d) => { for (let p = 1; p < 2 * d; p++) if (pgcd(p, d) === 1) cand.push([p, d]); });
      let picks;
      do { picks = r.shuffle(cand).slice(0, 3); } while (Math.max(...picks.map((x) => x[1])) !== fam || new Set(picks.map((x) => x[1])).size < 2);
      const qsol = picks.map((x) => x[1]).reduce(ppcm);
      const cards = picks.map(([cp, cd], i) => ({ p: cp, d: cd, i, pos: null, col: COL[i] }));
      let q = 1, occupe = false;
      ctx.consigne.innerHTML = `${lead}Place les <b>3 fractions</b> sur la <b>même règle</b>. Choisis d'abord en combien de parts partager chaque unité, puis glisse les cartes.`;
      const svg = S.root(host, VW, 480);
      S.el('rect', { width: VW, height: 480, fill: '#fbe9c8' }, svg);
      S.el('rect', { x: 20, y: 14, width: 760, height: 98, rx: 16, fill: '#f3d9a8', stroke: '#c8a96a', 'stroke-width': 3, 'stroke-dasharray': '10 7' }, svg);
      txt(svg, 400, 128, 'panier des fractions', { 'font-size': 15, stroke: 'none', fill: '#8a6a3a' });
      const gr = S.el('g', {}, svg), con = S.el('g', {}, svg), gk = S.el('g', {}, svg);
      line(gr, { x: X0 - 20, y: YR }, { x: X0 + U * 2 + 20, y: YR }, { stroke: '#6b4423', 'stroke-width': 7 });
      for (let i = 0; i <= 2; i++) txt(gr, X0 + i * U, YR + 38, String(i), { 'font-size': 26 });
      const ticks = S.el('g', {}, svg);
      const dessineTicks = () => {
        ticks.innerHTML = '';
        for (let i = 0; i <= 2 * q; i++) { const x = X0 + (i * U) / q, u = i % q === 0; line(ticks, { x, y: YR - (u ? 20 : 11) }, { x, y: YR + (u ? 20 : 11) }, { stroke: '#6b4423', 'stroke-width': u ? 5 : 3 }); }
      };
      const px = (c) => (c.pos == null ? 200 + 200 * c.i : X0 + (c.pos * U) / q), py = (c) => (c.pos == null ? 62 : LANES[c.i]);
      const lectures = [];
      cards.forEach((c) => {
        c.g = S.el('g', {}, gk);
        S.el('rect', { x: -42, y: -28, width: 84, height: 56, rx: 12, fill: c.col, stroke: '#2b1d0e', 'stroke-width': 3 }, c.g);
        fr(c.g, 0, 0, c.p, c.d, 24, { halo: 'none' });
        c.lec = S.el('g', {}, c.g);
      });
      const pose = (c, x, y) => { c.g.setAttribute('transform', `translate(${x},${y})`); };
      const range = () => {
        con.innerHTML = '';
        cards.forEach((c) => {
          pose(c, px(c), py(c));
          c.lec.innerHTML = '';
          c.g.firstChild.setAttribute('stroke', '#2b1d0e'); c.g.firstChild.setAttribute('stroke-width', 3);
          if (c.pos != null) {
            line(con, { x: px(c), y: py(c) + 28 }, { x: px(c), y: YR }, { stroke: c.col, 'stroke-width': 5 });
            S.el('circle', { cx: px(c), cy: YR, r: 8, fill: c.col, stroke: '#2b1d0e', 'stroke-width': 2.5 }, con);
            txt(c.lec, 64, 0, '=', { 'font-size': 20, stroke: 'none' });
            fr(c.lec, 94, 0, c.pos, q, 17, { halo: '#fbe9c8' });
          }
        });
      };
      cards.forEach((c) => S.drag(c.g, svg, {
        start: () => { if (occupe) return false; gk.append(c.g); },
        move: (pt) => pose(c, pt.x, pt.y),
        end: (pt) => { c.pos = pt.y > 135 ? clamp(Math.round(((pt.x - X0) * q) / U), 0, 2 * q) : null; range(); },
      }));
      dessineTicks(); range();
      const info = h('b', { style: 'align-self:center;min-width:250px;text-align:center' });
      const aff = () => { info.innerHTML = q === 1 ? 'Chaque unité en <b>1</b> part (entière)' : `Chaque unité en <b>${q}</b> parts : 1 part = ${F(1, q)}`; };
      aff();
      const chgQ = (dq) => {
        if (occupe) return;
        const nq = clamp(q + dq, 1, 8);
        cards.forEach((c) => { if (c.pos != null) c.pos = (c.pos * nq) % q === 0 ? (c.pos * nq) / q : null; });
        q = nq; aff(); dessineTicks(); range();
      };
      const verifier = () => {
        if (occupe) return;
        if (cards.some((c) => c.pos == null)) return Atlas.UI.toast('Glisse les 3 cartes sur la règle.', 'bad');
        const bad0 = cards.find((c) => q % c.d !== 0);
        if (bad0) return ctx.pi(`${F(bad0.p, bad0.d)} se lit « ${bad0.p} parts de ${F(1, bad0.d)} ». Avec ${q} part${plur(q, '', 's')} par unité, on ne peut pas poser une part de ${F(1, bad0.d)} : change le nombre de parts.`, 'hint');
        const bad = cards.filter((c) => c.pos * c.d !== c.p * q);
        if (!bad.length) {
          cards.forEach((c) => { c.g.firstChild.setAttribute('stroke', '#2f9e44'); c.g.firstChild.setAttribute('stroke-width', 6); });
          const tri = cards.slice().sort((x, y) => x.p * y.d - y.p * x.d);
          const ex = cards.find((c) => c.d !== q);
          ctx.pi(`Banquet servi ! Du plus petit au plus grand : ${tri.map((c) => F(c.p, c.d)).join(' &lt; ')}.${ex ? ` Remarque : ${F(ex.p, ex.d)} = ${F(ex.pos, q)}.` : ''}`, 'good');
          occupe = true;
          return gagne(3200);
        }
        occupe = true;
        bad.forEach((c) => {
          c.g.firstChild.setAttribute('stroke', '#e03131'); c.g.firstChild.setAttribute('stroke-width', 6);
          const x = X0 + (((c.p * q) / c.d) * U) / q;
          S.el('circle', { cx: x, cy: YR, r: 11, fill: 'none', stroke: c.col, 'stroke-width': 4, 'stroke-dasharray': '5 4' }, con);
        });
        const c = bad[0];
        ctx.fail(`${F(c.p, c.d)} n'est pas là : ta carte est à ${F(c.pos, q)}. Une part de ${F(1, c.d)} fait ${q / c.d} graduation${plur(q / c.d, '', 's')}, et il en faut ${c.p}. (Le rond pointillé montre le bon endroit.)`);
        plus(() => { range(); occupe = false; }, 4200);
      };
      host.append(
        boutons(h('button', { class: 'btn', onclick: () => chgQ(-1) }, '−'), info, h('button', { class: 'btn', onclick: () => chgQ(1) }, '+'), h('button', { class: 'btn btn-go', onclick: verifier }, '🍽 Vérifier le banquet')));
      ctx.pi('Les trois fractions doivent tomber sur des traits de la règle : choisis bien le nombre de parts.');
      const lstDens = picks.map((x) => x[1]).filter((v, i, t) => t.indexOf(v) === i).sort((u, v) => u - v);
      ctx.setHints([
        `Les trois cartes vont sur la <b>même règle</b> : il faut des graduations qui conviennent à <b>tous</b> les dénominateurs (${lstDens.join(', ')}).`,
        `Essaie avec <b>${qsol}</b> parts par unité. Par exemple ${F(picks[0][0], picks[0][1])} = ${F((picks[0][0] * qsol) / picks[0][1], qsol)}.`,
        `Compte les graduations depuis 0 : ${picks.map(([pp1, dd]) => `${F(pp1, dd)} → ${(pp1 * qsol) / dd}`).join(' ; ')}.`]);
      demo(() => {
        const place = (c, t) => {
          const x0 = px(c), y0 = py(c), x1 = X0 + (((c.p * q) / c.d) * U) / q, y1 = LANES[c.i];
          let i = 0;
          const f = () => { i++; pose(c, x0 + ((x1 - x0) * i) / 9, y0 + ((y1 - y0) * i) / 9); if (i < 9) return plus(f, 50); c.pos = (c.p * q) / c.d; range(); };
          plus(f, t);
        };
        const pas = () => {
          if (occupe) return plus(pas, 400);
          if (q !== qsol) { chgQ(Math.sign(qsol - q)); return plus(pas, 500); }
          cards.forEach((c, i) => place(c, 300 + i * 900));
          plus(verifier, 300 + 3 * 900 + 400);
        };
        plus(pas, 600);
      });
    });
  }

  Atlas._boul = { buildCouteau, buildMarque, buildFournee, buildBanquet }; // TEST
  /* ================================================================ La carte */
  const W = 26, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T');
    m.rect(8, 4, 17, 11, '#');             // place pavée du village
    m.rect(0, 8, 7, 9, '=');               // chemin vers l'ouest (jardin)
    m.rect(12, 12, 13, 17, '=');           // chemin vers le sud (auberge)
    m.rect(23, 3, 24, 5, '~');             // mare aux canards
    m.rect(2, 15, 10, 15, 'H'); m.rect(15, 15, 23, 15, 'H');   // haies
    m.sprinkle(',', 6, 5);
    m.sprinkle('*', 12, 9);
    [[2, 7], [6, 6], [7, 12], [10, 13], [18, 12], [19, 16], [25, 9], [1, 12], [22, 8], [2, 11]].forEach(([x, y], i) => m.set(x, y, ['B', 'a', 'B', 'T', 'B', 'a', 'T', 'Y', 'B', 'a'][i]));
    m.set(7, 7, 'S');
    m.set(24, 7, 'B');                     // le trésor
    m.set(22, 11, 'k'); m.set(23, 11, 'k'); m.set(19, 14, 'b'); m.set(24, 12, 'b');
    m.set(7, 3, 'F'); m.set(7, 2, 'F'); m.set(7, 1, 'F');
  });

  /* ---------- Leçon : dessins ---------- */
  const tarteSlide = (el, cx, cy, rr, n, vives) => tarte(el, cx, cy, rr, n, vives);

  Atlas.region({
    id: 'boulangerie', num: 9, name: 'La Boulangerie', chapter: 'Fractions (1)',
    map, spawn: { x: 2, y: 8 },
    theme: { sky: '#ffd9b0', grass: ['#e6cf7a', '#dfc56e', '#eed785'], path: '#e8c58f', tuft: '#c8aa4c', outside: '#d9bd6a' },
    signs: { '7,7': '<b>Village des boulangers</b><br>« Pour que tout le monde ait sa part, on coupe en parts <b>égales</b>. »' },
    exits: [{ x: 0, y: 8, to: 'relais' }, { x: 0, y: 9, to: 'relais' },
      { x: 12, y: 17, to: 'ecluse', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 13, y: 17, to: 'ecluse', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [
      { x: 2, y: 2, stamp: 'maison_rouge' },
      { x: 5, y: 12, stamp: 'maison_bois' },
      { x: 19, y: 1, stamp: 'maison_grise' },
      { x: 21, y: 12, t: 'mod:moulin', w: 3, d: 3, e: 1 },
      { x: 20, y: 6, t: 'mod:four', w: 2, d: 2, e: 1 },
      { x: 18, y: 9, t: 'mod:etal_pains', solid: true },
      { x: 9, y: 11, t: 'mod:pains', solid: true },
    ],
    npcs: [
      {
        id: 'mamie', x: 9, y: 8, t: 'dungeon:100', name: 'Mamie Brioche',
        talk: (A) => A.done('couteau')
          ? ['Chacun a eu sa part, et personne n\'a rouspété. Tu as le coup de couteau !', `3 tartes pour 4, c'est ${F(3, 4)} de tarte chacun. On dit : « 3 divisé par 4 ».`]
          : ['Mes petits-enfants arrivent, et je n\'ai que quelques tartes. Chacun veut la même part !', 'Le comptoir à tartes est sur la place, avec le couteau.'],
      },
      {
        id: 'pierrot', x: 11, y: 6, t: 'dungeon:88', name: 'Pierrot, le mitron',
        talk: (A) => A.done('couteau') && A.done('marque') && A.done('fournee')
          ? ['Tout est prêt pour le banquet ! Maître Fournil t\'attend sur la place.', 'Attention : plus on coupe, plus les parts sont <b>petites</b>. Un quart est plus petit qu\'un tiers !']
          : A.done('couteau')
            ? ['Bien coupé ! Plus on coupe, plus les parts sont <b>petites</b>.', 'Il reste du travail au pétrin et à la charrette.']
            : ['Je suis le mitron ! J\'apprends à couper les tartes.', 'Chaque client veut la même part, et il ne doit rien rester. Pas facile !'],
      },
      {
        id: 'gaspard', x: 20, y: 11, t: 'dungeon:86', name: 'Gaspard, le meunier',
        look: { top: '#f1f3f5', bottom: '#6b5a45', hair: null, style: 'chauve', beard: '#e9ecef', moustache: '#e9ecef', apron: '#ced4da', scale: 1.04 },
        talk: (A) => A.done('marque')
          ? ['La pâte monte pile jusqu\'à la marque ! Merci.', `Eh oui : ${F(7, 4)}, c'est plus que 1. C'est 1 entier et ${F(3, 4)}.`]
          : ['Ma farine fait lever la pâte… mais la règle du pétrin est toute décalée !', 'Il faut poser la marque au bon endroit. Elle peut même être au-dessus de 1.'],
      },
      {
        id: 'clemence', x: 17, y: 11, t: 'dungeon:112', name: 'Clémence, la livreuse',
        talk: (A) => A.done('fournee')
          ? ['Ma charrette est partie bien chargée : chaque client a son pain !', `Les ${F(2, 3)} de la fournée, c'est 2 paquets sur 3.`]
          : ['Ma charrette est vide ! On m\'a commandé une <b>fraction</b> de la fournée.', 'Il faut faire des paquets égaux et charger les bons. Aide-moi !'],
      },
    ],
    objects: [
      { id: 'o-couteau', x: 10, y: 4, t: 'mod:etal_pains', kind: 'enigme', enigme: 'couteau' },
      { id: 'o-marque', x: 16, y: 4, t: 'town:116', kind: 'enigme', enigme: 'marque' },
      { id: 'o-fournee', x: 16, y: 10, t: 'town:57', kind: 'enigme', enigme: 'fournee' },
      {
        id: 'o-gardien', x: 13, y: 5, t: 'dungeon:86', name: 'Maître Fournil', kind: 'gardien',
        look: { top: '#ffffff', bottom: '#495057', hair: '#6b4423', style: 'court', hat: 'beret', hatColor: '#f8f9fa', moustache: '#6b4423', apron: '#ffffff', scale: 1.1 },
        notReady: 'Je suis Maître Fournil, le grand boulanger. Reviens quand tu auras coupé les tartes, posé la marque du pétrin et chargé la charrette.',
        intro: ['Ha ! Tes trois travaux sont faits, petit. Mon pain monte, mes clients sont servis !', 'Ce soir, c\'est le grand banquet : une fournée à répartir, puis trois plats à ranger sur la même règle. Prêt ?'],
      },
    ],
    treasure: {
      x: 24, y: 7, needs: 'loupe',
      hint: 'Ce buisson sent la brioche… Il faudrait une <b>loupe</b> pour voir ce qui est caché. (On la gagne à la Mine aux Graduations.)',
      text: 'Avec la loupe, on voit la petite trappe : un vieux coffre de boulanger, plein de pièces !',
    },
    lesson: [
      {
        text: `3 tartes pour 4 clients : on coupe chaque tarte en 4 parts. Chacun prend <b>1 part de chaque tarte</b> : ${F(3, 4)} de tarte. C'est <b>3 ÷ 4</b>.`,
        svg: (el) => {
          const sv = S.root(el, 400, 230);
          [70, 200, 330].forEach((x) => tarteSlide(sv, x, 80, 52, 4, (i) => i === 0));
          txt(sv, 130, 190, '3 ÷ 4  =', { 'font-size': 30, stroke: 'none' });
          fr(sv, 235, 190, 3, 4, 30, { fill: '#e8590c' });
          txt(sv, 330, 190, 'de tarte', { 'font-size': 20, stroke: 'none', fill: '#6b4423' });
        },
      },
      {
        text: `Une fraction peut <b>dépasser 1</b>. ${F(7, 4)} = 7 quarts = 1 + ${F(3, 4)}. Et ${F(7, 4)} = ${F(14, 8)} : c'est la <b>même place</b>.`,
        svg: (el) => {
          const sv = S.root(el, 400, 240), x0 = 40, Ul = 160;
          [[78, 4, 7, 24, 66], [142, 8, 14, 205, 150]].forEach(([y, q, mm, fy, ny], k) => {
            line(sv, { x: x0, y }, { x: x0 + 2 * Ul, y }, { stroke: '#6b4423', 'stroke-width': 5 });
            for (let i = 0; i <= 2 * q; i++) line(sv, { x: x0 + (i * Ul) / q, y: y - (i % q ? 8 : 15) }, { x: x0 + (i * Ul) / q, y: y + (i % q ? 8 : 15) }, { stroke: '#6b4423', 'stroke-width': i % q ? 2 : 4 });
            for (let i = 0; i <= 2; i++) txt(sv, x0 + i * Ul, y + 30, String(i), { 'font-size': 20 });
            const xm = x0 + (mm * Ul) / q;
            if (k === 0) { S.el('polygon', { points: `${xm},${y - 12} ${xm - 9},${y - 28} ${xm + 9},${y - 28}`, fill: '#e03131' }, sv); fr(sv, xm, fy + 4, mm, q, 20, { fill: '#e03131' }); }
            else { S.el('polygon', { points: `${xm},${y + 12} ${xm - 9},${y + 28} ${xm + 9},${y + 28}`, fill: '#e03131' }, sv); fr(sv, xm, fy + 5, mm, q, 20, { fill: '#e03131' }); }
          });
          line(sv, { x: x0, y: 96 }, { x: x0 + Ul, y: 96 }, { stroke: '#1c7ed6', 'stroke-width': 7 });
          line(sv, { x: x0 + Ul, y: 96 }, { x: x0 + (7 * Ul) / 4, y: 96 }, { stroke: '#e8590c', 'stroke-width': 7 });
          txt(sv, x0 + Ul / 2, 114, '1', { 'font-size': 18, fill: '#1c7ed6', stroke: 'none' });
          fr(sv, x0 + (11 * Ul) / 8, 118, 3, 4, 16, { fill: '#e8590c' });
        },
      },
      {
        text: `${F(2, 3)} de 12 pains : 12 ÷ 3 = 4, donc <b>3 paquets de 4</b>. On prend <b>2 paquets</b> : 2 × 4 = 8 pains.`,
        svg: (el) => {
          const sv = S.root(el, 400, 230);
          [0, 1, 2].forEach((t) => {
            const x = 30 + t * 122, on = t < 2;
            S.el('rect', { x, y: 20, width: 108, height: 100, rx: 12, fill: on ? '#fff1a8' : '#f1ece0', stroke: on ? '#e8a400' : '#adb5bd', 'stroke-width': on ? 5 : 3 }, sv);
            for (let i = 0; i < 4; i++) {
              const bx = x + 32 + (i % 2) * 44, by = 52 + Math.floor(i / 2) * 38;
              S.el('ellipse', { cx: bx, cy: by, rx: 17, ry: 11, fill: on ? '#d9944a' : '#cbb79a', stroke: '#8a4f17', 'stroke-width': 2 }, sv);
            }
            txt(sv, x + 54, 140, '4 pains', { 'font-size': 17, stroke: 'none', fill: '#6b4423' });
          });
          fr(sv, 110, 196, 2, 3, 26, { fill: '#e8590c' });
          txt(sv, 225, 196, 'de 12  =  2 × 4  =  8', { 'font-size': 24, stroke: 'none' });
        },
      },
      {
        text: `Plus on coupe, plus les parts sont <b>petites</b>. ${F(1, 2)} &gt; ${F(1, 3)} &gt; ${F(1, 4)}. Un quart est plus petit qu'un tiers, même si 4 est plus grand que 3.`,
        svg: (el) => {
          const sv = S.root(el, 400, 230);
          [2, 3, 4].forEach((n, k) => {
            const y = 20 + k * 68, x0 = 90, L = 280;
            S.el('rect', { x: x0, y, width: L, height: 46, fill: '#fffaf0', stroke: '#6b4423', 'stroke-width': 3 }, sv);
            S.el('rect', { x: x0, y, width: L / n, height: 46, fill: '#f7cf6e', stroke: '#6b4423', 'stroke-width': 3 }, sv);
            for (let i = 1; i < n; i++) line(sv, { x: x0 + (i * L) / n, y }, { x: x0 + (i * L) / n, y: y + 46 }, { stroke: '#6b4423', 'stroke-width': 3 });
            fr(sv, 46, y + 23, 1, n, 24, { fill: '#e8590c' });
          });
        },
      },
      {
        text: `À toi ! Coupe la tarte en parts égales avec <b>+</b> et <b>−</b>, puis touche des parts pour servir ${F(3, 4)} de la tarte.`,
        act: (el, done) => {
          const sv = S.root(el, 600, 330), g = S.el('g', {}, sv), lec = S.el('g', {}, sv);
          let n = 1, sel = new Set(), fini = false;
          const dessine = () => {
            g.innerHTML = ''; lec.innerHTML = '';
            for (let i = 0; i < n; i++) {
              const a0 = -90 + (i * 360) / n, a1 = -90 + ((i + 1) * 360) / n, on = sel.has(i);
              const w = wedge(g, 300, 150, 120, a0, a1, { fill: on ? '#ff922b' : PATE, stroke: CRUST, 'stroke-width': n > 1 ? 3 : 0 });
              w.style.cursor = 'pointer';
              w.addEventListener('pointerdown', (e) => { e.preventDefault(); if (fini) return; if (sel.has(i)) sel.delete(i); else sel.add(i); dessine(); verifie(); });
            }
            S.el('circle', { cx: 300, cy: 150, r: 120, fill: 'none', stroke: CRUST, 'stroke-width': 5, 'pointer-events': 'none' }, g);
            txt(lec, 90, 150, 'Je sers :', { 'font-size': 18, stroke: 'none', fill: '#6b4423' });
            if (sel.size) fr(lec, 90, 200, sel.size, n, 28, { fill: '#e8590c' }); else txt(lec, 90, 200, '—', { 'font-size': 28, stroke: 'none' });
          };
          const verifie = () => { if (n >= 4 && sel.size * 4 === 3 * n) { fini = true; done(); } };
          const chg = (d) => { if (fini) return; n = clamp(n + d, 1, 12); sel = new Set(); dessine(); };
          dessine();
          el.append(boutons(h('button', { class: 'btn', onclick: () => chg(-1) }, '−'), h('b', { style: 'align-self:center' }, 'Parts égales'), h('button', { class: 'btn', onclick: () => chg(1) }, '+')));
        },
      },
    ],
    enigmes: {
      couteau: {
        title: 'Le couteau du boulanger',
        consigne: '',
        build: (ctx) => buildCouteau(ctx, ctx.el, { rounds: ['moins', 'plus'], onSolved: () => ctx.win(`Tout est partagé ! Quand on partage <b>a</b> tartes entre <b>b</b> clients, chacun reçoit ${F('a', 'b')} de tarte. Une fraction est un <b>quotient</b> : a ÷ b = ${F('a', 'b')}.`) }),
      },
      marque: {
        title: 'La pâte à la bonne marque',
        consigne: '',
        build: (ctx) => buildMarque(ctx, ctx.el, { rounds: ['a', 'b'], onSolved: () => ctx.win('La pâte monte juste où il faut ! Une fraction peut dépasser 1 : on compte les parts après la graduation 1, 2… Et on peut aussi l\'écrire <b>entier + fraction</b>.') }),
      },
      fournee: {
        title: 'Les paquets de la fournée',
        consigne: '',
        build: (ctx) => buildFournee(ctx, ctx.el, { rounds: ['a', 'b'], onSolved: () => ctx.win(`La charrette part bien chargée ! Pour prendre ${F('a', 'b')} d'un nombre : on fait <b>b paquets égaux</b>, puis on en prend <b>a</b>.`) }),
      },
    },
    gardien: {
      title: 'Le Banquet',
      consigne: '',
      build: (ctx) => {
        buildFournee(ctx, ctx.el, {
          rounds: ['dur'], lead: '<b>Étape 1 / 2</b> — ',
          onSolved: () => {
            Atlas.UI.toast('Étape 1 réussie !', 'good');
            setTimeout(() => buildBanquet(ctx, ctx.el, { lead: '<b>Étape 2 / 2</b> — ', onSolved: () => ctx.win('Le banquet est servi ! Voici la page de l\'Atlas. Et garde ce Couteau à parts : tu l\'as bien mérité.') }), 900);
          },
        });
      },
    },
    tool: {
      id: 'couteau', name: 'Couteau à parts',
      icon: '<svg viewBox="0 0 30 30"><path d="M3,27 L5,17 L22,4 Q27,3 26,8 L11,26 Z" fill="#dee2e6" stroke="#495057" stroke-width="2" stroke-linejoin="round"/><path d="M3,27 L8,22" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/><path d="M14,21 L20,10" stroke="#adb5bd" stroke-width="1.5"/></svg>',
    },
  });
})();

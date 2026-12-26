/* L'Atlas perdu — région 10 : L'Écluse (Fractions 2)
   Épreuves : remplir le bassin (somme et différence, découpage commun), l'ordre des péniches (comparer, ranger),
   les vannes (entier × fraction). Gardien : le Grand Canal (ranger 5 péniches, puis une réserve d'eau à partager). */
(function () {
  'use strict';
  const { svg: S } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, clamp, s: pl, VW, F, fr, pgcd, ppcm } = Atlas.O;
  const BRUN = '#5c4632', EAU = '#4dabf7', PIERRE = '#adb5bd', sobre = { stroke: 'none', fill: BRUN };
  const E2 = (v) => Math.abs(v) < 1e-9;
  /* écriture d'un nombre n/d : entier, fraction, ou entier + fraction */
  const ecr = (n, d, mixte) => { if (n % d === 0) return String(n / d); const e = Math.floor(n / d); return mixte && e ? `${e} + ${F(n - e * d, d)}` : F(n, d); };
  const simple = (n, d) => { const g = pgcd(n, d); return [n / g, d / g]; };

  /* ================================================================ 1. Remplir le bassin : découpage commun */
  const SOMMES = { // [départ, [termes]] ; départ = null : on ajoute ; sinon on retire
    facile: [[null, [[1, 2], [1, 4]]], [null, [[1, 3], [1, 6]]], [null, [[1, 4], [3, 8]]]],
    plus: [[null, [[1, 2], [1, 3]]], [null, [[1, 3], [1, 4]]], [null, [[2, 3], [1, 6]]], [null, [[1, 2], [2, 5]]], [null, [[1, 4], [3, 8]]], [null, [[1, 2], [1, 6]]]],
    moinsF: [[[3, 4], [[1, 2]]], [[5, 6], [[1, 3]]]],
    moins: [[[3, 4], [[1, 2]]], [[5, 6], [[1, 3]]], [[2, 3], [[1, 2]]], [[7, 8], [[1, 4]]], [[5, 6], [[1, 2]]], [[3, 4], [[1, 3]]]],
    reserveF: [[[2, 1], [[1, 2], [3, 4]]], [[2, 1], [[1, 2], [1, 4]]]],
    reserve: [[[2, 1], [[1, 2], [1, 4], [5, 8]]], [[2, 1], [[1, 2], [1, 3], [5, 6]]], [[2, 1], [[3, 4], [1, 2], [1, 8]]], [[2, 1], [[2, 3], [1, 2], [1, 6]]]],
  };
  function buildBassin(ctx, host, { rounds = ['plus', 'moins'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const [dep, T] = r.pick(SOMMES[ctx.easy ? { plus: 'facile', moins: 'moinsF', reserve: 'reserveF' }[kind] : kind]), moins = !!dep;
      const q0 = [...T, ...(dep ? [dep] : [])].reduce((a, t) => ppcm(a, t[1]), 1);
      const som = T.reduce((a, t) => a + (t[0] * q0) / t[1], 0), but = moins ? (dep[0] * q0) / dep[1] - som : som; // en parts de 1/q0
      const CAP = kind === 'reserve' ? 2 : 1, U = CAP === 2 ? 150 : 290, Y0 = 370, yv = (v) => Y0 - v * U;
      let q = 1, m = 0, occupe = false;
      const calc = moins ? `${ecr(...dep)} − ${T.map((t) => F(...t)).join(' − ')}` : T.map((t) => F(...t)).join(' + ');
      ctx.consigne.innerHTML = kind === 'reserve' ? `${L}La réserve contient <b>2 bassins</b> d'eau. ${T.length === 3 ? 'Trois' : 'Deux'} écluses vont en prendre : ${calc}. Pose la marque au <b>niveau qui restera</b>.`
        : moins ? `${L}Le grand bassin est rempli à ${F(...dep)}. L'écluse en retire ${F(...T[0])}. Pose la marque au <b>niveau qui restera</b>.`
          : `${L}On verse ${T.map((t) => F(...t)).join(' et ')} de bassin dans le grand bassin. Pose la marque au <b>niveau final</b>.`;
      const svg = S.root(host, VW, 430); rect(svg, 0, 0, VW, 430, { fill: '#e6f1e0' }); rect(svg, 0, Y0 + 12, VW, 60, { fill: '#b9a78a' });
      const LX = 110, GX = 560, GW = 130;
      const cuves = T.map((t, i) => ({ t, x: 40 + i * (LX + 44), v: t[0] / t[1] }));
      const eau = (g, x, w, v, col = EAU) => { g.innerHTML = ''; if (v > 0) { rect(g, x, yv(v), w, v * U, { fill: col }); line(g, { x, y: yv(v) }, { x: x + w, y: yv(v) }, { stroke: '#1971c2', 'stroke-width': 4 }); } };
      const bac = (x, w, c) => S.el('path', { d: `M${x - 7},${yv(c) - 8} V${Y0 + 7} H${x + w + 7} V${yv(c) - 8}`, fill: 'none', stroke: '#868e96', 'stroke-width': 12, 'stroke-linejoin': 'round' }, svg);
      cuves.forEach((c) => { rect(svg, c.x, yv(1), LX, U, { fill: '#fff' }); c.g = S.el('g', {}, svg); bac(c.x, LX, 1); if (!moins) eau(c.g, c.x, LX, c.v); else S.el('path', { d: `M${c.x},${yv(c.v)} h${LX}`, stroke: '#1971c2', 'stroke-width': 4, 'stroke-dasharray': '9 7' }, svg); fr(svg, c.x + LX / 2, yv(1) - 38, c.t[0], c.t[1], 25, { fill: '#1864ab' }); });
      cuves.slice(1).forEach((c) => txt(svg, c.x - 22, yv(1) - 38, moins ? '−' : '+', { 'font-size': 30 }));
      rect(svg, GX, yv(CAP), GW, U * CAP, { fill: '#fff' }); const gE = S.el('g', {}, svg); bac(GX, GW, CAP);
      const dv = dep ? dep[0] / dep[1] : 0; eau(gE, GX, GW, dv);
      if (moins && dep[1] > 1) { fr(svg, GX - 42, yv(dv), dep[0], dep[1], 25, { fill: '#1864ab' }); }
      const grad = S.el('g', { 'pointer-events': 'none' }, svg), ov = S.el('g', {}, svg);
      for (let i = 0; i <= CAP; i++) txt(svg, GX - 28, yv(i), String(i), { 'font-size': 22 });
      const M = S.el('g', {}, svg); rect(M, GX - 10, -24, 230, 48, { fill: 'transparent' }); line(M, { x: GX - 4, y: 0 }, { x: GX + GW + 44, y: 0 }, { stroke: '#e03131', 'stroke-width': 5 }); S.el('polygon', { points: `${GX + GW + 40},0 ${GX + GW + 64},-14 ${GX + GW + 64},14`, fill: '#e03131' }, M); const mt = S.el('g', {}, M);
      const dess = () => {
        grad.innerHTML = '';
        [...cuves.map((c) => [c.x, LX, 1]), [GX, GW, CAP]].forEach(([x, w, c]) => { for (let i = 1; i < q * c; i++) line(grad, { x, y: yv(i / q) }, { x: x + w * (i % q ? 0.5 : 1), y: yv(i / q) }, { stroke: '#343a40', 'stroke-width': i % q ? 2.5 : 4 }); });
        M.setAttribute('transform', `translate(0,${yv(m / q)})`); mt.innerHTML = ''; const X = GX + GW + 86;
        if (q === 1 || m === 0) txt(mt, X, 0, String(m / q), { 'font-size': 26, fill: '#c92a2a' }); else fr(mt, X, 0, m, q, 23, { fill: '#c92a2a' });
      };
      const sq = reglage('Parts par bassin', { min: 1, max: 12, val: 1, pas: [1], large: 50, onChange: (v) => { if (v === q) return; m = (m * v) % q === 0 ? (m * v) / q : 0; q = v; if (sm) sm.set(Math.min(m, CAP * q)); else dess(); } });
      let sm = null; sm = reglage('Marque', { min: 0, max: 24, val: 0, pas: [1], large: 110, fmt: (v) => `${v} part${pl(v)}`, onChange: (v) => { m = Math.min(v, CAP * q); if (sm && v > CAP * q) return sm.set(CAP * q); dess(); } });
      S.drag(M, svg, { start: () => (occupe ? false : undefined), move: (p) => sm.set(clamp(Math.round(((Y0 - p.y) / U) * q), 0, CAP * q)) });
      const lancer = () => {
        if (occupe) return;
        const mal = [...T, ...(dep ? [dep] : [])].find((t) => (t[0] * q) % t[1]);
        if (mal) return ctx.pi(`Avec ${q} part${pl(q)} par bassin, le niveau ${F(...mal)} tombe <b>entre deux graduations</b>. Change le nombre de parts.`, 'hint');
        occupe = true; sq.bloque(true); sm.bloque(true); let niv = dv;
        const un = (i) => {
          if (i >= cuves.length) return plus(verdict, 350);
          const c = cuves[i], n0 = niv, n1 = moins ? niv - c.v : niv + c.v;
          anime(plus, 900, (t) => { niv = n0 + (n1 - n0) * t; eau(gE, GX, GW, niv); eau(c.g, c.x, LX, moins ? c.v * t : c.v * (1 - t)); }, () => plus(() => un(i + 1), 250));
        };
        const remet = () => { ov.innerHTML = ''; eau(gE, GX, GW, dv); cuves.forEach((c) => eau(c.g, c.x, LX, moins ? 0 : c.v)); occupe = false; sq.bloque(false); sm.bloque(false); };
        const verdict = () => {
          const v = m / q, vrai = but / q0;
          if (E2(v - vrai)) {
            txt(ov, GX + GW / 2, yv(vrai) - 22, '⛵', { 'font-size': 38, stroke: 'none' });
            const conv = (t) => F((t[0] * q) / t[1], q), [a, b] = simple(m, q);
            ctx.pi(`Le bateau passe ! ${calc} = ${moins ? `${conv(dep)} − ${T.map(conv).join(' − ')}` : T.map(conv).join(' + ')} = <b>${ecr(m, q)}</b>${b !== q && m % q ? ` = ${ecr(a, b)}` : ''}.`, 'good'); return gagne(3600);
          }
          const haut = v > vrai, sN = T.reduce((a, t) => a + t[0], 0), sD = T.reduce((a, t) => a + t[1], 0);
          line(ov, { x: GX, y: yv(vrai) }, { x: GX + GW, y: yv(vrai) }, { stroke: '#2f9e44', 'stroke-width': 6 });
          ctx.fail(!moins && E2(v - sN / sD) ? `${F(sN, sD)} : tu as additionné les nombres du haut <b>et</b> ceux du bas. Mais ça fait moins que l'eau versée : les parts n'ont pas la même taille !`
            : !moins && E2(v - Math.max(...T.map((t) => t[0] / t[1]))) ? 'Tu as compté un seul des deux bacs : il faut les <b>deux</b>.'
              : moins && E2(v - som / q0) ? 'Ta marque montre l\'eau <b>retirée</b>. On cherche l\'eau qui <b>reste</b>.'
                : `La marque est trop ${haut ? 'haute' : 'basse'}. Compte les graduations de chaque bac, puis ${moins ? 'enlève-les' : 'ajoute-les'}.`);
          plus(remet, 3800);
        };
        un(0);
      };
      host.append(sq.el, sm.el, boutons(btn(moins ? '🚰 Vider' : '🚰 Verser', lancer, true))); dess();
      ctx.pi('Choisis en combien de parts graduer les bassins, puis pose la marque rouge.');
      const tous = [...(dep && dep[1] > 1 ? [dep] : []), ...T];
      ctx.setHints([
        `Il faut un découpage qui marche pour <b>toutes</b> les fractions : les niveaux doivent tomber pile sur une graduation.`,
        `Avec <b>${q0} parts</b> : ${tous.map((t) => `${F(...t)} = ${F((t[0] * q0) / t[1], q0)}`).join(' et ')}.`,
        `${moins ? `${(dep[0] * q0) / dep[1]} − ${T.map((t) => (t[0] * q0) / t[1]).join(' − ')}` : T.map((t) => (t[0] * q0) / t[1]).join(' + ')} = <b>${but}</b> parts sur ${q0}.`]);
      demo(() => plus(() => vise(sq, q0, plus, () => vise(sm, but, plus, lancer, 230), 350), 500));
    });
  }

  /* ================================================================ 2. L'ordre des péniches : comparer et ranger */
  const BANQUE = {
    a: [[1, 4], [3, 8], [1, 2], [5, 8], [3, 4], [7, 8], [5, 4], [3, 2], [9, 8]],
    b: [[1, 6], [1, 3], [1, 2], [2, 3], [5, 6], [7, 6], [4, 3], [3, 2], [5, 3]],
    dur: [[1, 4], [1, 3], [5, 12], [1, 2], [7, 12], [2, 3], [3, 4], [5, 6], [13, 12], [5, 4], [4, 3]],
  };
  function buildPeniches(ctx, host, { rounds = ['a', 'b'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const n = kind === 'dur' ? 5 : ctx.easy ? 3 : 4; let C, tri;
      for (;;) {
        C = r.shuffle(BANQUE[ctx.easy && kind !== 'dur' ? 'a' : kind]).slice(0, n).map(([a, d]) => ({ a, d, v: a / d, mix: a > d && r.chance(0.6) })); tri = C.slice().sort((x, y) => x.v - y.v);
        if (C.every((c, i) => c === tri[i]) || new Set(C.map((c) => c.d)).size < 2) continue;
        if (C.some((x) => C.some((y) => x.a > y.a && x.v < y.v))) break; // un piège : plus grand en haut, mais plus petit
      }
      const pas = VW / n, X = (i) => pas * (i + 0.5), U = 120, Y = 120; let ordre = C.slice(), sel = null, occupe = false;
      ctx.consigne.innerHTML = `${L}Chaque péniche s'enfonce d'une fraction de mètre. Range-les de la <b>moins</b> enfoncée à la <b>plus</b> enfoncée.`;
      const svg = S.root(host, VW, 400); rect(svg, 0, 0, VW, Y, { fill: '#e6f4ff' }); rect(svg, 0, Y, VW, 280, { fill: '#a5d8ff' });
      const fond = S.el('g', {}, svg);
      const sol0 = () => { fond.innerHTML = ''; rect(fond, 0, 352, VW, 48, { fill: '#b9a78a' }); txt(fond, 100, 377, 'moins enfoncée', { 'font-size': 18, ...sobre }); txt(fond, VW - 100, 377, 'plus enfoncée', { 'font-size': 18, ...sobre }); line(fond, { x: 190, y: 377 }, { x: VW - 190, y: 377 }, { stroke: BRUN, 'stroke-width': 4 }); S.el('polygon', { points: `${VW - 184},377 ${VW - 204},367 ${VW - 204},387`, fill: BRUN }, fond); };
      sol0(); line(svg, { x: 0, y: Y }, { x: VW, y: Y }, { stroke: '#1971c2', 'stroke-width': 4 });
      const lb = Math.min(140, pas - 18);
      C.forEach((c, k) => {
        c.g = S.el('g', { style: 'cursor:grab' }, svg); c.q = S.el('g', {}, c.g);
        c.coque = S.el('path', { fill: ['#e8590c', '#2f9e44', '#7048e8', '#c2255c', '#1971c2'][k], stroke: '#2b1d0e', 'stroke-width': 3, 'stroke-linejoin': 'round' }, c.g);
        c.forme = (t) => c.coque.setAttribute('d', `M${-lb / 2},-14 H${lb / 2} L${lb / 2 - 16},${t} H${-lb / 2 + 16} Z`); c.forme(26);
        rect(c.g, -34, -76, 68, 62, { rx: 8, fill: '#fff', stroke: '#2b1d0e', 'stroke-width': 3 });
        if (c.mix) { const e = Math.floor(c.a / c.d); txt(c.g, -16, -45, `${e} +`, { 'font-size': 20, stroke: 'none' }); fr(c.g, 18, -45, c.a - e * c.d, c.d, 19); } else fr(c.g, 0, -45, c.a, c.d, 23);
        let dx = 0, x0 = 0, i0 = 0;
        S.drag(c.g, svg, {
          start: (p) => { if (occupe) return false; x0 = p.x; dx = 0; i0 = ordre.indexOf(c); c.g.parentNode.append(c.g); },
          move: (p) => { dx = p.x - x0; c.g.setAttribute('transform', `translate(${clamp(X(i0) + dx, pas / 2, VW - pas / 2)},${Y - 8})`); },
          end: () => { if (Math.abs(dx) < 10) { if (sel && sel !== c) { echange(ordre.indexOf(sel), i0); sel = null; } else sel = sel === c ? null : c; } else { sel = null; const j = clamp(Math.round((X(i0) + dx) / pas - 0.5), 0, n - 1); ordre.splice(i0, 1); ordre.splice(j, 0, c); } place(); },
        });
      });
      const echange = (i, j) => { const t = ordre[i]; ordre[i] = ordre[j]; ordre[j] = t; };
      const place = () => ordre.forEach((c, i) => { c.g.setAttribute('transform', `translate(${X(i)},${Y})`); c.coque.setAttribute('stroke', sel === c ? '#ffd43b' : '#2b1d0e'); c.coque.setAttribute('stroke-width', sel === c ? 7 : 3); });
      place();
      const naviguer = () => {
        if (occupe) return; occupe = true; sel = null; place(); fond.innerHTML = '';
        [0.5, 1, 1.5].forEach((v) => { line(fond, { x: 0, y: Y + v * U }, { x: VW, y: Y + v * U }, { stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '6 8' }); txt(fond, 18, Y + v * U - 11, Atlas.fmt(v), { 'font-size': 15, stroke: 'none', fill: '#1864ab' }); });
        tri.forEach((c, i) => { rect(fond, pas * i, Y + c.v * U + 8, pas, 400 - Y - c.v * U - 8, { fill: '#b9a78a' }); line(fond, { x: pas * i, y: Y + c.v * U + 8 }, { x: pas * (i + 1), y: Y + c.v * U + 8 }, { stroke: BRUN, 'stroke-width': 5 }); });
        anime(plus, 1200, (t) => ordre.forEach((c) => c.forme(Math.max(4, c.v * U * t))), () => {
          const i = ordre.findIndex((c, k) => k + 1 < n && c.v > ordre[k + 1].v);
          if (i < 0) { ctx.pi(`Toutes les péniches passent ! ${ordre.map((c) => ecr(c.a, c.d, c.mix)).join(' &lt; ')}`, 'good'); return gagne(3200); }
          const x = ordre[i], y = ordre[i + 1]; ordre.forEach((c, k) => { if (c.v > tri[k].v + 1e-9) c.coque.setAttribute('stroke', '#e03131'); });
          const A = ecr(x.a, x.d, x.mix), B = ecr(y.a, y.d, y.mix);
          ctx.fail(`Une péniche racle le fond ! ${A} et ${B} sont à l'envers. ${x.a === y.a ? `Même nombre de parts, mais plus on coupe, plus les parts sont <b>petites</b>.`
            : (x.v > 1) !== (y.v > 1) ? 'L\'une dépasse <b>1</b>, l\'autre non.' : (x.v > 0.5) !== (y.v > 0.5) && x.v < 1 ? `Compare chacune à ${F(1, 2)}.` : x.a < y.a ? 'Le nombre du haut ne suffit pas : regarde aussi la <b>taille des parts</b>.' : 'Écris-les avec le <b>même dénominateur</b>.'}`);
          plus(() => { C.forEach((c) => c.forme(26)); sol0(); place(); occupe = false; }, 4400);
        });
      };
      host.append(boutons(btn('⚓ Ouvrir les écluses', naviguer, true)));
      ctx.pi('Fais glisser une péniche à sa place, ou touche deux péniches pour les échanger.');
      const pq = C.reduce((a, c) => ppcm(a, c.d), 1), pet = C.filter((c) => c.v < 1), gr = C.filter((c) => c.v > 1);
      ctx.setHints([
        gr.length && pet.length ? `Trie d'abord : lesquelles dépassent <b>1</b> ? (le haut est plus grand que le bas, ou c'est écrit « 1 + … »)` : `Compare chaque fraction à ${F(1, 2)} : le haut est-il plus grand que la moitié du bas ?`,
        `Écris-les toutes en <b>${pq}<sup>es</sup></b> : les parts auront la même taille.`,
        C.map((c) => `${ecr(c.a, c.d, c.mix)} = ${F((c.a * pq) / c.d, pq)}`).join(' ; ')]);
      demo(() => { const un = (i) => { if (i >= n) return plus(naviguer, 400); const j = ordre.indexOf(tri[i]); if (j !== i) { echange(i, j); place(); return plus(() => un(i + 1), 900); } un(i + 1); }; plus(() => un(0), 600); });
    });
  }

  /* ================================================================ 3. Les vannes : entier × fraction */
  function buildVannes(ctx, host, { rounds = ['prevoir', 'ouvrir'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const prev = kind === 'prevoir'; let a, b, n;
      do { [a, b] = r.pick(ctx.easy ? [[1, 2], [1, 3], [1, 4], [2, 3]] : [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6], [3, 8]]); n = r.int(prev ? 2 : 3, ctx.easy ? 5 : 7); } while (n * a <= b || n * a > 4 * b || (n * a) % b === 0);
      const tot = n * a, EE = Math.floor(tot / b), R = tot - EE * b, NB = 4, U = 220, Y0 = 300, BW = 130, X = (i) => 70 + i * 178; let occupe = false;
      ctx.consigne.innerHTML = prev ? `${L}La vanne verse ${F(a, b)} de bassin à chaque ouverture. Le gardien l'ouvre <b>${n} fois</b>. Annonce le niveau avant de verser.`
        : `${L}Chaque ouverture verse ${F(a, b)} de bassin. Il faut remplir jusqu'à la ligne rouge : <b>${ecr(tot, b, true)}</b>. Combien d'ouvertures ?`;
      const svg = S.root(host, VW, 360); rect(svg, 0, 0, VW, 360, { fill: '#e6f1e0' }); rect(svg, 0, Y0 + 12, VW, 60, { fill: '#b9a78a' });
      const eaux = S.el('g', {}, svg), ov = S.el('g', {}, svg);
      for (let i = 0; i < NB; i++) {
        S.el('path', { d: `M${X(i) - 6},${Y0 - U - 6} V${Y0 + 6} H${X(i) + BW + 6} V${Y0 - U - 6}`, fill: 'none', stroke: '#868e96', 'stroke-width': 12, 'stroke-linejoin': 'round' }, svg);
        for (let j = 1; j <= b; j++) line(svg, { x: X(i), y: Y0 - (j / b) * U }, { x: X(i) + (j === b ? 16 : 34), y: Y0 - (j / b) * U }, { stroke: '#343a40', 'stroke-width': 2.5 });
        txt(svg, X(i) + BW / 2, Y0 + 34, `bassin ${i + 1}`, { 'font-size': 18, ...sobre });
      }
      eaux.parentNode.insertBefore(eaux, eaux.parentNode.children[2]);
      const repere = (p, v, col) => { const i = Math.min(NB - 1, Math.ceil(v - 1e-9) - 1), f = v - i; line(p, { x: X(i) - 14, y: Y0 - f * U }, { x: X(i) + BW + 14, y: Y0 - f * U }, { stroke: col, 'stroke-width': 6, 'stroke-dasharray': '12 7' }); };
      if (!prev) repere(ov, tot / b, '#e03131');
      const verse = (k, t) => { // k ouvertures finies + une fraction t de la suivante ; couleurs alternées
        eaux.innerHTML = '';
        for (let o = 0; o < Math.ceil(k + t); o++) { let de = (o * a) / b; const fin = Math.min(NB, ((o + (o < k ? 1 : t)) * a) / b); while (de < fin - 1e-9) { const i = Math.floor(de + 1e-9), h1 = Math.min(i + 1, fin); rect(eaux, X(i), Y0 - (h1 - i) * U, BW, (h1 - de) * U, { fill: o % 2 ? '#74c0fc' : '#339af0' }); de = h1; } }
      };
      const st = prev ? [reglage('Bassins pleins', { min: 0, max: 4, val: 0, pas: [1], large: 60 }), reglage(`Et en plus`, { min: 0, max: n * b, val: 0, pas: [1], large: 80, fmt: (v) => (v ? F(v, b) : '0') })] : [reglage('Ouvertures', { min: 1, max: Math.floor((4 * b) / a), val: 1, pas: [1], large: 60 })];
      const lancer = () => {
        if (occupe) return; occupe = true; st.forEach((s) => s.bloque(true));
        const N = prev ? n : st[0].get(), va = (k) => { if (k >= N) return plus(verdict, 400); anime(plus, 520, (t) => verse(k, t), () => plus(() => va(k + 1), 130)); };
        const e = prev ? st[0].get() : 0, f = prev ? st[1].get() : 0; if (prev && e * b + f > 0 && e * b + f <= 4 * b) repere(ov, e + f / b, '#e03131');
        const verdict = () => {
          const ok = prev ? e * b + f === tot : N === n;
          if (ok) { ctx.pi(`Pile au niveau ! ${n} × ${F(a, b)} = ${F(tot, b)} = <b>${ecr(tot, b, true)}</b>. On multiplie le nombre du haut : la <b>taille des parts</b> ne change pas.`, 'good'); return gagne(3400); }
          if (prev) ctx.fail(e * b + f === a ? `Tu as annoncé l'eau d'<b>une seule</b> ouverture. La vanne s'ouvre ${n} fois.` : e * b + f === n * b + a ? `Tu as <b>ajouté</b> ${n} et ${F(a, b)}. Ici, on verse ${n} <b>fois</b> ${F(a, b)}.` : `Ton annonce est trop ${e * b + f > tot ? 'haute' : 'basse'}. Compte toutes les parts versées, puis fais des bassins de ${b} parts.`);
          else ctx.fail(`${N} ouverture${pl(N)} : ${N} × ${F(a, b)} = ${F(N * a, b)}. ${N > n ? 'Ça <b>dépasse</b> la ligne rouge.' : 'La ligne rouge n\'est <b>pas atteinte</b>.'}`);
          plus(() => { verse(0, 0); ov.innerHTML = ''; if (!prev) repere(ov, tot / b, '#e03131'); occupe = false; st.forEach((s) => s.bloque(false)); }, 3600);
        };
        va(0);
      };
      host.append(...st.map((s) => s.el), boutons(btn('🔧 Ouvrir la vanne', lancer, true)));
      ctx.pi(prev ? 'Annonce combien de bassins seront pleins, et ce qu\'il y aura en plus.' : 'Choisis le nombre d\'ouvertures, puis ouvre la vanne.');
      ctx.setHints(prev ? [
        `Une ouverture verse <b>${a} part${pl(a)}</b>. Un bassin plein, c'est ${b} parts.`,
        `${n} ouvertures : ${n} × ${a} = <b>${tot} parts</b>, donc ${F(tot, b)}.`,
        `Dans ${tot} parts, on fait ${EE} bassin${pl(EE)} de ${b} parts. Il reste ${R} part${pl(R)}.`] : [
        `Compte tout en parts : un bassin plein, c'est <b>${b} parts</b>.`,
        `${ecr(tot, b, true)}, c'est ${EE} × ${b} + ${R} = <b>${tot} parts</b>.`,
        `Une ouverture verse ${a} part${pl(a)} : ${tot} ÷ ${a} = ${n}.`]);
      demo(() => plus(() => (prev ? vise(st[0], EE, plus, () => vise(st[1], R, plus, lancer, 300), 400) : vise(st[0], n, plus, lancer, 350)), 500));
    });
  }

  /* ================================================================ La carte */
  const W = 30, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T');
    m.rect(0, 12, 29, 13, '=');             // chemin de halage (d'ouest en est)
    m.rect(1, 5, 28, 8, '~');               // le grand canal
    m.rect(9, 4, 10, 9, '_'); m.rect(19, 4, 20, 9, '_');   // deux ponts
    m.rect(9, 9, 10, 12, '='); m.rect(19, 9, 20, 12, '='); m.rect(9, 2, 20, 3, '=');
    m.rect(5, 10, 8, 11, '#'); m.rect(22, 10, 25, 11, '#');
    m.sprinkle(',', 5, 4); m.sprinkle('*', 12, 7);
    [[3, 2, 'T'], [6, 3, 'B'], [24, 2, 'Y'], [26, 3, 'B'], [4, 15, 'T'], [8, 16, 'Y'], [14, 15, 'B'], [18, 16, 'T'], [23, 15, 'B'], [26, 16, 'T'], [1, 10, 'B'], [28, 10, 'B']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(3, 11, 'S'); m.set(6, 15, 'b'); m.set(21, 14, 'k'); m.set(12, 15, 'C');
  });

  const barre = (p, x, y, w, n, d, col) => { rect(p, x, y, w, 40, { fill: '#fff', stroke: BRUN, 'stroke-width': 3 }); for (let i = 0; i < n; i++) rect(p, x + (i * w) / d, y, w / d, 40, { fill: col }); for (let i = 0; i <= d; i++) line(p, { x: x + (i * w) / d, y }, { x: x + (i * w) / d, y: y + 40 }, { stroke: BRUN, 'stroke-width': 2.5 }); };
  const PEN = ['#f1f3f5', '#343a40'];
  Atlas.region({
    id: 'ecluse', num: 10, name: 'L\'Écluse', chapter: 'Fractions (2)',
    map, spawn: { x: 2, y: 12 },
    theme: { sky: '#bfe3f7', grass: ['#7fbf6a', '#74b55f', '#8bc976'], path: '#d9bd8c', tuft: '#4f9447', outside: '#6fae5a' },
    signs: { '3,11': '<b>Le Grand Canal</b><br>« On n\'ajoute que des parts de même taille. »<br>→ le lac Miroir' },
    exits: [{ x: 0, y: 12, to: 'boulangerie' }, { x: 0, y: 13, to: 'boulangerie' },
      { x: 29, y: 12, to: 'lac', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 29, y: 13, to: 'lac', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [
      { x: 13, y: 6, t: 'mod:peniche', w: 3, d: 1, e: 1 }, { x: 3, y: 7, t: 'mod:peniche', w: 3, d: 1, e: 0.95 }, { x: 24, y: 6, t: 'mod:peniche', w: 3, d: 1, e: 0.95 },
      { x: 12, y: 9, t: 'mod:roue_eau', w: 2, d: 1, e: 1.1 },
      { x: 3, y: 9, t: 'mod:vanne', solid: true }, { x: 22, y: 9, t: 'mod:vanne', solid: true },
      { x: 15, y: 14, stamp: 'maison_bois' },
    ],
    npcs: [
      { id: 'capucine', x: 8, y: 10, t: 'dungeon:99', name: 'Capucine, l\'éclusière', look: { top: '#1864ab', bottom: PEN[1], hair: '#862e0f', style: 'queue', hat: 'kepi', hatColor: '#1864ab' },
        talk: (A) => (A.done('bassin') ? ['Le bassin est pile au bon niveau, et le bateau est passé !', `Des demis et des tiers, ça ne s'ajoute pas directement. En <b>sixièmes</b>, si !`]
          : ['Je dois verser deux bacs dans le grand bassin. Jusqu\'où va monter l\'eau ?', 'Les bacs n\'ont pas les mêmes graduations… Trouve un découpage qui marche pour les deux.']) },
      { id: 'barnabe', x: 18, y: 3, t: 'dungeon:111', name: 'Barnabé, le marinier', look: { top: '#f1f3f5', bottom: '#1c4e80', hair: '#ced4da', style: 'court', beard: '#ced4da', hat: 'bandana', hatColor: '#c92a2a' },
        talk: (A) => (A.done('peniches') ? ['Pas une seule péniche n\'a raclé. Chapeau !', `${F(3, 8)} ou ${F(3, 4)} ? Autant de parts, mais les huitièmes sont plus petits.`]
          : ['Mes péniches sont plus ou moins chargées. Dans le mauvais ordre, elles raclent le fond !', 'Range-les de la moins enfoncée à la plus enfoncée.']) },
      { id: 'tom', x: 24, y: 11, t: 'dungeon:88', name: 'Tom, l\'apprenti', look: { top: '#e8590c', bottom: '#495057', hair: '#f2c14e', style: 'meches', scale: 0.84 },
        talk: (A) => (A.done('vannes') ? ['J\'annonce le niveau avant d\'ouvrir, maintenant. Et j\'ai juste !', `3 fois ${F(2, 5)}, c'est ${F(6, 5)} : un bassin plein et ${F(1, 5)}.`]
          : ['Hier, j\'ai ouvert la vanne trop de fois… tout a débordé.', 'Tu m\'aides à prévoir le niveau ?']) },
    ],
    objects: [
      { id: 'o-bassin', x: 6, y: 10, t: 'mod:vanne', kind: 'enigme', enigme: 'bassin' },
      { id: 'o-peniches', x: 15, y: 3, t: 'mod:signal', kind: 'enigme', enigme: 'peniches' },
      { id: 'o-vannes', x: 23, y: 10, t: 'mod:etabli', kind: 'enigme', enigme: 'vannes' },
      { id: 'o-gardien', x: 12, y: 11, t: 'dungeon:87', name: 'Le Maître du Canal', kind: 'gardien', look: { top: '#0b7285', bottom: '#212529', hair: '#495057', style: 'court', moustache: '#495057', hat: 'kepi', hatColor: '#0b7285', scale: 1.12 },
        notReady: 'On ne passe pas ! Reviens quand le bassin, les péniches et les vannes seront réglés.',
        intro: ['Trois écluses de suite, et une réserve d\'eau qui n\'est pas infinie.', 'D\'abord, cinq péniches à ranger. Ensuite, dis-moi ce qu\'il restera dans la réserve !'] },
    ],
    treasure: { x: 6, y: 15, needs: 'couteau', hint: 'Ce tonneau est ficelé en plein de parts égales… Il faudrait un bon <b>couteau</b>. (On le gagne à la Boulangerie.)', text: 'Tu coupes la ficelle avec le Couteau à parts : des pièces !' },
    lesson: [
      { text: 'On n\'ajoute que des parts de <b>même taille</b>. On découpe pareil, puis on compte les parts.', svg: (el) => {
        const s = S.root(el, 400, 230);
        barre(s, 70, 14, 300, 1, 2, '#74c0fc'); fr(s, 34, 34, 1, 2, 20); barre(s, 70, 70, 300, 1, 3, '#ffa94d'); fr(s, 34, 90, 1, 3, 20);
        barre(s, 70, 138, 300, 5, 6, '#ffa94d'); for (let i = 0; i < 3; i++) rect(s, 70 + i * 50, 138, 50, 40, { fill: '#74c0fc', stroke: BRUN, 'stroke-width': 2.5 });
        fr(s, 110, 208, 3, 6, 16); txt(s, 136, 208, '+', { 'font-size': 20 }); fr(s, 162, 208, 2, 6, 16); txt(s, 190, 208, '=', { 'font-size': 20 }); fr(s, 218, 208, 5, 6, 16, { fill: '#2f9e44' });
      } },
      { text: `Même nombre en haut : plus on coupe, plus c'est <b>petit</b>. ${F(3, 8)} &lt; ${F(3, 4)}.`, svg: (el) => { const s = S.root(el, 400, 180); barre(s, 70, 30, 300, 3, 4, '#8ce99a'); fr(s, 34, 50, 3, 4, 20); barre(s, 70, 104, 300, 3, 8, '#ffa94d'); fr(s, 34, 124, 3, 8, 20); } },
      { text: 'Pour comparer : regarde d\'abord <b>1</b>, puis la <b>moitié</b>. Sinon, même dénominateur.', svg: (el) => {
        const s = S.root(el, 400, 170), x = (v) => 40 + v * 210; line(s, { x: x(0), y: 90 }, { x: x(1.6), y: 90 }, { stroke: BRUN, 'stroke-width': 5 });
        [[0, '0'], [0.5, null], [1, '1']].forEach(([v, t]) => { line(s, { x: x(v), y: 76 }, { x: x(v), y: 104 }, { stroke: BRUN, 'stroke-width': 4 }); if (t) txt(s, x(v), 128, t, { 'font-size': 22 }); else fr(s, x(v), 136, 1, 2, 18); });
        [[3, 8, '#e8590c'], [5, 8, '#2f9e44'], [5, 4, '#1864ab']].forEach(([a, b, c]) => { S.el('circle', { cx: x(a / b), cy: 90, r: 8, fill: c, stroke: '#fff', 'stroke-width': 2 }, s); fr(s, x(a / b), 44, a, b, 20, { fill: c }); });
      } },
      { text: `3 × ${F(2, 5)} = ${F(6, 5)} : on multiplie le nombre de parts. Leur <b>taille</b> ne change pas.`, svg: (el) => {
        const s = S.root(el, 400, 170), c = ['#339af0', '#ffa94d', '#8ce99a']; [0, 1].forEach((k) => barre(s, 20 + k * 190, 30, 170, 0, 5, '#fff'));
        for (let i = 0; i < 6; i++) { const k = Math.floor(i / 5); rect(s, 20 + k * 190 + (i % 5) * 34, 30, 34, 40, { fill: c[Math.floor(i / 2)], stroke: BRUN, 'stroke-width': 2.5 }); }
        fr(s, 130, 122, 6, 5, 24, { fill: '#e8590c' }); txt(s, 178, 122, '=  1  +', { 'font-size': 24, stroke: 'none' }); fr(s, 238, 122, 1, 5, 24, { fill: '#e8590c' });
      } },
      { text: `À toi ! Découpe les deux barres pareil, pour pouvoir ajouter ${F(1, 2)} et ${F(1, 4)}.`, act: (el, done) => {
        const s = S.root(el, 500, 170), g = S.el('g', {}, s); let fini = false;
        const st = reglage('Parts', { min: 1, max: 8, val: 1, pas: [1], large: 40, onChange: (q) => {
          g.innerHTML = ''; [[1, 2, 24, '#74c0fc'], [1, 4, 96, '#ffa94d']].forEach(([a, b, y, c]) => { rect(g, 80, y, 360, 44, { fill: '#fff' }); rect(g, 80, y, (360 * a) / b, 44, { fill: c }); for (let i = 0; i <= q; i++) line(g, { x: 80 + (i * 360) / q, y }, { x: 80 + (i * 360) / q, y: y + 44 }, { stroke: BRUN, 'stroke-width': 3 }); line(g, { x: 80, y }, { x: 440, y }, { stroke: BRUN, 'stroke-width': 3 }); line(g, { x: 80, y: y + 44 }, { x: 440, y: y + 44 }, { stroke: BRUN, 'stroke-width': 3 }); fr(g, 40, y + 22, a, b, 22); });
          if (q === 4 && !fini) { fini = true; st.bloque(true); done(); } } });
        el.append(st.el);
      } },
    ],
    enigmes: {
      bassin: { title: 'Remplir le bassin', consigne: '', build: (ctx) => buildBassin(ctx, ctx.el, { onSolved: () => ctx.win('Le bateau est passé ! Pour ajouter ou enlever des fractions : <b>même découpage</b> d\'abord, puis on compte les parts.') }) },
      peniches: { title: 'L\'ordre des péniches', consigne: '', build: (ctx) => buildPeniches(ctx, ctx.el, { onSolved: () => ctx.win('Le convoi est passé ! On compare à <b>1</b>, à la <b>moitié</b>, ou on écrit avec le <b>même dénominateur</b>.') }) },
      vannes: { title: 'Les vannes', consigne: '', build: (ctx) => buildVannes(ctx, ctx.el, { onSolved: () => ctx.win('Tu maîtrises les vannes ! Multiplier par un entier, c\'est prendre <b>plus de parts</b>, de la même taille.') }) },
    },
    gardien: {
      title: 'Le Grand Canal', consigne: '',
      build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildPeniches(ctx, ctx.el, { rounds: ['dur'], lead, onSolved: ok }),
        (lead) => buildBassin(ctx, ctx.el, { rounds: ['reserve'], lead, onSolved: () => ctx.win('Les trois écluses sont franchies ! Voici la page de l\'Atlas, et ma Clé des vannes.') })),
    },
    tool: { id: 'cle', name: 'Clé des vannes', icon: '<svg viewBox="0 0 30 30"><circle cx="9" cy="9" r="6" fill="none" stroke="#0b7285" stroke-width="3.5"/><path d="M13.5,13.5 L26,26 M20,20 L24,16 M23.5,23.5 L27,20" stroke="#0b7285" stroke-width="3.5" stroke-linecap="round"/></svg>' },
  });
})();

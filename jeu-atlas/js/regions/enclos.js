/* L'Atlas perdu — région 15 : Les Enclos (Périmètres)
   Épreuves : la clôture juste (un tour de N mètres exactement), dérouler la roue (périmètre du disque = π × diamètre),
   la piste de course (contour d'une figure composée). Gardien : la Grande Transhumance.
   Choix mathématiques : jeu-aventure-6e/MATHS-14-16.md */
(function () {
  'use strict';
  const { svg: S, fmt } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, clamp, s: pl, VW } = Atlas.O;
  const BRUN = '#6b4423', sobre = { stroke: 'none', fill: BRUN }, r1 = (v) => Math.round(v * 100) / 100;

  /* ================================================================ 1. La clôture juste */
  const NX = 14, NY = 8, C = 50, cle = (x, y) => x + ',' + y;
  const VOIS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const tour = (E) => { let n = 0; E.forEach((k) => { const [x, y] = k.split(',').map(Number); VOIS.forEach(([a, b]) => { if (!E.has(cle(x + a, y + b))) n++; }); }); return n; };
  const unSeul = (E) => { if (!E.size) return false; const vu = new Set(), q = [[...E][0]]; while (q.length) { const k = q.pop(); if (vu.has(k)) continue; vu.add(k); const [x, y] = k.split(',').map(Number); VOIS.forEach(([a, b]) => { const j = cle(x + a, y + b); if (E.has(j)) q.push(j); }); } return vu.size === E.size; };
  function scene(r, kind, easy) {
    for (;;) {
      const w = r.int(4, kind === 'coin' ? 6 : 7), h = r.int(3, 5), x0 = r.int(1, NX - w - 1), y0 = r.int(1, NY - h - 1), sol = new Set(), roc = [], mou = [];
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) sol.add(cle(x0 + i, y0 + j));
      if (kind === 'coin') { // un coin interdit : la forme en L a le même tour que le rectangle
        const cx = r.pick([0, w - 1]), cy = r.pick([0, h - 1]); sol.delete(cle(x0 + cx, y0 + cy)); roc.push([x0 + cx, y0 + cy]);
      } else { // une ou deux encoches au milieu d'un côté : 2 longueurs de plus à chaque fois
        const e = r.int(1, w - 2), haut = r.chance(0.5); sol.delete(cle(x0 + e, y0 + (haut ? 0 : h - 1))); roc.push([x0 + e, y0 + (haut ? 0 : h - 1)]);
        if (kind === 'deux') { const f = r.int(1, w - 2); if (h < 4) continue; sol.delete(cle(x0 + f, y0 + (haut ? h - 1 : 0))); roc.push([x0 + f, y0 + (haut ? h - 1 : 0)]); }
      }
      if (!unSeul(sol)) continue;
      const lib = r.shuffle([...sol]).map((k) => k.split(',').map(Number));
      [[(p) => p[0] === x0], [(p) => p[0] === x0 + w - 1], [(p) => p[1] === y0], [(p) => p[1] === y0 + h - 1]].forEach(([f]) => { if (!mou.some(f)) mou.push(lib.find(f)); });
      if (kind !== 'coin') roc.forEach(([x, y]) => [-1, 1].forEach((d) => { if (!mou.some((p) => p[0] === x + d && p[1] === y)) mou.push([x + d, y]); })); // des moutons de part et d'autre : il faut contourner
      const u = kind === 'coin' ? 1 : easy ? 2 : r.pick([2, 5]), P = tour(sol);
      if (P === sol.size || P * u === sol.size) continue; // l'aire et le périmètre ne doivent pas se confondre
      return { sol, roc, mou, u, N: P * u, P };
    }
  }
  function buildCloture(ctx, host, { rounds = ['coin', 'encoche'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const { sol, roc, mou, u, N, P } = scene(r, kind, ctx.easy), OX = 50, OY = 14; let E = new Set(), occupe = false;
      const surRoc = (k) => roc.some((p) => cle(...p) === k);
      ctx.consigne.innerHTML = `${L}Tu as <b>exactement ${N} m</b> de clôture. Peins un enclos avec <b>tous les moutons</b> dedans, sans rocher. Un côté de carreau mesure <b>${u} m</b>.`;
      const svg = S.root(host, VW, NY * C + 60); rect(svg, 0, 0, VW, NY * C + 60, { fill: '#b9dd8f' });
      const gE = S.el('g', {}, svg), gG = S.el('g', {}, svg), gF = S.el('g', {}, svg);
      for (let i = 0; i <= NX; i++) line(gG, { x: OX + i * C, y: OY }, { x: OX + i * C, y: OY + NY * C }, { stroke: '#8fb866', 'stroke-width': 1.5 });
      for (let j = 0; j <= NY; j++) line(gG, { x: OX, y: OY + j * C }, { x: OX + NX * C, y: OY + j * C }, { stroke: '#8fb866', 'stroke-width': 1.5 });
      line(svg, { x: OX, y: OY + NY * C + 16 }, { x: OX + C, y: OY + NY * C + 16 }, { stroke: '#c92a2a', 'stroke-width': 5 }); txt(svg, OX + C + 34, OY + NY * C + 16, `${u} m`, { 'font-size': 20, fill: '#c92a2a' });
      roc.forEach(([x, y]) => { S.el('path', { d: `M${OX + x * C + 6},${OY + y * C + 42} l5,-24 l16,-11 l15,9 l4,26 z`, fill: '#868e96', stroke: '#495057', 'stroke-width': 3, 'stroke-linejoin': 'round' }, gG); });
      const ani = mou.map(([x, y]) => txt(gF, OX + (x + 0.5) * C, OY + (y + 0.55) * C, '🐑', { 'font-size': 32, stroke: 'none', 'pointer-events': 'none' }));
      const gB = S.el('g', { 'pointer-events': 'none' }, svg);
      const dess = () => { gE.innerHTML = ''; E.forEach((k) => { const [x, y] = k.split(',').map(Number); rect(gE, OX + x * C, OY + y * C, C, C, { fill: '#ffe39a' }); }); };
      const Z = rect(svg, OX, OY, NX * C, NY * C, { fill: 'transparent' }); let met = true, der = null;
      const ou = (p) => { const x = Math.floor((p.x - OX) / C), y = Math.floor((p.y - OY) / C); return x < 0 || y < 0 || x >= NX || y >= NY ? null : cle(x, y); };
      const peint = (k) => { if (!k || k === der) return; der = k; if (met && surRoc(k)) return ctx.pi('Un rocher : la clôture doit le contourner.', 'hint'); if (met) E.add(k); else E.delete(k); dess(); };
      const geste = Atlas.O.trace((p) => peint(ou(p)));
      S.drag(Z, svg, { start: (p) => { if (occupe) return false; met = !E.has(ou(p)); der = null; geste.debut(p); }, move: (p) => geste.suite(p) });
      const cotes = () => { // le contour, dans l'ordre d'une promenade
        const seg = []; E.forEach((k) => { const [x, y] = k.split(',').map(Number); if (!E.has(cle(x, y - 1))) seg.push([x, y, x + 1, y]); if (!E.has(cle(x + 1, y))) seg.push([x + 1, y, x + 1, y + 1]); if (!E.has(cle(x, y + 1))) seg.push([x + 1, y + 1, x, y + 1]); if (!E.has(cle(x - 1, y))) seg.push([x, y + 1, x, y]); });
        const o = [seg.shift()]; while (seg.length) { const d = o[o.length - 1], i = seg.findIndex((q) => q[0] === d[2] && q[1] === d[3]); o.push(seg.splice(i < 0 ? 0 : i, 1)[0]); } return o;
      };
      const cloturer = () => {
        if (occupe) return;
        if (mou.some((p) => !E.has(cle(...p)))) return ctx.pi('Un mouton est resté dehors : agrandis l\'enclos.', 'hint');
        if (!unSeul(E)) return ctx.pi('L\'enclos doit être d\'un seul morceau.', 'hint');
        for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) if (!E.has(cle(x, y)) && VOIS.every(([a, b]) => E.has(cle(x + a, y + b)))) return ctx.pi('Il y a un trou au milieu de ton enclos : peins-le.', 'hint');
        occupe = true; const T = cotes(), m = T.length * u, pose = Math.min(T.length, Math.floor(N / u)); let i = 0;
        const px = ([a, b, c, d]) => [{ x: OX + a * C, y: OY + b * C }, { x: OX + c * C, y: OY + d * C }], cpt = txt(gB, 560, OY + NY * C + 18, '', { 'font-size': 24 });
        const un = () => {
          if (i < pose) { const [a, b] = px(T[i]); line(gB, a, b, { stroke: '#7c4a1e', 'stroke-width': 8 }); i++; cpt.textContent = `Clôture posée : ${i * u} m sur ${N} m`; return plus(un, 1100 / T.length + 15); }
          if (m === N) { ctx.pi(`Le tour est fermé : <b>${T.length} côtés de ${u} m = ${N} m</b>. Le périmètre, c'est la longueur du <b>contour</b>.`, 'good'); return gagne(2800); }
          if (m > N) { for (let j = pose; j < T.length; j++) { const [a, b] = px(T[j]); line(gB, a, b, { stroke: '#e03131', 'stroke-width': 6, 'stroke-dasharray': '6 8' }); } ani.forEach((a, j) => { if (j === 0) a.setAttribute('x', 770); }); }
          ctx.fail(E.size * u === N || E.size === N ? `Ton enclos a ${E.size} <b>carreaux</b>. Mais la clôture fait le <b>tour</b> : compte les côtés du bord, pas les carreaux.`
            : u > 1 && T.length === N ? `Ton contour a ${T.length} côtés de carreau. Chaque côté mesure <b>${u} m</b>, pas 1 m.`
              : m > N ? `Le tour mesure ${m} m : il <b>manque</b> ${m - N} m de clôture, un mouton s'échappe !` : `Le tour mesure ${m} m : il te <b>reste</b> ${N - m} m de clôture. Il faut tout utiliser.`);
          plus(() => { gB.innerHTML = ''; ani[0].setAttribute('x', OX + (mou[0][0] + 0.5) * C); occupe = false; }, 3800);
        };
        un();
      };
      host.append(boutons(btn('↺ Effacer', () => { if (!occupe) { E = new Set(); dess(); } }), btn('🐑 Poser la clôture', cloturer, true)));
      ctx.pi('Glisse ton doigt pour peindre. Repasse sur une case peinte pour l\'effacer.');
      ctx.setHints([
        'Le <b>périmètre</b>, c\'est la longueur du tour. Compte les côtés de carreau sur le bord de l\'enclos.',
        u > 1 ? `Un côté mesure ${u} m : ${N} ÷ ${u} = <b>${P} côtés</b> de carreau sur le contour.` : `Il faut <b>${P} côtés</b> de carreau sur le contour. Enlever un coin ne change pas le tour !`,
        kind === 'coin' ? 'Peins le plus petit rectangle qui contient tous les moutons, puis enlève le coin du rocher : le tour reste le même.' : 'Peins le plus petit rectangle qui contient tous les moutons, puis creuse juste la case du rocher : l\'encoche ajoute 2 côtés.']);
      demo(() => { E = new Set(); dess(); const L2 = [...sol].sort((a, b) => { const [x, y] = a.split(','), [z, t] = b.split(','); return y - t || x - z; }); const un = (i) => { if (i >= L2.length) return plus(cloturer, 500); E.add(L2[i]); dess(); plus(() => un(i + 1), 110); }; plus(() => un(0), 400); });
    });
  }

  /* ================================================================ 2. Dérouler la roue */
  function buildRoue(ctx, host, { rounds = ['tour', 'rayon'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const ray = kind === 'rayon', d = ray ? r.pick(ctx.easy ? [100, 200] : [40, 60, 80, 100]) : r.pick(ctx.easy ? [10, 100] : [20, 30, 40, 50]), n = ray ? r.pick(ctx.easy ? [10] : [5, 10, 20]) : 1;
      const cm = r1(3.14 * d * n), but = ray ? r1(cm / 100) : cm, un = ray ? 'm' : 'cm', max = Math.ceil((but * 1.55) / (ray ? 5 : 20)) * (ray ? 5 : 20), X0 = 70, PX = 640 / max, Y = 270;
      const dm = (ray ? d / 100 : d) * PX, R = clamp(dm / 2, 4, 70); let occupe = false;
      ctx.consigne.innerHTML = ray ? `${L}Le <b>rayon</b> de la roue mesure <b>${d / 2} cm</b>. Où sera-t-elle après <b>${n} tours</b> ? Plante le drapeau, en <b>mètres</b>. (π ≈ 3,14)`
        : `${L}Le <b>diamètre</b> de la roue mesure <b>${d} cm</b>. Où sera-t-elle après <b>1 tour</b> ? Plante le drapeau. (π ≈ 3,14)`;
      const svg = S.root(host, VW, 370); rect(svg, 0, 0, VW, Y, { fill: '#dff0fb' }); rect(svg, 0, Y, VW, 100, { fill: '#e2c48e' }); line(svg, { x: X0, y: Y }, { x: X0 + 640, y: Y }, { stroke: BRUN, 'stroke-width': 4 });
      const pg = [1, 2, 5, 10, 20, 50, 100].find((p) => max / p <= 11);
      for (let v = 0; v <= max; v += pg) { line(svg, { x: X0 + v * PX, y: Y }, { x: X0 + v * PX, y: Y + 14 }, { stroke: BRUN, 'stroke-width': 3 }); txt(svg, X0 + v * PX, Y + 30, String(v), { 'font-size': 17, stroke: 'none' }); }
      txt(svg, X0 + 676, Y + 6, un, { 'font-size': 19, ...sobre });
      // la roue vue de près, avec sa mesure
      const gx = 640, gy = 92, gr = 70; S.el('circle', { cx: gx, cy: gy, r: gr, fill: '#fff4e0', stroke: BRUN, 'stroke-width': 9 }, svg); S.el('circle', { cx: gx, cy: gy, r: 6, fill: BRUN }, svg);
      line(svg, { x: gx - (ray ? 0 : gr), y: gy }, { x: gx + gr, y: gy }, { stroke: '#c92a2a', 'stroke-width': 4 }); txt(svg, ray ? gx + gr / 2 : gx, gy - 18, `${ray ? d / 2 : d} cm`, { 'font-size': 21, fill: '#c92a2a' });
      const gR = S.el('g', {}, svg), ov = S.el('g', {}, svg);
      const roue = (x, a) => { gR.innerHTML = ''; const cx = X0 + x * PX, cy = Y - R; S.el('circle', { cx, cy, r: R, fill: '#fff4e0', stroke: BRUN, 'stroke-width': Math.max(2, R / 9) }, gR); for (let i = 0; i < 4; i++) { const t = a + (i * Math.PI) / 2; line(gR, { x: cx, y: cy }, { x: cx + R * Math.cos(t), y: cy + R * Math.sin(t) }, { stroke: i ? BRUN : '#e03131', 'stroke-width': i ? Math.max(1, R / 16) : Math.max(2.5, R / 9) }); } };
      roue(0, Math.PI / 2);
      const F = S.el('g', {}, svg); rect(F, -24, -90, 60, 100, { fill: 'transparent' }); line(F, { x: 0, y: 0 }, { x: 0, y: -80 }, { stroke: '#2b1d0e', 'stroke-width': 4 }); S.el('path', { d: 'M0,-80 l34,12 l-34,12 z', fill: '#e03131' }, F);
      const st = reglage('Drapeau', { min: 0, max, val: 0, pas: ray ? [10, 1, 0.1, 0.01] : [10, 1, 0.1], large: 110, fmt: (v) => `${fmt(v)} ${un}`, onChange: (v) => F.setAttribute('transform', `translate(${X0 + v * PX},${Y})`) });
      S.drag(F, svg, { start: () => (occupe ? false : undefined), move: (p) => st.set(Math.round((p.x - X0) / PX)) });
      const rouler = () => {
        if (occupe) return; occupe = true; st.bloque(true); const v = st.get();
        anime(plus, 2000, (t) => { roue(but * t, Math.PI / 2 + t * n * 2 * Math.PI); }, () => {
          // la trace d'UN tour, mesurée en diamètres
          const dv = ray ? d / 100 : d; if (!ray) for (let i = 0; i < 4; i++) { const a = X0 + i * dv * PX, b = X0 + Math.min(3.14, i + 1) * dv * PX; line(ov, { x: a, y: Y - 6 }, { x: b, y: Y - 6 }, { stroke: ['#1c7ed6', '#2f9e44', '#1c7ed6', '#e8590c'][i], 'stroke-width': 9, 'stroke-linecap': 'butt' }); if (i < 3 && dv * PX > 40) txt(ov, (a + b) / 2, Y - 26, `${i + 1}`, { 'font-size': 18 }); }
          if (Math.abs(v - but) <= but * 0.006 + 1e-9) { ctx.pi(ray ? `Pile au drapeau ! Diamètre : 2 × ${d / 2} = ${d} cm. Un tour : 3,14 × ${d} = ${fmt(r1(3.14 * d))} cm. ${n} tours : ${fmt(cm)} cm = <b>${fmt(but)} m</b>.` : `Pile au drapeau ! Un tour, c'est <b>3 diamètres et encore un petit bout</b> : π × ${d} ≈ ${fmt(cm)} cm.`, 'good'); return gagne(3600); }
          const p = (x) => Math.abs(v - x) <= Math.abs(x) * 0.004 + 1e-9;
          ctx.fail(p(ray ? (3 * d * n) / 100 : 3 * d) ? 'Tout près ! Tu as compté 3 diamètres. Un tour fait <b>un peu plus</b> de 3 diamètres : π ≈ 3,14.'
            : p(but / 2) && ray ? 'La roue va plus loin. Tu as pris le <b>rayon</b> à la place du <b>diamètre</b>.'
              : p(but * 2) && !ray ? 'La roue s\'arrête avant. La mesure donnée est déjà le <b>diamètre</b>, ne la double pas.'
                : ray && p(but / n) ? `C'est la distance d'<b>un seul</b> tour. La roue fait ${n} tours.` : ray && (p(but * 10) || p(but / 10)) ? 'Vérifie ta conversion : 1 m = <b>100</b> cm.'
                  : p(ray ? (d * n) / 100 : d) ? 'La roue va bien plus loin que son diamètre. Un tour, c\'est tout son <b>contour</b>.' : `La roue s'arrête ${v > but ? 'avant' : 'après'} ton drapeau. ${ray ? 'Cherche le diamètre, puis un tour, puis tous les tours.' : 'Un tour = π × diamètre.'}`);
          plus(() => { ov.innerHTML = ''; roue(0, Math.PI / 2); occupe = false; st.bloque(false); }, 4000);
        });
      };
      host.append(st.el, boutons(btn('🛞 Faire rouler', rouler, true)));
      ctx.pi('Fais glisser le drapeau, puis règle-le avec les boutons.');
      ctx.setHints(ray ? [`Le diamètre, c'est <b>2 rayons</b> : 2 × ${d / 2} = ${d} cm.`, `Un tour : 3,14 × ${d} = <b>${fmt(r1(3.14 * d))} cm</b>.`, `${n} tours : ${n} × ${fmt(r1(3.14 * d))} = ${fmt(cm)} cm. Et 100 cm = 1 m.`]
        : ['Quand la roue fait un tour, tout son <b>contour</b> se déroule sur la route.', 'Le contour mesure un peu plus de <b>3 diamètres</b> : périmètre = π × diamètre.', `Calcule 3,14 × ${d}.`]);
      demo(() => plus(() => vise(st, but, plus, rouler, 200), 500));
    });
  }

  /* ================================================================ 3. La piste : contour d'une figure composée */
  /* chaque morceau : {d: tracé, L: longueur en m, t: étiquette, x, y, bord: vrai s'il est sur le contour} ; échelle exacte (px par m) */
  function figure(r, kind, easy) {
    const arc = (x1, y1, x2, y2, R, s) => `M${x1},${y1} A${R},${R} 0 0 ${s} ${x2},${y2}`, seg = (a, b, c, d) => `M${a},${b} L${c},${d}`;
    if (kind === 'stade') {
      const D = r.pick(easy ? [10, 20] : [20, 30, 40]), Lg = D * r.pick([2, 2.5]), k = Math.min(420 / (Lg + D), 230 / D), w = Lg * k, h = D * k, x = 400 - w / 2, y = 190 - h / 2, R = h / 2, demi = r1((3.14 * D) / 2);
      return { D, demi, k, aire: `M${x},${y} H${x + w} A${R},${R} 0 0 1 ${x + w},${y + h} H${x} A${R},${R} 0 0 1 ${x},${y} Z`, M: [
        { d: seg(x, y, x + w, y), L: Lg, t: `${Lg} m`, x: 400, y: y - 24, bord: 1 }, { d: arc(x + w, y, x + w, y + h, R, 1), L: demi, a: 1, bord: 1 },
        { d: seg(x + w, y + h, x, y + h), L: Lg, t: `${Lg} m`, x: 400, y: y + h + 24, bord: 1 }, { d: arc(x, y + h, x, y, R, 1), L: demi, a: 1, bord: 1 },
        { d: seg(x + w, y, x + w, y + h), L: D, t: `${D} m`, x: x + w - 36, y: 190 }, { d: seg(x, y, x, y + h), L: D, x: x + 24, y: 190 }], nb: 2 };
    }
    // rectangle + demi-disque posé sur le grand côté (collé à gauche) ; il reste un bout de côté à déduire
    const creux = kind === 'creux', D = r.pick(easy ? [10, 20] : [20, 40]), reste = r.pick(creux ? [20, 40] : [10, 15, 25]), A = D + reste, B = creux ? r.pick([30, 50]) : r.pick([12, 15, 18]), k = Math.min(520 / A, 240 / (B + (creux ? 0 : D / 2))), w = A * k, h = B * k, R = (D * k) / 2, x = 400 - w / 2, y = 195 - (h + (creux ? 0 : R)) / 2 + (creux ? 0 : R), demi = r1((3.14 * D) / 2);
    const xm = x + D * k;
    return { D, demi, k, A, B, reste, creux, aire: `M${x},${y} A${R},${R} 0 0 ${creux ? 0 : 1} ${xm},${y} H${x + w} V${y + h} H${x} Z`, M: [
      { d: arc(x, y, xm, y, R, creux ? 0 : 1), L: demi, a: 1, bord: 1 }, { d: seg(xm, y, x + w, y), L: reste, t: '?', x: (xm + x + w) / 2, y: y - 22, bord: 1 },
      { d: seg(x + w, y, x + w, y + h), L: B, t: creux ? `${fmt(B / 1000)} km` : `${B} m`, x: x + w + (creux ? 54 : 40), y: y + h / 2, bord: 1 }, { d: seg(x + w, y + h, x, y + h), L: A, t: `${A} m`, x: 400, y: y + h + 24, bord: 1 },
      { d: seg(x, y + h, x, y), L: B, x: 0, y: 0, bord: 1 }, { d: seg(x, y, xm, y), L: D, t: `${D} m`, x: x + R, y: creux ? y - 22 : y + 24 }], nb: 1 };
  }
  function buildPiste(ctx, host, { rounds = ['stade', 'compose'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const f = figure(r, kind, ctx.easy), but = r1(f.M.filter((m) => m.bord).reduce((a, m) => a + m.L, 0)); let occupe = false, etape = 1;
      const dit = () => { ctx.consigne.innerHTML = etape === 1 ? `${L}Touche <b>tous les morceaux du contour</b> de la ${f.creux ? 'prairie' : 'piste'}, et seulement ceux-là.` : `${L}Le contour est bon ! Règle maintenant sa <b>longueur totale</b>. (π ≈ 3,14)`; };
      dit(); const svg = S.root(host, VW, 390); rect(svg, 0, 0, VW, 390, { fill: '#b9dd8f' }); S.el('path', { d: f.aire, fill: '#f4d9a0' }, svg);
      const G = S.el('g', {}, svg), lab = S.el('g', { 'pointer-events': 'none' }, svg), ov = S.el('g', { 'pointer-events': 'none' }, svg);
      f.M.forEach((m) => {
        m.on = false; m.p = S.el('path', { d: m.d, fill: 'none', stroke: '#495057', 'stroke-width': 5, 'stroke-dasharray': '3 10', 'stroke-linecap': 'round' }, G); const z = S.el('path', { d: m.d, fill: 'none', stroke: 'transparent', 'stroke-width': 34, style: 'cursor:pointer', 'pointer-events': 'stroke' }, G);
        m.maj = () => { m.p.setAttribute('stroke', m.on ? '#e8590c' : '#495057'); m.p.setAttribute('stroke-width', m.on ? 10 : 5); m.p.setAttribute('stroke-dasharray', m.on ? 'none' : '3 10'); };
        z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe || etape > 1) return; m.on = !m.on; m.maj(); });
        if (m.t) txt(lab, m.x, m.y, m.t, { 'font-size': 21 });
      });
      const st = reglage('Longueur', { min: 0, max: 999, val: 0, pas: [100, 10, 1, 0.1], large: 110, fmt: (v) => `${fmt(v)} m` }), zone = boutons(); st.el.style.display = 'none';
      const court = (ch, fin) => { const c = txt(ov, 0, 0, '🏃', { 'font-size': 34, stroke: 'none' }), tot = ch.reduce((a, m) => a + m.p.getTotalLength(), 0); anime(plus, 2200, (t) => { let l = t * tot, i = 0; while (i < ch.length - 1 && l > ch[i].p.getTotalLength()) { l -= ch[i].p.getTotalLength(); i++; } const q = ch[i].p.getPointAtLength(l); c.setAttribute('x', q.x); c.setAttribute('y', q.y); }, fin); };
      const valider = () => {
        if (occupe) return;
        if (etape === 1) {
          const ch = f.M.filter((m) => m.on); if (!ch.length) return ctx.pi('Touche les morceaux du contour : ils deviennent orange.', 'hint');
          occupe = true; const bad = ch.find((m) => !m.bord), ou = f.M.find((m) => m.bord && !m.on);
          court(ch, () => {
            if (!bad && !ou) { etape = 2; occupe = false; ov.innerHTML = ''; dit(); st.el.style.display = ''; bt.textContent = '🏁 Mesurer la piste'; ctx.pi('Additionne les morceaux orange. Un demi-disque a un contour arrondi : la moitié d\'un cercle entier.'); return aide(); }
            const m = bad || ou; m.p.setAttribute('stroke', '#e03131'); m.p.setAttribute('stroke-width', 10); m.p.setAttribute('stroke-dasharray', bad ? 'none' : '3 14');
            ctx.fail(bad ? 'Le coureur <b>coupe à travers</b> ! Ce trait est <b>à l\'intérieur</b> de la figure : il n\'est pas sur le contour.' : 'Il manque un morceau : le coureur doit revenir à son point de départ en suivant <b>tout le bord</b>.');
            plus(() => { ov.innerHTML = ''; f.M.forEach((q) => q.maj()); occupe = false; }, 3400);
          }); return;
        }
        occupe = true; st.bloque(true); const v = st.get(), pres = (x) => Math.abs(v - x) < 0.051;
        court(f.M.filter((m) => m.bord), () => {
          if (pres(but)) { ctx.pi(`Bonne longueur ! ${f.M.filter((m) => m.bord).map((m) => fmt(m.L)).join(' + ')} = <b>${fmt(but)} m</b>.`, 'good'); return gagne(3200); }
          const n = f.nb;
          ctx.fail(pres(but + n * f.demi) ? 'Tu as compté des <b>cercles entiers</b>. Un arrondi, ici, c\'est un <b>demi</b>-cercle.' : pres(but - n * f.demi + n * f.D) ? 'Tu as pris le <b>diamètre</b> à la place de l\'arrondi. Le demi-cercle est plus long que le trait droit.'
            : pres(but - n * f.demi) ? 'Tu as oublié l\'<b>arrondi</b> du contour.' : f.reste && pres(but - f.reste) ? 'Tu as oublié le côté marqué <b>?</b>. Tu peux trouver sa longueur.' : f.reste && pres(but - f.reste + f.A) ? 'Le côté marqué <b>?</b> n\'est pas aussi long que celui d\'en face : une partie est sous l\'arrondi.'
              : pres(but - f.B) ? 'Il manque un côté : dans un rectangle, les côtés opposés ont la <b>même longueur</b>.' : `Le contour est ${v > but ? 'plus court' : 'plus long'} que ça. Additionne chaque morceau orange, un par un.`);
          plus(() => { ov.innerHTML = ''; occupe = false; st.bloque(false); }, 3800);
        });
      };
      const bt = btn('🏃 Suivre le contour', valider, true); zone.append(bt); host.append(st.el, zone);
      const aide = () => ctx.setHints(etape === 1 ? ['Imagine que tu marches <b>au bord</b> de la figure, sans jamais entrer dedans.', 'Un trait qui a de la piste <b>des deux côtés</b> n\'est pas sur le contour.', `Le contour a <b>${f.M.filter((m) => m.bord).length} morceaux</b>.`]
        : [`Un cercle entier de diamètre ${f.D} m mesure 3,14 × ${f.D} = ${fmt(r1(3.14 * f.D))} m. L'arrondi, c'est la moitié${f.nb > 1 ? ' (et il y en a deux)' : ''}.`,
          f.reste ? `Le côté « ? » : ${f.A} − ${f.D} = <b>${f.reste} m</b>.${f.creux ? ` Et ${fmt(f.B / 1000)} km = ${f.B} m.` : ''}` : `Deux demi-cercles font un cercle entier : ${fmt(r1(3.14 * f.D))} m.`, `Additionne : ${f.M.filter((m) => m.bord).map((m) => fmt(m.L)).join(' + ')}.`]);
      ctx.pi('Les traits pointillés sont des morceaux. Touche ceux du bord.'); aide();
      demo(() => { const deux = () => (etape === 2 ? vise(st, but, plus, valider, 150) : plus(deux, 300)); if (etape === 2) return deux(); f.M.forEach((m) => { if (m.on && !m.bord) { m.on = false; m.maj(); } }); const L2 = f.M.filter((m) => m.bord && !m.on), un = (i) => { if (i < L2.length) { L2[i].on = true; L2[i].maj(); return plus(() => un(i + 1), 450); } valider(); deux(); }; plus(() => un(0), 400); });
    });
  }

  /* ================================================================ La carte */
  const W = 28, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T'); m.rect(0, 8, 27, 9, '='); m.rect(13, 9, 14, 16, '=');
    [[3, 2, 10, 6, 6], [16, 2, 24, 6, 19]].forEach(([a, b, c, d, g]) => { m.rect(a, b, c, b, 'F'); m.rect(a, d, c, d, 'F'); m.rect(g, d, g + 1, d, '.'); });
    m.rect(17, 12, 24, 15, ':'); m.sprinkle(',', 5, 3); m.sprinkle('*', 11, 7);
    [[12, 3, 'T'], [14, 5, 'B'], [1, 5, 'B'], [2, 12, 'T'], [5, 16, 'Y'], [9, 12, 'B'], [11, 15, 'T'], [25, 11, 'B'], [1, 15, 'B'], [26, 4, 'Y']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(3, 7, 'S'); m.set(8, 15, 'k'); m.set(16, 11, 'b');
  });
  const P = (x, y) => ({ x, y });
  Atlas.region({
    id: 'enclos', num: 15, name: 'Les Enclos', chapter: 'Périmètres', map, spawn: { x: 2, y: 8 },
    theme: { sky: '#c9e8ff', grass: ['#9ccf62', '#90c556', '#a9da70'], path: '#dcc08a', tuft: '#6fa83f', outside: '#8abf52' },
    signs: { '3,7': '<b>Les Enclos</b><br>« Une bonne clôture fait tout le tour, ni plus, ni moins. »<br>→ les Champs' },
    exits: [{ x: 0, y: 8, to: 'bazar' }, { x: 0, y: 9, to: 'bazar' }, { x: 27, y: 8, to: 'champs', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 27, y: 9, to: 'champs', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [{ x: 4, y: 11, t: 'mod:moulin', w: 3, d: 3, e: 1 }, ...[[5, 4], [8, 3], [9, 5], [18, 4], [22, 3], [23, 5], [20, 13]].map(([x, y], i) => ({ x, y, t: 'mod:mouton', solid: true, r: i * 1.3, e: 0.9 })), { x: 22, y: 14, t: 'mod:botte_foin', solid: true }, { x: 18, y: 14, t: 'mod:botte_foin', solid: true }],
    npcs: [
      { id: 'colin', x: 8, y: 7, t: 'dungeon:85', name: 'Colin, le berger', look: { top: '#8d6e4a', bottom: '#5c4632', hair: '#d9a441', style: 'court', hat: 'beret', hatColor: '#5c7a3a' }, talk: (A) => (A.done('cloture') ? ['Tous mes moutons sont là, et il ne reste pas un bout de clôture !', 'J\'ai creusé un coin, et le tour n\'a pas changé. Étonnant, non ?'] : ['J\'ai acheté pile assez de clôture… mais je me trompe toujours dans le dessin.', 'La clôture fait le <b>tour</b>. Les carreaux du milieu ne comptent pas !']) },
      { id: 'marthe', x: 18, y: 11, t: 'dungeon:100', name: 'Marthe, la charronne', look: { top: '#a61e4d', bottom: '#495057', hair: '#ced4da', style: 'chignon', apron: '#e9d8b4' }, talk: (A) => (A.done('roue') ? ['Une roue 2 fois plus large va 2 fois plus loin à chaque tour.', 'Le tour d\'un disque est <b>proportionnel</b> à son diamètre. Le nombre magique, c\'est π.'] : ['Je fabrique des roues. Mais jusqu\'où vont-elles en un tour ?', 'Trois fois leur largeur… et encore un petit bout.']) },
      { id: 'zoe', x: 15, y: 13, t: 'dungeon:88', name: 'Zoé, la coureuse', look: { top: '#1c7ed6', bottom: '#f1f3f5', hair: '#3b2314', style: 'queue', scale: 0.85 }, talk: (A) => (A.done('piste') ? ['Je connais enfin la longueur de ma piste !', 'Les traits du milieu, on ne court pas dessus : ils ne comptent pas.'] : ['Ma piste a des lignes droites et des virages en demi-cercle.', 'Combien de mètres pour un tour ?']) }],
    objects: [
      { id: 'o-cloture', x: 5, y: 7, t: 'mod:etabli', kind: 'enigme', enigme: 'cloture' }, { id: 'o-roue', x: 21, y: 12, t: 'mod:charrette', kind: 'enigme', enigme: 'roue' }, { id: 'o-piste', x: 12, y: 12, t: 'mod:signal', kind: 'enigme', enigme: 'piste' },
      { id: 'o-gardien', x: 12, y: 7, t: 'dungeon:87', name: 'La Grande Bergère', kind: 'gardien', look: { top: '#2b8a3e', bottom: '#5c4632', hair: '#e8590c', style: 'longs', hat: 'capuche', hatColor: '#2b8a3e', scale: 1.1 }, notReady: 'Mon troupeau part bientôt. Reviens quand la clôture, la roue et la piste n\'auront plus de secret pour toi.', intro: ['Trois cents moutons, et juste assez de clôture. C\'est la Grande Transhumance !', 'D\'abord un enclos difficile. Ensuite, le tour de la dernière prairie.'] }],
    treasure: { x: 8, y: 15, needs: 'sablier', hint: 'Ce sac ne s\'ouvre qu\'à la bonne heure… Il faudrait un <b>sablier</b>. (On le gagne au Relais.)', text: 'Le sablier se vide, le sac s\'ouvre : des pièces !' },
    lesson: [
      { text: 'Le <b>périmètre</b>, c\'est la longueur du <b>tour</b>. On compte les côtés du bord, pas les carreaux.', svg: (el) => { const s = S.root(el, 400, 210); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) rect(s, 40 + i * 44, 24 + j * 44, 44, 44, { fill: '#ffe39a', stroke: '#cfae5a', 'stroke-width': 1.5 }); rect(s, 40, 24, 176, 132, { fill: 'none', stroke: '#e8590c', 'stroke-width': 7 }); txt(s, 312, 62, 'tour :', { 'font-size': 22, stroke: 'none' }); txt(s, 312, 96, '4+3+4+3', { 'font-size': 22, stroke: 'none' }); txt(s, 312, 130, '= 14 côtés', { 'font-size': 22, stroke: 'none', fill: '#e8590c' }); txt(s, 128, 184, '(12 carreaux : ce n\'est pas le tour)', { 'font-size': 14, ...sobre }); } },
      { text: 'On creuse un <b>coin</b> : le tour ne change pas. On creuse <b>au milieu</b> d\'un côté : il s\'allonge.', svg: (el) => { const s = S.root(el, 400, 200), q = 34, L = (x0, pts, t) => { S.el('polygon', { points: pts.map(([a, b]) => `${x0 + a * q},${24 + b * q}`).join(' '), fill: '#ffe39a', stroke: '#e8590c', 'stroke-width': 6, 'stroke-linejoin': 'round' }, s); txt(s, x0 + 2 * q, 158, t, { 'font-size': 21, stroke: 'none' }); }; L(34, [[0, 0], [3, 0], [3, 1], [4, 1], [4, 3], [0, 3]], 'tour : 14'); L(230, [[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [4, 0], [4, 3], [0, 3]], 'tour : 14 + 2'); } },
      { text: 'Une roue fait 1 tour : elle avance de <b>3 diamètres et un petit bout</b>. Périmètre = <b>π × diamètre</b>, π ≈ 3,14.', svg: (el) => { const s = S.root(el, 400, 190), d = 104, x0 = 36, y = 132; S.el('circle', { cx: x0, cy: 0, r: 0 }, s); line(s, P(x0, y), P(386, y), { stroke: BRUN, 'stroke-width': 3 }); S.el('circle', { cx: x0 + d / 2, cy: y - d / 2 - 6, r: d / 2 - 3, fill: '#fff4e0', stroke: BRUN, 'stroke-width': 6 }, s); line(s, P(x0, y - d / 2 - 6), P(x0 + d, y - d / 2 - 6), { stroke: '#c92a2a', 'stroke-width': 4 }); [0, 1, 2, 3].forEach((i) => { const a = x0 + i * d, b = x0 + Math.min(3.14, i + 1) * d; line(s, P(a, y + 8), P(b, y + 8), { stroke: ['#1c7ed6', '#2f9e44', '#1c7ed6', '#e8590c'][i], 'stroke-width': 10, 'stroke-linecap': 'butt' }); if (i < 3) txt(s, (a + b) / 2, y + 32, `diamètre ${i + 1}`, { 'font-size': 15, stroke: 'none' }); }); } },
      { text: 'Figure composée : on suit le <b>bord</b>. Le trait du milieu ne compte pas.', svg: (el) => { const s = S.root(el, 400, 200); S.el('path', { d: 'M110,90 A60,60 0 0 1 230,90 V170 H110 Z', fill: '#f4d9a0', stroke: '#e8590c', 'stroke-width': 7, 'stroke-linejoin': 'round' }, s); line(s, P(116, 90), P(224, 90), { stroke: '#495057', 'stroke-width': 4, 'stroke-dasharray': '3 9' }); txt(s, 316, 50, '½ × π × diamètre', { 'font-size': 18, stroke: 'none', fill: '#e8590c' }); txt(s, 170, 112, '✗', { 'font-size': 24, fill: '#c92a2a' }); } },
      { text: 'À toi ! Règle le tour d\'un rectangle de <b>5 m</b> sur <b>3 m</b>.', act: (el, done) => { const s = S.root(el, 500, 170); rect(s, 130, 24, 200, 120, { fill: '#ffe39a', stroke: '#e8590c', 'stroke-width': 7 }); txt(s, 230, 44, '5 m', { 'font-size': 22 }); txt(s, 300, 88, '3 m', { 'font-size': 22 }); let f = false; const st = reglage('Tour :', { min: 0, max: 40, val: 8, pas: [1], fmt: (v) => `${v} m`, onChange: (v) => { if (v === 16 && !f) { f = true; setTimeout(() => st.bloque(true), 0); done(); } } }); el.append(st.el); } }],
    enigmes: {
      cloture: { title: 'La clôture juste', consigne: '', build: (ctx) => buildCloture(ctx, ctx.el, { onSolved: () => ctx.win('Les moutons sont bien gardés ! Le <b>périmètre</b> est la longueur du contour. Il ne dépend pas du nombre de carreaux.') }) },
      roue: { title: 'Dérouler la roue', consigne: '', build: (ctx) => buildRoue(ctx, ctx.el, { onSolved: () => ctx.win('Ça roule ! <b>Périmètre du disque = π × diamètre</b>. Avec le rayon, on double d\'abord.') }) },
      piste: { title: 'La piste de course', consigne: '', build: (ctx) => buildPiste(ctx, ctx.el, { onSolved: () => ctx.win('Course gagnée ! Figure composée : on additionne <b>seulement les morceaux du bord</b>.') }) } },
    gardien: { title: 'La Grande Transhumance', consigne: '', build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildCloture(ctx, ctx.el, { rounds: ['deux'], lead, onSolved: ok }), (lead) => buildPiste(ctx, ctx.el, { rounds: ['creux'], lead, onSolved: () => ctx.win('Le troupeau est arrivé, au complet ! Voici la page de l\'Atlas, et ma Roue du géomètre.') })) },
    tool: { id: 'roue', name: 'Roue du géomètre', icon: '<svg viewBox="0 0 30 30"><circle cx="13" cy="19" r="8.5" fill="#fff4e0" stroke="#6b4423" stroke-width="3"/><path d="M13,19 L26,3 M13,10.5 V27.5 M4.5,19 H21.5" stroke="#6b4423" stroke-width="2.4" stroke-linecap="round"/></svg>' },
  });
})();

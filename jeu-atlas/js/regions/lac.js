/* L'Atlas perdu — région 11 : Le Lac Miroir (Symétrie axiale)
   Épreuves : le reflet d'une étoile (équerre + compas, axe penché), le pont de glace (compléter une figure),
   le rayon et le miroir (placer l'axe). Gardien : le Cerf de cristal (grande figure, puis l'axe caché d'un triangle).
   Toutes les figures sont calculées : le symétrique affiché est toujours le vrai. */
(function () {
  'use strict';
  const { svg: S, geo: G } = Atlas;
  const { txt, line, rect, poly, boutons, btn, anime, manches, clamp, droit, code, VW } = Atlas.O;
  const AXE = '#7048e8', GLACE = '#1c7ed6';
  /* symétrique de P par rapport à la droite (AB) */
  const sym = (P, A, B) => { const H = G.project(P, A, B); return { x: 2 * H.x - P.x, y: 2 * H.y - P.y }; };
  /* P replié autour de (AB) : t = 0 → P, t = 1 → son symétrique (le point suit la perpendiculaire) */
  const plie = (P, A, B, t) => { const H = G.project(P, A, B), c = Math.cos(Math.PI * t); return { x: H.x + (P.x - H.x) * c, y: H.y + (P.y - H.y) * c }; };
  const point = (p, P, nom, col, o = {}) => {
    const g = S.el('g', {}, p);
    S.el('circle', { cx: P.x, cy: P.y, r: o.r || 8, fill: col, stroke: '#fff', 'stroke-width': 3 }, g);
    if (nom) txt(g, clamp(P.x + (o.dx == null ? 20 : o.dx), 18, VW - 18), clamp(P.y + (o.dy == null ? -18 : o.dy), 16, 484), nom, { 'font-size': 24, fill: col });
    return g;
  };
  const etoile = (p, r, col) => poly(p, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return { x: q * Math.cos(a), y: q * Math.sin(a) }; }), { fill: col, stroke: '#fff', 'stroke-width': 2 });
  const glace = (svg, H) => { rect(svg, 0, 0, VW, H, { fill: '#dff1fb' }); [[90, 60, 120], [520, 120, 160], [240, 300, 140], [620, 380, 110]].forEach(([x, y, l]) => line(svg, { x, y }, { x: x + l, y: y + l * 0.18 }, { stroke: '#fff', 'stroke-width': 5, opacity: 0.8 })); };
  const axeTrait = (p, A, B) => { const l = Math.hypot(B.x - A.x, B.y - A.y), u = { x: (B.x - A.x) / l, y: (B.y - A.y) / l }; return line(p, { x: A.x - u.x * 1200, y: A.y - u.y * 1200 }, { x: A.x + u.x * 1200, y: A.y + u.y * 1200 }, { stroke: AXE, 'stroke-width': 5 }); };

  /* ================================================================ 1. Le reflet d'une étoile : équerre et compas */
  function buildReflet(ctx, host, { rounds = ['droit', 'penche'], lead = '', onSolved }) {
    const r = ctx.rng, VH = 480;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const O = { x: 400, y: 240 };
      let th, u, n, A, H, d;
      do {
        th = kind === 'droit' ? r.pick([0, 90]) : r.pick(ctx.easy ? [45, 135] : [25, 35, 55, 65, 115, 125, 145, 155]);
        u = { x: Math.cos((th * Math.PI) / 180), y: -Math.sin((th * Math.PI) / 180) }; n = { x: -u.y, y: u.x };
        const s = r.pick([1, -1]); d = r.int(90, 150); const t = r.int(-100, 60);
        H = { x: O.x + u.x * t, y: O.y + u.y * t }; A = { x: H.x + n.x * d * s, y: H.y + n.y * d * s };
      } while ([A, sym(A, O, { x: O.x + u.x, y: O.y + u.y })].some((p) => p.x < 60 || p.x > 740 || p.y < 50 || p.y > VH - 50));
      const B = { x: O.x + u.x * 100, y: O.y + u.y * 100 }, V = sym(A, O, B);
      let occupe = false, M = null, cR = 0;
      ctx.consigne.innerHTML = `${L}Place <b>A′</b>, le symétrique de <b>A</b> par rapport à la droite <b>(d)</b>.`;
      const svg = S.root(host, VW, VH); glace(svg, VH);
      axeTrait(svg, O, B);
      const bord = [1, -1].map((s) => ({ x: O.x + u.x * s * 215, y: O.y + u.y * s * 215 })).sort((p, q) => p.y - q.y)[0];
      const cote = Math.sign((A.x - O.x) * n.x + (A.y - O.y) * n.y);
      txt(svg, clamp(bord.x - n.x * cote * 26, 30, 770), clamp(bord.y - n.y * cote * 26, 20, VH - 20), '(d)', { 'font-size': 24, fill: AXE });
      const traces = S.el('g', {}, svg), eqG = S.el('g', {}, svg), coG = S.el('g', {}, svg), ov = S.el('g', {}, svg);
      // équerre : un côté toujours posé sur (d), elle glisse le long
      const eq = Atlas.Equerre(svg, { p: O, u }); eqG.append(eq.g);
      if (Math.sign(eq.normal().x * n.x + eq.normal().y * n.y) !== cote) eq.flip();
      eq.t = r.pick([150, -190]); eq.draw(); eqG.style.display = 'none';
      let trait = null; // pied de la perpendiculaire tracée
      const tracer = () => {
        if (occupe) return;
        if (eqG.style.display === 'none') return ctx.pi('Prends d\'abord l\'équerre et fais-la glisser le long de (d).', 'hint');
        const P = { x: eq.vertex().x, y: eq.vertex().y }; trait = P; traces.innerHTML = '';
        line(traces, { x: P.x - n.x * 900, y: P.y - n.y * 900 }, { x: P.x + n.x * 900, y: P.y + n.y * 900 }, { stroke: '#e8590c', 'stroke-width': 3, 'stroke-dasharray': '9 7' });
        eqG.style.display = 'none'; bE.classList.remove('on');
        if (coOn) compas();
      };
      // compas : pointe au pied de la perpendiculaire, l'autre branche se règle en tirant la poignée
      let coOn = false;
      const compas = () => {
        coG.innerHTML = ''; if (!coOn || !trait) return;
        const P = trait, a = Math.atan2(n.y * cote, n.x * cote) + 0.5;
        S.el('circle', { cx: P.x, cy: P.y, r: cR, fill: 'none', stroke: '#0b7285', 'stroke-width': 3 }, coG);
        S.el('circle', { cx: P.x, cy: P.y, r: 5, fill: '#0b7285' }, coG);
        const q = { x: P.x + cR * Math.cos(a), y: P.y + cR * Math.sin(a) }; line(coG, P, q, { stroke: '#0b7285', 'stroke-width': 2, 'stroke-dasharray': '4 6' });
        const b = S.el('circle', { cx: q.x, cy: q.y, r: 15, fill: '#0b7285', stroke: '#fff', 'stroke-width': 4 }, coG);
        S.drag(b, svg, { start: () => (occupe ? false : undefined), move: (p) => { cR = clamp(Math.hypot(p.x - P.x, p.y - P.y), 20, 320); const c = coG.querySelectorAll('circle'), qq = { x: P.x + cR * Math.cos(a), y: P.y + cR * Math.sin(a) }; c[0].setAttribute('r', cR); c[2].setAttribute('cx', qq.x); c[2].setAttribute('cy', qq.y); const l = coG.querySelector('line'); l.setAttribute('x2', qq.x); l.setAttribute('y2', qq.y); } });
      };
      const gA = S.el('g', { transform: `translate(${A.x},${A.y})` }, svg); etoile(gA, 17, '#f59f00'); txt(gA, 24, -20, 'A', { 'font-size': 26 });
      const gM = S.el('g', { style: 'display:none' }, svg); S.el('circle', { r: 26, fill: 'transparent' }, gM); etoile(gM, 15, GLACE); S.el('circle', { r: 3, fill: '#fff' }, gM); txt(gM, 26, 22, 'A′', { 'font-size': 26, fill: GLACE });
      const pose = (p) => { M = { x: clamp(p.x, 15, VW - 15), y: clamp(p.y, 15, VH - 15) }; gM.style.display = ''; gM.setAttribute('transform', `translate(${M.x},${M.y})`); };
      S.drag(gM, svg, { start: () => (occupe ? false : undefined), move: pose });
      const prendE = () => { if (occupe) return; const on = eqG.style.display === 'none'; eqG.style.display = on ? '' : 'none'; bE.classList.toggle('on', on); };
      const prendC = () => {
        if (occupe) return;
        if (!trait) return ctx.pi('Trace d\'abord la perpendiculaire avec l\'équerre : le compas se pique sur la droite (d).', 'hint');
        coOn = !coOn; if (coOn && !cR) cR = 60; bC.classList.toggle('on', coOn); compas();
      };
      const bE = btn('📐 Équerre', prendE), bC = btn('🧭 Compas', prendC);
      const plier = () => {
        if (occupe) return;
        if (!M) return ctx.pi('Fais d\'abord glisser l\'étoile bleue A′ à sa place.', 'hint');
        occupe = true; eqG.style.display = 'none'; bE.classList.remove('on');
        const g = S.el('g', {}, ov); etoile(g, 17, '#f59f00');
        anime(plus, 1300, (t) => { const p = plie(A, O, B, t); g.setAttribute('transform', `translate(${p.x},${p.y})`); }, () => {
          const e = G.dist(M, V), tol = 13;
          if (e <= tol) {
            pose(V); traces.innerHTML = ''; coG.innerHTML = '';
            line(ov, A, V, { stroke: '#c92a2a', 'stroke-width': 3 }); droit(ov, H, u, { x: n.x * cote, y: n.y * cote }, 18); code(ov, A, H, 2); code(ov, H, V, 2);
            ctx.pi('Les deux étoiles se touchent ! (d) coupe [AA′] <b>en son milieu</b>, à <b>angle droit</b>.', 'good'); return gagne(3000);
          }
          const K = G.project(M, O, B), memeCote = ((M.x - O.x) * n.x + (M.y - O.y) * n.y) * cote > 0, surPerp = G.dist(K, H) < 14;
          const dm = G.dist(M, K), horiz = kind === 'penche' && !surPerp && Math.min(Math.abs(M.y - A.y), Math.abs(M.x - A.x)) < 12;
          line(ov, A, M, { stroke: '#c92a2a', 'stroke-width': 3, 'stroke-dasharray': '8 7' });
          ctx.fail(memeCote ? 'A′ est du <b>même côté</b> que A. Le reflet passe de l\'autre côté de (d).'
            : surPerp ? `Bonne direction ! Mais A′ est ${dm > d ? 'plus loin' : 'plus près'} de (d) que A : il faut la <b>même distance</b>.`
              : horiz ? 'Tu es allé tout droit (à l\'horizontale ou à la verticale). Quand (d) est penchée, il faut traverser (d) à <b>angle droit</b>.'
                : Math.abs(dm - d) < 14 ? 'La distance à (d) est bonne, mais [AA′] ne coupe pas (d) à <b>angle droit</b> : sers-toi de l\'équerre.' : 'Les étoiles ne se touchent pas. Il faut un <b>angle droit</b> (équerre) et la <b>même distance</b> (compas).');
          plus(() => { ov.innerHTML = ''; occupe = false; }, 3400);
        });
      };
      host.append(boutons(bE, btn('✏️ Tracer la perpendiculaire', tracer), bC), boutons(btn('🧊 Plier le lac', plier, true)));
      pose({ x: A.x < 400 ? 740 : 60, y: VH - 40 });
      M = null;
      ctx.pi('L\'équerre glisse le long de (d). Fais passer son bord par A, trace, puis reporte la distance au compas. Glisse enfin l\'étoile bleue.');
      ctx.setHints([
        'Plie la feuille dans ta tête le long de (d) : où tombe l\'étoile ?',
        'Fais glisser l\'<b>équerre</b> jusqu\'à ce que son bord gradué passe par A, puis trace. A′ est sur cette droite orange.',
        'Prends le <b>compas</b>, règle le cercle pour qu\'il passe par A. A′ est là où le cercle recoupe la droite orange, de l\'autre côté.']);
      demo(() => {
        plus(() => { if (eqG.style.display === 'none') prendE(); const t0 = eq.t, t1 = (H.x - O.x) * u.x + (H.y - O.y) * u.y;
          anime(plus, 1200, (t) => { eq.t = t0 + (t1 - t0) * t; eq.draw(); }, () => plus(() => { tracer(); plus(() => {
            if (!coOn) prendC(); const c0 = cR; anime(plus, 900, (t) => { cR = c0 + (d - c0) * t; compas(); }, () => plus(() => {
              const m0 = M || { x: 740, y: VH - 40 }; anime(plus, 900, (t) => pose({ x: m0.x + (V.x - m0.x) * t, y: m0.y + (V.y - m0.y) * t }), () => plus(plier, 400));
            }, 300)); }, 500); }, 500)); }, 400);
      });
    });
  }

  /* ---------- Quadrillage ---------- */
  const U = 32, NX = 25, NY = 14, GH = NY * U;
  const px = (p) => ({ x: p.x * U, y: p.y * U });
  function grille(svg) {
    glace(svg, GH);
    for (let i = 1; i < NX; i++) line(svg, { x: i * U, y: 0 }, { x: i * U, y: GH }, { stroke: '#a5c8de', 'stroke-width': 1.3 });
    for (let j = 1; j < NY; j++) line(svg, { x: 0, y: j * U }, { x: VW, y: j * U }, { stroke: '#a5c8de', 'stroke-width': 1.3 });
  }
  const dedans = (p) => p.x >= 1 && p.y >= 1 && p.x <= NX - 1 && p.y <= NY - 1;
  const egal = (p, q) => p.x === q.x && p.y === q.y;

  /* ================================================================ 2. Le pont de glace : compléter la figure */
  function figurePont(r, kind, easy) {
    for (;;) {
      const a = kind === 'v' ? { A: { x: r.int(11, 14), y: 0 }, u: { x: 0, y: 1 } }
        : kind === 'h' ? { A: { x: 0, y: 7 }, u: { x: 1, y: 0 } }
          : { A: { x: r.int(10, 15), y: 7 }, u: r.pick([{ x: 1, y: 1 }, { x: 1, y: -1 }]) };
      const n = kind === 'grand' ? 4 : easy ? 2 : 3, Bx = { x: a.A.x + a.u.x, y: a.A.y + a.u.y }, cote = r.pick([1, -1]);
      const sg = (p) => ((p.x - a.A.x) * a.u.y - (p.y - a.A.y) * a.u.x) * cote;
      const P = [];
      // la moitié du pont part de l'axe, passe par n sommets et y revient
      const t0 = r.int(1, 5), axePt = (t) => ({ x: a.A.x + a.u.x * t, y: a.A.y + a.u.y * t });
      const base = kind === 'v' ? 7 : kind === 'h' ? 12 : 0;
      const D = axePt(base - t0), F = axePt(base + r.int(1, 5));
      for (let i = 0; i < n; i++) P.push({ x: r.int(2, NX - 2), y: r.int(2, NY - 2) });
      const pts = [D, ...P, F], im = P.map((p) => { const s = sym(p, a.A, Bx); return { x: Math.round(s.x), y: Math.round(s.y) }; });
      if (![D, F, ...P, ...im].every(dedans)) continue;
      if (P.some((p) => sg(p) < 1.5)) continue;
      const tous = [...pts, ...im];
      if (tous.some((p, i) => tous.some((q, j) => j > i && G.dist(p, q) < 2))) continue;
      if (pts.slice(1).some((p, i) => G.dist(p, pts[i]) > 8)) continue;
      const cr = (p, q, s) => (q.x - p.x) * (s.y - p.y) - (q.y - p.y) * (s.x - p.x);
      let croise = false; // pas de côtés qui se coupent, pas de sommets alignés
      for (let i = 0; i + 1 < pts.length; i++) { if (i + 2 < pts.length && Math.abs(cr(pts[i], pts[i + 1], pts[i + 2])) < 2) croise = true; for (let j = i + 2; j + 1 < pts.length; j++) if (cr(pts[i], pts[i + 1], pts[j]) * cr(pts[i], pts[i + 1], pts[j + 1]) <= 0 && cr(pts[j], pts[j + 1], pts[i]) * cr(pts[j], pts[j + 1], pts[i + 1]) <= 0) croise = true; }
      if (croise) continue;
      // pas de pointe trop aiguë, et aucun sommet collé à un autre côté
      const dSeg = (p, q, s) => { const w = { x: s.x - q.x, y: s.y - q.y }, t = clamp(((p.x - q.x) * w.x + (p.y - q.y) * w.y) / (w.x * w.x + w.y * w.y), 0, 1); return Math.hypot(p.x - q.x - t * w.x, p.y - q.y - t * w.y); };
      if (pts.some((p, i) => i && i + 1 < pts.length && G.angle(pts[i - 1], p, pts[i + 1]) < 38)) continue;
      if (pts.some((p, i) => pts.slice(1).some((q, j) => i !== j && i !== j + 1 && dSeg(p, pts[j], q) < 1.4))) continue;
      return { a, Bx, D, F, P, im };
    }
  }
  function buildPont(ctx, host, { rounds = ['v', 'd'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const { a, Bx, D, F, P, im } = figurePont(r, kind === 'v' ? r.pick(['v', 'h']) : kind, ctx.easy), n = P.length, noms = 'ABCD'.slice(0, n).split('');
      let occupe = false;
      ctx.consigne.innerHTML = `${L}La moitié du pont est construite. Place ${noms.map((x) => `<b>${x}′</b>`).join(', ')} pour construire <b>le reflet</b> par rapport à l'axe violet.`;
      const svg = S.root(host, VW, GH); grille(svg); axeTrait(svg, px(a.A), px(Bx));
      const cote = [D, ...P, F].map(px);
      S.el('polyline', { points: cote.map((p) => `${p.x},${p.y}`).join(' '), fill: 'none', stroke: '#e8590c', 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
      const pr = S.el('polyline', { fill: 'none', stroke: GLACE, 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': '3 11' }, svg);
      const ov = S.el('g', {}, svg);
      P.forEach((p, i) => { const a0 = i ? P[i - 1] : D, b0 = i + 1 < n ? P[i + 1] : F, e = (q) => { const l = G.dist(p, q); return { x: (p.x - q.x) / l, y: (p.y - q.y) / l }; }, u = e(a0), v = e(b0), l = Math.hypot(u.x + v.x, u.y + v.y) || 1; point(svg, px(p), noms[i], '#d9480f', { dx: ((u.x + v.x) / l) * 25, dy: ((u.y + v.y) / l) * 25 }); }); // lettre du côté opposé aux deux traits
      const libre = (k) => { // places de départ : en bas, sans toucher la figure
        for (let x = NX - 2 - k * 2; x > 0; x--) for (const y of [NY - 1, 1]) { const q = { x, y }; if (![D, F, ...P, ...im, ...jet.map((j) => j.p)].some((z) => G.dist(z, q) < 2)) return q; } return { x: 1 + k, y: 1 };
      };
      const jet = [];
      noms.forEach((nom, i) => {
        const o = { p: null, pose: false, g: S.el('g', {}, svg) };
        o.p = libre(i); jet.push(o);
        S.el('circle', { r: 26, fill: 'transparent' }, o.g); S.el('circle', { r: 11, fill: GLACE, stroke: '#fff', 'stroke-width': 4 }, o.g); o.t = txt(o.g, 24, -18, `${nom}′`, { 'font-size': 24, fill: GLACE });
        o.va = (q) => { o.p = q; const z = px(q); o.g.setAttribute('transform', `translate(${z.x},${z.y})`); o.t.setAttribute('y', z.y < 40 ? 22 : -18); o.t.setAttribute('x', z.x > 745 ? -26 : 24); trace(); };
        S.drag(o.g, svg, { start: () => (occupe ? false : undefined), move: (q) => { o.pose = true; o.va({ x: clamp(Math.round(q.x / U), 1, NX - 1), y: clamp(Math.round(q.y / U), 1, NY - 1) }); } });
      });
      function trace() { const ok = jet.length === n && jet.every((o) => o.pose); pr.setAttribute('points', ok ? [D, ...jet.map((o) => o.p), F].map(px).map((p) => `${p.x},${p.y}`).join(' ') : ''); }
      jet.forEach((o) => o.va(o.p));
      const verifier = () => {
        if (occupe) return;
        if (!jet.every((o) => o.pose)) return ctx.pi('Fais glisser tous les points bleus sur le quadrillage.', 'hint');
        occupe = true;
        const gh = S.el('polyline', { fill: 'none', stroke: '#e8590c', 'stroke-width': 4, opacity: 0.75, 'stroke-linejoin': 'round' }, ov);
        anime(plus, 1300, (t) => gh.setAttribute('points', [D, ...P, F].map((p) => plie(px(p), px(a.A), px(Bx), t)).map((p) => `${p.x},${p.y}`).join(' ')), () => {
          const faux = jet.map((o, i) => i).filter((i) => !egal(jet[i].p, im[i]));
          const heros = S.el('text', { 'font-size': 34, 'text-anchor': 'middle', text: '🚶' }, ov);
          const route = [D, ...im, F].map(px), fin = faux.length ? faux[0] + 0.5 : route.length - 1;
          if (faux.length) gh.setAttribute('stroke-dasharray', '4 9');
          anime(plus, 1500, (t) => { const q = t * fin, i = Math.min(route.length - 2, Math.floor(q)), f = q - i; heros.setAttribute('x', route[i].x + (route[i + 1].x - route[i].x) * f); heros.setAttribute('y', route[i].y + (route[i + 1].y - route[i].y) * f - 6); }, () => {
            if (!faux.length) { ctx.pi('Le pont tient ! Chaque point et son reflet sont à la <b>même distance</b> de l\'axe, sur une droite <b>perpendiculaire</b> à l\'axe.', 'good'); return gagne(2400); }
            const i = faux[0], q = jet[i].p, d1 = Math.abs((P[i].x - a.A.x) * a.u.y - (P[i].y - a.A.y) * a.u.x), s = (z) => (z.x - a.A.x) * a.u.y - (z.y - a.A.y) * a.u.x;
            const gl = n > 1 && jet.every((o, j) => o.p.x - P[j].x === jet[0].p.x - P[0].x && o.p.y - P[j].y === jet[0].p.y - P[0].y);
            line(ov, px(P[i]), px(q), { stroke: '#c92a2a', 'stroke-width': 4, 'stroke-dasharray': '8 7' });
            const perp = (q.x - P[i].x) * a.u.x + (q.y - P[i].y) * a.u.y === 0;
            ctx.fail(gl ? 'Tu as fait <b>glisser</b> la figure. Un reflet, c\'est une figure <b>retournée</b>.'
              : s(q) * s(P[i]) > 0 ? `${noms[i]}′ est du même côté que ${noms[i]}. Le reflet passe <b>de l'autre côté</b> de l'axe.`
                : perp ? `${noms[i]}′ est ${Math.abs(s(q)) > d1 ? 'trop loin' : 'trop près'} de l'axe. Compte ${a.u.x && a.u.y ? 'les diagonales des carreaux' : 'les carreaux'} des deux côtés.`
                  : a.u.x && a.u.y ? `L'axe est penché : de ${noms[i]} à ${noms[i]}′, il faut traverser l'axe à <b>angle droit</b>, en suivant les <b>diagonales</b> des carreaux.`
                    : `De ${noms[i]} à ${noms[i]}′, il faut traverser l'axe à <b>angle droit</b>, en suivant les lignes du quadrillage.`);
            plus(() => { ov.innerHTML = ''; occupe = false; }, 3600);
          });
        });
      };
      host.append(boutons(btn('🌉 Traverser le pont', verifier, true)));
      ctx.pi('Fais glisser les points bleus sur les croisements du quadrillage.');
      const dg = a.u.x && a.u.y, k = Math.abs((P[0].x - a.A.x) * a.u.y - (P[0].y - a.A.y) * a.u.x);
      ctx.setHints([
        'Le reflet est de l\'autre côté de l\'axe, <b>retourné</b>, à la <b>même distance</b>.',
        dg ? 'L\'axe est penché : pars de A et traverse l\'axe en suivant les <b>diagonales</b> des carreaux.' : 'Pars de A, traverse l\'axe à angle droit, en suivant une ligne du quadrillage.',
        dg ? `De A à l'axe : ${Atlas.fmt(k / 2)} diagonale${k / 2 >= 2 ? 's' : ''} de carreau. Compte-en autant de l'autre côté : tu tombes sur A′.` : `De A à l'axe : ${k} carreau${k > 1 ? 'x' : ''}. Compte-en autant de l'autre côté : tu tombes sur A′.`]);
      demo(() => { const un = (i) => { if (i >= n) return plus(verifier, 500); const p0 = jet[i].p; jet[i].pose = true; anime(plus, 800, (t) => jet[i].va(t < 1 ? { x: p0.x + (im[i].x - p0.x) * t, y: p0.y + (im[i].y - p0.y) * t } : im[i]), () => plus(() => un(i + 1), 250)); }; plus(() => un(0), 400); });
    });
  }

  /* ================================================================ 3. Le rayon et le miroir : placer l'axe */
  function buildMiroir(ctx, host, { rounds = ['droit', 'oblique'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const tri = kind === 'triangle'; let Ps, Is, Mi, dir;
      for (;;) {
        const A = { x: r.int(2, NX - 2), y: r.int(2, NY - 2) };
        const v = kind === 'droit' ? r.pick([{ x: 2 * r.int(2, 5), y: 0 }, { x: 0, y: 2 * r.int(2, 4) }]) : tri ? r.pick([{ x: 6, y: 6 }, { x: 8, y: 8 }, { x: 6, y: -6 }, { x: 8, y: -8 }, { x: 4, y: 4 }]) : r.pick(ctx.easy ? [{ x: 6, y: 6 }, { x: 4, y: -4 }, { x: 8, y: 8 }] : [{ x: 8, y: 4 }, { x: 4, y: 8 }, { x: 8, y: -4 }, { x: 6, y: 6 }, { x: 4, y: -8 }, { x: 6, y: -2 }, { x: 2, y: 6 }]);
        const T = { x: A.x + v.x, y: A.y + v.y }, g = Atlas.O.pgcd(v.x, v.y); Mi = { x: A.x + v.x / 2, y: A.y + v.y / 2 }; dir = { x: -v.y / g, y: v.x / g };
        const Q = { x: Mi.x + dir.x, y: Mi.y + dir.y };
        Ps = [A]; Is = [T];
        if (tri) for (let i = 0; i < 2; i++) { const p = { x: A.x + r.int(-5, 5), y: A.y + r.int(-5, 5) }, s = sym(p, Mi, Q); Ps.push(p); Is.push({ x: Math.round(s.x), y: Math.round(s.y) }); }
        const tous = [...Ps, ...Is], cot = (p) => (p.x - Mi.x) * v.x + (p.y - Mi.y) * v.y;
        if (!tous.every((p) => p.x >= 2 && p.x <= NX - 2 && p.y >= 2 && p.y <= NY - 2)) continue;
        if (Ps.some((p) => cot(p) > -2)) continue;
        if (tri && Math.abs((Ps[1].x - Ps[0].x) * (Ps[2].y - Ps[0].y) - (Ps[1].y - Ps[0].y) * (Ps[2].x - Ps[0].x)) < 9) continue;
        if (tous.some((p, i) => tous.some((q, j) => j > i && G.dist(p, q) < 2.5))) continue;
        break;
      }
      const noms = tri ? ['A', 'B', 'C'] : ['S']; let occupe = false;
      ctx.consigne.innerHTML = tri ? `${L}Les deux triangles sont le reflet l'un de l'autre. Retrouve <b>l'axe caché</b> : place le miroir violet.`
        : `${L}Place le miroir violet pour que le reflet de l'étoile <b>S</b> tombe sur la cible <b>T</b>.`;
      const svg = S.root(host, VW, GH); grille(svg);
      const ax = S.el('g', {}, svg), ov = S.el('g', {}, svg);
      if (tri) { poly(svg, Ps.map(px), { fill: 'rgba(232,89,12,.3)', stroke: '#e8590c', 'stroke-width': 5 }); poly(svg, Is.map(px), { fill: 'rgba(28,126,214,.3)', stroke: GLACE, 'stroke-width': 5 }); Ps.forEach((p, i) => point(svg, px(p), noms[i], '#d9480f', { dx: p.x > 22 ? -22 : 20 })); Is.forEach((p, i) => point(svg, px(p), `${noms[i]}′`, GLACE, { dx: p.x > 22 ? -24 : 22 })); } else {
        const s = px(Ps[0]), t = px(Is[0]), gs = S.el('g', { transform: `translate(${s.x},${s.y})` }, svg); etoile(gs, 18, '#f59f00'); txt(gs, 0, s.y < 60 ? 32 : -32, 'S', { 'font-size': 26 });
        [20, 13, 6].forEach((q, i) => S.el('circle', { cx: t.x, cy: t.y, r: q, fill: i % 2 ? '#fff' : '#e03131' }, svg)); txt(svg, t.x, t.y + (t.y < 60 ? 36 : -36), 'T', { 'font-size': 26, fill: '#c92a2a' });
      }
      const lib = [1, NY - 1, 2, NY - 2, 7, 5, 9].find((y) => ![...Ps, ...Is].some((p) => Math.abs(p.y - y) < 2)) || 1;
      const H = [{ p: { x: 3, y: lib } }, { p: { x: 8, y: lib } }]; // au départ, le miroir est loin des points
      const tr = axeTrait(ax, px(H[0].p), px(H[1].p));
      const maj = () => { const a = px(H[0].p), b = px(H[1].p), l = Math.hypot(b.x - a.x, b.y - a.y) || 1, w = { x: ((b.x - a.x) / l) * 1200, y: ((b.y - a.y) / l) * 1200 }; tr.setAttribute('x1', a.x - w.x); tr.setAttribute('y1', a.y - w.y); tr.setAttribute('x2', a.x + w.x); tr.setAttribute('y2', a.y + w.y); H.forEach((o) => o.g && o.g.setAttribute('transform', `translate(${px(o.p).x},${px(o.p).y})`)); };
      H.forEach((o, i) => {
        o.g = S.el('g', {}, svg); S.el('circle', { r: 28, fill: 'transparent' }, o.g); S.el('circle', { r: 13, fill: AXE, stroke: '#fff', 'stroke-width': 4 }, o.g);
        o.va = (q) => { if (egal(q, H[1 - i].p)) return; o.p = q; maj(); };
        S.drag(o.g, svg, { start: () => (occupe ? false : undefined), move: (q) => o.va({ x: clamp(Math.round(q.x / U), 1, NX - 1), y: clamp(Math.round(q.y / U), 1, NY - 1) }) });
      });
      maj();
      const tirer = () => {
        if (occupe) return; occupe = true;
        const a = px(H[0].p), b = px(H[1].p), src = Ps.map(px), but = Is.map(px);
        const f = tri ? poly(ov, src, { fill: 'rgba(245,159,0,.45)', stroke: '#f59f00', 'stroke-width': 4 }) : S.el('g', {}, ov); if (!tri) etoile(f, 16, '#f59f00');
        if (!tri) { const R = sym(src[0], a, b); line(ov, src[0], R, { stroke: '#f59f00', 'stroke-width': 4, 'stroke-dasharray': '10 7' }); }
        anime(plus, 1400, (t) => { const q = src.map((p) => plie(p, a, b, t)); if (tri) f.setAttribute('points', q.map((p) => `${p.x},${p.y}`).join(' ')); else f.setAttribute('transform', `translate(${q[0].x},${q[0].y})`); }, () => {
          const e = Math.max(...src.map((p, i) => G.dist(sym(p, a, b), but[i])));
          const s0 = src[0], t0 = but[0], m = { x: (s0.x + t0.x) / 2, y: (s0.y + t0.y) / 2 }, w = { x: b.x - a.x, y: b.y - a.y }, v = { x: t0.x - s0.x, y: t0.y - s0.y };
          if (e < 1) {
            line(ov, s0, t0, { stroke: '#c92a2a', 'stroke-width': 3 }); droit(ov, m, v, w, 17); code(ov, s0, m, 2); code(ov, m, t0, 2);
            ctx.pi(tri ? 'L\'axe est retrouvé : il passe par le milieu de [AA′], de [BB′] et de [CC′], à angle droit.' : 'En plein dans la cible ! Le miroir coupe [ST] <b>en son milieu</b>, à <b>angle droit</b> : c\'est sa <b>médiatrice</b>.', 'good'); return gagne(3000);
          }
          const milieu = Math.abs((m.x - a.x) * w.y - (m.y - a.y) * w.x) / Math.hypot(w.x, w.y) < 1, perp = Math.abs(v.x * w.x + v.y * w.y) < 1, X = tri ? 'AA′' : 'ST', parS = Math.abs((s0.x - a.x) * w.y - (s0.y - a.y) * w.x) < 1;
          const deux = !perp && Math.abs(v.x * w.y - v.y * w.x) < 1;
          if (tri || milieu || perp) line(ov, s0, t0, { stroke: '#c92a2a', 'stroke-width': 3, 'stroke-dasharray': '8 7' });
          ctx.fail(deux ? `Le miroir est dans le sens de [${X}] : le reflet ne peut pas traverser. Il doit couper [${X}] à <b>angle droit</b>.`
            : parS ? `Le miroir passe par ${tri ? 'A' : 'l\'étoile'} : son reflet reste sur place !`
              : milieu ? `Le miroir passe bien par le milieu de [${X}], mais il ne coupe pas [${X}] à <b>angle droit</b>.`
                : perp ? `Le miroir est bien tourné (angle droit), mais il ne passe pas par le <b>milieu</b> de [${X}].`
                  : `Le reflet tombe à côté. Le miroir doit couper [${X}] <b>en son milieu</b> et à <b>angle droit</b>.`);
          plus(() => { ov.innerHTML = ''; occupe = false; }, 3600);
        });
      };
      host.append(boutons(btn(tri ? '🦌 Réveiller le reflet' : '🔦 Envoyer le rayon', tirer, true)));
      ctx.pi('Fais glisser les deux boules violettes : le miroir passe par les deux.');
      const X = tri ? 'AA′' : 'ST', dv = { x: Math.abs(Is[0].x - Ps[0].x), y: Math.abs(Is[0].y - Ps[0].y) };
      const pas = !dv.x || !dv.y ? `le miroir est ${dv.x ? 'vertical' : 'horizontal'}.` : dv.x === dv.y ? 'le miroir suit les diagonales des carreaux.' : `pour un pas de ${dv.x / Atlas.O.pgcd(dv.x, dv.y)} et ${dv.y / Atlas.O.pgcd(dv.x, dv.y)} carreaux sur [${X}], le miroir avance de ${dv.y / Atlas.O.pgcd(dv.x, dv.y)} et ${dv.x / Atlas.O.pgcd(dv.x, dv.y)}, en tournant d'un quart de tour.`;
      ctx.setHints([
        `Le miroir est la <b>médiatrice</b> de [${X}].`,
        `Trouve d'abord le <b>milieu</b> de [${X}] en comptant les carreaux${dv.x && dv.y ? ` : ${dv.x / 2} dans un sens et ${dv.y / 2} dans l'autre` : ` : ${(dv.x + dv.y) / 2} depuis ${tri ? 'A' : 'S'}`}. Pose une boule dessus.`,
        `Le miroir doit couper [${X}] à angle droit : ${pas}`]);
      demo(() => {
        let Q = null; for (const k of [3, -3, 2, -2, 1, -1]) { const q = { x: Mi.x + dir.x * k, y: Mi.y + dir.y * k }; if (dedans(q)) { Q = q; break; } }
        const va = (o, q, fin) => { const p0 = o.p; anime(plus, 900, (t) => { o.p = t < 1 ? { x: p0.x + (q.x - p0.x) * t, y: p0.y + (q.y - p0.y) * t } : q; maj(); }, () => plus(fin, 350)); };
        plus(() => va(H[0], Mi, () => va(H[1], Q, tirer)), 500);
      });
    });
  }

  /* ================================================================ La carte */
  const W = 28, HH = 18;
  const map = Atlas.buildMap(W, HH, (m) => {
    m.border('T');
    m.rect(12, 0, 13, 4, '='); m.rect(0, 13, 26, 14, '='); m.rect(4, 4, 5, 14, '='); m.rect(4, 4, 23, 5, '='); m.rect(22, 4, 23, 14, '=');
    m.rect(8, 7, 19, 11, '~');             // le lac
    m.rect(13, 6, 14, 12, '_');            // le pont de glace
    m.sprinkle(',', 4, 3);
    [[2, 2, 'A'], [9, 2, 'T'], [17, 2, 'A'], [25, 2, 'T'], [2, 7, 'T'], [2, 10, 'A'], [25, 7, 'A'], [25, 10, 'T'], [7, 16, 'A'], [16, 16, 'T'], [21, 16, 'A'], [7, 2, 'R'], [20, 2, 'R']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(11, 3, 'S');
  });

  /* ---------- Leçon (figures calculées) ---------- */
  const P = (x, y) => ({ x, y });
  function lecon(el, A, a, b, o = {}) {
    const s = S.root(el, 400, 230); rect(s, 0, 0, 400, 230, { fill: '#e9f6fd' }); axeTrait(s, a, b);
    const V = sym(A, a, b), H = G.project(A, a, b); line(s, A, V, { stroke: '#c92a2a', 'stroke-width': 3 }); droit(s, H, P(a.x - b.x, a.y - b.y), P(A.x - H.x, A.y - H.y), 14); code(s, A, H, 2, 9); code(s, H, V, 2, 9);
    point(s, A, 'A', '#d9480f', { dx: -20 }); point(s, V, 'A′', GLACE, { dx: 22 }); txt(s, o.x, o.y, '(d)', { 'font-size': 20, fill: AXE });
  }

  Atlas.region({
    id: 'lac', num: 11, name: 'Le Lac Miroir', chapter: 'Symétrie axiale',
    map, spawn: { x: 12, y: 2 },
    theme: { neige: true, sky: '#b9b5ea', grass: ['#e6eefa', '#dce6f6', '#f2f6fe'], path: '#b8b4c9' },
    signs: { '11,3': '<b>Le Lac Miroir</b><br>« Plie le lac le long de l\'axe : les deux moitiés se touchent. »<br>← le Jardin aux Dalles' },
    exits: [{ x: 12, y: 0, to: 'ecluse' }, { x: 13, y: 0, to: 'ecluse' },
      { x: 0, y: 13, to: 'jardin', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 0, y: 14, to: 'jardin', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [
      { x: 7, y: 8, t: 'mod:cristal', solid: true }, { x: 20, y: 8, t: 'mod:cristal', solid: true }, // de part et d'autre du pont
      { x: 7, y: 11, t: 'mod:cristal', solid: true, e: 0.7 }, { x: 20, y: 11, t: 'mod:cristal', solid: true, e: 0.7 },
      { x: 24, y: 16, t: 'mod:cristal', solid: true, e: 1.2 }, { x: 2, y: 16, t: 'mod:cristal', solid: true },
      { x: 17, y: 15, t: 'mod:traineau', solid: true },
    ],
    npcs: [
      { id: 'iris', x: 8, y: 6, t: 'dungeon:99', name: 'Iris, la patineuse', look: { top: '#7048e8', bottom: '#dee2e6', hair: '#f1f3f5', style: 'queue', shawl: '#b197fc' },
        talk: (A) => (A.done('reflet') ? ['Regarde : l\'étoile et son reflet se touchent quand on plie le lac !', 'Même distance, et angle droit avec l\'axe. Toujours.']
          : ['Le lac a perdu ses reflets… Chaque étoile cherche la sienne.', 'Prends l\'équerre pour l\'angle droit, et le compas pour la distance.']) },
      { id: 'osmond', x: 18, y: 6, t: 'dungeon:111', name: 'Osmond, le bâtisseur', look: { top: '#1971c2', bottom: '#495057', hair: '#e9ecef', style: 'court', beard: '#e9ecef', hat: 'capuche', hatColor: '#1971c2', scale: 0.9 },
        talk: (A) => (A.done('pont') ? ['Mon pont tient debout ! Les deux moitiés sont superposables.', 'Un reflet garde les longueurs et les angles.']
          : ['J\'ai construit la moitié du pont, et la neige a effacé mes plans.', 'L\'autre moitié, c\'est le reflet de la première. <b>Retournée</b>, pas glissée !']) },
      { id: 'lumi', x: 25, y: 12, t: 'dungeon:88', name: 'Lumi, la petite allumeuse', look: { top: '#f59f00', bottom: '#5c3d2e', hair: '#6b4423', style: 'longs', scale: 0.82 },
        talk: (A) => (A.done('miroir') ? ['En plein dans le mille ! Le miroir était la <b>médiatrice</b>.', 'Tu te souviens de la Tour ? C\'est la même droite.']
          : ['Je dois allumer la lanterne de l\'autre rive avec un rayon.', 'Mais il faut poser le miroir au bon endroit, et bien tourné !']) },
    ],
    objects: [
      { id: 'o-reflet', x: 6, y: 6, t: 'mod:cristal', kind: 'enigme', enigme: 'reflet' },
      { id: 'o-pont', x: 16, y: 6, t: 'mod:etabli', kind: 'enigme', enigme: 'pont' },
      { id: 'o-miroir', x: 24, y: 11, t: 'mod:signal', kind: 'enigme', enigme: 'miroir' },
      { id: 'o-gardien', x: 15, y: 13, t: 'mod:cerf_cristal', name: 'Le Cerf de cristal', kind: 'gardien',
        notReady: 'Le cerf de cristal te regarde sans bouger. Rends d\'abord ses reflets au lac : l\'étoile, le pont et le rayon.',
        intro: ['Le cerf incline la tête. Sur la glace, son reflet n\'a plus qu\'une moitié…', 'Une voix claire résonne : « Complète mon reflet. Puis retrouve l\'axe caché. »'] },
    ],
    treasure: { x: 24, y: 16, needs: 'compas', hint: 'Un cercle parfait est gravé dans la glace, à moitié effacé… Il faudrait un <b>compas</b>. (On le gagne à la Tour.)', text: 'Tu termines le cercle au compas : la glace s\'ouvre sur un coffre !' },
    lesson: [
      { text: 'Plie le long de l\'axe <b>(d)</b> : A tombe sur son symétrique <b>A′</b>.', act: (el, done) => {
        const s = S.root(el, 500, 250); rect(s, 0, 0, 500, 250, { fill: '#e9f6fd' }); const a = P(250, 0), b = P(250, 250), F = [P(80, 60), P(190, 110), P(120, 200)]; axeTrait(s, a, b); txt(s, 276, 24, '(d)', { 'font-size': 20, fill: AXE });
        poly(s, F, { fill: 'rgba(232,89,12,.3)', stroke: '#e8590c', 'stroke-width': 4 }); point(s, F[0], 'A', '#d9480f', { dx: -20 }); const q = poly(s, F, { fill: 'rgba(28,126,214,.35)', stroke: GLACE, 'stroke-width': 4 }); const e = S.el('g', {}, s); let vif = true, pris = false;
        el.append(boutons(btn('🧊 Plier', () => { if (pris) return; pris = true; e.innerHTML = ''; anime((f, ms) => setTimeout(() => { if (vif && el.isConnected) f(); }, ms), 1300, (t) => q.setAttribute('points', F.map((p) => plie(p, a, b, t)).map((p) => `${p.x},${p.y}`).join(' ')), () => { point(e, sym(F[0], a, b), 'A′', GLACE); pris = false; done(); }); }, true)));
      } },
      { text: '(d) coupe <b>[AA′]</b> en son <b>milieu</b> et à <b>angle droit</b> : c\'est sa médiatrice.', svg: (el) => lecon(el, P(90, 110), P(200, 0), P(200, 230), { x: 226, y: 24 }) },
      { text: 'Axe <b>penché</b> : c\'est pareil. On traverse l\'axe à <b>angle droit</b>.', svg: (el) => lecon(el, P(130, 60), P(60, 220), P(330, 10), { x: 344, y: 30 }) },
      { text: 'Un reflet est <b>retourné</b>. Il ne glisse pas. Longueurs et angles ne changent pas.', svg: (el) => {
        const s = S.root(el, 400, 220), F = [P(30, 120), P(30, 50), P(80, 120)];
        [[0, true], [200, false]].forEach(([dx, ok]) => { const c = ok ? '#2f9e44' : '#c92a2a', G1 = F.map((p) => P(p.x + dx, p.y)), G2 = G1.map((p) => (ok ? sym(p, P(100 + dx, 0), P(100 + dx, 100)) : P(p.x + 90, p.y))); rect(s, dx + 6, 8, 188, 204, { rx: 10, fill: '#fff', stroke: c, 'stroke-width': 4 }); line(s, P(100 + dx, 24), P(100 + dx, 150), { stroke: AXE, 'stroke-width': 4 }); poly(s, G1, { fill: 'rgba(232,89,12,.3)', stroke: '#e8590c', 'stroke-width': 4 }); poly(s, G2, { fill: 'rgba(28,126,214,.35)', stroke: GLACE, 'stroke-width': 4 }); txt(s, 100 + dx, 182, ok ? '✓ retourné' : '✗ glissé', { 'font-size': 21, stroke: 'none', fill: c }); });
      } },
    ],
    enigmes: {
      reflet: { title: 'Le reflet d\'une étoile', consigne: '', build: (ctx) => buildReflet(ctx, ctx.el, { onSolved: () => ctx.win('Les étoiles ont retrouvé leur reflet ! L\'axe est la <b>médiatrice</b> de [AA′] : milieu et angle droit.') }) },
      pont: { title: 'Le pont de glace', consigne: '', build: (ctx) => buildPont(ctx, ctx.el, { onSolved: () => ctx.win('Le pont est entier ! On construit le symétrique de <b>chaque sommet</b>, puis on les relie dans le même ordre.') }) },
      miroir: { title: 'Le rayon et le miroir', consigne: '', build: (ctx) => buildMiroir(ctx, ctx.el, { onSolved: () => ctx.win('La lanterne s\'allume ! L\'axe qui envoie S sur T est la <b>médiatrice</b> de [ST].') }) },
    },
    gardien: {
      title: 'Le Cerf de cristal', consigne: '',
      build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildPont(ctx, ctx.el, { rounds: ['grand'], lead, onSolved: ok }),
        (lead) => buildMiroir(ctx, ctx.el, { rounds: ['triangle'], lead, onSolved: () => ctx.win('Le cerf s\'illumine et bondit sur le lac ! Voici la page de l\'Atlas, et son Miroir.') })),
    },
    tool: { id: 'miroir', name: 'Miroir', icon: '<svg viewBox="0 0 30 30"><ellipse cx="15" cy="11" rx="8.5" ry="9.5" fill="#d0ebff" stroke="#7048e8" stroke-width="2.5"/><path d="M11,8 L17,5 M10.5,12.5 L19,8.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M15,21 V28" stroke="#7048e8" stroke-width="4" stroke-linecap="round"/></svg>' },
  });
})();

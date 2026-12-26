/* L'Atlas perdu — région 16 : Les Champs (Aires)
   Épreuves : semer juste (aire du rectangle, puis m² → dm²), même clôture plus de blé (périmètre ≠ aire),
   le champ découpé (rectangles, longueur à déduire ; puis soustraction). Gardien : la Moisson.
   Choix mathématiques : jeu-aventure-6e/MATHS-14-16.md. Ni aire du triangle ni aire du disque (programme 2025). */
(function () {
  'use strict';
  const { svg: S, fmt } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, s: pl, VW } = Atlas.O;
  const BRUN = '#6b4423', sobre = { stroke: 'none', fill: BRUN }, r2 = (v) => Math.round(v * 100) / 100;
  const m2 = (v) => `${fmt(v)} m²`, TERRE = '#b98a5a', BLE = '#f0c64a';
  const epis = (p, x, y, w, h, pas = 26) => { for (let i = 0; i < Math.floor(w / pas); i++) for (let j = 0; j < Math.floor(h / pas); j++) { const X = x + (i + 0.5) * (w / Math.floor(w / pas)), Y = y + (j + 0.5) * (h / Math.floor(h / pas)); line(p, { x: X, y: Y + 8 }, { x: X, y: Y - 2 }, { stroke: '#a87b1c', 'stroke-width': 2 }); S.el('ellipse', { cx: X, cy: Y - 5, rx: 3, ry: 6, fill: '#c9921f' }, p); } };

  /* ================================================================ 1. Semer juste */
  function buildSemer(ctx, host, { rounds = ['m2', 'dm2'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const dm = kind !== 'm2'; let a, b, q, A, n; // un sac couvre q (m² ou dm²) ; n sacs, entier
      do {
        if (kind === 'm2') { a = r.int(6, 12); b = r.int(3, 8); q = r.pick(ctx.easy ? [2, 5, 10] : [3, 4, 6, 8]); }
        else if (kind === 'dm2') { a = r.int(3, 6); b = r.int(2, 4); q = r.pick(ctx.easy ? [100] : [20, 50, 200]); }
        else { a = r.pick([2.5, 3.5, 4.5, 1.5]); b = r.pick(ctx.easy ? [2, 4] : [1.2, 1.4, 1.6, 2.4]); q = r.pick([10, 20, 30, 50]); } // la Moisson : côtés décimaux
        A = r2(a * b); n = (dm ? A * 100 : A) / q;
      } while (a === b || Math.abs(n - Math.round(n)) > 1e-9 || n < 3 || n > 90 || 2 * (a + b) === A || (dm && !Number.isInteger(r2(A * 100))));
      n = Math.round(n); const uq = dm ? 'dm²' : 'm²', k = Math.min(520 / a, 236 / b), w = a * k, h = b * k, X = 400 - w / 2, Y = 150 - h / 2; let occupe = false;
      ctx.consigne.innerHTML = `${L}Un sac de graines suffit pour <b>${q} ${uq}</b>. Combien de sacs faut-il pour semer <b>tout le champ</b> ?`;
      const svg = S.root(host, VW, 340); rect(svg, 0, 0, VW, 340, { fill: '#cfe3a0' }); rect(svg, X, Y, w, h, { fill: TERRE, stroke: BRUN, 'stroke-width': 4 });
      for (let i = 1; i < h / 14; i++) line(svg, { x: X + 6, y: Y + i * 14 }, { x: X + w - 6, y: Y + i * 14 }, { stroke: '#a2764a', 'stroke-width': 2 });
      const g = S.el('g', {}, svg); txt(svg, 400, Y + h + 24, `${fmt(a)} m`, { 'font-size': 24 }); txt(svg, X - 44, 150, `${fmt(b)} m`, { 'font-size': 24 });
      if (dm) { rect(svg, 690, 252, 60, 60, { fill: '#fff4e0', stroke: BRUN, 'stroke-width': 2 }); for (let i = 1; i < 10; i++) { line(svg, { x: 690 + i * 6, y: 252 }, { x: 690 + i * 6, y: 312 }, { stroke: '#c9b08a', 'stroke-width': 1 }); line(svg, { x: 690, y: 252 + i * 6 }, { x: 750, y: 252 + i * 6 }, { stroke: '#c9b08a', 'stroke-width': 1 }); } rect(svg, 690, 252, 6, 6, { fill: '#e8590c' }); txt(svg, 720, 326, '1 m²', { 'font-size': 17 }); txt(svg, 648, 256, '1 dm²', { 'font-size': 17, fill: '#e8590c' }); }
      const st = reglage('Nombre de sacs', { min: 0, max: 999, val: 0, pas: [100, 10, 1], large: 110, fmt: (v) => `${v} sac${pl(v)}` });
      const semer = () => {
        if (occupe) return; const v = st.get(); if (!v) return ctx.pi('Règle d\'abord le nombre de sacs.', 'hint'); occupe = true; st.bloque(true); const part = Math.min(1, v / n);
        const R = rect(g, X, Y, 0, h, { fill: BLE });
        anime(plus, 1600, (t) => R.setAttribute('width', w * part * t), () => {
          if (w * part > 40) epis(g, X, Y, w * part, h);
          if (v === n) { ctx.pi(`Du blé partout ! Aire : ${fmt(a)} × ${fmt(b)} = <b>${m2(A)}</b>${dm ? ` = ${fmt(r2(A * 100))} dm²` : ''}. Et ${fmt(dm ? r2(A * 100) : A)} ÷ ${q} = <b>${n} sacs</b>.`, 'good'); return gagne(3400); }
          const est = (x) => Math.abs(v * q - x) < 1e-6;
          ctx.fail(est(2 * (a + b)) || est(200 * (a + b)) || est(20 * (a + b)) ? 'Tu as calculé le <b>tour</b> du champ. Les graines, elles, couvrent l\'<b>intérieur</b> : c\'est l\'aire.' : est(a + b) ? 'Tu as ajouté les deux côtés. L\'aire d\'un rectangle, c\'est longueur <b>×</b> largeur.'
            : dm && est(A * 10) ? 'Regarde le petit carré : 1 m², ce n\'est <b>pas</b> 10 dm². Compte les carreaux !' : dm && est(A) ? 'Le champ est en m², le sac en dm². Mets tout dans la <b>même unité</b>.' : v === A || (dm && v === r2(A * 100)) ? `C'est l'<b>aire</b> du champ. Mais un seul sac couvre déjà ${q} ${uq}.`
              : v < n ? 'Il reste une bande de terre nue : pas assez de sacs.' : `Le champ est plein et il te reste ${v - n} sac${pl(v - n)} : tu en as pris trop.`);
          plus(() => { g.innerHTML = ''; occupe = false; st.bloque(false); }, 3800);
        });
      };
      host.append(st.el, boutons(btn('🌱 Semer', semer, true))); ctx.pi(dm ? 'Le champ est en mètres, le sac en dm². Regarde le carré de 1 m² en bas à droite.' : 'Combien de carrés de 1 m sur 1 m dans ce champ ?');
      ctx.setHints(dm ? [`Calcule d'abord l'aire en m² : ${fmt(a)} × ${fmt(b)} = <b>${m2(A)}</b>.`, `1 m = 10 dm, donc 1 m² = 10 × 10 = <b>100 dm²</b>. ${m2(A)} = ${fmt(r2(A * 100))} dm².`, `Combien de fois ${q} dans ${fmt(r2(A * 100))} ?`] : ['On remplit l\'intérieur : il faut l\'<b>aire</b> = longueur × largeur.', `Aire : ${a} × ${b} = <b>${m2(A)}</b>.`, `Un sac couvre ${q} m². Combien de fois ${q} dans ${A} ?`]);
      demo(() => plus(() => vise(st, n, plus, semer, 150), 500));
    });
  }

  /* ================================================================ 2. Même clôture, plus de blé */
  function buildMeme(ctx, host, { rounds = ['max', 'cible'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const max = kind === 'max'; let a, b; do { if (max) { a = b = r.int(ctx.easy ? 3 : 4, ctx.easy ? 5 : 8); } else { a = r.int(6, 11); b = r.int(2, 7); } } while (!max && (a - b < 2 || a * b === 2 * (a + b)));
      const D = a + b, Pm = 2 * D, Am = a * b, k = max ? Math.min(560 / D, 250 / (D - 1)) : 24; let occupe = false, w = 1, h = max ? D - 1 : 1, pret = false;
      ctx.consigne.innerHTML = max ? `${L}Tu as <b>${Pm} m</b> de clôture. Fabrique le champ rectangulaire qui donne <b>le plus de blé</b>, puis règle son <b>aire</b>.` : `${L}Fabrique un champ qui a <b>${Pm} m</b> de périmètre <b>et</b> <b>${Am} m²</b> d'aire.`;
      const svg = S.root(host, VW, 330), g = S.el('g', {}, svg);
      const dess = () => { g.innerHTML = ''; rect(g, 0, 0, VW, 330, { fill: '#cfe3a0' }); const X = 400 - (w * k) / 2, Y = 160 - (h * k) / 2; rect(g, X, Y, w * k, h * k, { fill: BLE, stroke: '#7c4a1e', 'stroke-width': 7 }); if (w * k > 30 && h * k > 30) epis(g, X, Y, w * k, h * k, 28); txt(g, 400, Math.min(312, Y + h * k + 24), `${w} m`, { 'font-size': 23 }); txt(g, X - 42, 160, `${h} m`, { 'font-size': 23 }); };
      const sw = reglage('Longueur', { min: 1, max: max ? D - 1 : 16, val: max ? 1 : 3, pas: [1], fmt: (v) => `${v} m`, onChange: (v) => { w = v; if (max) h = D - v; if (pret) dess(); } });
      const s2 = max ? reglage('Aire', { min: 0, max: 200, val: 0, pas: [10, 1], fmt: m2, large: 110 }) : reglage('Largeur', { min: 1, max: 12, val: 3, pas: [1], fmt: (v) => `${v} m`, onChange: (v) => { h = v; if (pret) dess(); } });
      pret = true; dess();
      const moisson = () => {
        if (occupe) return; occupe = true; sw.bloque(true); s2.bloque(true); const A = w * h, P = 2 * (w + h);
        plus(() => {
          if (max) {
            if (A === Am && s2.get() === A) { ctx.pi(`Record ! ${w} × ${h} = <b>${A} m²</b>. Même périmètre, mais l'aire change. Le carré gagne parmi tous les rectangles.`, 'good'); return gagne(3400); }
            ctx.fail(s2.get() === P ? `${P}, c'est le <b>périmètre</b>. L'aire, c'est ${w > 1 ? 'longueur × largeur' : 'l\'intérieur du champ'}.` : s2.get() === w + h ? 'Tu as ajouté les côtés. L\'aire, c\'est longueur <b>×</b> largeur.' : s2.get() !== A ? 'Ce n\'est pas l\'aire de ce champ-là. Regarde ses deux côtés, et multiplie.' : 'L\'aire est juste, mais un autre champ donne <b>plus de blé</b> avec la même clôture. Change sa forme et compare les aires.');
          } else {
            if (P === Pm && A === Am) { ctx.pi(`Parfait ! Périmètre : 2 × (${w} + ${h}) = <b>${P} m</b>. Aire : ${w} × ${h} = <b>${A} m²</b>.`, 'good'); return gagne(3200); }
            ctx.fail(P === Pm ? `La clôture est juste, mais l'aire est ${A < Am ? 'trop petite : fais un champ moins allongé' : 'trop grande : fais un champ plus allongé'}. Garde le même périmètre !` : A === Am ? `L'aire est juste, mais il ${P > Pm ? 'manque' : 'reste'} de la clôture. D'autres rectangles ont la même aire.` : w + h === Pm ? 'Longueur + largeur, c\'est seulement <b>la moitié</b> du tour.' : A === Pm || P === Am ? 'Attention, tu as échangé le périmètre et l\'aire.' : `Périmètre : ${P > Pm ? 'trop grand' : 'trop petit'}. Aire : ${A > Am ? 'trop grande' : 'trop petite'}.`);
          }
          plus(() => { occupe = false; sw.bloque(false); s2.bloque(false); }, 3400);
        }, 500);
      };
      host.append(sw.el, s2.el, boutons(btn('🌾 Récolter', moisson, true))); ctx.pi(max ? 'Quand tu allonges le champ, il devient plus étroit : la clôture reste la même.' : 'Deux conditions en même temps. Commence par celle que tu préfères.');
      ctx.setHints(max ? [`Longueur + largeur = ${D} m, toujours. Essaie plusieurs champs et calcule chaque aire.`, `Par exemple : 1 × ${D - 1} = ${D - 1} m² et 2 × ${D - 2} = ${2 * (D - 2)} m². Continue !`, `Le meilleur champ est celui dont les deux côtés sont <b>les plus proches</b>. Ici : ${a} m et ${b} m.`]
        : [`Le demi-tour mesure ${Pm} ÷ 2 = <b>${D} m</b> : c'est longueur + largeur.`, `Cherche deux nombres dont la somme fait ${D} et le produit ${Am}.`, `Essaie des largeurs : 1 × ${D - 1} = ${D - 1} ; 2 × ${D - 2} = ${2 * (D - 2)} ; 3 × ${D - 3} = ${3 * (D - 3)}…`]);
      demo(() => plus(() => vise(sw, a, plus, () => vise(s2, max ? Am : b, plus, moisson, 130), 250), 500));
    });
  }

  /* ================================================================ 3. Le champ découpé
     Le champ est une grille de carrés de 1 m (non montrée). Les traits possibles sont des segments ; les morceaux
     obtenus sont calculés, puis on vérifie que chacun est un rectangle. */
  function champ(r, kind) {
    const u = kind === 'u'; let W, H, nw, nh, x0;
    do { W = r.int(u ? 10 : 8, 14); H = r.int(6, 9); nw = r.int(3, W - (u ? 5 : 3)); nh = r.int(2, H - 2); x0 = u ? r.int(2, W - nw - 2) : W - nw; } while (nw === W - nw || nh === H - nh || (u && x0 === W - nw - x0));
    const plein = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !(y < nh && x >= x0 && x < x0 + nw), T = [];
    const v = (x, y1, y2) => T.push({ x1: x, y1, x2: x, y2 }), hz = (y, x1, x2) => T.push({ x1, y1: y, x2, y2: y });
    v(x0, nh, H); hz(nh, 0, x0); if (u) { v(x0 + nw, nh, H); hz(nh, x0 + nw, W); }
    // traits pièges : ils laissent un morceau qui n'est pas un rectangle
    if (u) v(x0 + Math.floor(nw / 2), nh, H); else { v(x0 + (nw > 3 ? 2 : 1), nh, H); hz(nh > 2 ? nh - 1 : nh + 1, 0, nh > 2 ? x0 : W); }
    return { u, W, H, nw, nh, x0, plein, T, miroir: !u && r.chance(0.5) };
  }
  function morceaux(f, on) { // composantes connexes, coupées par les traits choisis
    const C = f.T.filter((_, i) => on.has(i)), mur = (x, y, dx, dy) => C.some((t) => (dx ? t.x1 === t.x2 && t.x1 === Math.max(x, x + dx) && y >= t.y1 && y < t.y2 : t.y1 === t.y2 && t.y1 === Math.max(y, y + dy) && x >= t.x1 && x < t.x2)), vu = new Set(), out = [];
    for (let y0 = 0; y0 < f.H; y0++) for (let x0 = 0; x0 < f.W; x0++) {
      if (!f.plein(x0, y0) || vu.has(x0 + ',' + y0)) continue; const q = [[x0, y0]], c = []; vu.add(x0 + ',' + y0);
      while (q.length) { const [x, y] = q.pop(); c.push([x, y]); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const k = x + a + ',' + (y + b); if (f.plein(x + a, y + b) && !vu.has(k) && !mur(x, y, a, b)) { vu.add(k); q.push([x + a, y + b]); } }); }
      const xs = c.map((p) => p[0]), ys = c.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x + 1, h = Math.max(...ys) - y + 1; out.push({ c, x, y, w, h, A: c.length, ok: w * h === c.length });
    } return out;
  }
  const COUL = ['#ffd43b', '#74c0fc', '#b2f2bb'], NOMC = ['jaune', 'bleu', 'vert'];
  function buildEll(ctx, host, { rounds = ['l', 'mare'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, (o) => (o.kind === 'mare' ? jouerMare(ctx, host, r, o) : jouerCoupe(ctx, host, r, o)));
  }
  function jouerCoupe(ctx, host, r, { kind, lead: L, plus, gagne, demo }) {
    const f = champ(r, kind), nb = f.u ? 2 : 1, k = Math.min(560 / f.W, 270 / f.H), OX = 400 - (f.W * k) / 2, OY = 42, X = (x) => (f.miroir ? 800 - OX - x * k : OX + x * k), Y = (y) => OY + y * k;
    let on = new Set(), occupe = false, etape = 1, M = [], st = [];
    const dit = () => { ctx.consigne.innerHTML = etape === 1 ? `${L}Touche <b>${nb === 1 ? 'un trait' : 'deux traits'}</b> pour couper le champ en <b>${nb + 1} rectangles</b>.` : `${L}Règle l'<b>aire</b> de chaque morceau. Une longueur manque ? Tu peux la calculer.`; }; dit();
    const svg = S.root(host, VW, 356); rect(svg, 0, 0, VW, 356, { fill: '#cfe3a0' }); const { W, H, nw, nh, x0 } = f;
    const pts = (f.u ? [[0, 0], [x0, 0], [x0, nh], [x0 + nw, nh], [x0 + nw, 0], [W, 0], [W, H], [0, H]] : [[0, 0], [x0, 0], [x0, nh], [W, nh], [W, H], [0, H]]).map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
    S.el('polygon', { points: pts, fill: '#e2c48e' }, svg); const gC = S.el('g', {}, svg); S.el('polygon', { points: pts, fill: 'none', stroke: '#7c4a1e', 'stroke-width': 6, 'stroke-linejoin': 'round' }, svg);
    const gT = S.el('g', {}, svg), gL = S.el('g', { 'pointer-events': 'none' }, svg), cote = (x, y, t, dx = 0, dy = 0) => txt(gL, X(x) + (f.miroir ? -dx : dx), Y(y) + dy, t, { 'font-size': 22 });
    cote(W / 2, H, `${W} m`, 0, 24); cote(0, H / 2, `${H} m`, -40); cote(x0 / 2, 0, `${x0} m`, 0, -20);
    if (f.u) { cote((x0 + nw + W) / 2, 0, `${W - x0 - nw} m`, 0, -20); cote(x0, nh / 2, `${nh} m`, 34); } else cote(W, (nh + H) / 2, `${H - nh} m`, 40);
    const colorie = () => { gC.innerHTML = ''; if (etape > 1) M.forEach((m, i) => m.c.forEach(([x, y]) => rect(gC, Math.min(X(x), X(x + 1)) - 0.5, Y(y) - 0.5, k + 1, k + 1, { fill: COUL[i] }))); };
    f.T.forEach((t, i) => { const a = { x: X(t.x1), y: Y(t.y1) }, b = { x: X(t.x2), y: Y(t.y2) }; t.p = line(gT, a, b, {}); const z = line(gT, a, b, { stroke: 'transparent', 'stroke-width': 30, style: 'cursor:pointer' }); t.maj = () => { const s = on.has(i); t.p.setAttribute('stroke', s ? '#e03131' : etape > 1 ? 'transparent' : '#6b4423'); t.p.setAttribute('stroke-width', s ? 7 : 4); t.p.setAttribute('stroke-dasharray', s ? 'none' : '4 10'); }; t.maj();
      z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe || etape > 1) return; if (on.has(i)) on.delete(i); else { if (on.size >= nb) on.delete([...on][0]); on.add(i); } f.T.forEach((q) => q.maj()); }); });
    const zone = boutons(), regl = Atlas.h('div', {}), av = () => {
      if (occupe) return;
      if (etape === 1) {
        if (on.size < nb) return ctx.pi(`Touche ${nb === 1 ? 'un trait' : 'deux traits'} en pointillés.`, 'hint'); M = morceaux(f, on);
        if (M.length === nb + 1 && M.every((m) => m.ok)) { etape = 2; dit(); colorie(); f.T.forEach((q) => q.maj()); st = M.map((m, i) => reglage(`<span style="background:${COUL[i]};padding:0 8px;border-radius:6px">${NOMC[i]}</span>`, { min: 0, max: 200, val: 0, pas: [10, 1], fmt: m2, large: 100 })); regl.append(...st.map((s) => s.el)); bt.textContent = '🌾 Moissonner'; ctx.pi('Bonne coupe ! Pour chaque morceau : longueur × largeur.'); aide(); return; }
        occupe = true; const mau = M.find((m) => !m.ok); etape = 2; colorie(); etape = 1; ctx.fail(mau ? 'Un morceau n\'est <b>pas un rectangle</b> : il a encore un coin rentrant. Coupe à partir du coin.' : 'Il faut couper le champ en morceaux séparés.'); plus(() => { occupe = false; on = new Set(); colorie(); f.T.forEach((q) => q.maj()); }, 3000); return;
      }
      occupe = true; st.forEach((s) => s.bloque(true)); const i = M.findIndex((m, j) => st[j].get() !== m.A), tot = M.reduce((a, m) => a + m.A, 0);
      plus(() => {
        if (i < 0) { ctx.pi(`Belle récolte ! ${M.map((m) => m.A).join(' + ')} = <b>${tot} m²</b> en tout.`, 'good'); return gagne(3200); }
        const v = st[i].get(), m = M[i], n = `Morceau ${NOMC[i]} : `;
        ctx.fail(n + (v === 2 * (m.w + m.h) ? 'c\'est son <b>périmètre</b>. L\'aire, c\'est longueur × largeur.' : v === m.w + m.h ? 'tu as <b>ajouté</b> ses côtés. Il faut les multiplier.' : (m.w < W && v === W * m.h) || (m.h < H && v === m.w * H) || v === W * H ? 'tu as pris un côté du <b>champ entier</b>. Ce morceau est plus court.' : v === 0 ? 'règle son aire.' : 'ce n\'est pas son aire. Trouve bien ses <b>deux</b> côtés.'));
        plus(() => { occupe = false; st.forEach((s) => s.bloque(false)); }, 3400);
      }, 500);
    }, bt = btn('✂️ Couper', av, true); zone.append(bt); host.append(regl, zone);
    const aide = () => ctx.setHints(etape === 1 ? ['Un rectangle a 4 coins, tous « vers l\'extérieur ». Cherche le coin <b>rentrant</b> du champ.', 'La coupe doit <b>partir du coin rentrant</b> et continuer tout droit.', nb === 1 ? 'Il y a deux bonnes coupes : prolonge l\'un des deux côtés qui se touchent dans le coin rentrant.' : 'Il y a deux coins rentrants : une coupe pour chacun.']
      : ['Écris les deux côtés de chaque morceau. Les longueurs manquantes se trouvent avec une <b>soustraction</b>.', M.map((m, i) => `${NOMC[i]} : ${m.w} m sur ${m.h} m`).join(' ; ') + '.', `Le morceau ${NOMC[0]} : ${M[0].w} × ${M[0].h} = ${M[0].A} m². Fais pareil pour ${nb === 1 ? 'l\'autre' : 'les autres'}.`]);
    ctx.pi('Les pointillés sont des coupes possibles. Certaines ne marchent pas !'); aide();
    demo(() => { const fin = () => { const un = (i) => (i >= M.length ? av() : vise(st[i], M[i].A, plus, () => un(i + 1), 120)); un(0); }; if (etape === 2) return plus(fin, 400); on = new Set(f.u ? [0, 2] : [0]); f.T.forEach((q) => q.maj()); plus(() => { av(); plus(fin, 800); }, 900); });
  }
  function jouerMare(ctx, host, r, { lead: L, plus, gagne, demo }) {
    let W, H, a, b, A; do { W = r.int(8, 14); H = r.int(5, 9); a = r.int(2, W - 4); b = r.int(2, H - 2); A = W * H - a * b; } while (a === b || W === H || a * b * 2 > W * H || A === 2 * (W + H));
    const k = Math.min(560 / W, 270 / H), X = 400 - (W * k) / 2, Y = 20, mx = X + ((W - a) * k) / 2, my = Y + ((H - b) * k) / 2; let occupe = false;
    ctx.consigne.innerHTML = `${L}Il y a une <b>mare rectangulaire</b> au milieu du champ. Quelle est l'aire de la <b>terre à semer</b> ?`;
    const svg = S.root(host, VW, 340); rect(svg, 0, 0, VW, 340, { fill: '#cfe3a0' }); const T = rect(svg, X, Y, W * k, H * k, { fill: '#e2c48e', stroke: '#7c4a1e', 'stroke-width': 6 }); rect(svg, mx, my, a * k, b * k, { fill: '#4dabf7', stroke: '#1864ab', 'stroke-width': 4 });
    txt(svg, 400, Y + H * k + 24, `${W} m`, { 'font-size': 23 }); txt(svg, X - 40, Y + (H * k) / 2, `${H} m`, { 'font-size': 23 }); txt(svg, 400, my + b * k - 16, `${a} m`, { 'font-size': 20 }); txt(svg, mx + 28, my + (b * k) / 2 - 8, `${b} m`, { 'font-size': 20 });
    const st = reglage('Terre à semer', { min: 0, max: 300, val: 0, pas: [10, 1], fmt: m2, large: 110 });
    const semer = () => {
      if (occupe) return; occupe = true; st.bloque(true); const v = st.get();
      plus(() => {
        if (v === A) { T.setAttribute('fill', BLE); ctx.pi(`Exact ! Champ entier : ${W} × ${H} = ${W * H}. Mare : ${a} × ${b} = ${a * b}. Reste : <b>${A} m²</b>.`, 'good'); return gagne(3200); }
        ctx.fail(v === W * H ? 'Tu sèmes aussi <b>dans l\'eau</b> ! Il faut enlever la mare.' : v === W * H + a * b ? 'Tu as <b>ajouté</b> la mare. Mais on n\'y sème pas : c\'est un trou.' : v === a * b ? 'C\'est l\'aire de la <b>mare</b>. On cherche la terre autour.' : v === (W - a) * (H - b) ? 'On ne peut pas enlever les longueurs une par une. Calcule <b>deux aires</b>, puis enlève.' : v === 2 * (W + H) ? 'C\'est le <b>périmètre</b> du champ.' : 'Ce n\'est pas ça. Calcule l\'aire du champ entier, puis celle de la mare.');
        plus(() => { occupe = false; st.bloque(false); }, 3400);
      }, 500);
    };
    host.append(st.el, boutons(btn('🌱 Semer', semer, true))); ctx.pi('Ici, pas besoin de couper. Il y a plus rapide !');
    ctx.setHints(['Fais comme si la mare n\'existait pas : quelle est l\'aire du grand rectangle ?', `Champ entier : ${W} × ${H} = <b>${W * H} m²</b>. Mare : ${a} × ${b} = <b>${a * b} m²</b>.`, 'La terre, c\'est le champ entier <b>moins</b> la mare.']);
    demo(() => plus(() => vise(st, A, plus, semer, 130), 500));
  }

  /* ================================================================ La carte */
  const W = 28, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T'); m.rect(0, 8, 27, 9, '='); m.rect(3, 2, 10, 5, ':'); m.rect(16, 2, 24, 5, ':'); m.rect(16, 12, 24, 15, ':'); m.rect(2, 12, 5, 15, '~');
    m.sprinkle(',', 5, 4); m.sprinkle('*', 13, 8);
    [[1, 6, 'B'], [13, 2, 'T'], [14, 5, 'Y'], [26, 6, 'B'], [8, 15, 'B'], [11, 13, 'Y'], [13, 16, 'T'], [1, 11, 'Y'], [26, 11, 'B']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(3, 7, 'S'); m.set(12, 4, 'b'); m.set(7, 13, 'k');
  });
  const ble = []; [[3, 2, 10, 3], [17, 2, 24, 3], [19, 13, 24, 15]].forEach(([a, b, c, d]) => { for (let x = a; x <= c; x++) for (let y = b; y <= d; y++) ble.push({ x, y, t: 'mod:ble', solid: true, r: (x * 7 + y * 3) % 6 }); });
  Atlas.region({
    id: 'champs', num: 16, name: 'Les Champs', chapter: 'Aires', map, spawn: { x: 2, y: 8 },
    theme: { sky: '#ffe2a8', grass: ['#b9c95a', '#adbe4f', '#c5d468'], path: '#d9b98a', tuft: '#8fa53c', outside: '#a5b84c' },
    signs: { '3,7': '<b>Les Champs</b><br>« Semer, c\'est remplir. Clôturer, c\'est faire le tour. »<br>→ la Foire' },
    exits: [{ x: 0, y: 8, to: 'enclos' }, { x: 0, y: 9, to: 'enclos' }, { x: 27, y: 8, to: 'foire', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 27, y: 9, to: 'foire', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [...ble, { x: 7, y: 5, t: 'mod:epouvantail', solid: true }, { x: 20, y: 5, t: 'mod:epouvantail', solid: true, r: 0.6 }, { x: 17, y: 14, t: 'mod:epouvantail', solid: true, r: -0.5 }, { x: 11, y: 11, t: 'mod:botte_foin', solid: true }, { x: 24, y: 11, t: 'mod:botte_foin', solid: true }, { x: 14, y: 14, t: 'mod:charrette', solid: true }],
    npcs: [
      { id: 'honorine', x: 8, y: 7, t: 'dungeon:112', name: 'Honorine, la semeuse', look: { top: '#e67700', bottom: '#5c4632', hair: '#a14b22', style: 'chignon', apron: '#fff4e0' }, talk: (A) => (A.done('semer') ? ['Du blé partout, et pas un sac de trop !', 'Je n\'oublierai plus : 1 m², c\'est <b>100</b> dm².'] : ['L\'an dernier, j\'ai compté le tour du champ pour acheter mes graines.', 'Résultat : une grande bande de terre toute nue…']) },
      { id: 'gaspard', x: 21, y: 7, t: 'dungeon:86', name: 'Gaspard, le fermier', look: { top: '#2b8a3e', bottom: '#5c3d2e', hair: '#ced4da', style: 'court', hat: 'beret', hatColor: '#8d6e4a', moustache: '#ced4da' }, talk: (A) => (A.done('memecloture') ? ['Même clôture, et deux fois plus de blé que mon voisin !', 'Le périmètre ne dit pas l\'aire. Je le répète à tout le monde.'] : ['Mon voisin et moi, on a la même longueur de clôture.', 'Alors pourquoi récolte-t-il plus de blé que moi ?']) },
      { id: 'lison', x: 12, y: 10, t: 'dungeon:88', name: 'Lison, l\'arpenteuse', look: { top: '#1971c2', bottom: '#6b4423', hair: '#d9a441', style: 'queue', scale: 0.85 }, talk: (A) => (A.done('ell') ? ['Un champ bizarre ? Je le coupe en rectangles, et hop !', 'Et s\'il y a un trou, je l\'enlève.'] : ['Ce champ a une drôle de forme. Je n\'ai pas de formule pour lui !', 'Mais je sais faire les rectangles…']) }],
    objects: [
      { id: 'o-semer', x: 6, y: 7, t: 'mod:sac', kind: 'enigme', enigme: 'semer' }, { id: 'o-meme', x: 18, y: 7, t: 'mod:etabli', kind: 'enigme', enigme: 'memecloture' }, { id: 'o-ell', x: 14, y: 11, t: 'mod:signal', kind: 'enigme', enigme: 'ell' },
      { id: 'o-gardien', x: 18, y: 10, t: 'dungeon:87', name: 'La Reine des Moissons', kind: 'gardien', look: { top: '#e8b13a', bottom: '#8d6e4a', hair: '#a14b22', style: 'longs', hat: 'capuche', hatColor: '#c9921f', scale: 1.1 }, notReady: 'La grande Moisson approche. Reviens quand tu sauras semer, clôturer et découper.', intro: ['Voici mon plus grand champ. Il a une forme… compliquée.', 'Découpe-le, puis sème ma dernière parcelle. Attention aux unités !'] }],
    treasure: { x: 9, y: 11, needs: 'roue', hint: 'Une borne dit : « le trésor est à trois tours de roue ». Il faudrait la <b>Roue du géomètre</b>. (On la gagne aux Enclos.)', text: 'Un tour, deux tours, trois tours… C\'est ici : des pièces !' },
    lesson: [
      { text: 'L\'<b>aire</b>, c\'est la place à l\'<b>intérieur</b>. On compte les carrés de 1 m sur 1 m.', svg: (el) => { const s = S.root(el, 400, 200); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) rect(s, 40 + i * 42, 24 + j * 42, 42, 42, { fill: j ? BLE : '#ffa94d', stroke: '#fff', 'stroke-width': 2 }); txt(s, 145, 172, '5 m', { 'font-size': 20 }); txt(s, 20, 87, '3 m', { 'font-size': 17 }); txt(s, 326, 66, '3 lignes', { 'font-size': 19, stroke: 'none' }); txt(s, 326, 92, 'de 5 carrés', { 'font-size': 19, stroke: 'none' }); txt(s, 326, 130, '5 × 3 = 15 m²', { 'font-size': 20, stroke: 'none', fill: '#2f9e44' }); } },
      { text: 'Rectangle : aire = <b>longueur × largeur</b>. Carré : aire = <b>côté × côté</b>.', svg: (el) => { const s = S.root(el, 400, 170); rect(s, 40, 30, 180, 90, { fill: BLE, stroke: BRUN, 'stroke-width': 4 }); txt(s, 130, 76, 'L × l', { 'font-size': 26 }); txt(s, 130, 142, 'L', { 'font-size': 21, stroke: 'none' }); txt(s, 24, 76, 'l', { 'font-size': 21, stroke: 'none' }); rect(s, 270, 30, 90, 90, { fill: BLE, stroke: BRUN, 'stroke-width': 4 }); txt(s, 315, 76, 'c × c', { 'font-size': 24 }); txt(s, 315, 142, 'c', { 'font-size': 21, stroke: 'none' }); } },
      { text: '1 m = 10 dm, mais <b>1 m² = 100 dm²</b> : 10 lignes de 10 petits carrés.', svg: (el) => { const s = S.root(el, 400, 200); for (let i = 0; i < 100; i++) rect(s, 50 + (i % 10) * 15, 20 + Math.floor(i / 10) * 15, 15, 15, { fill: i ? '#fff4e0' : '#e8590c', stroke: '#c9a877', 'stroke-width': 1 }); rect(s, 50, 20, 150, 150, { fill: 'none', stroke: BRUN, 'stroke-width': 4 }); txt(s, 125, 186, '1 m = 10 dm', { 'font-size': 17, stroke: 'none' }); txt(s, 302, 66, '1 m² = 100 dm²', { 'font-size': 20, stroke: 'none' }); txt(s, 302, 106, '1 dm² = 100 cm²', { 'font-size': 20, stroke: 'none' }); txt(s, 302, 146, '1 dm² = 0,01 m²', { 'font-size': 20, stroke: 'none', fill: '#e8590c' }); } },
      { text: 'Forme compliquée : on <b>coupe en rectangles</b>. La longueur qui manque se calcule : 9 − 5 = 4.', svg: (el) => { const s = S.root(el, 400, 200), q = 24; rect(s, 90, 26, 5 * q, 6 * q, { fill: COUL[0] }); rect(s, 90 + 5 * q, 26 + 3 * q, 4 * q, 3 * q, { fill: COUL[1] }); S.el('path', { d: `M90,26 h${5 * q} v${3 * q} h${4 * q} v${3 * q} h${-9 * q} z`, fill: 'none', stroke: '#7c4a1e', 'stroke-width': 5, 'stroke-linejoin': 'round' }, s); line(s, { x: 90 + 5 * q, y: 26 + 3 * q }, { x: 90 + 5 * q, y: 26 + 6 * q }, { stroke: '#e03131', 'stroke-width': 5 }); txt(s, 150, 12, '5 m', { 'font-size': 18 }); txt(s, 198, 186, '9 m', { 'font-size': 18 }); txt(s, 62, 98, '6 m', { 'font-size': 18 }); txt(s, 338, 134, '3 m', { 'font-size': 18 }); txt(s, 150, 98, '5 × 6', { 'font-size': 21 }); txt(s, 258, 134, '4 × 3', { 'font-size': 21 }); } },
      { text: 'À toi ! Règle l\'aire d\'un rectangle de <b>6 m</b> sur <b>2 m</b>.', act: (el, done) => { const s = S.root(el, 500, 130); rect(s, 130, 20, 240, 80, { fill: BLE, stroke: BRUN, 'stroke-width': 4 }); txt(s, 250, 114, '6 m', { 'font-size': 20 }); txt(s, 104, 60, '2 m', { 'font-size': 20 }); let f = false; const st = reglage('Aire :', { min: 0, max: 40, val: 5, pas: [1], fmt: m2, onChange: (v) => { if (v === 12 && !f) { f = true; setTimeout(() => st.bloque(true), 0); done(); } } }); el.append(st.el); } }],
    enigmes: {
      semer: { title: 'Semer juste', consigne: '', build: (ctx) => buildSemer(ctx, ctx.el, { onSolved: () => ctx.win('Le blé pousse partout ! <b>Aire du rectangle = longueur × largeur</b>, et 1 m² = 100 dm².') }) },
      memecloture: { title: 'Même clôture, plus de blé', consigne: '', build: (ctx) => buildMeme(ctx, ctx.el, { onSolved: () => ctx.win('Quelle récolte ! Deux champs peuvent avoir le <b>même périmètre</b> et des <b>aires différentes</b>.') }) },
      ell: { title: 'Le champ découpé', consigne: '', build: (ctx) => buildEll(ctx, ctx.el, { onSolved: () => ctx.win('Champ mesuré ! On <b>coupe en rectangles</b> et on additionne, ou on <b>enlève</b> ce qui manque.') }) } },
    gardien: { title: 'La Moisson', consigne: '', build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildEll(ctx, ctx.el, { rounds: ['u'], lead, onSolved: ok }), (lead) => buildSemer(ctx, ctx.el, { rounds: ['deci'], lead, onSolved: () => ctx.win('La plus belle moisson depuis cent ans ! Voici la page de l\'Atlas, et mon Cadre d\'un mètre carré.') })) },
    tool: { id: 'cadre', name: 'Cadre d\'un mètre carré', icon: '<svg viewBox="0 0 30 30"><rect x="4" y="4" width="22" height="22" fill="#f0c64a" stroke="#6b4423" stroke-width="3.4"/><path d="M11.3,4 V26 M18.6,4 V26 M4,11.3 H26 M4,18.6 H26" stroke="#6b4423" stroke-width="1.4"/></svg>' },
  });
})();

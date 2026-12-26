/* L'Atlas perdu — région 17 : La Foire (Données et probabilités)
   Épreuves : l'enquête du forain (compter, filtrer, régler un diagramme en barres), le bon stand (probabilité entre 0 et 1,
   comparer trois urnes), la roue truquée (essais répétés et probabilité calculée). Gardien : le Maître des jeux.
   Choix mathématiques : jeu-aventure-6e/MATHS-17-18.md. Les tirages montrés sont de vrais tirages, jamais arrangés. */
(function () {
  'use strict';
  const { svg: S, fmt } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, F, fr, s: pl, pgcd, VW } = Atlas.O;
  const BRUN = '#6b4423', sobre = { stroke: 'none', fill: BRUN };

  /* ================================================================ 1. L'enquête du forain */
  const GOUTS = [['🍦', 'glace'], ['🍭', 'sucette'], ['🥨', 'bretzel'], ['🍎', 'pomme']];
  function buildEnquete(ctx, host, { rounds = ['foule', 'filtre'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const foule = kind === 'foule', nc = foule ? 4 : 3, G = r.shuffle(GOUTS).slice(0, nc), pas = foule ? 2 : 1, lab = foule ? 4 : 2, max = foule ? 12 : 8; // un trait tous les `pas`, un nombre tous les `lab`
      let vis, but, tous, inclus, moins = r.chance(0.5);
      const compte = (f) => G.map((_, i) => vis.filter((v) => v.g === i && f(v)).length);
      do {
        if (foule) { const e = G.map(() => r.int(ctx.easy ? 2 : 3, ctx.easy ? 6 : 9)); vis = r.shuffle(e.flatMap((n, g) => Array.from({ length: n }, () => ({ g })))); but = e; if (e.reduce((a, b) => a + b) > 26 || new Set(e).size < 3 || !e.some((n) => n % 2)) but = null; } else {
          vis = Array.from({ length: 12 }, () => ({ g: r.int(0, nc - 1), age: r.int(7, 16) })); r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 2).forEach((i) => { vis[i].age = 12; });
          but = compte((v) => (moins ? v.age < 12 : v.age >= 12)); tous = compte(() => true); inclus = compte((v) => (moins ? v.age <= 12 : v.age > 12)); if (but.some((n) => n < 1) || String(but) === String(inclus) || new Set(but).size < 2) but = null;
        }
      } while (!but);
      const critere = moins ? 'ont moins de 12 ans' : 'ont 12 ans ou plus'; let occupe = false;
      ctx.consigne.innerHTML = foule ? `${L}Compte les envies des visiteurs. Règle la <b>hauteur des barres</b> : le forain commandera d'après ton diagramme.` : `${L}Le forain ne sert que les visiteurs qui <b>${critere}</b>. Règle les barres pour <b>eux seulement</b>.`;
      const svg = S.root(host, VW, 370); rect(svg, 0, 0, VW, 370, { fill: '#fff4e0' }); rect(svg, 10, 10, 390, 350, { rx: 12, fill: foule ? '#cfe3a0' : '#fffdf8', stroke: BRUN, 'stroke-width': 3 });
      vis.forEach((v, i) => {
        if (foule) { v.el = txt(svg, 46 + (i % 6) * 63 + r.int(-9, 9), 44 + Math.floor(i / 6) * 68 + r.int(-8, 8), G[v.g][0], { 'font-size': 33, stroke: 'none', style: 'cursor:pointer' }); v.el.addEventListener('pointerdown', (e) => { e.preventDefault(); v.vu = !v.vu; v.el.setAttribute('opacity', v.vu ? 0.28 : 1); }); } else { const x = 20 + (i % 2) * 188, y = 58 + Math.floor(i / 2) * 49; v.el = rect(svg, x, y, 182, 43, { rx: 7, fill: '#f8efdc', stroke: '#d9c49a', 'stroke-width': 2, style: 'cursor:pointer' }); txt(svg, x + 62, y + 22, `${v.age} ans`, { 'font-size': 22, stroke: 'none', 'pointer-events': 'none' }); txt(svg, x + 140, y + 23, G[v.g][0], { 'font-size': 29, stroke: 'none', 'pointer-events': 'none' }); v.el.addEventListener('pointerdown', (e) => { e.preventDefault(); v.vu = !v.vu; v.el.setAttribute('fill', v.vu ? '#ffe066' : '#f8efdc'); }); }
      });
      if (!foule) txt(svg, 205, 34, 'Les réponses des visiteurs', { 'font-size': 21, ...sobre });
      const X0 = 456, Y0 = 312, k = 268 / max, LB = 300 / nc, gA = S.el('g', {}, svg);
      for (let v = 0; v <= max; v += pas) { const g = v % lab === 0; line(gA, { x: X0, y: Y0 - v * k }, { x: X0 + 318, y: Y0 - v * k }, { stroke: g ? '#c9b48a' : '#e6dabd', 'stroke-width': g ? 2.5 : 1.5 }); line(gA, { x: X0 - (g ? 10 : 6), y: Y0 - v * k }, { x: X0, y: Y0 - v * k }, { stroke: BRUN, 'stroke-width': 3 }); if (g) txt(gA, X0 - 26, Y0 - v * k, String(v), { 'font-size': 20, stroke: 'none' }); }
      line(svg, { x: X0, y: Y0 }, { x: X0, y: 34 }, { stroke: BRUN, 'stroke-width': 4 }); line(svg, { x: X0, y: Y0 }, { x: X0 + 322, y: Y0 }, { stroke: BRUN, 'stroke-width': 4 }); txt(svg, X0 + 62, 18, 'Nombre de visiteurs', { 'font-size': 17, ...sobre });
      const ov = S.el('g', { 'pointer-events': 'none' }, svg);
      const B = G.map((g, i) => {
        const x = X0 + 14 + i * LB, w = LB - 28, b = rect(svg, x, Y0, w, 0, { fill: ['#f783ac', '#74c0fc', '#ffc078', '#8ce99a'][i], stroke: BRUN, 'stroke-width': 3 }), p = S.el('g', { style: 'cursor:ns-resize' }, svg); rect(p, x - 12, -24, w + 24, 48, { fill: 'transparent' }); rect(p, x + w / 2 - 20, -7, 40, 14, { rx: 7, fill: '#fff', stroke: BRUN, 'stroke-width': 3 }); txt(svg, x + w / 2, Y0 + 30, g[0], { 'font-size': 31, stroke: 'none' });
        const st = reglage(g[0], { min: 0, max, val: 0, pas: [1], large: 4, fmt: () => '', onChange: (v) => { b.setAttribute('y', Y0 - v * k); b.setAttribute('height', v * k); p.setAttribute('transform', `translate(0,${Y0 - v * k})`); } }); // la valeur n'est pas écrite : il faut lire l'axe
        st.el.firstChild.style.minWidth = '34px'; st.el.style.display = 'inline-flex'; S.drag(p, svg, { start: () => (occupe ? false : undefined), move: (q) => st.set(Math.round((Y0 - q.y) / k)) }); return { st, x, w };
      });
      const servir = () => {
        if (occupe) return; const v = B.map((b) => b.st.get()); if (v.every((n) => !n)) return ctx.pi('Règle d\'abord les barres : tire la poignée blanche.', 'hint'); occupe = true; B.forEach((b) => b.st.bloque(true));
        const faux = v.map((n, i) => i).filter((i) => v[i] !== but[i]), eg = (t) => t && String(t) === String(v);
        plus(() => {
          if (!faux.length) { ctx.pi(`Tout le monde est servi ! ${G.map((g, i) => `${g[0]} ${but[i]}`).join(' · ')}.`, 'good'); return gagne(2600); }
          faux.forEach((i) => rect(ov, B[i].x - 5, 40, B[i].w + 10, Y0 - 40, { fill: 'none', stroke: '#e03131', 'stroke-width': 4, 'stroke-dasharray': '8 8' }));
          const i = faux[0]; ctx.fail(eg(tous) ? 'Tu as compté <b>tous</b> les visiteurs. Le forain ne veut qu\'une partie du tableau : relis la consigne.' : eg(inclus) ? `Attention à ceux qui ont <b>12 ans pile</b>. « ${moins ? 'Moins de 12 ans' : '12 ans ou plus'} » : est-ce qu'on les compte ?` : !foule && eg(tous.map((n, j) => n - but[j])) ? 'Tu as compté les <b>autres</b> visiteurs : ceux que le forain ne sert pas.'
            : foule && v[i] === 2 * but[i] ? 'Regarde l\'axe : d\'un trait au suivant, on ne monte pas de 1. Combien vaut <b>un trait</b> ?' : v[i] < but[i] ? `Il manque des ${G[i][1]}s : des visiteurs repartent déçus ! Recompte, et relis l'axe.` : `Le forain a commandé trop de ${G[i][1]}s. Recompte, et relis l'axe.`);
          plus(() => { ov.innerHTML = ''; occupe = false; B.forEach((b) => b.st.bloque(false)); }, 3600);
        }, 500);
      };
      host.append(boutons(...B.map((b) => b.st.el)), boutons(btn('🎪 Passer la commande', servir, true)));
      ctx.pi(foule ? 'Touche un visiteur pour le marquer : tu ne le compteras pas deux fois.' : 'Touche une réponse pour la surligner. Choisis d\'abord les bons visiteurs.');
      ctx.setHints(foule ? ['Compte une envie à la fois, et marque les visiteurs déjà comptés.', `Sur l'axe, un trait vaut <b>${pas}</b>. Un nombre impair est donc <b>entre deux traits</b>.`, `Il y a ${but[0]} ${G[0][0]} et ${but[1]} ${G[1][0]}. Continue avec les autres.`]
        : [`Surligne d'abord les visiteurs qui ${critere}. Oublie les autres.`, moins ? 'Quelqu\'un qui a 12 ans pile n\'a <b>pas</b> moins de 12 ans.' : 'Quelqu\'un qui a 12 ans pile compte aussi : « 12 ans <b>ou plus</b> ».', `Il y a ${but.reduce((a, b) => a + b)} visiteurs à garder, dont ${but[0]} ${G[0][0]}.`]);
      demo(() => { const un = (i) => (i >= nc ? servir() : vise(B[i].st, but[i], plus, () => un(i + 1), 130)); plus(() => un(0), 500); });
    });
  }

  /* ================================================================ 2. Le bon stand : trois urnes, une droite de 0 à 1 */
  function buildStand(ctx, host, { rounds = ['simple', 'zero'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const D = 20; let U, best; // probabilités multiples de 1/20 ; l'urne la plus riche en boules d'or n'est pas la meilleure
      do {
        U = r.shuffle(ctx.easy ? [5, 10, 10] : [4, 5, 10, 20]).slice(0, 3).map((n) => ({ n, or: r.int(1, n - 1) })); if (kind === 'zero') U[r.int(0, 2)].or = 0;
        U.forEach((u) => { u.p = u.or / u.n; }); best = U.reduce((a, u, i) => (u.p > U[a].p ? i : a), 0);
      } while (new Set(U.map((u) => u.p)).size < 3 || U.some((u, i) => i !== best && u.or > U[best].or) === false || U.some((u) => u.p > 0.9) || (kind !== 'zero' && U.some((u) => u.p < 0.1)));
      let choix = null, occupe = false; const cols = ['#e8590c', '#1c7ed6', '#7048e8'], N = ['A', 'B', 'C'];
      ctx.consigne.innerHTML = `${L}On gagne si on tire une <b>boule d'or</b>, sans regarder. Place la <b>probabilité de gagner</b> de chaque stand entre 0 et 1. Puis touche le meilleur stand.`;
      const svg = S.root(host, VW, 380); rect(svg, 0, 0, VW, 380, { fill: '#fde8f0' });
      const cad = U.map((u, i) => { const cx = 140 + i * 260, g = S.el('g', { style: 'cursor:pointer' }, svg), c = rect(g, cx - 118, 8, 236, 212, { rx: 14, fill: '#fffaf0', stroke: BRUN, 'stroke-width': 3 }); txt(g, cx, 30, `Stand ${N[i]}`, { 'font-size': 22, stroke: 'none', fill: cols[i] }); S.el('path', { d: `M${cx - 84},50 h168 l-12,136 q-72,22 -144,0 z`, fill: '#e7f5ff', stroke: '#4a90c0', 'stroke-width': 3 }, g);
        const o = new Set(r.shuffle([...Array(u.n).keys()]).slice(0, u.or)), nc = u.n > 10 ? 5 : u.n > 5 ? 4 : 3, R = u.n > 10 ? 12.5 : 16; for (let j = 0; j < u.n; j++) S.el('circle', { cx: cx + ((j % nc) - (Math.min(nc, u.n) - 1) / 2) * (R * 2 + 2), cy: 172 - Math.floor(j / nc) * (R * 2 + 1), r: R, fill: o.has(j) ? '#ffd43b' : '#adb5bd', stroke: o.has(j) ? '#b8860b' : '#6c757d', 'stroke-width': 2.5 }, g);
        txt(g, cx, 206, `${u.or} en or sur ${u.n}`, { 'font-size': 19, stroke: 'none' }); g.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe) return; choix = i; maj(); }); return c; });
      const maj = () => cad.forEach((c, i) => { c.setAttribute('stroke', choix === i ? '#2f9e44' : BRUN); c.setAttribute('stroke-width', choix === i ? 8 : 3); });
      const X = (v) => 70 + (v / D) * 660, Y = 318; line(svg, { x: X(0), y: Y }, { x: X(D), y: Y }, { stroke: BRUN, 'stroke-width': 5 });
      for (let i = 0; i <= D; i++) { const g = i % 2 === 0; line(svg, { x: X(i), y: Y - (g ? 10 : 5) }, { x: X(i), y: Y + (g ? 10 : 5) }, { stroke: BRUN, 'stroke-width': g ? 3 : 1.5 }); if (i % 10 === 0) txt(svg, X(i), Y + 26, fmt(i / D), { 'font-size': 20, stroke: 'none' }); }
      txt(svg, X(0) + 4, Y + 48, 'impossible', { 'font-size': 16, ...sobre }); txt(svg, X(D) - 4, Y + 48, 'certain', { 'font-size': 16, ...sobre });
      const ov = S.el('g', { 'pointer-events': 'none' }, svg);
      const st = U.map((u, i) => { const g = S.el('g', { style: 'cursor:grab' }, svg); rect(g, -22, -62, 44, 66, { fill: 'transparent' }); S.el('path', { d: 'M0,0 L-15,-26 A19,19 0 1 1 15,-26 z', fill: cols[i], stroke: '#fff', 'stroke-width': 2.5 }, g); txt(g, 0, -36, N[i], { 'font-size': 20, fill: '#fff', stroke: 'none' });
        const q = reglage(`<span style="color:${cols[i]}">Stand ${N[i]}</span>`, { min: 0, max: D, val: [7, 10, 13][i], pas: [1], large: 60, fmt: (v) => fmt(v / D), onChange: (v) => g.setAttribute('transform', `translate(${X(v)},${Y - 3})`) }); S.drag(g, svg, { start: () => (occupe ? false : undefined), move: (p) => q.set(Math.round(((p.x - 70) / 660) * D)) }); return q; });
      const essayer = () => {
        if (occupe) return; if (choix === null) return ctx.pi('Touche le stand où tu veux jouer.', 'hint'); occupe = true; st.forEach((q) => q.bloque(true));
        const i = U.findIndex((u, j) => st[j].get() !== Math.round(u.p * D));
        if (i < 0 && choix === best) { // 100 vrais tirages, avec remise
          const u = U[best]; let g = 0, n = 0; rect(ov, 150, 226, 500, 40, { rx: 10, fill: '#fff', stroke: BRUN, 'stroke-width': 3 }); const t = txt(ov, 400, 247, '', { 'font-size': 21, stroke: 'none' });
          const tir = () => { for (let j = 0; j < 5; j++) { n++; if (r.int(1, u.n) <= u.or) g++; } t.textContent = `${n} tirages : ${g} gagnés, soit ${fmt(Math.round((g / n) * 100) / 100)}`; if (n < 100) return plus(tir, 70); ctx.pi(`Bon choix ! ${u.or} sur ${u.n} = <b>${fmt(u.p)}</b>. Sur 100 tirages, on a gagné ${g} fois : proche du calcul, mais rarement pile.`, 'good'); gagne(3800); }; return tir();
        }
        plus(() => {
          const u = U[i], v = i < 0 ? 0 : st[i].get() / D, pr = (x) => Math.abs(v - x) < 0.026;
          ctx.fail(i < 0 ? (U[choix].or === Math.max(...U.map((q) => q.or)) ? 'Tes probabilités sont justes ! Mais tu as choisi le stand qui a <b>le plus de boules d\'or</b>. Regarde plutôt ta droite.' : 'Tes probabilités sont justes ! Sers-t\'en pour choisir : la plus <b>proche de 1</b> est la meilleure.')
            : `Stand ${N[i]} : ${!u.or ? 'il n\'y a <b>aucune</b> boule d\'or. Gagner est impossible !' : pr(1 - u.p) ? 'tu as placé la probabilité de <b>perdre</b>.' : pr(u.or / (u.n - u.or)) ? `compare les boules d'or à <b>toutes</b> les boules, pas aux grises.` : pr(u.or / 10) ? `${u.or} boules d'or, mais sur <b>${u.n}</b> boules, pas sur 10.` : `est-ce que plus de la moitié des boules sont en or ? Écris la fraction : boules d'or sur toutes les boules.`}`);
          plus(() => { occupe = false; st.forEach((q) => q.bloque(false)); }, 3600);
        }, 400);
      };
      host.append(...st.map((q) => q.el), boutons(btn('🎯 Jouer à ce stand', essayer, true))); ctx.pi('0 : on ne gagne jamais. 1 : on gagne toujours. Fais glisser les trois repères.');
      const ai = (u, i) => (u.or ? `Stand ${N[i]} : ${F(u.or, u.n)} = ${F(Math.round(u.p * 20), 20)} = ${fmt(u.p)}` : `Stand ${N[i]} : aucune boule d'or, donc 0`);
      ctx.setHints(['Probabilité de gagner = nombre de boules d\'or <b>sur</b> nombre total de boules.', 'Un petit trait vaut 0,05. Écris chaque fraction en décimal, ou avec 10, 20 ou 100 en bas.', `${ai(U[0], 0)}. ${ai(U[1], 1)}.`]);
      demo(() => { const un = (i) => (i > 2 ? ((choix = best), maj(), plus(essayer, 500)) : vise(st[i], Math.round(U[i].p * D), plus, () => un(i + 1), 110)); plus(() => un(0), 500); });
    });
  }

  /* ---------- Une roue à secteurs égaux ; col[i] = indice de couleur (0 blanc, 1 or, 2 bleu) */
  const TEINTE = ['#fffaf0', '#ffd43b', '#4dabf7'];
  function roue(p, cx, cy, R, col, clic) {
    const n = col.length, P = (i) => [cx + R * Math.sin((i / n) * 2 * Math.PI), cy - R * Math.cos((i / n) * 2 * Math.PI)], g = S.el('g', {}, p);
    const s = col.map((c, i) => { const a = P(i), b = P(i + 1), e = S.el('path', { d: `M${cx},${cy} L${a} A${R},${R} 0 0 1 ${b} z`, fill: TEINTE[c], stroke: BRUN, 'stroke-width': 2.5, 'stroke-linejoin': 'round', style: clic ? 'cursor:pointer' : '' }, g); if (clic) e.addEventListener('pointerdown', (q) => { q.preventDefault(); clic(i); }); return e; });
    S.el('circle', { cx, cy, r: R, fill: 'none', stroke: BRUN, 'stroke-width': 7, 'pointer-events': 'none' }, g); S.el('circle', { cx, cy, r: 9, fill: BRUN, 'pointer-events': 'none' }, g); S.el('path', { d: `M${cx},${cy - R + 14} l-13,-30 h26 z`, fill: '#c92a2a', 'pointer-events': 'none' }, p); return { g, s };
  }
  const tours = (r, N, p) => { let k = 0; for (let i = 0; i < N; i++) if (r.int(1, 1000) <= p * 1000) k++; return k; };

  /* ================================================================ 3. La roue truquée */
  function buildTruquee(ctx, host, { rounds, lead = '', onSolved }) {
    const r = ctx.rng; if (!rounds) rounds = r.shuffle(['truquee', 'honnete', 'peu']).slice(0, 2);
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const dur = kind === 'dur', type = dur ? r.pick(['truquee', 'honnete']) : kind, peu = type === 'peu'; let n, k, N, obs, att;
      do {
        [n, k] = r.pick(peu ? [[10, 5], [8, 4], [10, 4], [5, 2]] : dur ? [[20, 3], [20, 7], [10, 3]] : ctx.easy ? [[10, 1], [4, 1], [10, 5]] : [[8, 2], [10, 2], [10, 3], [5, 1], [12, 3]]); N = peu ? 10 : dur ? r.pick([200, 400]) : r.pick(ctx.easy ? [100, 200] : [200, 400]); att = (N * k) / n;
        obs = type === 'truquee' ? tours(r, N, (k / n) * r.pick([0.35, 0.4])) : tours(r, N, k / n); // de vrais tirages
      } while (!Number.isInteger(att) || (peu ? Math.abs(obs - att) < 1 || Math.abs(obs - att) > 2 : type === 'honnete' ? obs === att || Math.abs(obs - att) > 0.8 * Math.sqrt((att * (n - k)) / n) : att - obs < 3.5 * Math.sqrt((att * (n - k)) / n)));
      const REP = [['honnete', 'Elle semble honnête'], ['truquee', 'Elle est truquée'], ['peu', 'Pas assez de tours']]; let choix = null, occupe = false;
      ctx.consigne.innerHTML = `${L}Sur cette roue, on gagne si elle s'arrête sur l'<b>or</b>. Combien de fois <b>devrait-on</b> gagner en <b>${N} tours</b> ? Règle ta prévision, puis donne ton avis.`;
      const svg = S.root(host, VW, 330); rect(svg, 0, 0, VW, 330, { fill: '#e5dbff' }); const col = Array.from({ length: n }, () => 0); r.shuffle([...col.keys()]).slice(0, k).forEach((i) => { col[i] = 1; }); const R = roue(svg, 180, 172, 128, col);
      rect(svg, 360, 26, 410, 92, { rx: 12, fill: '#fff', stroke: BRUN, 'stroke-width': 3 }); txt(svg, 565, 52, `Le carnet du forain : ${N} tours`, { 'font-size': 21, ...sobre }); txt(svg, 565, 90, `${obs} fois sur l'or`, { 'font-size': 27, stroke: 'none', fill: '#c92a2a' });
      const cad = REP.map(([id, t], i) => { const g = S.el('g', { style: 'cursor:pointer' }, svg), y = 138 + i * 60, c = rect(g, 400, y, 330, 50, { rx: 25, fill: '#fffaf0', stroke: BRUN, 'stroke-width': 3 }); txt(g, 565, y + 26, t, { 'font-size': 22, stroke: 'none' }); g.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!occupe) { choix = id; maj(); } }); return c; });
      const maj = () => cad.forEach((c, i) => { const o = REP[i][0] === choix; c.setAttribute('fill', o ? '#b2f2bb' : '#fffaf0'); c.setAttribute('stroke-width', o ? 6 : 3); });
      const st = reglage('Prévision', { min: 0, max: N, val: 0, pas: N > 50 ? [100, 10, 1] : [1], large: 100, fmt: (v) => `${v} fois` });
      const juger = () => {
        if (occupe) return; if (!choix) return ctx.pi('Donne aussi ton avis : touche une des trois réponses.', 'hint'); occupe = true; st.bloque(true); const v = st.get();
        anime(plus, 1300, (t) => R.g.setAttribute('transform', `rotate(${720 * t * (2 - t)} 180 172)`), () => {
          if (v === att && choix === type) { ctx.pi(type === 'peu' ? `Bien vu ! On attend ${att}, on observe ${obs}. En <b>10 tours</b>, un tel écart arrive très souvent : on ne peut rien conclure.` : type === 'truquee' ? `Démasquée ! On attend environ <b>${att}</b> gains sur ${N}, et il n'y en a que ${obs}. Un écart pareil n'arrive presque jamais par hasard.` : `Oui. On attend environ <b>${att}</b>, on observe ${obs} : tout près. Le hasard ne tombe presque jamais pile.`, 'good'); return gagne(3800); }
          ctx.fail(v !== att ? (v === obs ? 'Ça, c\'est ce que le forain a <b>observé</b>. Calcule ce qu\'on <b>devrait</b> avoir, avec la roue.' : v === k ? `${k}, c'est le nombre de secteurs en or. Mais on fait tourner la roue ${N} fois.` : v === N - att ? 'Tu as calculé le nombre de fois où l\'on <b>perd</b>.' : v === N / 2 ? 'Gagner ou perdre, ce n\'est pas toujours une chance sur deux : regarde la <b>place de l\'or</b>.' : `Regarde la roue : l'or occupe ${k} secteur${pl(k)} sur ${n}. Prends la même part de ${N} tours.`)
            : type === 'peu' ? 'Ta prévision est juste. Mais 10 tours seulement… Si on recommence, est-ce qu\'on aura encore le même résultat ?' : choix === 'peu' ? `Ta prévision est juste. Et ${N} tours, c'est <b>beaucoup</b> : tu peux déjà te faire un avis.` : type === 'honnete' ? `Ta prévision est juste. ${obs} au lieu de ${att} : l'écart est petit. Le hasard ne tombe pas toujours pile !` : `Ta prévision est juste. Compare : ${att} prévus, ${obs} observés, sur ${N} tours. Est-ce un petit écart ?`);
          plus(() => { occupe = false; st.bloque(false); }, 3600);
        });
      };
      host.append(st.el, boutons(btn('🔎 Rendre mon verdict', juger, true))); ctx.pi('D\'abord le calcul, ensuite la comparaison avec le carnet.'); const g = pgcd(k, n);
      ctx.setHints([`L'or occupe ${k} secteur${pl(k)} sur ${n} : la probabilité de gagner est ${F(k, n)}${g > 1 ? ` = ${F(k / g, n / g)}` : ''}.`, `Prévision : ${F(k / g, n / g)} de ${N}. On divise ${N} par ${n / g}${k / g > 1 ? `, puis on multiplie par ${k / g}` : ''}.`, 'Peu de tours : on ne peut rien dire. Beaucoup de tours : le résultat doit être <b>proche</b> de la prévision.']);
      demo(() => plus(() => vise(st, att, plus, () => { choix = type; maj(); plus(juger, 600); }, 120), 500));
    });
  }

  /* ================================================================ Gardien, étape 1 : fabriquer une roue */
  function buildFabrique(ctx, host, { rounds = ['roue'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ lead: L, plus, gagne, demo }) => {
      let n, a, b, pb, pinceau = 1, occupe = false; do { n = ctx.easy ? 10 : r.pick([12, 20]); [a, b] = r.pick(n === 10 ? [[1, 5], [1, 2]] : n === 12 ? [[1, 4], [1, 3], [1, 6]] : [[1, 4], [2, 5], [1, 5]]); pb = r.pick(n === 12 ? [25, 50] : [10, 30, 40]); } while ((n * a) / b === (n * pb) / 100 || a / b + pb / 100 > 0.85);
      const nO = (n * a) / b, nB = (n * pb) / 100; let col = Array(n).fill(0);
      ctx.consigne.innerHTML = `${L}Peins la roue. Probabilité de tomber sur l'<b>or</b> : ${F(a, b)}. Sur le <b>bleu</b> : <b>${pb} %</b>.`;
      const svg = S.root(host, VW, 350); rect(svg, 0, 0, VW, 350, { fill: '#e5dbff' }); const R = roue(svg, 260, 182, 142, col, (i) => { if (occupe) return; col[i] = col[i] === pinceau ? 0 : pinceau; dess(); }); const dess = () => R.s.forEach((e, i) => e.setAttribute('fill', TEINTE[col[i]]));
      const pots = [[1, 'or'], [2, 'bleu']].map(([c, t], i) => { const g = S.el('g', { style: 'cursor:pointer' }, svg), y = 40 + i * 84, q = rect(g, 500, y, 200, 66, { rx: 14, fill: TEINTE[c], stroke: BRUN, 'stroke-width': 3 }); txt(g, 600, y + 34, `🖌️ ${t}`, { 'font-size': 26 }); g.addEventListener('pointerdown', (e) => { e.preventDefault(); pinceau = c; mp(); }); return [q, c]; }), mp = () => pots.forEach(([q, c]) => q.setAttribute('stroke-width', c === pinceau ? 9 : 3)); mp();
      txt(svg, 600, 232, `${n} secteurs égaux`, { 'font-size': 22, ...sobre }); const res = txt(svg, 600, 290, '', { 'font-size': 20, stroke: 'none' });
      const tourner = () => {
        if (occupe) return; const o = col.filter((c) => c === 1).length, bl = col.filter((c) => c === 2).length; if (!o && !bl) return ctx.pi('Choisis un pot de peinture, puis touche des secteurs.', 'hint'); occupe = true;
        anime(plus, 1400, (t) => R.g.setAttribute('transform', `rotate(${1080 * t * (2 - t)} 260 182)`), () => {
          if (o === nO && bl === nB) { const g = tours(r, 200, a / b); res.textContent = `200 tours : ${g} fois l'or`; ctx.pi(`Roue parfaite ! ${F(a, b)} de ${n} = <b>${nO}</b> en or, ${pb} % de ${n} = <b>${nB}</b> en bleu. On attend ${(200 * a) / b % 1 ? 'environ ' : ''}${Math.round((200 * a) / b)} fois l'or sur 200.`, 'good'); return gagne(3800); }
          ctx.fail(o === nB && bl === nO ? 'Tu as échangé les deux couleurs.' : o !== nO ? (o === a || o === b ? `${F(a, b)}, ce n'est pas ${o} secteur${pl(o)}. C'est une <b>part</b> des ${n} secteurs.` : `Or : ta roue tombe ${o > nO ? 'trop' : 'pas assez'} souvent dessus. Combien font ${F(a, b)} de ${n} secteurs ?`) : `Bleu : ta roue tombe ${bl > nB ? 'trop' : 'pas assez'} souvent dessus. Combien font ${pb} % de ${n} secteurs ?`);
          plus(() => { occupe = false; }, 3000);
        });
      };
      host.append(boutons(btn('↺ Tout effacer', () => { if (!occupe) { col = col.map(() => 0); dess(); } }), btn('🎡 Faire tourner', tourner, true))); ctx.pi('Choisis un pot, puis touche les secteurs. L\'ordre des couleurs ne change rien.');
      ctx.setHints(['La probabilité, c\'est la <b>part de la roue</b> qui a cette couleur.', `Or : ${F(a, b)} de ${n}. On divise ${n} par ${b}${a > 1 ? `, puis on multiplie par ${a}` : ''}.`, `Bleu : ${pb} % de ${n}. ${pb === 50 ? 'C\'est la moitié.' : pb === 25 ? 'C\'est un quart.' : `10 % de ${n}, c'est ${n / 10}.`}`]);
      demo(() => { col = col.map(() => 0); dess(); let i = 0; const un = () => { if (i >= nO + nB) return plus(tourner, 400); col[i] = i < nO ? 1 : 2; i++; dess(); plus(un, 150); }; plus(un, 500); });
    });
  }

  /* ================================================================ La carte */
  const W = 28, H = 19;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T'); m.rect(0, 8, 21, 9, '='); m.rect(13, 9, 14, 18, '='); m.rect(8, 6, 20, 12, '#'); m.rect(13, 13, 14, 18, '=');
    m.sprinkle(',', 5, 5); m.sprinkle('*', 11, 8);
    [[2, 2, 'B'], [11, 2, 'Y'], [17, 3, 'T'], [2, 15, 'T'], [9, 16, 'B'], [18, 16, 'Y'], [25, 9, 'B'], [1, 11, 'Y'], [25, 16, 'B']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(3, 7, 'S'); m.set(12, 14, 'S'); m.set(8, 12, 'b'); m.set(20, 12, 'k');
  });
  const C = (x) => (p, y, w, col, d) => { rect(p, x, y, w, 34, { fill: '#fff', stroke: BRUN, 'stroke-width': 2.5 }); rect(p, x, y, w * d, 34, { fill: col, stroke: BRUN, 'stroke-width': 2.5 }); };
  Atlas.region({
    id: 'foire', num: 17, name: 'La Foire', chapter: 'Données et probabilités', map, spawn: { x: 2, y: 8 },
    theme: { sky: '#ffd0e0', grass: ['#a5d86e', '#99cd61', '#b2e27c'], path: '#e2c79a', tuft: '#79b04a', outside: '#92c65a' },
    signs: { '3,7': '<b>La Foire</b><br>« Le hasard ne se commande pas. Mais il se calcule ! »', '12,14': '↓ <b>Le Château</b><br>La dernière page de l\'Atlas' },
    exits: [{ x: 0, y: 8, to: 'champs' }, { x: 0, y: 9, to: 'champs' }, { x: 13, y: 18, to: 'chateau', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 14, y: 18, to: 'chateau', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [{ x: 21, y: 2, t: 'mod:grande_roue', w: 4, d: 2, e: 1.15 }, { x: 5, y: 2, t: 'mod:chapiteau', w: 3, d: 3, e: 1.1 }, { x: 21, y: 13, t: 'mod:chapiteau', w: 3, d: 3, e: 1.05 }, { x: 13, y: 9, t: 'mod:fontaine', w: 2, d: 2, e: 0.9 }, ...[[9, 5], [19, 5], [11, 13], [16, 13], [6, 7]].map(([x, y]) => ({ x, y, t: 'mod:ballons', solid: true, r: x })), { x: 4, y: 13, t: 'mod:etal_tissus', w: 2, d: 1, e: 1 }, { x: 21, y: 10, t: 'mod:lanterne', solid: true }, { x: 7, y: 10, t: 'mod:lanterne', solid: true }],
    npcs: [
      { id: 'marius', x: 10, y: 7, t: 'dungeon:112', name: 'Marius, le forain', look: { top: '#e03131', bottom: '#343a40', hair: '#3b2314', style: 'court', hat: 'kepi', hatColor: '#e8b13a', moustache: '#3b2314' }, talk: (A) => (A.done('enquete') ? ['Chacun a eu ce qu\'il voulait, et je n\'ai rien jeté !', 'Un diagramme, ça se lit avec son <b>axe</b>. Sinon, on lit n\'importe quoi.'] : ['Hier, j\'ai commandé au hasard : 40 pommes, et tout le monde voulait des glaces !', 'Fais une petite enquête pour moi.']) },
      { id: 'celeste', x: 17, y: 7, t: 'dungeon:100', name: 'Céleste, la joueuse', look: { top: '#7048e8', bottom: '#343a40', hair: '#e8590c', style: 'longs' }, talk: (A) => (A.done('stand') ? ['Je ne regarde plus le nombre de boules d\'or. Je regarde leur <b>part</b> !', 'Et j\'ai compris : l\'urne ne se souvient pas de mes échecs.'] : ['J\'ai perdu 5 fois de suite. La prochaine, je gagne, c\'est sûr !', '… Pi dit que non. La boule est remise dans l\'urne : chaque tirage repart de zéro.']) },
      { id: 'otto', x: 10, y: 11, t: 'dungeon:88', name: 'Otto, l\'inspecteur des jeux', look: { top: '#1864ab', bottom: '#212529', hair: '#868e96', style: 'court', hat: 'kepi', hatColor: '#1864ab', beard: '#868e96' }, talk: (A) => (A.done('truquee') ? ['Avec 10 tours, je ne dis rien. Avec 200, je parle !', 'Plus on fait d\'essais, plus le résultat se rapproche du calcul.'] : ['On se plaint d\'une roue. Truquée, ou simple malchance ?', 'Il ne faut accuser personne sans preuve.']) }],
    objects: [
      { id: 'o-enquete', x: 12, y: 7, t: 'mod:etabli', kind: 'enigme', enigme: 'enquete' }, { id: 'o-stand', x: 19, y: 8, t: 'mod:stand_urnes', kind: 'enigme', enigme: 'stand' }, { id: 'o-truquee', x: 8, y: 10, t: 'mod:roue_loterie', kind: 'enigme', enigme: 'truquee' },
      { id: 'o-gardien', x: 17, y: 11, t: 'dungeon:98', name: 'Le Maître des jeux', kind: 'gardien', look: { top: '#c2255c', bottom: '#212529', hair: '#212529', style: 'court', hat: 'mage', hatColor: '#c2255c', moustache: '#212529', scale: 1.12 }, notReady: 'Mes jeux ne sont pas pour les débutants. Reviens après l\'enquête, les stands et la roue du forain.', intro: ['Approchez, approchez ! Ici, on ne mise rien. On <b>calcule</b> !', 'D\'abord, fabrique-moi une roue. Ensuite, juge la mienne.'] }],
    treasure: { x: 4, y: 11, needs: 'carnet', hint: 'Un coffre avec une étiquette : « ouvert à 100 % des bons calculateurs ». Il faudrait le <b>Carnet de remises</b>. (On le gagne au Bazar.)', text: 'Le Carnet de remises contient la combinaison : des pièces !' },
    lesson: [
      { text: 'Avant de lire une barre, regarde l\'<b>axe</b> : combien vaut un trait ? Ici, un trait vaut <b>2</b>.', svg: (el) => { const s = S.root(el, 400, 200); for (let v = 0; v <= 8; v += 2) { line(s, { x: 70, y: 170 - v * 18 }, { x: 300, y: 170 - v * 18 }, { stroke: '#e0d2ae', 'stroke-width': 2 }); if (v % 4 === 0) txt(s, 48, 170 - v * 18, String(v), { 'font-size': 20, stroke: 'none' }); } [[100, 6, '#74c0fc'], [200, 5, '#ffc078']].forEach(([x, v, c]) => { rect(s, x, 170 - v * 18, 60, v * 18, { fill: c, stroke: BRUN, 'stroke-width': 3 }); txt(s, x + 30, 170 - v * 18 - 16, String(v), { 'font-size': 22, fill: '#c92a2a' }); }); line(s, { x: 70, y: 170 }, { x: 70, y: 14 }, { stroke: BRUN, 'stroke-width': 4 }); line(s, { x: 70, y: 170 }, { x: 310, y: 170 }, { stroke: BRUN, 'stroke-width': 4 }); } },
      { text: 'Probabilité de gagner = cas gagnants <b>sur</b> tous les cas.', svg: (el) => { const s = S.root(el, 400, 150); for (let i = 0; i < 5; i++) S.el('circle', { cx: 50 + i * 44, cy: 70, r: 19, fill: i < 2 ? '#ffd43b' : '#adb5bd', stroke: BRUN, 'stroke-width': 3 }, s); fr(s, 292, 70, 2, 5, 28); txt(s, 354, 70, '= 0,4', { 'font-size': 24, stroke: 'none', fill: '#2f9e44' }); } },
      { text: 'Une probabilité est toujours <b>entre 0 et 1</b>.', svg: (el) => { const s = S.root(el, 400, 150); line(s, { x: 50, y: 74 }, { x: 350, y: 74 }, { stroke: BRUN, 'stroke-width': 5 }); [[0, '0', 'impossible'], [0.5, '0,5', '1 chance sur 2'], [1, '1', 'certain']].forEach(([v, a, b]) => { line(s, { x: 50 + v * 300, y: 62 }, { x: 50 + v * 300, y: 86 }, { stroke: BRUN, 'stroke-width': 4 }); txt(s, 50 + v * 300, 42, a, { 'font-size': 24, stroke: 'none' }); txt(s, 50 + v * 300, 112, b, { 'font-size': 16, ...sobre }); }); } },
      { text: 'Plus on fait d\'essais, plus on se <b>rapproche</b> du calcul. Avec 10 essais, on ne peut rien dire !', svg: (el) => { const s = S.root(el, 400, 180); txt(s, 200, 20, 'Pile : 1 chance sur 2', { 'font-size': 19, stroke: 'none' }); [[10, 0.7, '7 sur 10'], [100, 0.54, '54 sur 100'], [1000, 0.507, '507 sur 1 000']].forEach(([, d, t], i) => { C(30)(s, 42 + i * 45, 200, '#ffd43b', d); txt(s, 312, 60 + i * 45, t, { 'font-size': 19, stroke: 'none' }); }); line(s, { x: 130, y: 34 }, { x: 130, y: 172 }, { stroke: '#c92a2a', 'stroke-width': 4, 'stroke-dasharray': '7 7' }); } },
      { text: 'À toi ! 3 boules d\'or sur 10. Règle la <b>probabilité</b> de gagner.', act: (el, done) => { const s = S.root(el, 500, 90); for (let i = 0; i < 10; i++) S.el('circle', { cx: 48 + i * 45, cy: 46, r: 19, fill: i < 3 ? '#ffd43b' : '#adb5bd', stroke: BRUN, 'stroke-width': 3 }, s); let f = false; const st = reglage('Probabilité :', { min: 0, max: 1, val: 0, pas: [0.1], fmt: (v) => fmt(v), onChange: (v) => { if (Math.abs(v - 0.3) < 1e-6 && !f) { f = true; setTimeout(() => st.bloque(true), 0); done(); } } }); el.append(st.el); } }],
    enigmes: {
      enquete: { title: 'L\'enquête du forain', consigne: '', build: (ctx) => buildEnquete(ctx, ctx.el, { onSolved: () => ctx.win('Commande parfaite ! On <b>choisit</b> les bonnes données, on les compte, puis on lit bien l\'axe.') }) },
      stand: { title: 'Le bon stand', consigne: '', build: (ctx) => buildStand(ctx, ctx.el, { onSolved: () => ctx.win('Bien joué ! On compare des <b>probabilités</b>, pas des nombres de boules.') }) },
      truquee: { title: 'La roue du forain', consigne: '', build: (ctx) => buildTruquee(ctx, ctx.el, { onSolved: () => ctx.win('Verdict rendu ! Avec <b>beaucoup</b> d\'essais, le résultat doit être proche de la probabilité calculée.') }) } },
    gardien: { title: 'Le Maître des jeux', consigne: '', build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildFabrique(ctx, ctx.el, { lead, onSolved: ok }), (lead) => buildTruquee(ctx, ctx.el, { rounds: ['dur'], lead, onSolved: () => ctx.win('Personne ne m\'avait jamais percé à jour ! Voici la page de l\'Atlas, et mon Dé d\'ivoire.') })) },
    tool: { id: 'de', name: 'Dé d\'ivoire', icon: '<svg viewBox="0 0 30 30"><rect x="4" y="4" width="22" height="22" rx="5" fill="#fffaf0" stroke="#6b4423" stroke-width="2.6"/><g fill="#6b4423"><circle cx="10" cy="10" r="2.3"/><circle cx="20" cy="10" r="2.3"/><circle cx="15" cy="15" r="2.3"/><circle cx="10" cy="20" r="2.3"/><circle cx="20" cy="20" r="2.3"/></g></svg>' },
  });
})();

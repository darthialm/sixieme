/* L'Atlas perdu — région 13 : L'Auberge (Proportionnalité)
   Épreuves : la marmite (recette pour n personnes), la machine « fois autant » (proportionnel ou pas),
   la carte du potager (échelle). Gardien : le Banquet royal (grosse marmite, puis commande par colonnes).
   Pas de produit en croix (programme 2025) : passage par un groupe ou par l'unité, × et + de colonnes. */
(function () {
  'use strict';
  const { h, svg: S, fmt } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, clamp, s: pl, VW } = Atlas.O;
  const BRUN = '#6b4423', sobre = { stroke: 'none', fill: BRUN };
  const eur = (v) => `${fmt(v)} €`;

  /* ================================================================ 1. La marmite */
  const INGR = [
    { nom: 'carottes', un: 'carotte', le: 'Les <b>carottes</b>', col: '#f08c00', trop: 'on ne sent plus que la carotte', peu: 'on ne sent pas la carotte' },
    { nom: 'pincées de sel', un: 'pincée de sel', le: 'Le <b>sel</b>', col: '#f8f9fa', trop: 'la soupe est trop salée', peu: 'la soupe est fade' },
    { nom: 'louches d\'eau', un: 'louche d\'eau', le: 'L\'<b>eau</b>', col: '#74c0fc', trop: 'la soupe est trop claire', peu: 'la soupe est trop épaisse' },
  ];
  function buildMarmite(ctx, host, { rounds = ['a', 'b'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const [n0, n1, g] = kind === 'a' ? r.pick([[4, 8, 4], [4, 12, 4], [5, 15, 5], [6, 12, 6], [6, 18, 6]])
        : kind === 'b' ? r.pick(ctx.easy ? [[4, 6, 2], [4, 10, 2]] : [[6, 15, 3], [4, 10, 2], [6, 9, 3], [4, 14, 2], [10, 15, 5]])
          : r.pick(ctx.easy ? [[6, 15, 3], [6, 9, 3]] : [[6, 21, 3], [8, 20, 4], [6, 27, 3], [8, 28, 4]]);
      const p = n0 / g, f = n1 / g; // n0 = p groupes de g ; n1 = f groupes de g
      const par = r.shuffle([1, 2, 3, 4, 5]).slice(0, 3).sort((a, b) => b - a), parG = p === 1 ? [par[0] + 3, par[2] + 1, par[1] + 2] : [par[0] + 1, par[2], par[1]];
      const base = parG.map((x) => x * p), but = parG.map((x) => x * f);
      let occupe = false;
      ctx.consigne.innerHTML = `${L}La recette est pour <b>${n0} personnes</b>. Ce soir, il y a <b>${n1} clients</b>. Dose chaque ingrédient pour garder <b>le même goût</b>.`;
      const svg = S.root(host, VW, 400);
      rect(svg, 0, 0, VW, 400, { fill: '#f6e3c5' }); rect(svg, 0, 340, VW, 60, { fill: '#c49a6c' });
      rect(svg, 24, 26, 236, 236, { rx: 12, fill: '#fffaf0', stroke: '#b08968', 'stroke-width': 4 });
      txt(svg, 142, 56, `Recette pour ${n0}`, { 'font-size': 23, stroke: 'none' });
      base.forEach((q, i) => {
        S.el('circle', { cx: 52, cy: 104 + i * 52, r: 13, fill: INGR[i].col, stroke: BRUN, 'stroke-width': 2 }, svg);
        txt(svg, 76, 104 + i * 52, `${q} ${q > 1 ? INGR[i].nom : INGR[i].un}`, { 'font-size': 20, stroke: 'none', 'text-anchor': 'start' });
      });
      const X = 420, YB = 320;
      S.el('path', { d: `M${X - 110},150 Q${X - 128},${YB} ${X - 60},${YB} H${X + 60} Q${X + 128},${YB} ${X + 110},150 Z`, fill: '#343a40' }, svg);
      const dedans = S.el('g', {}, svg);
      rect(svg, X - 124, 138, 248, 18, { rx: 9, fill: '#565e66' });
      [0, 1, 2].forEach((i) => S.el('path', { d: `M${X - 50 + i * 42},346 q10,-26 18,0 z`, fill: i % 2 ? '#ffd43b' : '#ff922b' }, svg));
      txt(svg, 672, 32, `${n1} clients`, { 'font-size': 22, ...sobre });
      const tetes = Array.from({ length: n1 }, (_, i) => { const c = i % 7, l = Math.floor(i / 7); return S.el('circle', { cx: 564 + c * 36, cy: 68 + l * 36, r: 13, fill: '#ffd8b8', stroke: '#8a5a33', 'stroke-width': 2 }, svg); });
      const gout = S.el('g', {}, svg);
      const verse = (v, t) => { // contenu de la marmite : eau = hauteur, carottes = ronds, sel = points blancs
        dedans.innerHTML = '';
        const hEau = clamp((v[2] / but[2]) * 110, 8, 165) * t, y = YB - 12 - hEau, rat = clamp(v[0] / but[0], 0, 2);
        const c = Math.round(rat * 100);
        rect(dedans, X - 98, y, 196, hEau, { fill: `rgb(${236 - Math.round(c * 0.1)},${196 - Math.round(c * 0.5)},${130 - Math.round(c * 0.45)})`, rx: 14 });
        const rr = Atlas.rng(5);
        for (let i = 0; i < Math.min(v[0], 40) * t; i++) S.el('circle', { cx: X - 84 + rr.int(0, 168), cy: y + 12 + rr.next() * Math.max(4, hEau - 24), r: 6, fill: '#f08c00' }, dedans);
        for (let i = 0; i < Math.min(v[1], 40) * t; i++) S.el('circle', { cx: X - 84 + rr.int(0, 168), cy: y + 8 + rr.next() * Math.max(4, hEau - 16), r: 3, fill: '#fff' }, dedans);
      };
      verse([0, 0, 0], 0);
      const st = INGR.map((I, i) => reglage(I.nom[0].toUpperCase() + I.nom.slice(1), { min: 0, max: 99, val: base[i], pas: [5, 1], large: 60 }));
      const jauges = (v) => { // une jauge par ingrédient : repère vert au milieu = bon goût
        gout.innerHTML = '';
        v.forEach((q, i) => {
          const y = 222 + i * 38, x = clamp(664 + (q / but[i] - 1) * 90, 574, 754), ok = q === but[i];
          rect(gout, 574, y - 5, 180, 10, { rx: 5, fill: '#e9ddc8' }); rect(gout, 655, y - 10, 18, 20, { rx: 4, fill: '#8ce99a' });
          S.el('circle', { cx: 552, cy: y, r: 10, fill: INGR[i].col, stroke: BRUN, 'stroke-width': 2 }, gout);
          S.el('circle', { cx: x, cy: y, r: 9, fill: ok ? '#2f9e44' : '#e03131', stroke: '#fff', 'stroke-width': 3 }, gout);
        });
        txt(gout, 596, 326, 'pas assez', { 'font-size': 14, ...sobre }); txt(gout, 740, 326, 'trop', { 'font-size': 14, ...sobre });
      };
      const servir = () => {
        if (occupe) return; occupe = true; st.forEach((x) => x.bloque(true));
        const v = st.map((x) => x.get());
        anime(plus, 900, (t) => verse(v, t), () => {
          jauges(v);
          const faux = v.map((q, i) => i).filter((i) => v[i] !== but[i]);
          tetes.forEach((t) => t.setAttribute('fill', faux.length ? '#b2d8a0' : '#ffe066'));
          if (!faux.length) { ctx.pi(`Le même goût que la recette ! Pour ${n1} personnes, il faut ${p === 1 ? `<b>${f} fois</b> la recette` : `<b>${f} fois</b> ce qu'il faut pour ${g}`}.`, 'good'); return gagne(2600); }
          const i = faux[0], k = n1 - n0;
          let m;
          if (v.every((q, j) => q === base[j] + k)) m = `Tu as <b>ajouté ${k}</b> partout. Mais ${k} personnes de plus, ce n'est pas ${k} carottes de plus : chaque personne mange <b>la même part</b>.`;
          else if (v.every((q, j) => q === base[j])) m = `C'est la recette pour ${n0}. Avec ${n1} clients, les bols seront presque vides !`;
          else if (v[i] === base[i] + k) m = `${INGR[i].le} : tu as <b>ajouté ${k}</b>. Il faut une <b>multiplication</b>, pas une addition.`;
          else m = `${INGR[i].le} : ${v[i]}, c'est ${v[i] > but[i] ? 'trop' : 'trop peu'}, ${v[i] > but[i] ? INGR[i].trop : INGR[i].peu}.${faux.length < 3 ? ` (${3 - faux.length} bon${pl(3 - faux.length)} dosage${pl(3 - faux.length)} sur 3)` : ''}`;
          ctx.fail(m);
          plus(() => { gout.innerHTML = ''; verse([0, 0, 0], 0); tetes.forEach((t) => t.setAttribute('fill', '#ffd8b8')); occupe = false; st.forEach((x) => x.bloque(false)); }, 3800);
        });
      };
      host.append(...st.map((x) => x.el), boutons(btn('🍲 Goûter la soupe', servir, true)));
      ctx.pi('Règle les trois ingrédients, puis goûte. Le rond doit tomber dans la zone verte.');
      ctx.setHints(p === 1 ? [
        `Chaque personne doit avoir <b>la même part</b> que dans la recette. Combien de fois ${n0} personnes dans ${n1} ?`,
        `${n1} = ${f} × ${n0} : il faut faire <b>${f} fois</b> la recette.`,
        `Les carottes : ${f} × ${base[0]} = ${but[0]}. Fais pareil pour le sel et l'eau.`] : [
        `${n1} n'est pas un multiple de ${n0}. Cherche d'abord la recette pour un <b>groupe plus petit</b> : ${g} personnes.`,
        `${g} personnes, c'est ${n0} ÷ ${p}. Pour ${g} : ${base[0]} ÷ ${p} = <b>${parG[0]}</b> carottes.`,
        `${n1} = ${f} × ${g}. Donc ${f} × ${parG[0]} = ${but[0]} carottes. Fais pareil pour le sel et l'eau.`]);
      demo(() => { const un = (i) => (i < 3 ? vise(st[i], but[i], plus, () => un(i + 1)) : servir()); plus(() => un(0), 500); });
    });
  }

  /* ================================================================ 2. La machine « fois autant » */
  function cartesMachine(r, easy) {
    const pa = r.int(2, 4), tr = r.int(3, 5);
    const si = [
      { ok: true, l: [`1 kg de pommes : ${pa} €`, `2 kg : ${2 * pa} €`], m: `10 kg : ${10 * pa} €` },
      { ok: true, l: ['1 boîte : 6 œufs', '3 boîtes : 18 œufs'], m: '10 boîtes : 60 œufs' },
      { ok: true, l: [`1 tour de piste : ${tr * 100} m`, `2 tours : ${tr * 200} m`], m: `10 tours : ${tr * 1000} m` },
      { ok: false, l: ['À 10 ans,', 'Léo mesure 140 cm'], m: 'à 20 ans : 280 cm ?!', e: 'On ne grandit pas toujours de la même quantité.' },
      { ok: false, l: ['1 musicien joue', `le morceau en ${tr} min`], m: `10 musiciens : ${10 * tr} min ?!`, e: 'À plusieurs, le morceau dure toujours le même temps.' },
      { ok: false, l: ['1 chemise sèche', `au soleil en ${pa} h`], m: `10 chemises : ${10 * pa} h ?!`, e: 'Les chemises sèchent toutes en même temps.' },
    ];
    const u = r.int(3, 6), w = r.int(2, 5), c = r.int(2, 4);
    const ta = [
      { ok: true, l: [`2 pains : ${2 * u} €`, `3 pains : ${3 * u} € · 5 pains : ${5 * u} €`], m: `10 pains : ${10 * u} €`, p: `c'est ${u} € par pain à chaque fois` },
      { ok: true, l: [`4 billets : ${4 * w} €`, `6 billets : ${6 * w} € · 10 billets : ${10 * w} €`], m: `20 billets : ${20 * w} €`, p: `c'est ${w} € par billet à chaque fois` },
      { ok: false, l: [`2 pizzas : ${2 * (u + 4)} €`, `3 pizzas : ${3 * (u + 4)} € · 5 pizzas : ${5 * (u + 4) - 4} €`], m: `10 pizzas : ${10 * (u + 4)} € ?!`, e: `Avec 5 pizzas, une pizza ne coûte plus ${u + 4} € : il y a une réduction.` },
      { ok: false, l: [`1 km de taxi : ${c + 5} €`, `2 km : ${2 * c + 5} € · 3 km : ${3 * c + 5} €`], m: `10 km : ${10 * (c + 5)} € ?!`, e: `2 km ne coûtent pas 2 fois ${c + 5} € : on paie aussi 5 € au départ.` },
    ];
    const siV = r.shuffle(si.filter((x) => x.ok)), siF = r.shuffle(si.filter((x) => !x.ok)), taV = r.shuffle(ta.filter((x) => x.ok)), taF = r.shuffle(ta.filter((x) => !x.ok));
    const nV = r.int(1, 2);
    return r.shuffle(easy ? [siV[0], siV[1], siF[0], siF[1], taV[0]] : [...siV.slice(0, nV), ...siF.slice(0, 3 - nV), taV[0], r.chance(0.5) ? taF[0] : taV[1], r.chance(0.5) ? taF[1] : siF[2]].filter((x, i, a) => x && a.indexOf(x) === i));
  }
  function buildMachine(ctx, host, { rounds = ['tri'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ lead: L, plus, gagne, demo }) => {
      const C = cartesMachine(r, ctx.easy), n = C.length, pas = 70, H = 70 + n * pas + 14;
      let occupe = false;
      ctx.consigne.innerHTML = `${L}La machine fait <b>« fois autant »</b>. Donne-lui ce qui est <b>proportionnel</b>. Mets le reste <b>à part</b>.`;
      const svg = S.root(host, VW, H);
      rect(svg, 0, 0, VW, H, { fill: '#f1e3cf' });
      rect(svg, 8, 8, 262, H - 16, { rx: 14, fill: '#ffe8a3', stroke: '#e8a400', 'stroke-width': 4 });
      rect(svg, 530, 8, 262, H - 16, { rx: 14, fill: '#dbe4ea', stroke: '#868e96', 'stroke-width': 4 });
      txt(svg, 139, 34, '⚙️ Machine × ', { 'font-size': 22, stroke: 'none' }); txt(svg, 661, 34, 'À part', { 'font-size': 22, stroke: 'none' });
      const colX = [139, 400, 661], cartes = C.map((c, i) => {
        const y = 70 + i * pas + 26, o = { c, col: 1, y, x: 400, g: S.el('g', {}, svg) };
        o.fond = rect(o.g, -122, -30, 244, 60, { rx: 9, fill: '#fff', stroke: BRUN, 'stroke-width': 2.5 });
        o.t = S.el('g', {}, o.g);
        o.ecrit = (a, b, col) => { o.t.innerHTML = ''; txt(o.t, 0, -12, a, { 'font-size': 16.5, stroke: 'none', fill: col || '#2b1d0e' }); txt(o.t, 0, 12, b, { 'font-size': b.length > 27 ? 14.5 : 16.5, stroke: 'none', fill: col || '#2b1d0e' }); };
        o.ecrit(c.l[0], c.l[1]);
        o.va = (col) => { o.col = col; o.x = colX[col]; o.g.setAttribute('transform', `translate(${o.x},${y})`); };
        o.va(1);
        let x0 = 0, dx = 0;
        S.drag(o.g, svg, {
          start: (p) => { if (occupe) return false; x0 = p.x; dx = 0; },
          move: (p) => { dx = p.x - x0; o.g.setAttribute('transform', `translate(${clamp(o.x + dx, 139, 661)},${y})`); },
          end: () => { if (Math.abs(dx) < 12) return o.va(o.col); const x = o.x + dx; o.va(x < 270 ? 0 : x > 530 ? 2 : 1); },
        });
        return o;
      });
      const lancer = () => {
        if (occupe) return;
        if (cartes.some((o) => o.col === 1)) return ctx.pi('Il reste des cartes au milieu : fais-les glisser à gauche ou à droite.', 'hint');
        occupe = true;
        const dans = cartes.filter((o) => o.col === 0);
        dans.forEach((o, i) => plus(() => { o.ecrit('La machine dit :', o.c.m, o.c.ok ? '#2f9e44' : '#c92a2a'); o.fond.setAttribute('fill', o.c.ok ? '#ebfbee' : '#ffe3e3'); }, 350 * (i + 1)));
        plus(() => {
          const faux = cartes.filter((o) => (o.col === 0) !== o.c.ok);
          if (!faux.length) { ctx.pi('La machine tourne rond ! <b>Proportionnel</b> : 2 fois plus d\'un côté donne 2 fois plus de l\'autre.', 'good'); return gagne(2800); }
          const o = faux.find((q) => q.col === 0) || faux[0];
          if (o.col === 2) o.fond.setAttribute('fill', '#ffe3e3');
          ctx.fail(o.col === 0 ? `La machine s'emballe : « ${o.c.m} » ${o.c.e}` : `Tu as mis à part « ${o.c.l.join(' ')} ». Pourtant, ${o.c.p || '2 fois plus d\'un côté donne bien 2 fois plus de l\'autre'}.`);
          plus(() => { cartes.forEach((q) => { q.ecrit(q.c.l[0], q.c.l[1]); q.fond.setAttribute('fill', '#fff'); }); occupe = false; }, 4600);
        }, 350 * dans.length + 900);
      };
      host.append(boutons(btn('⚙️ Lancer la machine', lancer, true)));
      ctx.pi('Fais glisser chaque carte à gauche (machine) ou à droite (à part).');
      ctx.setHints([
        'Pour chaque carte, demande-toi : s\'il y en a <b>2 fois plus</b>, est-ce que le résultat est <b>2 fois plus grand</b> ?',
        'Avec des prix, calcule le prix d\'<b>un seul</b>. S\'il change, ce n\'est pas proportionnel.',
        `Ici, ${C.filter((c) => c.ok).length} cartes vont dans la machine et ${C.filter((c) => !c.ok).length} à part.`]);
      demo(() => { const un = (i) => { if (i < n) { cartes[i].va(cartes[i].c.ok ? 0 : 2); return plus(() => un(i + 1), 800); } plus(lancer, 500); }; plus(() => un(0), 500); });
    });
  }

  /* ================================================================ 3. La carte du potager : l'échelle */
  function regle(p, x0, y, n, px, lab, sous, unite) { // règle graduée de 0 à n (unité px), étiquettes tous les lab
    line(p, { x: x0, y }, { x: x0 + n * px, y }, { stroke: BRUN, 'stroke-width': 4 });
    for (let i = 0; i <= Math.round(n / sous); i++) { const v = i * sous, g = Math.abs(v / lab - Math.round(v / lab)) < 1e-9; line(p, { x: x0 + v * px, y }, { x: x0 + v * px, y: y + (g ? 15 : 8) }, { stroke: BRUN, 'stroke-width': g ? 3 : 1.5 }); if (g) txt(p, x0 + v * px, y + 28, String(Math.round(v)), { 'font-size': 17, stroke: 'none' }); }
    txt(p, x0 + n * px + 26, y + 4, unite, { 'font-size': 18, ...sobre });
  }
  function buildPotager(ctx, host, { rounds = ['terrain', 'plan'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const k = r.pick(ctx.easy ? [10, 2] : kind === 'terrain' ? [5, 5, 2] : [5, 4, 2]), vers = kind === 'terrain';
      const demi = !ctx.easy && vers; // une longueur avec une demi-unité
      let a = r.int(2, 4), b = r.int(6, 9); if (demi) { if (r.chance(0.5)) a += 0.5; else b += 0.5; }
      const cm = [a, b], m = cm.map((x) => x * k), noms = ['🥕', '🎃'], leg = ['les carottes', 'les citrouilles'];
      const P = { x0: 70, px: 60, y: 140 }, T = { x0: 70, px: 620 / (12 * k), y: 356 };
      let occupe = false;
      ctx.consigne.innerHTML = vers
        ? `${L}Sur le plan, <b>1 cm</b> représente <b>${k} m</b>. Plante les deux piquets <b>à la bonne distance</b> de la maison.`
        : `${L}<b>1 cm</b> sur le plan représente <b>${k} m</b>. Place les deux cultures <b>sur le plan</b>.`;
      const svg = S.root(host, VW, 420);
      rect(svg, 0, 0, VW, 206, { fill: '#fdf3dc' }); rect(svg, 0, 206, VW, 214, { fill: '#b7d48a' }); line(svg, { x: 0, y: 206 }, { x: VW, y: 206 }, { stroke: BRUN, 'stroke-width': 4 });
      txt(svg, 16, 24, 'Le plan', { 'font-size': 20, ...sobre, 'text-anchor': 'start' }); txt(svg, 16, 230, 'Le vrai terrain', { 'font-size': 20, ...sobre, 'text-anchor': 'start' });
      rect(svg, 588, 12, 196, 34, { rx: 8, fill: '#fff', stroke: BRUN, 'stroke-width': 2 }); txt(svg, 686, 30, `1 cm  →  ${k} m`, { 'font-size': 20, stroke: 'none' });
      regle(svg, P.x0, P.y, 10, P.px, 1, 0.5, 'cm'); regle(svg, T.x0, T.y, 12 * k, T.px, k, k / 2, 'm');
      txt(svg, P.x0, P.y - 24, '🏠', { 'font-size': 30, stroke: 'none' }); txt(svg, T.x0, T.y - 26, '🏠', { 'font-size': 38, stroke: 'none' });
      const src = vers ? P : T, dst = vers ? T : P, vs = vers ? cm : m, vd = vers ? m : cm, us = vers ? 'cm' : 'm', ud = vers ? 'm' : 'cm';
      const drapeau = (g, e, t) => { line(g, { x: 0, y: 0 }, { x: 0, y: -34 }, { stroke: BRUN, 'stroke-width': 4 }); txt(g, 0, -46, e, { 'font-size': 26, stroke: 'none' }); return txt(g, 0, -74, t, { 'font-size': 18, fill: '#1864ab' }); };
      vs.forEach((v, i) => { const g = S.el('g', { transform: `translate(${src.x0 + v * src.px},${src.y})` }, svg); drapeau(g, noms[i], `${fmt(v)} ${us}`); });
      const ov = S.el('g', {}, svg), sd = vers ? (demi || k % 2 ? 0.5 : 1) : 0.5, max = vers ? 12 * k : 10;
      const piq = [0, 1].map((i) => {
        const g = S.el('g', {}, svg); rect(g, -26, -92, 52, 100, { fill: 'transparent' });
        const t = drapeau(g, noms[i], ''), o = { g };
        o.st = reglage(leg[i][0].toUpperCase() + leg[i].slice(1), { min: 0, max, val: vers ? (i + 1) * k : (i + 1) * 0.5, pas: vers ? (k >= 5 ? [5, 1, ...(sd < 1 ? [0.5] : [])] : [5, 1]) : [1, 0.5], fmt: (v) => `${fmt(v)} ${ud}`, large: 90, onChange: (v) => { g.setAttribute('transform', `translate(${dst.x0 + v * dst.px},${dst.y})`); t.textContent = `${fmt(v)} ${ud}`; } });
        S.drag(g, svg, { start: () => (occupe ? false : undefined), move: (p) => o.st.set(Math.round((p.x - dst.x0) / dst.px / sd) * sd) });
        return o;
      });
      const verifier = () => {
        if (occupe) return; occupe = true; piq.forEach((o) => o.st.bloque(true));
        const v = piq.map((o) => o.st.get());
        const f = vs.map((x, i) => S.el('g', {}, ov)); // les points du plan rejoignent leur vraie place sur le terrain
        f.forEach((g) => S.el('circle', { r: 11, fill: 'none', stroke: '#2f9e44', 'stroke-width': 5 }, g));
        anime(plus, 1300, (t) => f.forEach((g, i) => { const x0 = src.x0 + vs[i] * src.px, x1 = dst.x0 + vd[i] * dst.px; g.setAttribute('transform', `translate(${x0 + (x1 - x0) * t},${src.y + (dst.y - src.y) * t})`); }), () => {
          const faux = [0, 1].filter((i) => v[i] !== vd[i]);
          if (!faux.length) { ctx.pi(`Le plan et le terrain se superposent ! On ${vers ? 'multiplie' : 'divise'} toutes les longueurs par <b>${k}</b>.`, 'good'); return gagne(2600); }
          const i = faux[0]; let ms;
          if (v[i] === vs[i]) ms = `Tu as gardé ${fmt(vs[i])}. Mais ${vers ? '1 cm du plan, ce n\'est pas 1 m en vrai' : '1 m en vrai, ce n\'est pas 1 cm sur le plan'} : regarde l'échelle.`;
          else if (vers && v[i] === vs[i] + k) ms = `Tu as <b>ajouté ${k}</b>. « 1 cm représente ${k} m » : il y a ${k} m <b>pour chaque</b> centimètre.`;
          else ms = `${leg[i][0].toUpperCase() + leg[i].slice(1)} : ${fmt(vs[i])} ${us} ${vers ? 'sur le plan' : 'en vrai'}, ça ne fait pas ${fmt(v[i])} ${ud}. C'est ${v[i] > vd[i] ? 'trop loin' : 'trop près'} de la maison.`;
          ctx.fail(ms);
          plus(() => { ov.innerHTML = ''; occupe = false; piq.forEach((o) => o.st.bloque(false)); }, 3600);
        });
      };
      host.append(...piq.map((o) => o.st.el), boutons(btn(vers ? '🚩 Planter les piquets' : '✏️ Vérifier le plan', verifier, true)));
      ctx.pi(`Fais glisser ${vers ? 'les piquets sur le terrain' : 'les cultures sur le plan'}, ou utilise les boutons.`);
      ctx.setHints(vers ? [
        `1 cm sur le plan, c'est ${k} m en vrai. Et 2 cm ? C'est 2 fois plus : ${2 * k} m.`,
        `Il faut <b>multiplier par ${k}</b> toutes les longueurs du plan.`,
        `Les carottes : ${fmt(a)} × ${k} = ${fmt(m[0])} m. Fais pareil avec ${fmt(b)} cm.`] : [
        `${k} m en vrai, c'est 1 cm sur le plan. Combien de fois ${k} m dans ${fmt(m[0])} m ?`,
        `Il faut <b>diviser par ${k}</b> toutes les longueurs du terrain.`,
        `Les carottes : ${fmt(m[0])} ÷ ${k} = ${fmt(a)} cm. Fais pareil avec ${fmt(m[1])} m.`]);
      demo(() => plus(() => vise(piq[0].st, vd[0], plus, () => vise(piq[1].st, vd[1], plus, verifier)), 500));
    });
  }

  /* ================================================================ Gardien, étape 2 : la commande (tableau par colonnes) */
  const OPS = [['×2', (n) => n * 2], ['×3', (n) => n * 3], ['×5', (n) => n * 5], ['÷2', (n) => n / 2], ['÷3', (n) => n / 3]];
  function chemin(n0, but, max) { // plus court chemin : liste de colonnes {n, src:[i,(j)], op}
    for (let d = 1; d <= max; d++) {
      const va = (cols) => {
        if (cols[cols.length - 1].n === but) return cols;
        if (cols.length > d) return null;
        for (let i = 0; i < cols.length; i++) {
          for (const [op, f] of [...OPS].reverse()) { const n = f(cols[i].n); if (Number.isInteger(n) && n <= but && !cols.some((c) => c.n === n)) { const q = va([...cols, { n, src: [i], op }]); if (q) return q; } }
          for (let j = 0; j < i; j++) { const n = cols[i].n + cols[j].n; if (n <= but && !cols.some((c) => c.n === n)) { const q = va([...cols, { n, src: [j, i], op: '+' }]); if (q) return q; } }
        }
        return null;
      };
      const q = va([{ n: n0 }]); if (q) return q;
    }
    return null;
  }
  function buildCommande(ctx, host, { rounds = ['cmd'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ lead: L, plus, gagne, demo }) => {
      const [n0, n1] = r.pick(ctx.easy ? [[4, 6], [4, 10], [6, 9]] : [[6, 15], [4, 14], [8, 20], [6, 21], [4, 18], [10, 35]]), MAXC = 5;
      const u = r.pick(ctx.easy ? [2, 3] : [1.5, 2.5, 3.5, 4]), p0 = n0 * u, p1 = n1 * u, plan = chemin(n0, n1, 4);
      let cols = [{ n: n0 }], sel = [], occupe = false, pret = false;
      ctx.consigne.innerHTML = `${L}<b>${n0} tartes</b> coûtent <b>${eur(p0)}</b>. Le roi veut <b>${n1} tartes</b>. Fabrique la colonne ${n1}, puis règle son prix.`;
      const svg = S.root(host, VW, 330), g = S.el('g', {}, svg);
      const CX = (i) => 178 + i * 130;
      const prix = reglage(`Prix de ${n1} tartes`, { min: 0, max: 400, val: 0, pas: [10, 1, 0.5], fmt: eur, large: 90, onChange: () => { if (pret) dessine(); } });
      const bOps = OPS.map(([op, f]) => btn(op, () => opere(op, f))), bPlus = btn('+ Additionner', () => additionne());
      const fini = () => cols[cols.length - 1].n === n1;
      function dessine(verdict) {
        g.innerHTML = '';
        rect(g, 0, 0, VW, 330, { fill: '#f6e3c5' });
        rect(g, 12, 92, 100, 72, { fill: '#e7d3b0', stroke: BRUN, 'stroke-width': 3 }); rect(g, 12, 164, 100, 72, { fill: '#e7d3b0', stroke: BRUN, 'stroke-width': 3 });
        txt(g, 62, 128, 'Tartes', { 'font-size': 21, stroke: 'none' }); txt(g, 62, 200, 'Prix', { 'font-size': 21, stroke: 'none' });
        cols.forEach((c, i) => {
          const x = CX(i), on = sel.includes(i), der = i > 0 && c.n === n1;
          const z = S.el('g', { style: 'cursor:pointer' }, g);
          rect(z, x - 50, 92, 100, 72, { fill: on ? '#a5d8ff' : '#fff', stroke: on ? '#1864ab' : BRUN, 'stroke-width': on ? 5 : 3 });
          rect(z, x - 50, 164, 100, 72, { fill: der ? '#fff3bf' : '#fff', stroke: BRUN, 'stroke-width': 3 });
          txt(z, x, 128, String(c.n), { 'font-size': 30, stroke: 'none' });
          txt(z, x, 200, i === 0 ? eur(p0) : der ? eur(prix.get()) : '?', { 'font-size': 23, stroke: 'none', fill: der ? (verdict === false ? '#c92a2a' : verdict ? '#2f9e44' : '#e8590c') : '#2b1d0e' });
          z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe || fini()) return; sel = on ? sel.filter((q) => q !== i) : [...sel, i].slice(-2); dessine(); });
          if (i && c.src.length === 1) { // même opération en haut et en bas
            const a = CX(c.src[0]), mx = (a + x) / 2, hh = 30 + (i - c.src[0]) * 8;
            [[92, -1], [236, 1]].forEach(([y, s]) => { S.el('path', { d: `M${a + 14},${y + s * 4} Q${mx},${y + s * hh * 1.6} ${x - 14},${y + s * 4}`, fill: 'none', stroke: '#e8590c', 'stroke-width': 4 }, g); txt(g, mx, y + s * hh, c.op, { 'font-size': 22, fill: '#e8590c' }); });
          } else if (i) txt(g, x, 262, `${cols[c.src[0]].n} + ${cols[c.src[1]].n}`, { 'font-size': 20, fill: '#1864ab' });
        });
        bOps.forEach((b) => { b.disabled = fini(); }); bPlus.disabled = fini();
      }
      const ajoute = (c) => {
        if (c.n > 60) { ctx.pi('Cette colonne devient trop grande.', 'hint'); return; }
        if (cols.some((q) => q.n === c.n)) { ctx.pi(`Tu as déjà la colonne ${c.n}.`, 'hint'); return; }
        cols.push(c); sel = fini() ? [] : [cols.length - 1]; dessine();
        if (fini()) ctx.pi('La colonne est prête ! Suis ton chemin sur la ligne des prix, avec les <b>mêmes opérations</b>.');
        else if (cols.length >= MAXC) ctx.pi(`Le tableau est plein, sans la colonne ${n1}. Touche « Effacer » et cherche un chemin plus court.`, 'hint');
      };
      const libre = () => !occupe && !fini() && (cols.length < MAXC || (ctx.pi('Le tableau est plein : touche « Effacer ».', 'hint'), false));
      const opere = (op, f) => {
        if (!libre()) return;
        if (sel.length !== 1) return ctx.pi('Touche d\'abord <b>une</b> colonne du tableau.', 'hint');
        const n = f(cols[sel[0]].n);
        if (!Number.isInteger(n)) return ctx.pi(`${cols[sel[0]].n} ${op[0]} ${op[1]} ne tombe pas juste : on ne vend pas de morceau de tarte.`, 'hint');
        ajoute({ n, src: [sel[0]], op });
      };
      const additionne = () => {
        if (!libre()) return;
        if (sel.length !== 2) return ctx.pi('Touche <b>deux</b> colonnes pour les additionner.', 'hint');
        ajoute({ n: cols[sel[0]].n + cols[sel[1]].n, src: sel.slice(), op: '+' });
      };
      const efface = () => { if (occupe) return; cols = [{ n: n0 }]; sel = [0]; prix.set(0); dessine(); };
      const livrer = () => {
        if (occupe) return;
        if (!fini()) return ctx.pi(`Il faut d'abord la colonne <b>${n1}</b> tartes.`, 'hint');
        occupe = true; prix.bloque(true);
        const v = prix.get();
        if (v === p1) { dessine(true); ctx.pi(`Commande livrée ! ${n1} tartes : <b>${eur(p1)}</b>. Les deux lignes suivent les mêmes opérations.`, 'good'); return gagne(2400); }
        dessine(false);
        ctx.fail(v === p0 + n1 - n0 ? `Tu as ajouté ${n1 - n0} € pour ${n1 - n0} tartes de plus : ce serait 1 € la tarte !` : v === 0 ? 'Le roi n\'accepte pas les cadeaux : règle le prix de la dernière colonne.'
          : `${eur(v)}, c'est ${v > p1 ? 'trop cher' : 'trop peu'}. Refais ton chemin sur la ligne des prix, une colonne après l'autre.`);
        plus(() => { occupe = false; prix.bloque(false); dessine(); }, 3000);
      };
      host.append(boutons(...bOps, bPlus, btn('↺ Effacer', efface)), prix.el, boutons(btn('👑 Livrer la commande', livrer, true)));
      pret = true; sel = [0]; dessine();
      ctx.pi('Touche une colonne, puis une opération. Ou touche deux colonnes et additionne-les.');
      const et = plan.slice(1).map((c) => (c.src.length === 1 ? `${plan[c.src[0]].n} ${c.op[0]} ${c.op[1]} = ${c.n}` : `${plan[c.src[0]].n} + ${plan[c.src[1]].n} = ${c.n}`));
      ctx.setHints([
        `Tu pars de ${n0}. Cherche un nombre plus petit qui t'aide à fabriquer ${n1}.`,
        `Un chemin possible : ${et.join(', puis ')}.`,
        `Fais les <b>mêmes opérations</b> sur les prix : ${plan.slice(1).map((c) => (c.src.length === 1 ? `${eur(plan[c.src[0]].n * u)} ${c.op[0]} ${c.op[1]} = ${eur(c.n * u)}` : `${eur(plan[c.src[0]].n * u)} + ${eur(plan[c.src[1]].n * u)} = ${eur(c.n * u)}`)).join(', puis ')}.`]);
      demo(() => {
        efface();
        const un = (i) => {
          if (i >= plan.length) return vise(prix, p1, plus, livrer, 90);
          const c = plan[i]; sel = c.src.slice(); dessine();
          plus(() => { if (c.src.length === 1) opere(c.op, OPS.find((o) => o[0] === c.op)[1]); else additionne(); plus(() => un(i + 1), 800); }, 700);
        };
        plus(() => un(1), 600);
      });
    });
  }

  /* ================================================================ La carte */
  const W = 26, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T');
    m.rect(12, 0, 13, 17, '=');            // la route, du nord (jardin) au sud (bazar)
    m.rect(4, 7, 21, 11, '#');             // cour pavée de l'auberge
    m.rect(17, 13, 23, 16, ':');           // le potager
    m.rect(2, 13, 6, 15, '~');             // petit étang
    m.rect(17, 12, 18, 12, 'F'); m.rect(21, 12, 23, 12, 'F');
    m.sprinkle(',', 5, 5); m.sprinkle('*', 14, 9);
    [[2, 8, 'B'], [23, 8, 'Y'], [9, 2, 'B'], [16, 5, 'Y'], [24, 4, 'a'], [1, 11, 'Y'], [9, 14, 'Y'], [10, 16, 'B'], [15, 15, 'B'], [1, 5, 'a'], [23, 10, 'B']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(10, 6, 'S'); m.set(3, 5, 'b'); m.set(20, 6, 'k'); m.set(21, 6, 'b'); m.set(8, 12, 'C');
  });

  /* ---------- Leçon ---------- */
  const tableau = (p, x, y, w, cols, o = {}) => { // en-têtes + colonnes
    const lw = o.lw || 100;
    cols.forEach((c, i) => c.forEach((t, j) => {
      const cx = i ? x + lw + (i - 1) * w : x, cw = i ? w : lw;
      rect(p, cx, y + j * 46, cw, 46, { fill: i ? '#fff' : '#e7d3b0', stroke: BRUN, 'stroke-width': 2.5 });
      txt(p, cx + cw / 2, y + j * 46 + 24, t, { 'font-size': i ? 22 : 17, stroke: 'none' });
    }));
    return (i) => x + lw + (i - 0.5) * w;
  };
  const fleche = (p, a, b, y, s, t, col = '#e8590c') => { const m = (a + b) / 2; S.el('path', { d: `M${a},${y} Q${m},${y + s * 44} ${b},${y}`, fill: 'none', stroke: col, 'stroke-width': 3.5 }, p); S.el('polygon', { points: `${b},${y} ${b - 11},${y + s * 5} ${b - 4},${y + s * 13}`, fill: col }, p); txt(p, m, y + s * 34, t, { 'font-size': 20, fill: col }); };

  Atlas.region({
    id: 'auberge', num: 13, name: 'L\'Auberge du Banquet', chapter: 'Proportionnalité',
    map, spawn: { x: 12, y: 2 },
    theme: { sky: '#ffcf9e', grass: ['#a9bf5c', '#9db351', '#b6cb69'], path: '#dcb37e', tuft: '#7f9a3c', outside: '#98ae4e' },
    signs: { '10,6': '<b>L\'Auberge du Banquet</b><br>« 2 fois plus de clients, 2 fois plus de tout ! »<br>↓ le Bazar' },
    exits: [{ x: 12, y: 0, to: 'jardin' }, { x: 13, y: 0, to: 'jardin' },
      { x: 12, y: 17, to: 'bazar', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 13, y: 17, to: 'bazar', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [
      { x: 4, y: 1, stamp: 'maison_rouge' }, { x: 18, y: 1, stamp: 'maison_grise' },
      { x: 5, y: 8, t: 'mod:table_banquet', w: 3, d: 2, e: 1 },
      { x: 18, y: 14, t: 'mod:potager', w: 2, d: 1, e: 1 }, { x: 21, y: 16, t: 'mod:potager', w: 2, d: 1, e: 1 },
      { x: 2, y: 5, t: 'mod:botte_foin', solid: true },
    ],
    npcs: [
      {
        id: 'rosalie', x: 8, y: 7, t: 'dungeon:112', name: 'Rosalie, l\'aubergiste',
        look: { top: '#c92a2a', bottom: '#5c3d2e', hair: '#a14b22', style: 'chignon', apron: '#fff4e0' },
        talk: (A) => (A.done('marmite') ? ['Le même goût que d\'habitude, et il y en a pour tout le monde !', 'Quand les clients doublent, <b>tout</b> double : les carottes, le sel et l\'eau.']
          : ['Ma recette est pour quelques personnes… et la salle est pleine !', 'La marmite est dans la cour. Aide-moi à doser.']),
      },
      {
        id: 'basile', x: 18, y: 9, t: 'dungeon:86', name: 'Basile, l\'inventeur',
        look: { top: '#5f3dc4', bottom: '#343a40', hair: '#adb5bd', style: 'meches', moustache: '#adb5bd' },
        talk: (A) => (A.done('machine') ? ['Ma machine ronronne. Elle multiplie, et c\'est tout !', 'L\'âge et la taille, ce n\'est <b>pas</b> proportionnel. Heureusement pour les grands-pères !']
          : ['Ma machine « fois autant » s\'est emballée : elle a dit qu\'à 20 ans, Léo mesurerait presque 3 mètres !', 'Il faut lui donner seulement ce qui est proportionnel.']),
      },
      {
        id: 'nina', x: 19, y: 13, t: 'dungeon:88', name: 'Nina, la jardinière',
        look: { top: '#2f9e44', bottom: '#6b4423', hair: '#3b2314', style: 'queue', scale: 0.85 },
        talk: (A) => (A.done('potager') ? ['Les carottes poussent au bon endroit. Merci !', 'Un plan, c\'est le vrai terrain en tout petit : <b>toutes</b> les longueurs sont divisées par le même nombre.']
          : ['J\'ai dessiné le plan du potager, mais où planter les piquets en vrai ?', 'Regarde l\'échelle, en haut du plan.']),
      },
    ],
    objects: [
      { id: 'o-marmite', x: 10, y: 8, t: 'mod:marmite', kind: 'enigme', enigme: 'marmite' },
      { id: 'o-machine', x: 16, y: 8, t: 'mod:wagonnet', kind: 'enigme', enigme: 'machine' },
      { id: 'o-potager', x: 21, y: 14, t: 'mod:etabli', kind: 'enigme', enigme: 'potager' },
      {
        id: 'o-gardien', x: 14, y: 12, t: 'dungeon:98', name: 'Le Grand Intendant', kind: 'gardien',
        look: { top: '#364fc7', bottom: '#212529', hair: '#f1f3f5', style: 'court', hat: 'beret', hatColor: '#c92a2a', moustache: '#f1f3f5', scale: 1.1 },
        notReady: 'Je prépare le Banquet royal. Reviens quand la marmite, la machine et le potager seront prêts.',
        intro: ['Le roi arrive ce soir, avec toute sa cour ! Et le roi est… difficile.', 'D\'abord une grande soupe, ensuite une commande de tartes. Choisis le chemin le plus simple !'],
      },
    ],
    treasure: {
      x: 3, y: 5, needs: 'bourse', hint: 'Ce tonneau est fermé par un cadenas à pièces… Il faudrait une <b>bourse</b>. (On la gagne au Marché.)',
      text: 'Tu glisses une pièce de ta bourse : clac ! Le tonneau était rempli de pièces.',
    },
    lesson: [
      { text: 'Quand c\'est <b>proportionnel</b>, on fait la <b>même multiplication</b> en haut et en bas.', svg: (el) => {
        const s = S.root(el, 400, 220), X = tableau(s, 36, 64, 100, [['Personnes', 'Œufs'], ['4', '6'], ['12', '18']], { lw: 120 });
        fleche(s, X(1) + 8, X(2) - 8, 60, -1, '× 3'); fleche(s, X(1) + 8, X(2) - 8, 160, 1, '× 3');
      } },
      { text: 'On n\'<b>ajoute</b> pas ! 8 personnes de plus, ce n\'est pas 8 œufs de plus.', svg: (el) => {
        const s = S.root(el, 400, 220), X = tableau(s, 36, 64, 100, [['Personnes', 'Œufs'], ['4', '6'], ['12', '14']], { lw: 120 });
        fleche(s, X(1) + 8, X(2) - 8, 60, -1, '+ 8', '#c92a2a'); fleche(s, X(1) + 8, X(2) - 8, 160, 1, '+ 8', '#c92a2a');
        line(s, { x: X(2) - 30, y: 116 }, { x: X(2) + 30, y: 150 }, { stroke: '#c92a2a', 'stroke-width': 5 }); line(s, { x: X(2) + 30, y: 116 }, { x: X(2) - 30, y: 150 }, { stroke: '#c92a2a', 'stroke-width': 5 });
      } },
      { text: 'Pas de multiplication simple ? On passe par un <b>groupe plus petit</b> (ou par <b>1</b>).', svg: (el) => {
        const s = S.root(el, 400, 220), X = tableau(s, 14, 64, 88, [['Personnes', 'Œufs'], ['6', '4'], ['3', '2'], ['15', '10']], { lw: 106 });
        fleche(s, X(1) + 6, X(2) - 6, 60, -1, '÷ 2', '#1864ab'); fleche(s, X(2) + 6, X(3) - 6, 60, -1, '× 5'); fleche(s, X(1) + 6, X(2) - 6, 160, 1, '÷ 2', '#1864ab'); fleche(s, X(2) + 6, X(3) - 6, 160, 1, '× 5');
      } },
      { text: 'Tout n\'est <b>pas</b> proportionnel. Le test : 2 fois plus donne-t-il 2 fois plus ?', svg: (el) => {
        const s = S.root(el, 400, 220);
        [['1 kg : 3 €', '2 kg : 6 €', '✓', '#2f9e44', 12], ['10 ans : 140 cm', '20 ans : 280 cm ?', '✗', '#c92a2a', 206]].forEach(([a, b, t, c, x]) => { rect(s, x, 24, 182, 172, { rx: 12, fill: '#fffaf0', stroke: c, 'stroke-width': 4 }); txt(s, x + 91, 62, a, { 'font-size': 20, stroke: 'none' }); txt(s, x + 91, 102, b, { 'font-size': 19, stroke: 'none' }); txt(s, x + 91, 156, t, { 'font-size': 48, stroke: 'none', fill: c }); });
      } },
      { text: 'À toi ! <b>3 pains</b> coûtent <b>6 €</b>. Règle le prix de <b>9 pains</b>.', act: (el, done) => {
        const s = S.root(el, 500, 150), X = tableau(s, 50, 30, 120, [['Pains', 'Prix'], ['3', '6 €'], ['9', '']], { lw: 130 }); let t = null, fini = false;
        const st = reglage('9 pains :', { min: 0, max: 40, val: 6, pas: [1], fmt: eur, onChange: (v) => { if (t) t.remove(); t = txt(s, X(2), 100, eur(v), { 'font-size': 22, stroke: 'none', fill: '#e8590c' }); if (v === 18 && !fini) { fini = true; st.bloque(true); done(); } } });
        el.append(st.el);
      } },
    ],
    enigmes: {
      marmite: { title: 'La marmite', consigne: '', build: (ctx) => buildMarmite(ctx, ctx.el, { onSolved: () => ctx.win('Tout le monde se régale ! <b>Proportionnel</b> : on multiplie tout par le <b>même nombre</b>, on n\'ajoute pas.') }) },
      machine: { title: 'La machine « fois autant »', consigne: '', build: (ctx) => buildMachine(ctx, ctx.el, { onSolved: () => ctx.win('La machine est calmée ! Le test : <b>2 fois plus</b> d\'un côté donne-t-il <b>2 fois plus</b> de l\'autre ?') }) },
      potager: { title: 'La carte du potager', consigne: '', build: (ctx) => buildPotager(ctx, ctx.el, { onSolved: () => ctx.win('Tout pousse au bon endroit ! Une <b>échelle</b>, c\'est de la proportionnalité : plan → terrain, on multiplie ; terrain → plan, on divise.') }) },
    },
    gardien: {
      title: 'Le Banquet royal', consigne: '',
      build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildMarmite(ctx, ctx.el, { rounds: ['dur'], lead, onSolved: ok }),
        (lead) => buildCommande(ctx, ctx.el, { lead, onSolved: () => ctx.win('Le roi en redemande ! Voici la page de l\'Atlas, et ma Louche graduée.') })),
    },
    tool: { id: 'louche', name: 'Louche graduée', icon: '<svg viewBox="0 0 30 30"><path d="M24,3 L14,17" stroke="#495057" stroke-width="3.5" stroke-linecap="round"/><path d="M3,15 H17 A7,7 0 0 1 3,15 Z" fill="#ced4da" stroke="#495057" stroke-width="2"/><path d="M6,18 h3 M7,21 h3" stroke="#1864ab" stroke-width="1.6"/></svg>' },
  });
})();

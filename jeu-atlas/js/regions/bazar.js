/* L'Atlas perdu — région 14 : Le Bazar (Pourcentages)
   Épreuves : la lanterne (allumer p % de N cases), le bon marchand (−p % contre −x pièces), les trois teinturiers
   (k tissus rouges sur N : quel pourcentage ?). Gardien : comparer deux proportions, puis placer trois bons de remise.
   Choix mathématiques : jeu-aventure-6e/MATHS-14-16.md. Pas de produit en croix : on raisonne sur « pour 100 ». */
(function () {
  'use strict';
  const { svg: S, fmt } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, F, fr, s: pl, pgcd, VW } = Atlas.O;
  const BRUN = '#6b4423', sobre = { stroke: 'none', fill: BRUN };
  const pcs = (n) => `${fmt(n)} pièce${pl(n)}`;

  /* ================================================================ 1. La lanterne à remplir */
  function buildLanterne(ctx, host, { rounds = ['petit', 'grand'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      let N, p, k; // k = p % de N, entier, différent de p et de N − p
      do {
        N = r.pick(kind === 'petit' ? (ctx.easy ? [10, 50] : [20, 25, 50]) : ctx.easy ? [40, 200] : [40, 60, 80, 200]);
        p = r.pick(kind === 'petit' ? [20, 30, 35, 40, 60, 70, 80, 12, 24, 36, 44] : ctx.easy ? [10, 20, 30, 50] : [15, 25, 30, 35, 45, 60, 70]); k = (N * p) / 100;
      } while (!Number.isInteger(k) || k === p || k === N / 2 || N - k === p || (N === 25 && p % 10 === 0 && ctx.easy));
      const nc = N === 25 ? 5 : N === 200 ? 20 : 10, nl = N / nc, c = Math.min(46, 236 / nl, 560 / nc), OX = 400 - (nc * c) / 2, OY = 40; let E = new Set(), occupe = false;
      ctx.consigne.innerHTML = `${L}La lanterne a <b>${N} carreaux</b>. Allume <b>${p} %</b> des carreaux.`;
      const svg = S.root(host, VW, 370); rect(svg, 0, 0, VW, 370, { fill: '#2b2145' });
      rect(svg, OX - 14, OY - 14, nc * c + 28, nl * c + 28, { rx: 14, fill: '#8a6a2f' }); S.el('path', { d: `M${OX + nc * c * 0.3},${OY - 14} L400,${OY - 36} L${OX + nc * c * 0.7},${OY - 14} z`, fill: '#8a6a2f' }, svg);
      const halo = S.el('g', { 'pointer-events': 'none' }, svg), g = S.el('g', {}, svg), ov = S.el('g', { 'pointer-events': 'none' }, svg), q = [];
      for (let i = 0; i < N; i++) q.push(rect(g, OX + (i % nc) * c + 1.5, OY + Math.floor(i / nc) * c + 1.5, c - 3, c - 3, { rx: 3, fill: '#4b3f6b' }));
      const cpt = txt(svg, 400, 346, '', { 'font-size': 22, stroke: 'none', fill: '#ffe8a3' });
      const dess = () => { q.forEach((e, i) => e.setAttribute('fill', E.has(i) ? '#ffc53d' : '#4b3f6b')); cpt.textContent = `Allumés : ${E.size} sur ${N}`; }; dess();
      const Z = rect(svg, OX, OY, nc * c, nl * c, { fill: 'transparent', style: 'cursor:pointer' }); let met = true, der = null;
      const ou = (t) => { const x = Math.floor((t.x - OX) / c), y = Math.floor((t.y - OY) / c); return x < 0 || y < 0 || x >= nc || y >= nl ? null : y * nc + x; };
      const peint = (i) => { if (i === null || i === der) return; der = i; if (met) E.add(i); else E.delete(i); dess(); };
      const geste = Atlas.O.trace((t) => peint(ou(t)), 5);
      S.drag(Z, svg, { start: (t) => { if (occupe) return false; met = !E.has(ou(t)); der = null; geste.debut(t); }, move: (t) => geste.suite(t) });
      const dix = N / 10, texteR = N <= 50 ? `${100 / N} lanternes comme celle-ci feraient 100 carreaux, dont ${100 / N} × ${k} = <b>${p}</b> allumés.` : `10 % de ${N}, c'est ${dix}. Et ${p} %, c'est <b>${k}</b> carreaux.`;
      const allumer = () => {
        if (occupe) return; if (!E.size) return ctx.pi('Glisse ton doigt sur les carreaux pour les allumer.', 'hint');
        occupe = true; const n = E.size, vrai = Math.round((n / N) * 1000) / 10;
        // on lit la lanterne « pour 100 » : la jauge se remplit
        rect(ov, 60, 300, 680, 18, { rx: 9, fill: '#4b3f6b' }); const J = rect(ov, 60, 300, 0, 18, { rx: 9, fill: '#ffc53d' }); line(ov, { x: 60 + 6.8 * p, y: 292 }, { x: 60 + 6.8 * p, y: 326 }, { stroke: '#ff6b6b', 'stroke-width': 5 });
        anime(plus, 1200, (t) => J.setAttribute('width', t * 6.8 * vrai), () => {
          if (n === k) { rect(halo, 0, 0, VW, 370, { fill: '#ffd86b', opacity: 0.25 }); ctx.pi(`Lumière parfaite ! ${texteR}`, 'good'); return gagne(3000); }
          ctx.fail(n === p ? `Tu as allumé ${p} carreaux. « ${p} % », c'est ${p} <b>sur 100</b>. Mais ici, il n'y a pas 100 carreaux.`
            : n === N - k ? 'Tu as laissé <b>éteints</b> les carreaux qu\'il fallait allumer.'
              : N === 200 && n * 2 === k ? 'C\'est juste pour 100 carreaux. Mais cette lanterne en a deux fois plus.'
                : `${n} sur ${N}, c'est ${n < k ? 'trop sombre : pas assez' : 'trop de lumière : trop'} de carreaux allumés. Le trait rouge montre ${p} %.`);
          plus(() => { ov.innerHTML = ''; occupe = false; }, 3600);
        });
      };
      host.append(boutons(btn('↺ Éteindre', () => { if (!occupe) { E = new Set(); dess(); } }), btn('🏮 Vérifier la lanterne', allumer, true)));
      ctx.pi('Glisse ton doigt pour allumer. Repasse sur un carreau pour l\'éteindre.');
      ctx.setHints([`${p} %, ça veut dire <b>${p} sur 100</b>.`,
        N < 100 && 100 % N === 0 ? `Il faut ${100 / N} fois ${N} carreaux pour en avoir 100. Donc on divise ${p} par ${100 / N}.` : `10 %, c'est un dixième : ${N} ÷ 10 = <b>${dix}</b> carreaux.`,
        N < 100 && 100 % N === 0 ? `${p} ÷ ${100 / N} = …` : p % 10 ? `${p - (p % 10)} %, c'est ${(p - (p % 10)) / 10} × ${dix}. Et 5 %, c'est la moitié de 10 % : ${fmt(dix / 2)}.` : `${p} %, c'est ${p / 10} fois 10 % : ${p / 10} × ${dix}.`]);
      demo(() => { E = new Set(); dess(); const pas = Math.max(1, Math.round(k / 25)); const un = () => { for (let j = 0; j < pas && E.size < k; j++) E.add(E.size); dess(); if (E.size < k) plus(un, 90); else plus(allumer, 500); }; plus(un, 500); });
    });
  }

  /* ================================================================ 2. Le bon marchand : −p % ou −x pièces */
  function buildMarchand(ctx, host, { rounds = ['meme', 'autre'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      let A, p, red, a, B, x, b;
      do { // le bon choix n'est pas toujours le même côté, et « p > x » n'aide pas à deviner
        A = r.pick(ctx.easy ? [20, 40, 50, 60, 80] : [40, 45, 60, 75, 80, 120, 140, 160, 180, 200]); p = r.pick(ctx.easy ? [10, 50, 20] : [10, 20, 25, 30, 40]); red = (A * p) / 100; a = A - red;
        B = kind === 'meme' ? A : A + r.pick([-15, -10, -5, 5, 10, 15]); x = red + r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]); b = B - x;
      } while (!Number.isInteger(red) || red === p || a === red || x < 3 || b < 5 || a === b || Math.abs(a - b) > 12 || x === p || A - p === b || (kind === 'autre' && (x < red) === (a < b)));
      let choix = null, occupe = false;
      ctx.consigne.innerHTML = `${L}Le même tapis chez deux marchands. Règle le <b>prix à payer</b> chez Omar, puis touche le marchand <b>le moins cher</b>.`;
      const svg = S.root(host, VW, 340); rect(svg, 0, 0, VW, 340, { fill: '#f7dfb8' }); rect(svg, 0, 268, VW, 72, { fill: '#d9b27c' });
      const etals = [['Chez Omar', A, `− ${p} %`, '#c0392b', 210], ['Chez Leïla', B, `− ${pcs(x)}`, '#1f7a8c', 590]].map(([nom, P, rem, col, cx], i) => {
        const g = S.el('g', { style: 'cursor:pointer' }, svg), cadre = rect(g, cx - 170, 14, 340, 256, { rx: 14, fill: '#fffaf0', stroke: BRUN, 'stroke-width': 3 });
        for (let j = 0; j < 8; j++) S.el('path', { d: `M${cx - 160 + j * 40},22 h40 v24 a20,16 0 0 1 -40,0 z`, fill: j % 2 ? '#fff' : col }, g);
        txt(g, cx, 88, nom, { 'font-size': 23, stroke: 'none' }); rect(g, cx - 52, 108, 104, 60, { fill: '#a61e4d', stroke: '#e8b13a', 'stroke-width': 5 }); S.el('path', { d: `M${cx},118 l30,20 l-30,20 l-30,-20 z`, fill: '#e8b13a' }, g);
        txt(g, cx, 194, `Prix : ${pcs(P)}`, { 'font-size': 23, stroke: 'none' }); rect(g, cx - 105, 214, 210, 44, { rx: 22, fill: '#e03131' }); txt(g, cx, 237, rem, { 'font-size': 26, fill: '#fff', stroke: 'none' });
        g.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe) return; choix = i; maj(); }); return { cadre, cx };
      });
      const maj = () => etals.forEach((e, i) => { e.cadre.setAttribute('stroke', choix === i ? '#2f9e44' : BRUN); e.cadre.setAttribute('stroke-width', choix === i ? 8 : 3); });
      const ov = S.el('g', { 'pointer-events': 'none' }, svg);
      const st = reglage('À payer chez Omar', { min: 0, max: 250, val: 0, pas: [10, 1], large: 120, fmt: pcs });
      const acheter = () => {
        if (occupe) return; if (choix === null) return ctx.pi('Touche le marchand où tu achètes.', 'hint'); occupe = true; st.bloque(true);
        const v = st.get(), X = (n) => 60 + (n / A) * 680; // la bande du prix d'Omar, coupée en 10 parts de 10 %
        for (let i = 0; i < 10; i++) rect(ov, X((A * i) / 10), 284, 68, 34, { fill: i * 10 >= 100 - p ? '#ffc9c9' : '#ffe39a', stroke: BRUN, 'stroke-width': 2 });
        if (p % 10) { rect(ov, X(a), 284, 34, 34, { fill: '#ffc9c9', stroke: BRUN, 'stroke-width': 2 }); } txt(ov, X(A - red / 2), 302, `−${p} %`, { 'font-size': 17, stroke: 'none' }); txt(ov, X(a / 2), 302, 'à payer', { 'font-size': 18, stroke: 'none' });
        plus(() => {
          if (v === a && choix === (a < b ? 0 : 1)) { ctx.pi(`Bien vu ! ${p} % de ${A}, c'est ${red}. Omar : ${A} − ${red} = <b>${a}</b>. Leïla : ${B} − ${x} = <b>${b}</b>.`, 'good'); return gagne(3400); }
          ctx.fail(v === a ? 'Le prix chez Omar est juste ! Mais l\'autre marchand est moins cher : calcule aussi son prix.'
            : v === A - p ? `Tu as enlevé ${p} <b>pièces</b>. « ${p} % », c'est ${p} pièces <b>pour chaque centaine</b> de pièces. Le tapis coûte ${A}.`
              : v === red ? 'C\'est la <b>réduction</b> : ce qu\'on enlève. On te demande ce que tu <b>paies</b>.' : v === A + red ? 'Tu as ajouté la réduction. Une remise fait <b>baisser</b> le prix.' : v === A ? 'Tu as oublié la remise !'
                : v === 0 ? 'Règle d\'abord le prix à payer chez Omar.' : `Ce n'est pas le bon prix chez Omar. Regarde la bande : chaque part vaut 10 % de ${A}.`);
          plus(() => { ov.innerHTML = ''; occupe = false; st.bloque(false); }, 4200);
        }, 700);
      };
      host.append(st.el, boutons(btn('🧺 Acheter ici', acheter, true)));
      ctx.pi('Une remise en % dépend du prix. Une remise en pièces, non.');
      ctx.setHints([`« − ${p} % » : on enlève ${p} pièces <b>pour chaque 100 pièces</b>. Commence par 10 %.`, `10 % de ${A}, c'est ${A} ÷ 10 = <b>${fmt(A / 10)}</b>. ${p === 25 ? '25 %, c\'est un quart.' : p === 50 ? '50 %, c\'est la moitié.' : p === 10 ? '' : `Et ${p} %, c'est ${p / 10} fois plus.`}`, `La réduction : ${red} pièces. À payer : ${A} − ${red}. Chez Leïla : ${B} − ${x}. Compare.`]);
      demo(() => plus(() => vise(st, a, plus, () => { choix = a < b ? 0 : 1; maj(); plus(acheter, 500); }, 150), 500));
    });
  }

  /* ================================================================ 3. Les teinturiers : k sur N → pourcentage */
  function lot(r, kind, easy) { // k rouges sur N, pourcentage p entier
    for (;;) {
      const N = r.pick(kind === 'direct' ? (easy ? [10, 50] : [20, 25, 50]) : easy ? [20, 40] : [30, 40, 60, 80]), k = r.int(2, N - 2), p = (k * 100) / N;
      if (!Number.isInteger(p) || p === 50 || k === p || p < 10 || p > 90 || N - k === p) continue;
      const g = pgcd(k, N); if (kind !== 'direct' && (g < 2 || ![2, 4, 5, 10, 20].includes(N / g))) continue;
      return { N, k, p, g };
    }
  }
  const teinte = (p) => { const m = (a, b) => Math.round(a + ((b - a) * p) / 100); return `rgb(${m(255, 190)},${m(246, 20)},${m(232, 40)})`; };
  function tissus(p, x, y, w, l, r) { // les N tissus, mélangés
    const nc = l.N <= 25 ? 5 : 10, nl = Math.ceil(l.N / nc), c = Math.min(w / nc, 150 / nl), rouge = new Set(r.shuffle([...Array(l.N).keys()]).slice(0, l.k)), X0 = x + (w - nc * c) / 2;
    for (let i = 0; i < l.N; i++) rect(p, X0 + (i % nc) * c + 2, y + Math.floor(i / nc) * c + 2, c - 4, Math.min(c - 4, 40), { rx: 4, fill: rouge.has(i) ? '#c92a2a' : '#fff6e8', stroke: BRUN, 'stroke-width': 1.5 });
  }
  function buildTeinturier(ctx, host, { rounds = ['direct', 'simplifie'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const duel = kind === 'duel'; let T;
      do { T = duel ? [lot(r, 'direct', ctx.easy), lot(r, 'simplifie', ctx.easy)] : [lot(r, kind, ctx.easy)]; if (duel && r.chance(0.5)) T.reverse(); } while (duel && (T[0].p === T[1].p || (T[0].k > T[1].k) === (T[0].p > T[1].p))); // le plus de rouges n'est PAS la plus grande proportion
      let choix = null, occupe = false; const noms = duel ? ['Cuve A', 'Cuve B'] : ['La cuve'], cxs = duel ? [205, 595] : [400];
      ctx.consigne.innerHTML = duel ? `${L}Règle le <b>pourcentage de tissus rouges</b> de chaque cuve. Puis touche la teinture <b>la plus rouge</b>.` : `${L}<b>${T[0].k} tissus sur ${T[0].N}</b> sont rouges. Quel pourcentage de rouge le teinturier doit-il mettre ?`;
      const svg = S.root(host, VW, 340); rect(svg, 0, 0, VW, 340, { fill: '#efe3f6' });
      const cuves = T.map((l, i) => {
        const g = S.el('g', duel ? { style: 'cursor:pointer' } : {}, svg), cx = cxs[i], cadre = rect(g, cx - 185, 10, 370, 320, { rx: 14, fill: '#fffaf0', stroke: BRUN, 'stroke-width': 3 });
        tissus(g, cx - 175, 20, 350, l, r); txt(g, cx, 192, `${l.k} rouges sur ${l.N}`, { 'font-size': 23, stroke: 'none' });
        S.el('path', { d: `M${cx - 90},214 h180 l-16,96 h-148 z`, fill: '#8a6a4a', stroke: BRUN, 'stroke-width': 4 }, g); const eau = S.el('path', { d: `M${cx - 80},228 h160 l-3,18 h-154 z`, fill: '#dbe4ea' }, g), lab = txt(g, cx, 278, '? %', { 'font-size': 30, fill: '#fff', stroke: 'none' });
        if (duel) g.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe) return; choix = i; maj(); });
        const o = { cadre, eau, lab, l }; o.st = reglage(noms[i], { min: 0, max: 100, val: 0, pas: [10, 1], fmt: (v) => `${v} %`, onChange: (v) => { lab.textContent = `${v} %`; eau.setAttribute('fill', '#dbe4ea'); } }); return o;
      });
      const maj = () => cuves.forEach((e, i) => { e.cadre.setAttribute('stroke', choix === i ? '#2f9e44' : BRUN); e.cadre.setAttribute('stroke-width', choix === i ? 8 : 3); });
      const teindre = () => {
        if (occupe) return; if (duel && choix === null) return ctx.pi('Touche la cuve qui a la teinture la plus rouge.', 'hint'); occupe = true; cuves.forEach((o) => { o.st.bloque(true); o.eau.setAttribute('fill', teinte(o.st.get())); });
        plus(() => {
          const o = cuves.find((c) => c.st.get() !== c.l.p);
          if (!o && (!duel || choix === (T[0].p > T[1].p ? 0 : 1))) { ctx.pi(duel ? `Bravo ! ${T[0].k} sur ${T[0].N} = <b>${T[0].p} %</b> et ${T[1].k} sur ${T[1].N} = <b>${T[1].p} %</b>. Plus de tissus rouges ne veut pas dire plus rouge !` : `La teinte est la bonne ! ${T[0].k} sur ${T[0].N}, c'est comme ${T[0].p} sur 100 : <b>${T[0].p} %</b>.`, 'good'); return gagne(3200); }
          if (!o) ctx.fail('Tes deux pourcentages sont justes ! Maintenant, compare-<b>les</b> : lequel est le plus grand ?');
          else {
            const v = o.st.get(), l = o.l, q = duel ? `${noms[cuves.indexOf(o)]} : ` : '';
            const maju = (t) => (q ? q + t : t[0].toUpperCase() + t.slice(1)); ctx.fail(maju(v === l.k ? `${l.k} %, ce serait ${l.k} rouges sur <b>100</b>. Ici, c'est ${l.k} sur <b>${l.N}</b>.` : v === 100 - l.p ? 'tu as donné la part des tissus <b>blancs</b>.' : Math.round((l.k * 100) / (l.N - l.k)) === v ? 'tu as comparé les rouges aux <b>blancs</b>. Il faut comparer à <b>tous</b> les tissus.'
              : v === l.N - l.k ? 'c\'est le <b>nombre</b> de tissus blancs, pas un pourcentage.' : v === 0 ? 'règle le pourcentage de rouge.' : `la teinte est trop ${v > l.p ? 'rouge' : 'claire'}. Imagine le même mélange avec 100 tissus.`));
          }
          plus(() => { occupe = false; cuves.forEach((c) => c.st.bloque(false)); }, 3600);
        }, 900);
      };
      host.append(...cuves.map((o) => o.st.el), boutons(btn('🎨 Teindre', teindre, true)));
      ctx.pi(duel ? 'Attention : les deux cuves n\'ont pas le même nombre de tissus.' : 'Un pourcentage, c\'est toujours « sur 100 ».');
      const aide = (l) => (100 % l.N === 0 ? `Pour aller de ${l.N} à 100, on multiplie par <b>${100 / l.N}</b>. Fais pareil avec ${l.k}.` : `On simplifie par ${l.g} : ${F(l.k, l.N)} = ${F(l.k / l.g, l.N / l.g)}. Puis on multiplie par ${(100 * l.g) / l.N} pour avoir « sur 100 ».`);
      ctx.setHints(duel ? ['Pour comparer deux cuves, il faut les ramener toutes les deux à <b>100 tissus</b>.', `Cuve A. ${aide(T[0])}`, `Cuve B. ${aide(T[1])}`] : [`Écris la fraction ${F(T[0].k, T[0].N)}. On cherche la même, avec 100 en bas.`, aide(T[0]), 100 % T[0].N === 0 ? `${T[0].k} × ${100 / T[0].N} = …` : `${T[0].k / T[0].g} × ${(100 * T[0].g) / T[0].N} = …`]);
      demo(() => plus(() => vise(cuves[0].st, T[0].p, plus, () => (duel ? vise(cuves[1].st, T[1].p, plus, () => { choix = T[0].p > T[1].p ? 0 : 1; maj(); plus(teindre, 500); }) : teindre())), 500));
    });
  }

  /* ================================================================ Gardien, étape 2 : trois achats, trois bons */
  const ART = [['🏺', 'le vase'], ['🧣', 'l\'écharpe'], ['🥘', 'le plat'], ['👞', 'les babouches'], ['🪔', 'la lampe']], PERM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  function buildBons(ctx, host, { rounds = ['bons'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ lead: L, plus, gagne, demo }) => {
      let P, B, tot, best;
      do { // bons : deux pourcentages et une somme fixe ; un seul placement est le meilleur
        P = r.shuffle(ctx.easy ? [20, 40, 60, 100] : [20, 40, 60, 80, 120]).slice(0, 3); const q = r.shuffle(ctx.easy ? [50, 10] : [50, 25, 20, 10]).slice(0, 2); B = r.shuffle([{ p: q[0] }, { p: q[1] }, { x: r.pick([5, 8, 10]) }]);
        tot = PERM.map((s) => P.reduce((a, v, i) => a + v - red(B[s[i]], v), 0)); best = Math.min(...tot);
      } while (tot.filter((t) => t === best).length > 1 || tot.some((t) => !Number.isInteger(t)));
      const sol = PERM[tot.indexOf(best)], art = r.shuffle(ART.slice()).slice(0, 3), nomB = (b) => (b.p ? `−${b.p} %` : `−${b.x} pièces`); let pose = [null, null, null], main = null, occupe = false;
      ctx.consigne.innerHTML = `${L}Place <b>un bon sur chaque achat</b> pour payer <b>le moins possible</b>. Puis règle le total à payer.`;
      const svg = S.root(host, VW, 330), g = S.el('g', {}, svg);
      const dess = () => {
        g.innerHTML = ''; rect(g, 0, 0, VW, 330, { fill: '#f7dfb8' });
        P.forEach((v, i) => { const cx = 150 + i * 250, z = S.el('g', { style: 'cursor:pointer' }, g); rect(z, cx - 105, 12, 210, 196, { rx: 12, fill: '#fffaf0', stroke: BRUN, 'stroke-width': 3 }); txt(z, cx, 56, art[i][0], { 'font-size': 52, stroke: 'none' }); txt(z, cx, 114, pcs(v), { 'font-size': 25, stroke: 'none' });
          rect(z, cx - 88, 142, 176, 50, { rx: 25, fill: pose[i] === null ? '#f1f3f5' : '#e03131', stroke: '#c92a2a', 'stroke-width': 3, 'stroke-dasharray': pose[i] === null ? '7 7' : 'none' }); txt(z, cx, 168, pose[i] === null ? 'pose un bon' : nomB(B[pose[i]]), { 'font-size': pose[i] === null ? 18 : 24, stroke: 'none', fill: pose[i] === null ? '#868e96' : '#fff' });
          z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe) return; if (main === null) { if (pose[i] !== null) { main = pose[i]; pose[i] = null; dess(); } else ctx.pi('Touche d\'abord un bon, en bas.', 'hint'); return; } pose[i] = main; main = null; dess(); }); });
        B.forEach((b, j) => { if (pose.includes(j)) return; const cx = 150 + j * 250, z = S.el('g', { style: 'cursor:pointer' }, g); rect(z, cx - 95, 244, 190, 62, { rx: 31, fill: '#e03131', stroke: main === j ? '#ffd43b' : '#c92a2a', 'stroke-width': main === j ? 8 : 3 }); txt(z, cx, 276, nomB(b), { 'font-size': 27, stroke: 'none', fill: '#fff' }); z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe) return; main = main === j ? null : j; dess(); }); });
      }; dess();
      const st = reglage('Total à payer', { min: 0, max: 400, val: 0, pas: [100, 10, 1], large: 110, fmt: pcs });
      const payer = () => {
        if (occupe) return; if (pose.includes(null)) return ctx.pi('Il reste un bon à placer : un sur chaque achat.', 'hint'); occupe = true; st.bloque(true);
        const T = P.reduce((a, v, i) => a + v - red(B[pose[i]], v), 0), v = st.get(), brut = P.reduce((a, x) => a + x, 0), naif = P.reduce((a, x, i) => a + x - (B[pose[i]].p || B[pose[i]].x), 0);
        plus(() => {
          if (T === best && v === T) { ctx.pi(`Marché conclu ! ${P.map((x, i) => x - red(B[pose[i]], x)).join(' + ')} = <b>${T} pièces</b>. Le plus gros pourcentage va sur l'achat le plus cher.`, 'good'); return gagne(3400); }
          ctx.fail(v !== T ? (v === naif ? 'Tu as enlevé les pourcentages comme des <b>pièces</b>. Un pourcentage se calcule sur le prix de l\'achat.' : v === brut ? 'C\'est le total <b>sans</b> les remises.' : v === brut - T ? 'C\'est le total des <b>réductions</b>. On te demande ce que tu paies.' : 'Ce n\'est pas le bon total pour ces bons. Calcule le prix réduit de chaque achat, puis additionne.')
            : `Ton calcul est juste : ${T} pièces. Mais on peut payer moins avec les mêmes bons ! Sur quel achat un pourcentage fait-il gagner <b>le plus</b> ?`);
          plus(() => { occupe = false; st.bloque(false); }, 3600);
        }, 500);
      };
      host.append(st.el, boutons(btn('🤝 Payer', payer, true)));
      ctx.pi('Touche un bon, puis un achat. Retouche un achat pour reprendre son bon.');
      const gr = Math.max(...P), pm = Math.max(...B.map((b) => b.p || 0));
      ctx.setHints(['La remise en pièces enlève la même chose partout. La remise en %, elle, dépend du prix.', `Essaie : ${pm} % de ${gr}, c'est ${(pm * gr) / 100}. Et ${pm} % de ${Math.min(...P)}, c'est ${(pm * Math.min(...P)) / 100}.`, `Mets ${pm} % sur l'achat à ${gr} pièces, l'autre pourcentage sur le deuxième plus cher. Puis additionne les trois prix réduits.`]);
      demo(() => { pose = [null, null, null]; main = null; dess(); const un = (i) => { if (i > 2) return vise(st, best, plus, payer, 150); main = sol[i]; dess(); plus(() => { pose[i] = main; main = null; dess(); plus(() => un(i + 1), 500); }, 600); }; plus(() => un(0), 500); });
    });
  }
  function red(b, v) { return b.p ? (v * b.p) / 100 : b.x; }

  /* ================================================================ La carte */
  const W = 28, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T'); m.rect(3, 4, 24, 14, '#'); m.rect(13, 0, 14, 9, '='); m.rect(13, 8, 27, 9, '=');
    m.sprinkle(',', 5, 6);
    [[2, 2, 'B'], [25, 2, 'Y'], [9, 2, 'B'], [18, 2, 'B'], [2, 15, 'Y'], [24, 15, 'B'], [11, 16, 'B'], [17, 16, 'Y']].forEach(([x, y, c]) => m.set(x, y, c));
    m.set(12, 3, 'S'); m.set(4, 5, 'b'); m.set(5, 5, 'k'); m.set(23, 13, 'b'); m.set(22, 13, 'k'); m.set(4, 13, 'C');
  });
  const P = (x, y) => ({ x, y });
  Atlas.region({
    id: 'bazar', num: 14, name: 'Le Bazar', chapter: 'Pourcentages', map, spawn: { x: 13, y: 2 },
    theme: { sky: '#ffc48a', grass: ['#d9c27c', '#d0b86f', '#e2cc89'], path: '#c98f5a', tuft: '#b39a4e', outside: '#cbb268' },
    signs: { '12,3': '<b>Le Bazar</b><br>« Tout est à −10 %, −20 %, −50 %… mais de combien ? »<br>→ les Enclos' },
    exits: [{ x: 13, y: 0, to: 'auberge' }, { x: 14, y: 0, to: 'auberge' }, { x: 27, y: 8, to: 'enclos', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 27, y: 9, to: 'enclos', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [...[[6, 6], [18, 5], [6, 12], [19, 12]].map(([x, y]) => ({ x, y, t: 'mod:etal_tissus', w: 2, d: 1, e: 1 })), ...[[11, 5], [16, 5], [11, 13], [16, 13], [3, 9], [22, 7]].map(([x, y]) => ({ x, y, t: 'mod:lanterne', solid: true })), { x: 13, y: 12, t: 'mod:fontaine', w: 2, d: 2, e: 1 }, { x: 21, y: 5, t: 'mod:tonneau', solid: true }, { x: 9, y: 13, t: 'mod:sac', solid: true }],
    npcs: [
      { id: 'samir', x: 9, y: 7, t: 'dungeon:85', name: 'Samir, l\'allumeur de lanternes', look: { top: '#e8590c', bottom: '#5c3d2e', hair: '#1b1b1b', style: 'court', hat: 'beret', hatColor: '#862e9c' }, talk: (A) => (A.done('lanterne') ? ['Quelle belle lumière ! Ni trop, ni trop peu.', '35 %, c\'est 35 <b>sur 100</b>. Sur une petite lanterne, ça fait moins de carreaux.'] : ['On m\'a dit : « allume 35 % des carreaux ». Alors j\'en allume 35…', '… mais ma lanterne n\'en a que 20 !']) },
      { id: 'leila', x: 17, y: 7, t: 'dungeon:100', name: 'Leïla, la marchande', look: { top: '#1f7a8c', bottom: '#343a40', hair: '#3b2314', style: 'longs', apron: '#ffe39a' }, talk: (A) => (A.done('marchand') ? ['Tu ne te laisses pas avoir par une étiquette !', 'Un pourcentage dépend du prix : 20 % de beaucoup, c\'est beaucoup.'] : ['Omar crie « −20 % » toute la journée. Moi, j\'enlève des pièces.', 'Qui est le moins cher ? Ça dépend du prix !']) },
      { id: 'yanis', x: 8, y: 10, t: 'dungeon:88', name: 'Yanis, l\'apprenti teinturier', look: { top: '#c92a2a', bottom: '#f1f3f5', hair: '#1b1b1b', style: 'meches', scale: 0.85 }, talk: (A) => (A.done('teinturier') ? ['Mes tissus ont la bonne couleur !', 'Pour comparer deux mélanges, je les imagine tous avec 100 tissus.'] : ['12 tissus rouges sur 30… j\'ai mis 12 % de rouge, et c\'est tout pâle.', 'Où est mon erreur ?']) }],
    objects: [
      { id: 'o-lanterne', x: 10, y: 6, t: 'mod:etabli', kind: 'enigme', enigme: 'lanterne' }, { id: 'o-marchand', x: 19, y: 7, t: 'mod:etal_pains', kind: 'enigme', enigme: 'marchand' }, { id: 'o-teinturier', x: 6, y: 10, t: 'mod:marmite', kind: 'enigme', enigme: 'teinturier' },
      { id: 'o-gardien', x: 18, y: 10, t: 'dungeon:98', name: 'Le Maître du Bazar', kind: 'gardien', look: { top: '#862e9c', bottom: '#212529', hair: '#f1f3f5', style: 'court', hat: 'beret', hatColor: '#e8b13a', moustache: '#f1f3f5', scale: 1.1 }, notReady: 'On ne marchande pas avec moi sans expérience. Reviens après la lanterne, les marchands et la teinture.', intro: ['Bienvenue au Grand Marchandage ! Ici, chaque pièce compte.', 'D\'abord deux cuves de teinture. Ensuite trois achats, trois bons, et une bourse bien légère.'] }],
    treasure: { x: 22, y: 11, needs: 'louche', hint: 'Une jarre très profonde… Il faudrait une <b>louche graduée</b>. (On la gagne à l\'Auberge.)', text: 'La louche descend tout au fond de la jarre : des pièces !' },
    lesson: [
      { text: '<b>35 %</b> se lit « 35 pour cent ». C\'est 35 <b>sur 100</b>.', svg: (el) => { const s = S.root(el, 400, 210); for (let i = 0; i < 100; i++) rect(s, 40 + (i % 10) * 17, 18 + Math.floor(i / 10) * 17, 15.5, 15.5, { fill: i < 35 ? '#ffc53d' : '#dcd3ee', stroke: '#8a7bb0', 'stroke-width': 0.8 }); txt(s, 250, 100, '35 % =', { 'font-size': 26, stroke: 'none', 'text-anchor': 'start' }); fr(s, 366, 100, 35, 100, 24); txt(s, 310, 156, '= 0,35', { 'font-size': 26, stroke: 'none' }); } },
      { text: 'Bons repères : <b>50 %</b> = la moitié, <b>25 %</b> = un quart, <b>10 %</b> = un dixième.', svg: (el) => { const s = S.root(el, 400, 190); [[50, 2], [25, 4], [10, 10]].forEach(([p, d], j) => { for (let i = 0; i < d; i++) rect(s, 90 + (i * 240) / d, 16 + j * 56, 240 / d, 38, { fill: i ? '#fff' : '#ffc53d', stroke: BRUN, 'stroke-width': 2 }); txt(s, 48, 36 + j * 56, `${p} %`, { 'font-size': 22, stroke: 'none' }); fr(s, 364, 36 + j * 56, 1, d, 18); }); } },
      { text: 'Une remise de <b>20 %</b> sur 45 pièces : on calcule la réduction, puis on l\'<b>enlève</b>.', svg: (el) => { const s = S.root(el, 400, 190); for (let i = 0; i < 10; i++) rect(s, 30 + i * 34, 24, 34, 40, { fill: i > 7 ? '#ffc9c9' : '#ffe39a', stroke: BRUN, 'stroke-width': 2 }); txt(s, 336, 82, '−20 %', { 'font-size': 18, stroke: 'none', fill: '#c92a2a' }); txt(s, 200, 116, '10 % de 45 = 4,5   →   20 % = 9', { 'font-size': 21, stroke: 'none' }); txt(s, 200, 154, 'À payer : 45 − 9 = 36', { 'font-size': 23, stroke: 'none', fill: '#2f9e44' }); } },
      { text: '12 rouges sur 30 ? On cherche la même proportion <b>sur 100</b>.', svg: (el) => { const s = S.root(el, 400, 160); fr(s, 60, 76, 12, 30, 30); txt(s, 116, 76, '=', { 'font-size': 30, stroke: 'none' }); fr(s, 164, 76, 4, 10, 30); txt(s, 214, 76, '=', { 'font-size': 30, stroke: 'none' }); fr(s, 270, 76, 40, 100, 30); txt(s, 350, 76, '= 40 %', { 'font-size': 26, stroke: 'none', fill: '#c92a2a' }); txt(s, 112, 138, '÷ 3', { 'font-size': 19, ...sobre }); txt(s, 214, 138, '× 10', { 'font-size': 19, ...sobre }); } },
      { text: 'À toi ! Règle <b>10 %</b> de <b>70</b> pièces.', act: (el, done) => { const s = S.root(el, 500, 90); for (let i = 0; i < 10; i++) rect(s, 60 + i * 38, 20, 38, 44, { fill: i ? '#ffe39a' : '#ffc53d', stroke: BRUN, 'stroke-width': 2 }); let f = false; const st = reglage('10 % de 70 :', { min: 0, max: 70, val: 0, pas: [1], fmt: pcs, large: 110, onChange: (v) => { if (v === 7 && !f) { f = true; setTimeout(() => st.bloque(true), 0); done(); } } }); el.append(st.el); } }],
    enigmes: {
      lanterne: { title: 'La lanterne à remplir', consigne: '', build: (ctx) => buildLanterne(ctx, ctx.el, { onSolved: () => ctx.win('Que la lumière soit ! <b>p %, c\'est p sur 100</b>. On adapte au nombre de carreaux.') }) },
      marchand: { title: 'Le bon marchand', consigne: '', build: (ctx) => buildMarchand(ctx, ctx.el, { onSolved: () => ctx.win('Bonne affaire ! Une remise en % <b>dépend du prix</b>. On calcule la réduction, puis on l\'enlève.') }) },
      teinturier: { title: 'Les teinturiers', consigne: '', build: (ctx) => buildTeinturier(ctx, ctx.el, { onSolved: () => ctx.win('Magnifique couleur ! Pour trouver un pourcentage, on cherche la même proportion <b>sur 100</b>.') }) } },
    gardien: { title: 'Le Grand Marchandage', consigne: '', build: (ctx) => Atlas.O.etapes(ctx, (lead, ok) => buildTeinturier(ctx, ctx.el, { rounds: ['duel'], lead, onSolved: ok }), (lead) => buildBons(ctx, ctx.el, { lead, onSolved: () => ctx.win('Tu marchandes mieux que moi ! Voici la page de l\'Atlas, et mon Carnet de remises.') })) },
    tool: { id: 'carnet', name: 'Carnet de remises', icon: '<svg viewBox="0 0 30 30"><rect x="5" y="3" width="20" height="24" rx="3" fill="#862e9c" stroke="#4a1458" stroke-width="2"/><rect x="9" y="7" width="13" height="16" rx="1.5" fill="#fff4e0"/><path d="M12,19 L19,11" stroke="#c92a2a" stroke-width="2.2" stroke-linecap="round"/><circle cx="12.6" cy="11.6" r="1.9" fill="#c92a2a"/><circle cx="18.6" cy="18.6" r="1.9" fill="#c92a2a"/></svg>' },
  });
})();

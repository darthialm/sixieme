/* L'Atlas perdu — région 18 : Le Château (Solides et volumes, motifs qui grandissent) — fin du jeu
   Épreuves : les trois vues (construire à partir des vues), les cubes cachés (dénombrer, cm³), l'escalier qui grandit
   (terme éloigné). Gardien : la Porte aux six serrures, une par grande idée de l'année.
   Choix mathématiques : jeu-aventure-6e/MATHS-17-18.md */
(function () {
  'use strict';
  const { svg: S, h, UI } = Atlas;
  const { txt, line, rect, boutons, btn, reglage, vise, anime, manches, s: pl, VW } = Atlas.O;
  const BRUN = '#6b4423', sobre = { stroke: 'none', fill: BRUN };

  /* ---------- Assemblage de cubes en perspective : H[r][c] = hauteur, r = 0 au fond, c = 0 à gauche.
     On voit le dessus, la face avant (à droite sur l'image) et le côté gauche (à gauche sur l'image). */
  const vue3d = (H, x, y, a) => { const R = H.length, w = a * 0.866, d = a * 0.5; return { R, C: H[0].length, a, P: (u, v, z) => ({ x: x + (u - v) * w, y: y - (u + v) * d - z * a }) }; };
  const TONS = { haut: '#fff3cf', face: '#e8c27a', cote: '#b98d4c' };
  function cubes(p, H, x, y, a, o = {}) {
    const q = vue3d(H, x, y, a), f = (pts, c) => S.el('polygon', { points: pts.map((e) => `${e.x},${e.y}`).join(' '), fill: c, stroke: '#5c4326', 'stroke-width': Math.max(1.2, a / 20), 'stroke-linejoin': 'round' }, p);
    const L = []; for (let r = 0; r < q.R; r++) for (let c = 0; c < q.C; c++) L.push([c, q.R - 1 - r, H[r][c]]); L.sort((m, n) => n[0] + n[1] - m[0] - m[1]);
    if (o.sol) L.forEach(([u, v]) => S.el('polygon', { points: [q.P(u, v, 0), q.P(u + 1, v, 0), q.P(u + 1, v + 1, 0), q.P(u, v + 1, 0)].map((e) => `${e.x},${e.y}`).join(' '), fill: '#dfe6da', stroke: '#a9b5a2', 'stroke-width': 1.5 }, p));
    L.forEach(([u, v, n]) => { for (let z = 0; z < Math.min(n, o.max == null ? 99 : o.max); z++) { f([q.P(u, v, z), q.P(u, v + 1, z), q.P(u, v + 1, z + 1), q.P(u, v, z + 1)], TONS.cote); f([q.P(u, v, z), q.P(u + 1, v, z), q.P(u + 1, v, z + 1), q.P(u, v, z + 1)], TONS.face); f([q.P(u, v, z + 1), q.P(u + 1, v, z + 1), q.P(u + 1, v + 1, z + 1), q.P(u, v + 1, z + 1)], TONS.haut); } });
    return q;
  }
  const somme = (H) => H.flat().reduce((a, b) => a + b, 0);

  /* ================================================================ 1. Les trois vues */
  const deFace = (H) => H[0].map((_, c) => Math.max(...H.map((l) => l[c]))), deGauche = (H) => H.map((l) => Math.max(...l)); // de gauche : le fond est à gauche
  const NOMV = ['face', 'gauche', 'dessus'];
  function buildVues(ctx, host, { rounds = ['petit', 'grand'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const R = kind === 'petit' ? 2 : 3, K = 3, M = 3; let T;
      do { T = Array.from({ length: R }, () => Array.from({ length: K }, () => r.pick(ctx.easy ? [0, 1, 1, 2] : [0, 0, 1, 1, 2, 3]))); } while (T.flat().filter((n) => !n).length < 1 || T.flat().filter(Boolean).length < R + 1 || Math.max(...T.flat()) < 2 || deFace(T).includes(0) || deGauche(T).includes(0) || String(deGauche(T)) === String(deGauche(T).reverse()) || String(deFace(T)) === String(deFace(T).slice().reverse()));
      let H = T.map((l) => l.map(() => 0)), occupe = false; const but = [deFace(T), deGauche(T)];
      ctx.consigne.innerHTML = `${L}Construis le mur qui donne <b>ces trois vues</b>. Touche une case du plan pour empiler un cube (après ${M}, elle se vide).`;
      const svg = S.root(host, VW, 410); rect(svg, 0, 0, VW, 410, { fill: '#e9eef4' }); const q = 28, cad = [];
      const vue = (g, i, x, y, V) => { // colonnes de carrés ; dessus = cases pleines
        if (i < 2) V.forEach((n, c) => { for (let z = 0; z < M; z++) rect(g, x + c * q, y + (M - 1 - z) * q, q, q, { fill: z < n ? (i ? TONS.cote : TONS.face) : '#fff', stroke: '#8a7552', 'stroke-width': 2 }); }); else V.forEach((l, a) => l.forEach((n, c) => rect(g, x + c * q, y + (M - R + a) * q, q, q, { fill: n ? TONS.haut : '#fff', stroke: '#8a7552', 'stroke-width': 2 })));
      };
      [['de face', but[0]], ['de gauche', but[1]], ['de dessus', T]].forEach(([t, V], i) => { const x = 30 + i * 258; cad.push(rect(svg, x, 8, 226, 130, { rx: 12, fill: '#fffdf6', stroke: BRUN, 'stroke-width': 3 })); txt(svg, x + 62, 72, `Vue`, { 'font-size': 20, stroke: 'none' }); txt(svg, x + 62, 96, t, { 'font-size': 19, stroke: 'none', fill: '#1864ab' }); vue(svg, i, x + 124, 30, V); });
      // le plan, vu de dessus, et le mur en perspective
      const c0 = 62, gx = 128, gy = 400 - R * c0 - (R === 2 ? 60 : 34), gP = S.el('g', {}, svg), g3 = S.el('g', {}, svg); txt(svg, gx + 93, gy - 14, 'fond', { 'font-size': 17, ...sobre }); txt(svg, gx + 93, gy + R * c0 + 14, '▲ face', { 'font-size': 17, stroke: 'none', fill: '#1864ab' }); txt(svg, gx - 58, gy + (R * c0) / 2, 'gauche ▶', { 'font-size': 17, stroke: 'none', fill: '#1864ab' });
      const dess = () => {
        gP.innerHTML = ''; g3.innerHTML = ''; H.forEach((l, a) => l.forEach((n, c) => { rect(gP, gx + c * c0, gy + a * c0, c0, c0, { fill: ['#fff', '#fff3cf', '#ffe08a', '#ffc94d'][n], stroke: BRUN, 'stroke-width': 3 }); if (n) txt(gP, gx + (c + 0.5) * c0, gy + (a + 0.55) * c0, String(n), { 'font-size': 28, stroke: 'none' }); const z = rect(gP, gx + c * c0, gy + a * c0, c0, c0, { fill: 'transparent', style: 'cursor:pointer' }); z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (occupe) return; H[a][c] = (n + 1) % (M + 1); dess(); }); }));
        const e = R === 3 ? 34 : 38; cubes(g3, H, 560, 384, e, { sol: true }); txt(g3, 560 + 78, 384 - 8, 'face', { 'font-size': 17, stroke: 'none', fill: '#1864ab' }); txt(g3, 560 - 66, 384 - 8, 'gauche', { 'font-size': 17, stroke: 'none', fill: '#1864ab' });
      }; dess();
      const eclairer = () => {
        if (occupe) return; if (!somme(H)) return ctx.pi('Touche les cases du plan pour poser des cubes.', 'hint'); occupe = true; const v = [deFace(H), deGauche(H)], ok = [String(v[0]) === String(but[0]), String(v[1]) === String(but[1]), H.every((l, a) => l.every((n, c) => !n === !T[a][c]))];
        const un = (i) => { if (i < 3) { cad[i].setAttribute('stroke', ok[i] ? '#2f9e44' : '#e03131'); cad[i].setAttribute('stroke-width', 7); return plus(() => un(i + 1), 450); }
          if (ok.every(Boolean)) { ctx.pi(`Les trois vues s'éclairent ! Ton mur utilise <b>${somme(H)} cubes</b>.`, 'good'); return gagne(2800); }
          const f = ok.indexOf(false), mir = (A, B) => String(A.slice().reverse()) === String(B); ctx.fail(!ok[1] && mir(v[1], but[1]) ? 'Vue de gauche : c\'est à l\'envers ! Quand tu te places à gauche du mur, le <b>fond</b> est à ta gauche.' : !ok[0] && mir(v[0], but[0]) ? 'Vue de face : tu as échangé la gauche et la droite.' : !ok[2] ? 'Vue de dessus : elle montre <b>où</b> il y a des cubes, pas combien. Compare les cases vides.' : `Vue de ${NOMV[f]} : on voit toujours la pile <b>la plus haute</b> de chaque rangée. Compare les hauteurs.`);
          plus(() => { cad.forEach((c) => { c.setAttribute('stroke', BRUN); c.setAttribute('stroke-width', 3); }); occupe = false; }, 3400); };
        un(0);
      };
      host.append(boutons(btn('↺ Tout enlever', () => { if (!occupe) { H = H.map((l) => l.map(() => 0)); dess(); } }), btn('🔦 Éclairer', eclairer, true))); ctx.pi('Le chiffre dans une case, c\'est le nombre de cubes empilés.');
      ctx.setHints(['Commence par la vue de <b>dessus</b> : elle dit quelles cases sont vides.', 'La vue de face donne la hauteur <b>maximale</b> de chaque colonne du plan. La vue de gauche, celle de chaque ligne (la 1re, c\'est le fond).', `Colonnes, de gauche à droite : ${but[0].join(', ')} au maximum. Lignes, du fond vers la face : ${but[1].join(', ')} au maximum.`]);
      demo(() => { H = H.map((l) => l.map(() => 0)); dess(); const J = T.flatMap((l, a) => l.map((n, c) => [a, c, n])).filter((e) => e[2]); const un = (i) => { if (i >= J.length) return plus(eclairer, 500); const [a, c, n] = J[i]; H[a][c] = n; dess(); plus(() => un(i + 1), 550); }; plus(() => un(0), 500); });
    });
  }

  /* ================================================================ 2. Les cubes cachés */
  function tas(r, R, K, M, vide) { // hauteurs croissantes vers le fond et vers la droite : rien n'est caché sans pouvoir être déduit
    for (;;) {
      const H = Array.from({ length: R }, () => Array(K).fill(0)); for (let a = R - 1; a >= 0; a--) for (let c = 0; c < K; c++) { const m = Math.max(a < R - 1 ? H[a + 1][c] : 0, c ? H[a][c - 1] : 0, vide ? 0 : 1); H[a][c] = Math.min(M, m + r.pick([0, 0, 1, 1, 2])); }
      const n = somme(H), h = (a, c) => (a >= R || c < 0 ? 0 : H[a][c]); let vus = 0, faces = 0; H.forEach((l, a) => l.forEach((e, c) => { for (let z = 0; z < e; z++) { const k = (z === e - 1) + (h(a + 1, c) <= z) + (h(a, c - 1) <= z); faces += k; if (k) vus++; } }));
      if (n - vus >= (M > 2 ? 3 : 2) && H[0][K - 1] === M && faces !== n && new Set(H.flat()).size > 1 && R * K * M - n >= (vide ? 5 : 4 * (M - 1) - 2) && (vide || faces !== R * K * M) && R * K * M - n !== n) return { H, n, vus, faces, V: R * K * M };
    }
  }
  function buildCaches(ctx, host, { rounds = ['compter', 'caisse'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const box = kind === 'caisse', R = 3, K = box ? 4 : 3, M = ctx.easy ? 2 : 3, t = tas(r, R, K, M, box), but = box ? t.V - t.n : t.n, a = box ? 46 : 54, X = box ? 370 : 400, Y = 352; let occupe = false;
      ctx.consigne.innerHTML = box ? `${L}Chaque cube a un volume de <b>1 cm³</b>. Combien de cm³ faut-il ajouter pour <b>remplir la caisse</b> ?` : `${L}Chaque cube a un volume de <b>1 cm³</b>. Quel est le <b>volume du tas</b> ? Il est posé dans un coin, sans trou caché.`;
      const svg = S.root(host, VW, 380); rect(svg, 0, 0, VW, 380, { fill: '#e9eef4' }); const g = S.el('g', {}, svg), ov = S.el('g', {}, svg), P = vue3d(t.H, X, Y, a).P;
      const cadre = (p, L2, o) => L2.forEach(([A, B]) => line(p, P(...A), P(...B), o));
      const dess = (max) => { g.innerHTML = ''; S.el('polygon', { points: [P(0, 0, 0), P(K, 0, 0), P(K, R, 0), P(0, R, 0)].map((e) => `${e.x},${e.y}`).join(' '), fill: '#cdd8e2' }, g);
        [[[0, R, 0], [K, R, 0], [K, R, M], [0, R, M]], [[K, 0, 0], [K, R, 0], [K, R, M], [K, 0, M]]].forEach((F2) => S.el('polygon', { points: F2.map((e) => { const s = P(...e); return `${s.x},${s.y}`; }).join(' '), fill: '#dbe4ec', stroke: '#8fa1b3', 'stroke-width': 2 }, g));
        cubes(g, t.H, X, Y, a, { max });
        if (box) { cadre(g, [[[0, 0, 0], [0, 0, M]], [[0, 0, M], [K, 0, M]], [[0, 0, M], [0, R, M]], [[0, R, M], [K, R, M]], [[K, 0, M], [K, R, M]], [[0, 0, 0], [K, 0, 0]], [[0, 0, 0], [0, R, 0]], [[K, 0, 0], [K, 0, M]], [[0, R, 0], [0, R, M]]], { stroke: '#1864ab', 'stroke-width': 4, 'stroke-dasharray': '9 8' }); } }; dess();
      const st = reglage(box ? 'À ajouter' : 'Volume', { min: 0, max: 60, val: 0, pas: [10, 1], large: 100, fmt: (v) => `${v} cm³` });
      const ouvrir = () => {
        if (occupe) return; occupe = true; st.bloque(true); const v = st.get();
        if (v === but) { // on ouvre le tas couche par couche
          const co = Array.from({ length: M }, (_, z) => t.H.flat().filter((e) => e > z).length); const un = (z) => { if (z > M) { ctx.pi(box ? `La caisse contient ${K} × ${R} × ${M} = <b>${t.V} cm³</b>. Il y en a déjà ${t.n}. Il manque ${t.V} − ${t.n} = <b>${but} cm³</b>.` : `Couche par couche, du bas vers le haut : ${co.join(' + ')} = <b>${but} cm³</b>. Dont ${t.n - t.vus} cubes cachés !`, 'good'); return gagne(3800); } dess(z); txt(ov, 96, 330 - z * 42, `couche ${z} : ${co[z - 1]}`, { 'font-size': 20 }); plus(() => un(z + 1), 750); }; return un(1);
        }
        plus(() => {
          ctx.fail(box ? (v === t.n ? 'C\'est le volume des cubes <b>déjà rangés</b>. On cherche ce qui manque.' : v === t.V ? 'C\'est le volume de la <b>caisse entière</b>. Il y a déjà des cubes dedans.' : v === t.V - t.vus ? 'Sous les cubes du dessus, il y en a d\'autres qu\'on ne voit pas. Compte-les aussi.' : v > but ? 'Ça déborde ! Calcule la caisse pleine, puis enlève les cubes déjà rangés.' : 'La caisse n\'est pas pleine. Combien de cubes dans une couche complète ? Et combien de couches ?')
            : v === t.vus ? 'Tu as compté les cubes <b>qu\'on voit</b>. Mais qu\'est-ce qui soutient ceux du haut ?' : v === t.faces ? 'Tu as compté les <b>faces</b>. Un même cube peut montrer trois faces !' : v === t.V ? 'Le tas n\'est pas un bloc plein : regarde les marches.' : v < but ? 'Il en manque. Sous chaque cube, il y a un autre cube, jusqu\'au sol.' : 'C\'est trop. Compte couche par couche, en partant du sol.');
          plus(() => { occupe = false; st.bloque(false); }, 3400);
        }, 500);
      };
      host.append(st.el, boutons(btn('📦 Ouvrir le tas', ouvrir, true))); ctx.pi('Des cubes sont cachés derrière et dessous. Tu peux les trouver sans les voir.');
      const col = t.H.map((l) => l.join(' + ')); ctx.setHints(box ? [`Une couche pleine : ${K} × ${R} = <b>${K * R}</b> cubes. Et il y a ${M} couches.`, `La caisse pleine : ${K * R} × ${M} = <b>${t.V} cm³</b>. Compte maintenant les cubes déjà rangés, pile par pile.`, `Les piles, du fond vers l'avant : ${col.join(' ; ')}. Total : ${t.n}.`] : ['Regarde chaque <b>pile</b> : quelle est sa hauteur, depuis le sol ?', `La rangée du fond : ${col[0]}.`, `Du fond vers l'avant : ${col.join(' ; ')}. Additionne tout.`]);
      demo(() => plus(() => vise(st, but, plus, ouvrir, 150), 500));
    });
  }

  /* ================================================================ 3. L'escalier qui grandit */
  const MOTIFS = { // cases [x, y] du motif à l'étape n, et nombre de cubes
    croix: { n: (k) => 4 * k + 1, pas: 4, c: (k) => { const L = [[k, k]]; for (let i = 1; i <= k; i++) L.push([k + i, k], [k - i, k], [k, k + i], [k, k - i]); return L; } },
    te: { n: (k) => 3 * k + 1, pas: 3, c: (k) => { const L = [[k, 0]]; for (let i = 1; i <= k; i++) L.push([k + i, 0], [k - i, 0], [k, i]); return L; } },
    arche: { n: (k) => 2 * k + 3, pas: 2, c: (k) => { const L = [[0, 0], [1, 0], [2, 0]]; for (let i = 1; i <= k; i++) L.push([0, i], [2, i]); return L; } },
    escalier: { n: (k) => (k * (k + 1)) / 2, c: (k) => { const L = []; for (let i = 0; i < k; i++) for (let j = 0; j <= i; j++) L.push([i, k - 1 - j]); return L; } },
    pyramide: { n: (k) => k * k, c: (k) => { const L = []; for (let j = 0; j < k; j++) for (let i = 0; i < 2 * j + 1; i++) L.push([k - 1 - j + i, j]); return L; } } };
  const motif = (p, m, k, cx, bas, a) => { const L = m.c(k), W = Math.max(...L.map((e) => e[0])) + 1, H = Math.max(...L.map((e) => e[1])) + 1; L.forEach(([x, y]) => rect(p, cx - (W * a) / 2 + x * a, bas - H * a + y * a, a, a, { fill: TONS.face, stroke: '#5c4326', 'stroke-width': Math.max(0.8, a / 12) })); };
  function buildEscalier(ctx, host, { rounds = ['regulier', 'grandit'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, lead, onSolved, ({ kind, lead: L, plus, gagne, demo }) => {
      const reg = kind === 'regulier', nom = r.pick(reg ? ['croix', 'te', 'arche'] : ['escalier', 'pyramide']), m = MOTIFS[nom], N = reg ? r.pick(ctx.easy ? [10] : [10, 20]) : ctx.easy ? 6 : 10, but = m.n(N), max = Math.ceil((but * 1.5) / 10) * 10; let occupe = false;
      ctx.consigne.innerHTML = `${L}Voici les étapes 1, 2, 3 et 4. Combien de cubes faut-il pour l'<b>étape ${N}</b> ?`;
      const svg = S.root(host, VW, 350); rect(svg, 0, 0, VW, 350, { fill: '#e9eef4' }); line(svg, { x: 20, y: 244 }, { x: 780, y: 244 }, { stroke: '#8fa1b3', 'stroke-width': 4 }); [1, 2, 3, 4].forEach((k) => { motif(svg, m, k, [86, 228, 414, 650][k - 1], 242, 23); txt(svg, [86, 228, 414, 650][k - 1], 266, `étape ${k}`, { 'font-size': 19, stroke: 'none' }); });
      const ov = S.el('g', {}, svg), jauge = (n) => { ov.innerHTML = ''; rect(ov, 40, 296, 720, 22, { rx: 11, fill: '#fff', stroke: BRUN, 'stroke-width': 3 }); rect(ov, 40, 296, (720 * n) / max, 22, { rx: 11, fill: '#e8c27a' }); line(ov, { x: 40 + (720 * but) / max, y: 286 }, { x: 40 + (720 * but) / max, y: 328 }, { stroke: '#2f9e44', 'stroke-width': 6 }); txt(ov, 40 + (720 * but) / max, 340, 'la porte', { 'font-size': 16, stroke: 'none' }); };
      const st = reglage(`Étape ${N}`, { min: 0, max, val: 0, pas: [10, 1], large: 110, fmt: (v) => `${v} cube${pl(v)}` });
      const batir = () => {
        if (occupe) return; if (!st.get()) return ctx.pi('Règle d\'abord le nombre de cubes.', 'hint'); occupe = true; st.bloque(true); const v = st.get();
        anime(plus, 1300, (t) => jauge(Math.min(v, max) * t), () => {
          if (v === but) { ctx.pi(reg ? `La porte s'ouvre ! À chaque étape, on ajoute <b>${m.pas}</b> cubes : ${m.n(1)} + ${N - 1} × ${m.pas} = <b>${but}</b>.` : nom === 'escalier' ? `La porte s'ouvre ! 1 + 2 + 3 + … + ${N} = <b>${but}</b> cubes.` : `La porte s'ouvre ! 1 + 3 + 5 + … = ${N} × ${N} = <b>${but}</b> cubes.`, 'good'); return gagne(3400); }
          ctx.fail([1, 2, 4, 5].some((k) => N % k === 0 && v === (m.n(k) * N) / k) ? 'Attention : aller 2 fois plus loin ne veut pas dire 2 fois plus de cubes. Regarde ce qu\'on <b>ajoute</b>.' : v === m.n(N - 1) || v === m.n(N + 1) ? 'Tu y es presque : tu t\'es trompé d\'<b>une étape</b>. Compte combien de fois on ajoute des cubes.'
            : reg && v === N * m.pas ? 'Tu as bien trouvé ce qu\'on ajoute. Mais il y avait déjà des cubes <b>au départ</b>.' : !reg && v === m.n(4) + (N - 4) * (m.n(4) - m.n(3)) ? 'Tu as toujours ajouté la même quantité. Ici, ce qu\'on ajoute <b>grandit</b> à chaque étape.' : v < but ? 'L\'escalier s\'arrête avant la porte. Combien de cubes ajoute-t-on à chaque étape ?' : 'L\'escalier dépasse la porte. Combien de cubes ajoute-t-on à chaque étape ?');
          plus(() => { ov.innerHTML = ''; occupe = false; st.bloque(false); }, 3600);
        });
      };
      host.append(st.el, boutons(btn('🧱 Bâtir', batir, true))); ctx.pi('Inutile de tout dessiner : cherche ce qui change d\'une étape à la suivante.');
      const L4 = [1, 2, 3, 4].map((k) => m.n(k)); ctx.setHints([`Compte les cubes : ${L4.join(', ')}…`, reg ? `On ajoute toujours <b>${m.pas}</b> cubes.` : `On ajoute ${L4[1] - L4[0]}, puis ${L4[2] - L4[1]}, puis ${L4[3] - L4[2]}. Et ensuite ?`, reg ? `De l'étape 1 à l'étape ${N}, on ajoute ${m.pas} cubes <b>${N - 1} fois</b>.` : `Étape 5 : ${m.n(5)}. Étape 6 : ${m.n(6)}. Continue jusqu'à l'étape ${N}.`]);
      demo(() => plus(() => vise(st, but, plus, batir, 150), 500));
    });
  }

  /* ================================================================ Gardien final : la Porte aux six serrures
     Chaque serrure = une manche d'une épreuve d'une autre région. Une serrure ouverte le reste (cœurs perdus, pause). */
  const SERR = [['auberge', 'marmite', 'Proportionnalité', 'la Louche graduée'], ['ecluse', 'bassin', 'Fractions', 'la Clé des vannes'], ['lac', 'reflet', 'Symétrie', 'le Miroir'], ['bazar', 'marchand', 'Pourcentages', 'le Carnet de remises'], ['champs', 'ell', 'Aires', 'le Cadre d\'un mètre carré'], ['chateau', 'caches', 'Volumes', 'ta patience']];
  function buildPorte(ctx) {
    const mem = Atlas.profile && Atlas.profile() && !Atlas.O.banc ? Atlas.rs('chateau') : {}; let k = Math.min(5, mem.serrures || 0);
    const bar = h('div', { class: 'puz-tools' }), zone = h('div', {}); ctx.el.append(bar, zone); let vivant = true; ctx.onCleanup(() => { vivant = false; });
    const suite = () => {
      bar.innerHTML = ''; SERR.forEach((s, i) => { const o = Atlas.REG[s[0]] && Atlas.REG[s[0]].tool; bar.append(h('span', { title: s[2], style: `display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:3px solid ${i < k ? '#2f9e44' : i === k ? '#e8590c' : '#adb5bd'};background:${i < k ? '#d3f9d8' : '#fffaf0'};opacity:${i > k ? 0.5 : 1}`, html: i < k ? '✓' : `<span style="width:28px;display:block">${s[0] === 'chateau' || !o ? '🧊' : o.icon}</span>` })); }); zone.innerHTML = '';
      const [reg, en, nom, outil] = SERR[k], E = Atlas.REG[reg].enigmes[en];
      const sous = Object.create(ctx, { el: { value: zone }, win: { value: () => { k++; mem.serrures = k; if (Atlas.save && mem.gardien !== undefined) Atlas.save(); if (k >= SERR.length) { mem.serrures = 0; return ctx.win('La dernière serrure cède… La Porte s\'ouvre ! Voici la <b>dernière page</b> de l\'Atlas.'); } UI.toast(`Serrure ${k} ouverte !`, 'good'); setTimeout(() => { if (vivant) suite(); }, 700); } } });
      Atlas.O.une = true; try { E.build(sous); } finally { Atlas.O.une = false; }
      ctx.consigne.innerHTML = `<b>Serrure ${k + 1} / 6 · ${nom}</b> (avec ${outil}) — ${ctx.consigne.innerHTML}`;
    };
    suite();
  }

  /* ================================================================ La carte */
  const W = 28, H = 20;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T'); m.rect(6, 5, 21, 14, '#'); m.rect(13, 0, 14, 5, '='); m.rect(13, 14, 14, 18, '=');
    m.sprinkle(',', 5, 6); m.sprinkle('*', 14, 8);
    [[2, 3, 'T'], [25, 3, 'T'], [3, 12, 'B'], [24, 12, 'B'], [2, 17, 'T'], [25, 17, 'T'], [9, 2, 'B'], [18, 2, 'B'], [5, 16, 'Y'], [22, 16, 'Y']].forEach(([x, y, c]) => m.set(x, y, c)); m.set(12, 3, 'S');
  });
  const BASE = [
    { id: 'aldric', x: 9, y: 8, t: 'dungeon:85', name: 'Aldric, le maçon du roi', look: { top: '#8d6e4a', bottom: '#495057', hair: '#adb5bd', style: 'court', beard: '#adb5bd', hat: 'casque', apron: '#c9b48a' }, talk: (A) => (A.done('vues') ? ['Le mur est exactement comme sur le plan. De face, de gauche et de dessus !', 'Une seule vue ne suffit jamais : il en faut plusieurs.'] : ['J\'ai trois dessins du même mur : de face, de gauche, de dessus.', 'Mais comment était-il, en vrai ?']) },
    { id: 'isaure', x: 19, y: 8, t: 'dungeon:100', name: 'Isaure, la gardienne des réserves', look: { top: '#1864ab', bottom: '#343a40', hair: '#3b2314', style: 'chignon', shawl: '#ffd43b' }, talk: (A) => (A.done('caches') ? ['Le compte est bon, même pour les cubes que personne ne voit !', 'Le volume, c\'est la place occupée. On compte des cubes de 1 cm³.'] : ['Combien de pierres dans ce tas ? Je n\'en vois que quelques-unes.', 'Pourtant, celles du haut ne flottent pas…']) },
    { id: 'lubin', x: 8, y: 12, t: 'dungeon:88', name: 'Lubin, l\'apprenti', look: { top: '#2f9e44', bottom: '#6b4423', hair: '#e8590c', style: 'meches', scale: 0.85 }, talk: (A) => (A.done('escalier') ? ['L\'étape 10, sans dessiner les neuf premières. C\'est de la magie ?', 'Non : on cherche la <b>règle</b> qui fait grandir le motif.'] : ['Mon escalier grandit chaque jour. Combien de cubes le dixième jour ?', 'Je ne vais quand même pas tout construire pour le savoir !']) }];
  const PLACES = [[7, 6], [20, 6], [10, 13], [17, 13], [7, 10], [20, 10], [10, 6], [17, 6], [20, 13], [7, 14], [15, 15], [12, 15], [10, 10], [17, 10], [11, 16], [16, 16], [18, 14]];
  const fini = () => Atlas.hasPage('chateau');
  const invites = () => Atlas.PARCOURS.slice(0, 17).map((id, i) => { const d = Atlas.REG[id], n = d && Atlas.hasPage(id) && d.npcs[0]; return n && { id: 'inv-' + id, x: PLACES[i][0], y: PLACES[i][1], t: n.t, name: n.name, look: n.look, talk: () => [`Je viens de loin (<b>${d.name}</b>) pour te dire merci !`, 'Grâce à toi, tout tombe juste à nouveau.'] }; }).filter(Boolean);

  Atlas.region({
    id: 'chateau', num: 18, name: 'Le Château', chapter: 'Solides et volumes', map, spawn: { x: 13, y: 2 },
    theme: { sky: '#cdd6f4', grass: ['#9cc48a', '#90b97e', '#a8cf97'], path: '#cfc3a6', tuft: '#6f9c5c', outside: '#8ab278' },
    signs: { '12,3': '<b>Le Château de l\'Atlas</b><br>« Ici dort la dernière page. Six serrures la protègent. »' },
    exits: [{ x: 13, y: 0, to: 'foire' }, { x: 14, y: 0, to: 'foire' }],
    props: [{ x: 1, y: 6, stamp: 'chateau' }, { x: 23, y: 6, stamp: 'chateau' }, { x: 13, y: 9, t: 'mod:livre_atlas', w: 2, d: 1, e: 1.5 }, ...[[6, 5], [21, 5], [6, 8], [21, 8], [6, 14], [21, 14], [6, 11], [21, 11]].map(([x, y]) => ({ x, y, t: 'mod:colonne', solid: true, r: x + y })), ...[[11, 5], [16, 5], [11, 14], [16, 14]].map(([x, y]) => ({ x, y, t: 'mod:banniere', solid: true, r: 0 })), { x: 9, y: 16, t: 'mod:cubes', solid: true }, { x: 19, y: 16, t: 'mod:cubes', solid: true, r: 1.57 }],
    npcs: BASE,
    objects: [
      { id: 'o-vues', x: 10, y: 8, t: 'mod:etabli', kind: 'enigme', enigme: 'vues' }, { id: 'o-caches', x: 18, y: 8, t: 'mod:cubes', kind: 'enigme', enigme: 'caches' }, { id: 'o-escalier', x: 9, y: 12, t: 'mod:cubes', r: 1.57, kind: 'enigme', enigme: 'escalier' },
      { id: 'o-gardien', x: 14, y: 12, t: 'dungeon:98', name: 'L\'Atlas, esprit du livre', kind: 'gardien', look: { top: '#1f4e9c', bottom: '#212529', hair: '#f1f3f5', style: 'court', hat: 'mage', hatColor: '#ffd43b', beard: '#f1f3f5', scale: 1.15 }, notReady: 'Je suis l\'esprit de l\'Atlas. Répare d\'abord mon château : le mur, les réserves et l\'escalier.', intro: ['Te voilà enfin, apprenti cartographe. Il ne me manque qu\'une page.', 'Six serrures la gardent : une pour chaque grande idée de ton voyage.', 'Une serrure ouverte ne se referme plus. Tu peux t\'arrêter et revenir. Prêt ?'] },
      { id: 'o-defi', x: 18, y: 12, t: 'rock', use: defi }],
    treasure: { x: 23, y: 14, needs: 'de', hint: 'Un coffre avec six creux, comme les faces d\'un dé… Il faudrait un <b>dé d\'ivoire</b>. (On le gagne à la Foire.)', text: 'Le dé entre pile dans la serrure : des pièces !' },
    lesson: [
      { text: 'Un même solide a plusieurs <b>vues</b> : de face, de gauche, de dessus.', svg: (el) => { const s = S.root(el, 400, 210), T = [[2, 1, 1], [1, 0, 0]]; cubes(s, T, 90, 180, 34); [['face', deFace(T), TONS.face, 230], ['gauche', deGauche(T), TONS.cote, 334]].forEach(([t, V, c, x]) => { V.forEach((n, i) => { for (let z = 0; z < n; z++) rect(s, x + i * 24, 62 - z * 24, 24, 24, { fill: c, stroke: BRUN, 'stroke-width': 2 }); }); txt(s, x + V.length * 12, 104, t, { 'font-size': 17, stroke: 'none' }); }); T.forEach((l, a) => l.forEach((n, i) => n && rect(s, 230 + i * 24, 128 + a * 24, 24, 24, { fill: TONS.haut, stroke: BRUN, 'stroke-width': 2 }))); txt(s, 266, 194, 'dessus', { 'font-size': 17, stroke: 'none' }); } },
      { text: 'Vue de gauche : tu te places à gauche. Le <b>fond</b> est alors à ta gauche.', svg: (el) => { const s = S.root(el, 400, 190); for (let a = 0; a < 2; a++) for (let c = 0; c < 3; c++) rect(s, 150 + c * 44, 44 + a * 44, 44, 44, { fill: a ? '#fff3cf' : '#ffc94d', stroke: BRUN, 'stroke-width': 3 }); txt(s, 216, 24, 'fond', { 'font-size': 18, ...sobre }); txt(s, 216, 152, 'face', { 'font-size': 18, ...sobre }); txt(s, 96, 88, '🧍 ▶', { 'font-size': 30, stroke: 'none', fill: '#1864ab' }); [['#ffc94d', 316], ['#fff3cf', 346]].forEach(([c, x]) => rect(s, x, 66, 30, 44, { fill: c, stroke: BRUN, 'stroke-width': 3 })); txt(s, 346, 134, 'ce qu\'on voit', { 'font-size': 15, stroke: 'none' }); } },
      { text: 'Le <b>volume</b>, c\'est la place occupée. Un cube de 1 cm de côté a un volume de <b>1 cm³</b>.', svg: (el) => { const s = S.root(el, 400, 180); cubes(s, [[1]], 80, 130, 44); txt(s, 80, 156, '1 cm³', { 'font-size': 22, stroke: 'none' }); cubes(s, [[2, 2, 2], [2, 2, 2]], 220, 158, 32); txt(s, 352, 120, '12 cm³', { 'font-size': 22, stroke: 'none', fill: '#2f9e44' }); } },
      { text: 'Pense aux cubes <b>cachés</b> : on compte couche par couche. Ici : 6 en bas + 3 en haut = 9.', svg: (el) => { const s = S.root(el, 400, 190); cubes(s, [[2, 2, 2], [1, 1, 1]], 120, 168, 36); txt(s, 312, 74, 'couche 2 : 3', { 'font-size': 20, stroke: 'none' }); txt(s, 312, 116, 'couche 1 : 6', { 'font-size': 20, stroke: 'none' }); } },
      { text: 'Un motif grandit : cherche ce qu\'on <b>ajoute</b> à chaque étape. Ici, + 3. Étape 10 : 4 + 9 × 3 = 31.', svg: (el) => { const s = S.root(el, 400, 170); [1, 2, 3].forEach((k, i) => { motif(s, MOTIFS.te, k, [58, 170, 316][i], 126, 22); txt(s, [58, 170, 316][i], 148, String(MOTIFS.te.n(k)), { 'font-size': 22, stroke: 'none' }); }); [[112, 0], [238, 0]].forEach(([x]) => txt(s, x, 148, '+3', { 'font-size': 19, stroke: 'none', fill: '#e8590c' })); } },
      { text: 'À toi ! Combien de <b>cm³</b> dans ce tas ?', act: (el, done) => { const s = S.root(el, 500, 170); cubes(s, [[2, 2], [1, 1]], 250, 158, 38); let f = false; const st = reglage('Volume :', { min: 0, max: 20, val: 0, pas: [1], fmt: (v) => `${v} cm³`, onChange: (v) => { if (v === 6 && !f) { f = true; setTimeout(() => st.bloque(true), 0); done(); } } }); el.append(st.el); } }],
    enigmes: {
      vues: { title: 'Les trois vues', consigne: '', build: (ctx) => buildVues(ctx, ctx.el, { onSolved: () => ctx.win('Le mur est reconstruit ! Chaque <b>vue</b> montre la pile la plus haute de chaque rangée.') }) },
      caches: { title: 'Les cubes cachés', consigne: '', build: (ctx) => buildCaches(ctx, ctx.el, { onSolved: () => ctx.win('Compte exact ! Le <b>volume</b> compte aussi les cubes cachés.') }) },
      escalier: { title: 'L\'escalier qui grandit', consigne: '', build: (ctx) => buildEscalier(ctx, ctx.el, { onSolved: () => ctx.win('L\'escalier atteint la porte ! On trouve la <b>règle</b>, et on saute les étapes.') }) } },
    gardien: { title: 'La Porte aux six serrures', consigne: '', build: buildPorte },
    tool: { id: 'couronne', name: 'Couronne du cartographe', icon: '<svg viewBox="0 0 30 30"><path d="M4,24 L3,9 L10,15 L15,5 L20,15 L27,9 L26,24 z" fill="#ffd43b" stroke="#a87b1c" stroke-width="2.4" stroke-linejoin="round"/><circle cx="15" cy="19" r="2.6" fill="#c92a2a"/></svg>' },
    fin,
  });
  Object.defineProperty(Atlas.REG.chateau, 'npcs', { configurable: true, get: () => (fini() ? BASE.concat(invites()) : BASE) }); // la fête : un habitant de chaque région

  /* ---------- La fin du jeu */
  async function fin(monde) {
    const P = Atlas.profile(), n = Atlas.OUTFITS.findIndex((o) => o.secret);
    if (n > 0 && !P.outfits.includes(n)) P.outfits.push(n); if (n > 0) P.outfit = n; Atlas.save(); if (monde.setHeroLook) monde.setHeroLook();
    await new Promise((ok) => {
      const pan = UI.panel('📖 L\'Atlas est complet !', { onClose: ok }), g = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px;margin:10px 0' });
      Atlas.PARCOURS.forEach((id, i) => { const c = h('div', { style: 'background:#fdf3dc;border:2px solid #b98a4a;border-radius:8px;padding:8px 4px;text-align:center;font-weight:700;font-size:14px;opacity:0;transform:rotate(-12deg) scale(.6);transition:all .5s' }, h('div', { style: 'font-size:22px' }, String(i + 1)), Atlas.META[id][1]); g.append(c); setTimeout(() => { c.style.opacity = 1; c.style.transform = 'none'; }, 250 + i * 130); });
      pan.body.append(h('p', { class: 'consigne', html: 'Les <b>18 pages</b> sont réunies. Dans tout le royaume, les ponts tiennent, les recettes réussissent et les trains arrivent à l\'heure.' }), g, h('div', { class: 'puz-tools' }, h('button', { class: 'btn btn-go', onclick: () => pan.close() }, 'La fête commence ! ▶')));
    });
    UI.confetti();
    await UI.say([{ who: 'pi', text: `Bravo, <b>${Atlas.escape(P.name)}</b> ! Tu n'es plus apprenti : te voilà <b>cartographe du royaume</b>.` }, { who: 'pi', text: 'Tu reçois la <b>tenue du Cartographe</b>. Elle ne s\'achète nulle part !' }, { who: 'pi', text: 'Et regarde qui est venu te dire merci… La <b>pierre du Défi</b> s\'est réveillée aussi, dans la cour.' }]);
    monde.loadRegion('chateau', { x: 13, y: 11 });
  }
  /* ---------- Le mode Défi : 5 épreuves au hasard dans tout le royaume */
  async function defi(A) {
    const P = Atlas.profile(); if (!fini()) return UI.say([{ who: 'pi', text: 'Une grande pierre endormie… Elle se réveillera quand l\'Atlas sera complet.' }]);
    const k = await UI.choose(`<b>La pierre du Défi</b><br>5 épreuves au hasard, dans 5 régions différentes.${P.defis ? `<br>Défis réussis : ${P.defis}` : ''}`, ['Relever le défi !', 'Plus tard']); if (k !== 0) return;
    const L = Atlas.rng(Atlas.newSeed()).shuffle(Atlas.PARCOURS.filter((id) => Atlas.REG[id] && Atlas.hasPage(id))).slice(0, 5);
    for (let i = 0; i < L.length; i++) { const c = Object.keys(Atlas.REG[L[i]].enigmes), e = c[Math.floor(Math.random() * c.length)]; UI.toast(`Défi ${i + 1} / ${L.length} : ${Atlas.META[L[i]][1]}`, 'good'); if (!(await Atlas.playEnigme(L[i], e))) return UI.say([{ who: 'pi', text: `Défi arrêté après ${i} épreuve${pl(i)}. Tu peux recommencer quand tu veux !` }]); }
    P.defis = (P.defis || 0) + 1; A.coins(10); Atlas.save(); UI.confetti(); return UI.say([{ who: 'pi', text: `Défi réussi ! Tu gagnes 10 pièces. Total : <b>${P.defis} défi${pl(P.defis)}</b>.` }]);
  }
})();

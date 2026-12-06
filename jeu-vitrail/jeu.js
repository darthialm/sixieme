/* =========================================================
   LE VITRAIL · sixième — jeu du chapitre « Les angles » (trouver des angles de proche en proche)
   Un vitrail de cathédrale : des demi-droites de même origine O découpent la rosace en vitres (les angles).
   Quelques vitres sont allumées (leur mesure est donnée), les autres sont éteintes (« ? »).
   Pour allumer une vitre : la toucher, choisir la PROPRIÉTÉ qui donne sa mesure, taper la mesure.
   Propriétés : opposés par le sommet · angle plat (180°) · angle droit (90°) · bissectrice · angles adjacents.
   La propriété doit permettre de trouver CETTE vitre maintenant, avec les vitres déjà allumées.
   Indice en 3 marches (💡) : les vitres à regarder brillent et la propriété est montrée ; puis le calcul avec « ? » ;
   puis la solution. Les explications parlent avec la figure et des nombres, sans notation ; la rédaction avec les
   notations reste disponible dans « Ma rédaction ». Après 2 erreurs sur une vitre, l'indice s'ouvre tout seul.
   À partir de l'étape 4, chaque propriété ne sert qu'un nombre de fois limité : il faut prévoir l'ordre.
   La couronne de lobes autour de la rosace s'allume au fur et à mesure.
   Duel (tour par tour, moteur commun) : même rosace ; chacun son tour allume une vitre (mesure juste ET bonne
   propriété) et gagne ses degrés. Le plus de degrés gagne.
   Adresse avec ?tout : toutes les étapes sont ouvertes (pour le professeur). ?partie=A|B : onglet ouvert au départ.
   Le même fichier sert aux deux sites : <body data-niveau="6"> ou "5" (5e = rappel : tout est ouvert d'emblée,
   l'onglet des triangles d'abord, progression dans u5e-vitrail).
   ========================================================= */
(function () {
  'use strict';
  const { U } = window.Moteur;
  const { rand, pick, shuffle } = U;
  const app = document.getElementById('app');
  const N5 = document.body.dataset.niveau === '5', NIV = N5 ? 'cinquième' : 'sixième';
  const S = U.store(N5 ? 'u5e-vitrail' : 'u6e-vitrail');
  S.d.stars = S.d.stars || {};
  const ALL_OPEN = N5 || /[?&]tout\b/.test(location.search);
  const Snd = window.Moteur.makeSound(() => !!S.d.mute);
  Snd.glass = function () { [1568, 2093, 2637].forEach((f, i) => this.tone(f, 0.25, 'sine', 0.04, 0, i * 0.05)); };
  Snd.crack = function () { this.noise(0.18, 0.25, 3000); this.tone(140, 0.2, 'sawtooth', 0.04, 80); };
  const muteBtn = document.getElementById('mute');
  const syncMute = () => { muteBtn.textContent = S.d.mute ? '🔇' : '🔊'; };
  muteBtn.addEventListener('click', () => { S.d.mute = !S.d.mute; S.save(); syncMute(); Snd.init(); });
  syncMute();

  /* =========================================================
     La figure (même construction que l'ancien « Angles en chaîne »)
     F = { dirs, L, cases: [{ i, j, v }], cons, comp, bisec, rights, given: Set }
     Contraintes : opp (a = b) · bis (a = b) · plat (somme = 180) · droit (somme = 90) · adj (somme = v)
     ========================================================= */
  const norm = (a) => ((a % 360) + 360) % 360;
  const ccw = (a, b) => norm(b - a);
  const LET = 'ABCDEFGHJKLMNPRSTUVZ';
  function buildFigure(o) {
    for (let tries = 0; tries < 400; tries++) {
      const dirs = new Set(), pairs = [], rights = [], bisec = [];
      const a = rand(0, 179);
      const add = (d) => { d = norm(Math.round(d)); for (const x of dirs) { const g = Math.min(ccw(x, d), ccw(d, x)); if (g < 16) return null; } dirs.add(d); return d; };
      add(a); add(a + 180); pairs.push([norm(a), norm(a + 180)]);
      if (o.lines >= 2) { const b = a + pick([1, -1]) * rand(35, 75); if (add(b) !== null && add(b + 180) !== null) pairs.push([norm(b), norm(b + 180)]); else continue; }
      if (o.perp) { const up = Math.random() < 0.5, p = norm(a + (up ? 90 : -90)); if (add(p) === null) continue; rights.push(up ? [norm(a), p] : [p, norm(a)]); }
      for (let k = 0; k < (o.extra || 0); k++) add(a + rand(10, 350));
      let D = [...dirs].sort((x, y) => x - y);
      if (o.bis) {
        const cand = D.map((d, i) => ({ d, e: D[(i + 1) % D.length] })).filter(({ d, e }) => ccw(d, e) >= 44 && ccw(d, e) <= 150 && ccw(d, e) % 2 === 0);
        if (!cand.length) continue;
        const c = pick(cand), m = norm(c.d + ccw(c.d, c.e) / 2);
        dirs.add(m); bisec.push({ u: c.d, b: m, w: c.e });
        D = [...dirs].sort((x, y) => x - y);
      }
      if (D.length > (o.maxRays || 8) || D.length < 3) continue;
      const n = D.length, cases = D.map((d, i) => ({ i, j: (i + 1) % n, v: ccw(d, D[(i + 1) % n]) }));
      if (cases.some((c) => c.v >= 180 || c.v < 14)) continue;
      const idx = (d) => D.indexOf(norm(d));
      const span = (from, to) => { const out = []; let i = idx(from); while (D[i] !== norm(to)) { out.push(i); i = (i + 1) % n; } return out; };
      const cons = [];
      pairs.forEach(([p, q]) => { cons.push({ t: 'plat', set: span(p, q), from: idx(p), to: idx(q) }); cons.push({ t: 'plat', set: span(q, p), from: idx(q), to: idx(p) }); });
      rights.forEach(([p, q]) => cons.push({ t: 'droit', set: span(p, q), from: idx(p), to: idx(q) }));
      cases.forEach((c, i) => { const op = D.indexOf(norm(D[c.i] + 180)), oq = D.indexOf(norm(D[c.j] + 180)); if (op >= 0 && oq >= 0 && (op + 1) % n === oq && i < op) cons.push({ t: 'opp', a: i, b: op }); });
      bisec.forEach(({ u, b, w }) => cons.push({ t: 'bis', a: idx(u), b: idx(b), ray: idx(b), from: idx(u), to: idx(w) }));
      const comp = [];
      for (let k = 0; k < (o.comp || 0); k++) {
        const s = rand(0, n - 1), set = [s, (s + 1) % n], v = set.reduce((t, i) => t + cases[i].v, 0);
        if (v >= 180 || comp.some((c) => c.set.some((x) => set.includes(x)))) continue;
        comp.push({ set, v, from: s, to: (s + 2) % n });
        cons.push({ t: 'adj', set, v, from: s, to: (s + 2) % n });
      }
      if (!cons.some((c) => c.t === 'opp' || c.t === 'bis' || c.t === 'droit' || c.t === 'adj') && !o.lines) continue;
      const F = { dirs: D, L: shuffle([...LET]).slice(0, n), cases, cons, comp, bisec, rights: rights.map(([p, q]) => [idx(p), idx(q)]) };
      if (!chooseGivens(F, o)) continue;
      return F;
    }
    return null;
  }
  function deducible(c, known) {
    if (c.t === 'opp' || c.t === 'bis') { if (known.has(c.a) && !known.has(c.b)) return [c.b]; if (known.has(c.b) && !known.has(c.a)) return [c.a]; return []; }
    if (c.t === 'equi') return c.set.filter((i) => !known.has(i));
    if (c.t === 'iso') {
      if (known.has(c.a) && !known.has(c.b)) return [c.b]; if (known.has(c.b) && !known.has(c.a)) return [c.a];
      if (c.apex !== null && known.has(c.apex) && !known.has(c.a) && !known.has(c.b)) return [c.a, c.b];
      if (c.apex !== null && !known.has(c.apex) && known.has(c.a)) return [c.apex];
      return [];
    }
    const un = c.set.filter((i) => !known.has(i));
    return un.length === 1 ? un : [];
  }
  function closure(F, start) {
    const known = new Set(start);
    let grew = true;
    while (grew) { grew = false; for (const c of F.cons) for (const i of deducible(c, known)) { known.add(i); grew = true; } }
    return known;
  }
  function chooseGivens(F, o) {
    const n = F.cases.length, all = [...Array(n).keys()];
    const fixed = F.fixed || new Set();
    let given = new Set(fixed);
    for (const i of shuffle([...all])) { if (closure(F, given).size === n) break; if (!closure(F, given).has(i)) given.add(i); }
    if (closure(F, given).size !== n) return false;
    for (const i of shuffle([...given])) { if (fixed.has(i)) continue; const g2 = new Set(given); g2.delete(i); if (closure(F, g2).size === n) given = g2; }
    let known = new Set(given), steps = 0;
    while (known.size < n) { const nx = new Set(known); for (const c of F.cons) for (const i of deducible(c, known)) nx.add(i); known = nx; steps++; }
    if (n - given.size < (o.minFind || 3) || steps < (o.minSteps || 1)) return false;
    F.given = given; F.steps = steps;
    return true;
  }
  const usable = (F, t, i, known) => F.cons.find((c) => c.t === t && deducible(c, known).includes(i)) || null;
  /** un chemin de solution au hasard → le nombre d'outils de chaque sorte qu'il utilise */
  function toolKit(F) {
    const known = new Set(F.given), kit = {};
    while (known.size < F.cases.length) {
      const opts = [];
      F.cons.forEach((c) => deducible(c, known).forEach((i) => opts.push({ c, i })));
      const o = pick(opts); kit[o.c.t] = (kit[o.c.t] || 0) + 1; known.add(o.i);
    }
    return kit;
  }
  /** avec ces outils restants, peut-on encore tout allumer ? (recherche complète, figures petites) */
  function canFinish(F, known, kit, memo = new Map()) {
    if (known.size === F.cases.length) return true;
    const key = [...known].sort((a, b) => a - b).join() + '|' + TOOLS.map((t) => kit[t.id] || 0).join();
    if (memo.has(key)) return memo.get(key);
    let ok = false;
    for (const c of F.cons) {
      if (!(kit[c.t] > 0)) continue;
      for (const i of deducible(c, known)) {
        const k2 = new Set(known); k2.add(i);
        if (canFinish(F, k2, { ...kit, [c.t]: kit[c.t] - 1 }, memo)) { ok = true; break; }
      }
      if (ok) break;
    }
    memo.set(key, ok);
    return ok;
  }

  /* ---------- Les propriétés ---------- */
  const ICON = {
    opp: '<path d="M6 11 L34 29 M6 29 L34 11" class="il"/><path d="M20 20 L9.3 13.1 A12.7 12.7 0 0 0 9.3 26.9 Z" class="ia"/><path d="M20 20 L30.7 26.9 A12.7 12.7 0 0 0 30.7 13.1 Z" class="ia"/>',
    plat: '<path d="M3 28 L37 28 M20 28 L30 9" class="il"/><path d="M8 28 A12 12 0 0 1 32 28" class="ic"/><circle cx="20" cy="28" r="2.2" class="id"/>',
    droit: '<path d="M8 33 L36 33 M8 33 L8 5 M8 33 L28 12" class="il"/><path d="M8 25 L16 25 L16 33" class="ic"/>',
    bis: '<path d="M5 33 L37 33 M5 33 L25 6" class="il"/><path d="M5 33 L37 17" class="il ib"/><path d="M25 27 L26 31 M27 26 L28 30 M20 18 L23 20 M21 16 L24 18" class="ic"/>',
    tri: '<path d="M5 32 L35 32 L15 7 Z" class="il"/><path d="M5 32 L12 32 A7 7 0 0 0 7.6 25.5 Z" fill="#d64545"/><path d="M35 32 L30.6 26.5 A7 7 0 0 0 28 32 Z" fill="#3b6fd8"/><path d="M15 7 L12.4 13.5 A7 7 0 0 0 19.4 12.5 Z" fill="#2f9e5b"/>',
    rect: '<path d="M6 33 L36 33 L6 8 Z" class="il"/><path d="M6 26 L13 26 L13 33" class="ic"/>',
    equi: '<path d="M5 33 L35 33 L20 7 Z" class="il"/><path d="M20 30 L20 36 M9.9 18.5 L15.1 21.5 M30.1 18.5 L24.9 21.5" class="ic"/>',
    iso: '<path d="M8 33 L32 33 L20 5 Z" class="il"/><path d="M11.2 17.8 L16.8 20.2 M28.8 17.8 L23.2 20.2" class="ic"/><path d="M14 33 A6 6 0 0 0 10.4 27.5 M29.6 27.5 A6 6 0 0 0 26 33" class="ic ic2"/>',
    adj: '<path d="M5 33 L37 33 M5 33 L35 19 M5 33 L20 6" class="il"/><path d="M19 33 A14 14 0 0 0 17.7 27" class="ic"/><path d="M17.7 27 A14 14 0 0 0 12.5 21.2" class="ic ic2"/><path d="M31 33 A26 26 0 0 0 18 10.5" class="ic ic3"/>',
  };
  const TOOLS = [
    { id: 'opp', nom: 'Opposés par le sommet', sub: 'même mesure' },
    { id: 'plat', nom: 'Angle plat', sub: '180°' },
    { id: 'droit', nom: 'Angle droit', sub: '90°' },
    { id: 'bis', nom: 'Bissectrice', sub: '2 moitiés égales' },
    { id: 'adj', nom: 'Angles adjacents', sub: 'ils s’ajoutent' },
    { id: 'tri', nom: 'Somme des angles du triangle', sub: '180°' },
    { id: 'rect', nom: 'Triangle rectangle', sub: 'les 2 autres : 90°' },
    { id: 'equi', nom: 'Triangle équilatéral', sub: '3 angles de 60°' },
    { id: 'iso', nom: 'Triangle isocèle', sub: 'angles à la base égaux' },
  ];
  const icon = (id) => `<svg viewBox="0 0 40 40" class="tic" aria-hidden="true">${ICON[id]}</svg>`;
  const ang = (s) => `<span class="m-ang">${s}</span>`;
  const caseName = (F, i) => (F.kind === 'tri' ? F.cases[i].nm : F.L[F.cases[i].i] + 'O' + F.L[F.cases[i].j]);
  const rayName = (F, r) => `[O${F.L[r]})`;
  const angleFromTo = (F, from, to) => F.L[from] + 'O' + F.L[to];
  /** la rédaction, avec les notations (pour le cahier) */
  function sentence(F, c, i) {
    if (F.kind === 'tri') { const r = triSentence(F, c, i); if (r) return r; }
    const v = F.cases[i].v, nm = ang(caseName(F, i));
    if (c.t === 'opp' || c.t === 'bis') {
      const o = c.a === i ? c.b : c.a;
      return c.t === 'opp' ? `${nm} et ${ang(caseName(F, o))} sont opposés par le sommet, donc ${nm} = ${ang(caseName(F, o))} = ${v}°.`
        : `${rayName(F, c.ray)} est la bissectrice de ${ang(angleFromTo(F, c.from, c.to))}, donc ${nm} = ${ang(caseName(F, o))} = ${v}°.`;
    }
    const others = c.set.filter((x) => x !== i), tot = c.t === 'plat' ? 180 : c.t === 'droit' ? 90 : c.v;
    const head = c.t === 'plat' ? `${F.L[c.from]}, O et ${F.L[c.to]} sont alignés, donc ${ang(angleFromTo(F, c.from, c.to))} = 180°.`
      : c.t === 'droit' ? `${ang(angleFromTo(F, c.from, c.to))} est un angle droit.` : `${ang(angleFromTo(F, c.from, c.to))} = ${c.v}°.`;
    return `${head} ${nm} = ${tot}° − ${others.map((x) => F.cases[x].v + '°').join(' − ')} = ${v}°.`;
  }
  const consCells = (c) => (c.t === 'opp' || c.t === 'bis' ? [c.a, c.b] : c.t === 'iso' ? [c.a, c.b, c.apex].filter((x) => x !== null) : c.t === 'rect' ? [...c.set, c.right] : c.set);
  /** rédaction des propriétés des triangles (partie B) */
  function triSentence(F, c, i) {
    const v = F.cases[i].v, nm = ang(caseName(F, i)), V = (x) => F.cases[x].v + '°', L = F.L;
    const tn = c.tri !== undefined ? F.tris[c.tri].nm : c.big ? c.big.map((p) => L[p]).join('') : '';
    if (c.t === 'tri') { const o = c.set.filter((x) => x !== i); return `Dans le triangle ${tn}, la somme des angles est 180°, donc ${nm} = 180° − ${o.map(V).join(' − ')} = ${v}°.`; }
    if (c.t === 'rect') { const o = c.set.find((x) => x !== i); return `Le triangle ${tn} est rectangle en ${L[F.cases[c.right].at]}, donc ses deux angles aigus font 90° ensemble : ${nm} = 90° − ${V(o)} = ${v}°.`; }
    if (c.t === 'equi') return `Le triangle ${tn} est équilatéral, donc ses trois angles mesurent 60° : ${nm} = 60°.`;
    if (c.t === 'iso') {
      const top = c.apex !== null ? L[F.cases[c.apex].at] : L[c.big[2]], head = `Le triangle ${tn} est isocèle en ${top}`;
      if (i === c.apex) return `${head} : ses angles à la base mesurent ${V(c.a)} chacun, donc ${nm} = 180° − ${V(c.a)} − ${V(c.a)} = ${v}°.`;
      if (isoApexCase(F, c, i)) return isoFromApex(F, c, i);
      const o = i === c.a ? c.b : c.a;
      return `${head}, donc ses angles à la base sont égaux : ${nm} = ${ang(caseName(F, o))} = ${v}°.`;
    }
    if (c.t === 'plat') { const o = c.set.filter((x) => x !== i); return `${L[c.p]}, ${L[c.at]} et ${L[c.q]} sont alignés, donc ${ang(L[c.p] + L[c.at] + L[c.q])} = 180° : ${nm} = 180° − ${o.map(V).join(' − ')} = ${v}°.`; }
    return '';
  }
  /** iso : on trouve un angle à la base à partir du sommet (l'autre angle à la base n'est pas encore connu) ; F.known = vitres connues avant ce coup */
  const isoApexCase = (F, c, i) => c.apex !== null && i !== c.apex && !!F.known && !F.known.has(i === c.a ? c.b : c.a);
  /** rédaction « iso » quand on part du sommet : (180 − sommet) ÷ 2 */
  const isoFromApex = (F, c, i) => `Le triangle ${F.tris[c.tri].nm} est isocèle en ${F.L[F.cases[c.apex].at]} : ses deux angles à la base sont égaux et font 180° − ${F.cases[c.apex].v}° = ${180 - F.cases[c.apex].v}° ensemble, donc ${ang(caseName(F, i))} = ${180 - F.cases[c.apex].v}° ÷ 2 = ${F.cases[i].v}°.`;
  /** l'explication SANS notation : on montre les vitres en surbrillance sur la figure et on parle avec des nombres.
      hide = true : le calcul avec « ? » (indice), sinon avec la réponse. */
  function plain(F, c, i, hide) {
    const v = F.cases[i].v, res = hide ? '<b class="qm">?</b>' : `<b>${v}°</b>`;
    const q = hide ? '<b class="qm">?</b>' : `<b>${v}</b>`, V = (x) => F.cases[x].v;
    if (c.t === 'tri') { const o = c.set.filter((x) => x !== i); return `Les <b>trois coins</b> d’un triangle, mis bout à bout, forment un <b>angle plat : 180°</b> (regarde-les glisser sur le plomb droit).<span class="calc">180 − ${o.map(V).join(' − ')} = ${q}</span>`; }
    if (c.t === 'rect') { const o = c.set.find((x) => x !== i); return `Le petit carré : ce triangle est <b>rectangle</b>. Ses deux autres coins font <b>90°</b> à eux deux.<span class="calc">90 − ${V(o)} = ${q}</span>`; }
    if (c.t === 'equi') return `Les trois côtés portent le même codage : triangle <b>équilatéral</b>. Ses trois angles mesurent <b>60°</b>. Donc ${res}`;
    if (c.t === 'iso') {
      const o = i === c.a ? c.b : c.a;
      if (i === c.apex) return `Deux côtés codés égaux : triangle <b>isocèle</b>. Ses deux angles à la base sont égaux (${V(c.a)}° chacun), et les trois font 180°.<span class="calc">180 − ${V(c.a)} − ${V(c.a)} = ${q}</span>`;
      return `Deux côtés codés égaux : triangle <b>isocèle</b>. Ses deux <b>angles à la base</b> sont égaux.` + (isoApexCase(F, c, i) ? ` Avec le sommet, les trois font 180°.<span class="calc">(180 − ${V(c.apex)}) ÷ 2 = ${q}</span>` : ` L’autre mesure ${V(o)}°. Donc ${res}`);
    }
    if (c.t === 'opp') { const o = c.a === i ? c.b : c.a; return `Les deux vitres qui brillent sont <b>opposées par le sommet</b> (elles se font face, en pointe). Elles ont <b>la même mesure</b> : ${F.cases[o].v}°. Donc ${res}`; }
    if (c.t === 'bis') { const o = c.a === i ? c.b : c.a; return `La demi-droite en pointillés est une <b>bissectrice</b> : elle coupe l’angle en <b>deux vitres égales</b>. L’autre moitié mesure ${F.cases[o].v}°. Donc ${res}`; }
    const others = c.set.filter((x) => x !== i), tot = c.t === 'plat' ? 180 : c.t === 'droit' ? 90 : c.v;
    const why = c.t === 'plat' ? `Les vitres qui brillent sont collées le long d’une <b>droite</b> : ensemble, elles font un <b>angle plat, 180°</b>.`
      : c.t === 'droit' ? `Le petit carré veut dire <b>angle droit</b> : les vitres qui brillent font <b>90°</b> ensemble.`
        : `Le grand arc doré mesure <b>${c.v}°</b> : les vitres qui brillent font ${c.v}° ensemble.`;
    return `${why}<span class="calc">${tot} − ${others.map((x) => F.cases[x].v).join(' − ')} = ${hide ? '<b class="qm">?</b>' : `<b>${v}</b>`}</span>`;
  }

  /* ---------- Dessin du vitrail ---------- */
  const W = 400, O = { x: 200, y: 200 }, R = 150, RL = 172;
  const P = (a, L) => ({ x: O.x + L * Math.cos((a * Math.PI) / 180), y: O.y - L * Math.sin((a * Math.PI) / 180) });
  const f = (n) => n.toFixed(1);
  function wedge(a1, v, r, cls, attrs = '') {
    const p = P(a1, r), q = P(a1 + v, r);
    return `<path d="M${O.x} ${O.y} L${f(p.x)} ${f(p.y)} A${r} ${r} 0 ${v > 180 ? 1 : 0} 0 ${f(q.x)} ${f(q.y)} Z" class="${cls}" ${attrs}/>`;
  }
  /** un morceau de vitre : entre les rayons r1 et r2 */
  function piece(a1, v, r1, r2, cls) {
    if (!r1) return wedge(a1, v, r2, cls);
    const big = v > 180 ? 1 : 0, a = P(a1, r1), b = P(a1, r2), c = P(a1 + v, r2), d = P(a1 + v, r1);
    return `<path d="M${f(a.x)} ${f(a.y)} L${f(b.x)} ${f(b.y)} A${r2} ${r2} 0 ${big} 0 ${f(c.x)} ${f(c.y)} L${f(d.x)} ${f(d.y)} A${r1} ${r1} 0 ${big} 1 ${f(a.x)} ${f(a.y)} Z" class="${cls}"/>`;
  }
  const JEWELS = ['j1', 'j2', 'j3', 'j4', 'j5', 'j6'];
  const DEFS = `<defs>
    <filter id="glass" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0 0 0 -0.38" result="w"/><feComposite in="w" in2="SourceGraphic" operator="in" result="wi"/>
      <feBlend in="SourceGraphic" in2="wi" mode="screen"/></filter>
    <radialGradient id="shine" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="stoneG" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#5a4838"/><stop offset="1" stop-color="#2c2118"/></radialGradient></defs>`;
  /** st = { lit: Map(i → couleur), sel, flash: [cases], hint: [cases], bad, finger, point } ; progrès = vitres allumées */
  function roseSVG(F, st) {
    const D = F.dirs, n = F.cases.length, lit = st.lit || new Map();
    const done = F.given.size + lit.size, frac = done / n;
    let h = `<svg viewBox="0 0 ${W} ${W}" class="rose" role="img" aria-label="Vitrail : demi-droites de même origine O">${DEFS}
      <rect x="2" y="2" width="${W - 4}" height="${W - 4}" rx="10" class="frame"/>`;
    // écoinçons sculptés
    [[34, 34], [W - 34, 34], [34, W - 34], [W - 34, W - 34]].forEach(([x, y]) => { h += `<circle cx="${x}" cy="${y}" r="20" class="spand"/><circle cx="${x}" cy="${y}" r="9" class="spand2${frac >= 1 ? ' on' : ''}"/>`; });
    h += `<circle cx="${O.x}" cy="${O.y}" r="${RL + 22}" fill="url(#stoneG)" class="ring"/>`;
    // couronne de lobes : ils s'allument avec le progrès
    const NL = 16;
    for (let k = 0; k < NL; k++) { const a = (k * 360) / NL + 11.25, C = P(a, RL); h += `<circle cx="${f(C.x)}" cy="${f(C.y)}" r="13" class="lobe ${k / NL < frac ? JEWELS[k % 6] : 'off'}"/>`; }
    // les vitres, en trois morceaux chacune
    let lum = '', dark = '';
    F.cases.forEach((c, i) => {
      const g = F.given.has(i), L = lit.get(i), a1 = D[c.i];
      const base = g ? 'g' : L ? `lit ${L}` : `u${st.sel === i ? ' sel' : ''}${st.bad === i ? ' bad' : ''}`;
      const g0 = `<g class="pane ${base}${st.fresh === i ? ' fresh' : ''}${st.flash && st.flash.includes(i) ? ' flash' : ''}">${piece(a1, c.v, 0, R * 0.36, 'pc p0')}${piece(a1, c.v, R * 0.36, R * 0.8, 'pc p1')}${piece(a1, c.v, R * 0.8, R, 'pc p2')}</g>`;
      if (g || L) lum += g0; else dark += g0;
    });
    h += `${dark}<g filter="url(#glass)">${lum}</g><circle cx="${O.x}" cy="${O.y}" r="${R}" fill="url(#shine)" pointer-events="none"/>`;
    // les plombs : cercles et demi-droites
    h += `<circle cx="${O.x}" cy="${O.y}" r="${R * 0.36}" class="leadc"/><circle cx="${O.x}" cy="${O.y}" r="${R * 0.8}" class="leadc"/><circle cx="${O.x}" cy="${O.y}" r="${R}" class="leadc big"/>`;
    D.forEach((d) => { const E = P(d, R); h += `<line x1="${O.x}" y1="${O.y}" x2="${f(E.x)}" y2="${f(E.y)}" class="lead"/>`; });
    F.bisec.forEach(({ b }) => { const E = P(b, R - 2); h += `<line x1="${O.x}" y1="${O.y}" x2="${f(E.x)}" y2="${f(E.y)}" class="bisl"/>`; });
    // surbrillance (indice / correction)
    (st.hint || []).forEach((i) => { const c = F.cases[i]; h += wedge(D[c.i], c.v, R - 3, 'hl'); });
    // codages
    F.rights.forEach(([p]) => { const a = D[p], s = 19, A = P(a, s), B = P(a + 90, s), Cc = { x: A.x + B.x - O.x, y: A.y + B.y - O.y }; h += `<path d="M${f(A.x)} ${f(A.y)} L${f(Cc.x)} ${f(Cc.y)} L${f(B.x)} ${f(B.y)}" class="code"/>`; });
    F.comp.forEach((c) => {
      const a1 = D[c.from], v = ccw(a1, D[c.to]), r = R * 0.9, p = P(a1, r), q = P(a1 + v, r);
      let m = a1 + v / 2; if (D.some((d) => Math.min(ccw(d, m), ccw(m, d)) < 8)) m += Math.min(10, v / 4);
      const T = P(m, R * 0.9);
      h += `<path d="M${f(p.x)} ${f(p.y)} A${r} ${r} 0 0 0 ${f(q.x)} ${f(q.y)}" class="carc"/><g class="medal"><circle cx="${f(T.x)}" cy="${f(T.y)}" r="17"/><text x="${f(T.x)}" y="${f(T.y + 1)}" text-anchor="middle" dominant-baseline="central">${c.v}°</text></g>`;
    });
    // médaillon central
    h += `<circle cx="${O.x}" cy="${O.y}" r="15" class="boss"/>${Array.from({ length: 6 }, (_, k) => { const C = P(k * 60, 8); return `<circle cx="${f(C.x)}" cy="${f(C.y)}" r="3.4" class="petal"/>`; }).join('')}<circle cx="${O.x}" cy="${O.y}" r="3" class="bossc"/>`;
    // mesures
    F.cases.forEach((c, i) => {
      const g = F.given.has(i), L = lit.has(i), M = P(D[c.i] + c.v / 2, c.v < 30 ? R * 0.66 : R * 0.58);
      h += `<text x="${f(M.x)}" y="${f(M.y)}" class="val${g ? ' gv' : L ? '' : ' q'}" text-anchor="middle" dominant-baseline="central" pointer-events="none">${g || L ? c.v + '°' : '?'}</text>`;
    });
    D.forEach((d, i) => { const T = P(d, R + 9); h += `<text x="${f(T.x)}" y="${f(T.y)}" class="lbl" text-anchor="middle" dominant-baseline="central">${F.L[i]}</text>`; });
    // zones à toucher (au-dessus de tout)
    F.cases.forEach((c, i) => { if (!F.given.has(i) && !lit.has(i)) h += wedge(D[c.i], c.v, R, 'hit', `data-i="${i}"`); });
    const fg = st.finger ?? st.point;
    if (fg !== undefined && fg !== null) { const c = F.cases[fg], M = P(D[c.i] + c.v / 2, R * 0.6); h += `<text x="${f(M.x + 8)}" y="${f(M.y + 30)}" class="finger" text-anchor="middle" pointer-events="none">👆</text>`; }
    return h + '</svg>';
  }

  /* =========================================================
     VITRAIL A1 · L'OCULUS — rose de cathédrale (version 2 du dessin)
     UNE seule rose ornementale (fleur centrale, palmettes, rinceaux, pâquerettes, perles), qui ne dépend pas de la
     figure. Les demi-droites (plombs maîtres, épais) la découpent en vitres. Une vitre éteinte montre sa part du
     dessin en GRISAILLE ; une vitre trouvée montre la même part en couleur. Tout l'ornement est courbe : rien ne
     peut être pris pour une demi-droite, et rien ne dépend de la mesure des angles.
     La couronne de pierre porte 16 petits quadrilobes qui s'allument avec le progrès.
     ========================================================= */
  const hex = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((x, k) => Math.round(x + (B[k] - x) * t).toString(16).padStart(2, '0')).join(''); };
  function seeded(s) { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // verres : [fond, médaillons, cœurs]
  const OC_PAL = [
    ['#1b3a94', '#b3162d', '#f0c040'], ['#9c1229', '#1f4fb4', '#f0c040'], ['#172f6b', '#1c7f4b', '#e8b530'],
    ['#5b1f7d', '#b3162d', '#f0c040'], ['#165c3c', '#b3162d', '#f0c040'], ['#7f1024', '#2a63c0', '#f3d46c'],
  ];
  const LEADC = '#16100b';
  const qf = (cx, cy, o, r) => { const t = (o + Math.sqrt(2 * r * r - o * o)) / 2, p = (x, y) => `${f(cx + x)} ${f(cy + y)}`, A = `A${r} ${r} 0 0 1 `; return `M${p(t, -t)} ${A}${p(t, t)} ${A}${p(-t, t)} ${A}${p(-t, -t)} ${A}${p(t, -t)} Z`; };
  const wedgeD = (a1, v, r) => { const p = P(a1, r), q = P(a1 + v, r); return `M${O.x} ${O.y} L${f(p.x)} ${f(p.y)} A${r} ${r} 0 ${v > 180 ? 1 : 0} 0 ${f(q.x)} ${f(q.y)} Z`; };
  /* ---- La rose ornementale : UN seul dessin pour toute la fenêtre (rinceaux, palmettes, fleurs, perles) ----
     Elle ne dépend pas de la figure : les demi-droites la découpent en vitres. Tout est courbe. */
  const INK = '#1a120c';
  const OC_ART = (() => {
    const X = 200, Y = 200, s = (k) => k.toFixed(1);
    const up = (r) => Y - r; // un motif est dessiné « vers le haut », puis tourné
    const leaf = (bx, by, len, ang, w, fill, vein) => { // feuille : base (bx,by), direction ang (degrés, 0 = vers le haut)
      const a = ang * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), nx = -dy, ny = dx;
      const tx = bx + dx * len, ty = by + dy * len, mx = bx + dx * len * 0.45, my = by + dy * len * 0.45;
      let p = `<path d="M${s(bx)} ${s(by)} Q${s(mx + nx * w)} ${s(my + ny * w)} ${s(tx)} ${s(ty)} Q${s(mx - nx * w)} ${s(my - ny * w)} ${s(bx)} ${s(by)} Z" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
      if (vein) p += `<path d="M${s(bx + dx * 3)} ${s(by + dy * 3)} Q${s(mx + nx * w * 0.25)} ${s(my + ny * w * 0.25)} ${s(tx - dx * 4)} ${s(ty - dy * 4)}" fill="none" stroke="${vein}" stroke-width=".8" opacity=".7"/>`;
      return p;
    };
    const spiral = (cx, cy, r0, turns, dir, a0) => { let d = ''; const N = 46; for (let j = 0; j <= N; j++) { const t = j / N, a = a0 + dir * t * turns * 2 * Math.PI, r = r0 * (1 - 0.86 * t); d += `${j ? ' L' : 'M'}${s(cx + r * Math.cos(a))} ${s(cy + r * Math.sin(a))}`; } return d; };
    const scroll = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f3efe2" stroke-width="3.8" stroke-linecap="round"/>`;
    const daisy = (cx, cy, r) => { let h = ''; for (let k = 0; k < 10; k++) { const a = k * 36; h += `<ellipse cx="${s(cx)}" cy="${s(cy - r * 0.55)}" rx="${s(r * 0.24)}" ry="${s(r * 0.5)}" transform="rotate(${a} ${s(cx)} ${s(cy)})" fill="#fbf8ee" stroke="${INK}" stroke-width=".9"/>`; } return h + `<circle cx="${s(cx)}" cy="${s(cy)}" r="${s(r * 0.36)}" fill="#e8b22e" stroke="${INK}" stroke-width="1"/><circle cx="${s(cx)}" cy="${s(cy)}" r="${s(r * 0.16)}" fill="#c0581c"/>`; };
    const rot = (deg, body) => `<g transform="rotate(${deg} ${X} ${Y})">${body}</g>`;
    let h = '';
    // fonds : bleu profond au cœur, résille claire autour, bordure bleue
    h += `<circle cx="${X}" cy="${Y}" r="150" fill="#1d3a8f"/><circle cx="${X}" cy="${Y}" r="132" fill="#e2ddcc"/><circle cx="${X}" cy="${Y}" r="132" fill="url(#ocNet)"/>`;
    h += `<circle cx="${X}" cy="${Y}" r="64" fill="#1f3f9a"/><circle cx="${X}" cy="${Y}" r="64" fill="url(#ocDamask)"/>`;
    // palmettes (8) : plumes bleues et blanches, feuilles vertes, bouton rouge
    const palm = (() => {
      const by = up(54); let p = '';
      p += leaf(X, up(60), 36, -62, 9, '#3f9a4a', '#173d1c') + leaf(X, up(60), 36, 62, 9, '#3f9a4a', '#173d1c');
      p += leaf(X, by, 40, -42, 8, '#2d5fc0', '#0e2560') + leaf(X, by, 40, 42, 8, '#2d5fc0', '#0e2560');
      p += leaf(X, by, 46, -21, 9, '#a9c6ee', '#2b4d8a') + leaf(X, by, 46, 21, 9, '#a9c6ee', '#2b4d8a');
      p += leaf(X, by, 52, 0, 10, '#eef3fb', '#5a6f96');
      p += `<path d="M${X} ${up(84)} q-4 -6 0 -12 q4 6 0 12 Z" fill="#e8b22e" stroke="${INK}" stroke-width="1"/>`;
      for (let k = 0; k < 5; k++) p += `<ellipse cx="${X}" cy="${up(58)}" rx="3.2" ry="7" transform="rotate(${-60 + k * 30} ${X} ${up(52)})" fill="#c8343f" stroke="${INK}" stroke-width=".9"/>`;
      return p + `<circle cx="${X}" cy="${up(52)}" r="3" fill="#e8b22e" stroke="${INK}" stroke-width=".8"/>`;
    })();
    // rinceaux (8) : deux volutes blanches sur une tige courbe, petites feuilles
    const rinc = (() => {
      let p = scroll(`M${X} ${up(66)} Q${X + 7} ${up(82)} ${X} ${up(98)}`);
      p += scroll(spiral(X + 12, up(100), 12, 1.25, 1, Math.PI)) + scroll(spiral(X - 12, up(100), 12, 1.25, -1, 0));
      p += leaf(X, up(76), 15, -55, 4.5, '#3f9a4a') + leaf(X, up(76), 15, 55, 4.5, '#3f9a4a');
      p += `<circle cx="${X + 12}" cy="${up(100)}" r="2.6" fill="#c8343f" stroke="${INK}" stroke-width=".8"/><circle cx="${X - 12}" cy="${up(100)}" r="2.6" fill="#c8343f" stroke="${INK}" stroke-width=".8"/>`;
      return p;
    })();
    for (let k = 0; k < 8; k++) h += rot(k * 45 + 22.5, rinc);
    for (let k = 0; k < 8; k++) h += rot(k * 45, palm);
    // couronne de pâquerettes et feuillages
    for (let k = 0; k < 8; k++) h += rot(k * 45, daisy(X, up(118), 10.5));
    for (let k = 0; k < 8; k++) h += rot(k * 45 + 22.5, leaf(X - 2, up(117), 13, -78, 4, '#3f9a4a', '#173d1c') + leaf(X + 2, up(117), 13, 78, 4, '#3f9a4a', '#173d1c') + `<circle cx="${X}" cy="${up(118)}" r="3.4" fill="#c8343f" stroke="${INK}" stroke-width=".9"/>`);
    // anneau perlé doré autour du cœur
    h += `<circle cx="${X}" cy="${Y}" r="64" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="${X}" cy="${Y}" r="64" fill="none" stroke="#e1b03a" stroke-width="8"/>`;
    for (let k = 0; k < 36; k++) { const a = k * 10 * Math.PI / 180; h += `<circle cx="${s(X + 64 * Math.cos(a))}" cy="${s(Y + 64 * Math.sin(a))}" r="2.1" fill="#b4461d"/>`; }
    // grande fleur du cœur : 12 pétales rouges, cœur doré
    for (let k = 0; k < 12; k++) h += rot(k * 30 + 15, `<path d="M${X} ${up(13)} C${X + 11} ${up(22)} ${X + 9} ${up(40)} ${X} ${up(48)} C${X - 9} ${up(40)} ${X - 11} ${up(22)} ${X} ${up(13)} Z" fill="#c8343f" stroke="${INK}" stroke-width="1.4"/><path d="M${X} ${up(18)} Q${X + 3} ${up(30)} ${X} ${up(42)}" fill="none" stroke="#f08a6a" stroke-width="1.2" opacity=".8"/>`);
    for (let k = 0; k < 12; k++) h += rot(k * 30, `<path d="M${X} ${up(11)} C${X + 6} ${up(16)} ${X + 5} ${up(27)} ${X} ${up(31)} C${X - 5} ${up(27)} ${X - 6} ${up(16)} ${X} ${up(11)} Z" fill="#e8b22e" stroke="${INK}" stroke-width="1.1"/>`);
    h += `<circle cx="${X}" cy="${Y}" r="13" fill="#2d5fc0" stroke="${INK}" stroke-width="1.4"/>`;
    // bordure : bande bleue, perles blanches, filet rouge
    h += `<circle cx="${X}" cy="${Y}" r="133" fill="none" stroke="#b52a33" stroke-width="3.5"/>`;
    for (let k = 0; k < 72; k++) { const a = (k * 5 + 2.5) * Math.PI / 180; h += `<circle cx="${s(X + 141.5 * Math.cos(a))}" cy="${s(Y + 141.5 * Math.sin(a))}" r="3.1" fill="#f6eed2" stroke="${INK}" stroke-width=".8"/>`; }
    return h;
  })();
  const OC_DEFS = `<defs>
    <filter id="ocNoise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.014" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="ocBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="ocStone" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 .62"/></filter>
    <linearGradient id="ocVouss" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#a08870"/><stop offset=".55" stop-color="#735e4a"/><stop offset="1" stop-color="#403327"/></linearGradient>
    <radialGradient id="ocChamf" cx="200" cy="200" r="168" gradientUnits="userSpaceOnUse"><stop offset=".88" stop-color="#140f0b"/><stop offset=".94" stop-color="#3b2f25"/><stop offset="1" stop-color="#7d6852"/></radialGradient>
    <radialGradient id="ocVign" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
    <radialGradient id="ocDull" cx="200" cy="200" r="150" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient>
    <linearGradient id="ocShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient>
    <clipPath id="ocGlass"><circle cx="200" cy="200" r="150"/></clipPath>
    <filter id="ocGris" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 .02  .3 .55 .15 0 .02  .28 .52 .14 0 0  0 0 0 1 0"/><feComponentTransfer><feFuncR type="gamma" amplitude=".86" exponent=".78" offset=".08"/><feFuncG type="gamma" amplitude=".86" exponent=".78" offset=".08"/><feFuncB type="gamma" amplitude=".84" exponent=".78" offset=".07"/></feComponentTransfer></filter>
    <pattern id="ocNet" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="3.1" fill="none" stroke="#5f584b" stroke-width=".55" opacity=".7"/><circle cx="0" cy="0" r="1" fill="#5f584b" opacity=".5"/><circle cx="7" cy="7" r="1" fill="#5f584b" opacity=".5"/></pattern>
    <pattern id="ocDamask" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M2 8 q3 -6 6 0 q3 6 6 0" fill="none" stroke="#0f2262" stroke-width="1.1" opacity=".7"/><circle cx="8" cy="2" r="1.2" fill="#0f2262" opacity=".7"/></pattern>
    <radialGradient id="ocLight" cx="200" cy="200" r="150" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff8dc" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
    <radialGradient id="ocParch" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#f1e2b4"/></radialGradient>
  </defs>`;
  /** le mur de pierre (dessin fixe) */
  const OC_WALL = (() => {
    const r = seeded(77); let h = '<rect width="400" height="400" rx="12" fill="#2e241c"/>';
    for (let y = 0, row = 0; y < 400; y += 40, row++) {
      let x = row % 2 ? -38 : -6;
      while (x < 400) { const w = 64 + Math.floor(r() * 34), l = 0.3 + r() * 0.16; h += `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="36" rx="3" fill="${mix('#2a2019', '#a88d70', l)}"/>`; x += w; }
    }
    return h + '<rect width="400" height="400" rx="12" filter="url(#ocStone)" opacity=".5"/><rect width="400" height="400" rx="12" fill="url(#ocVign)"/>';
  })();
  /** la couronne de pierre et ses 16 quadrilobes (ils s'allument avec le progrès) */
  function ocFrame(frac) {
    const on = Math.round(frac * 16);
    let h = '<circle cx="200" cy="200" r="195" fill="#1c150f"/><circle cx="200" cy="200" r="193" fill="url(#ocVouss)"/>';
    for (let k = 0; k < 16; k++) { const a = k * 22.5, p = P(a, 168), q = P(a, 193); h += `<line x1="${f(p.x)}" y1="${f(p.y)}" x2="${f(q.x)}" y2="${f(q.y)}" class="ocj"/>`; }
    h += '<circle cx="200" cy="200" r="193" filter="url(#ocStone)" opacity=".35"/>';
    for (let k = 0; k < 16; k++) {
      const a = k * 22.5 + 11.25, C = P(a, 181), lit = k < on, pal = OC_PAL[k % 6];
      h += `<path d="${qf(C.x, C.y, 5.6, 6.8)}" fill="#120d09"/><path d="${qf(C.x, C.y, 4.6, 5.4)}" fill="${lit ? pal[k % 2] : '#7c7f78'}" class="ocOpen${lit ? ' on' : ''}"/><circle cx="${f(C.x)}" cy="${f(C.y)}" r="2.2" fill="${lit ? pal[2] : '#55584f'}" stroke="${LEADC}" stroke-width="1"/>`;
    }
    return h + '<circle cx="200" cy="200" r="168" fill="url(#ocChamf)"/><circle cx="200" cy="200" r="157" class="ocTore"/><circle cx="200" cy="200" r="157" class="ocToreH"/>';
  }
  const lead = (d, w) => `<path d="${d}" class="ocL" stroke-width="${w}"/><path d="${d}" class="ocLh" stroke-width="${(w * 0.28).toFixed(1)}"/>`;
  const circ = (C, r) => `M${f(C.x - r)} ${f(C.y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
  /** médaillon d'une vitre : centre sur la bissectrice, assez grand pour la mesure, sans toucher les plombs */
  function medal(a1, v) {
    const d = v < 60 ? 98 : v > 120 ? 80 : 88, s = Math.sin((v / 2) * Math.PI / 180);
    return { M: P(a1 + v / 2, d), r: Math.max(19, Math.min(24, d * s * 0.78)) };
  }
  /* =========================================================
     Les autres verrières, même principe (un seul dessin, grisaille → couleur, tout l'ornement courbe)
     ========================================================= */
  const sF = (k) => k.toFixed(1);
  const upY = (r) => 200 - r;
  const rotG = (deg, body) => `<g transform="rotate(${sF(deg)} 200 200)">${body}</g>`;
  const pRand = seeded(2026);

  /* ---- Inspiré de la verrière du Palau de la Música Catalana (Barcelone) ----
     Un soleil d'or au centre (pièces ambre et orangées, flammes ondulées), un ciel bleu clair de petites pièces,
     des rubans lilas et une couronne de choristes dans des médaillons. Autour : le plafond de céramique à roses. */
  const PA_DEFS = `<defs>
    <pattern id="paTiles" width="30" height="24" patternUnits="userSpaceOnUse">${(() => {
      const c = ['#8fd0e3', '#c4e9f2', '#e8f6f9', '#5fb5d3', '#a9dcea', '#d6f0f5']; let h = '';
      for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) h += `<rect x="${x * 6 + 0.4}" y="${y * 6 + 0.4}" width="5.2" height="5.2" rx="1.2" fill="${c[(x * 7 + y * 3 + ((x * y) % 4)) % 6]}" stroke="#5a7484" stroke-width=".5"/>`;
      return h; })()}</pattern>
    <radialGradient id="paSun" cx="200" cy="200" r="98" gradientUnits="userSpaceOnUse"><stop offset=".2" stop-color="#8a3413"/><stop offset=".38" stop-color="#c4621f"/><stop offset=".58" stop-color="#e79a31"/><stop offset=".8" stop-color="#f3c552"/><stop offset="1" stop-color="#f8e3a0"/></radialGradient>
    <pattern id="paCeil" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#e6d6b8"/><rect x="1" y="1" width="48" height="48" rx="3" fill="none" stroke="#b79d74" stroke-width="1.2"/>
      <path d="M25 6 C33 14 33 36 25 44 C17 36 17 14 25 6 Z" fill="#7fa98a" opacity=".55"/><path d="M6 25 C14 17 36 17 44 25 C36 33 14 33 6 25 Z" fill="#7fa98a" opacity=".55"/>
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="25" cy="19" rx="4.4" ry="6" transform="rotate(${a} 25 25)" fill="#d9767f" stroke="#8a3b45" stroke-width=".7"/>`).join('')}<circle cx="25" cy="25" r="3.4" fill="#f0c45a" stroke="#8a3b45" stroke-width=".7"/></pattern>
  </defs>`;
  const PA_ART = (() => {
    const X = 200; let h = '';
    // le ciel : petites pièces bleu clair
    h += `<circle cx="${X}" cy="200" r="150" fill="#bfe3ee"/><circle cx="${X}" cy="200" r="150" fill="url(#paTiles)"/>`;
    // rubans lilas qui ondulent entre les choristes
    for (let k = 0; k < 24; k++) {
      const d = `M${X} ${upY(100)} C${X + 10} ${upY(110)} ${X - 9} ${upY(120)} ${X + 2} ${upY(134)} S${X + 11} ${upY(146)} ${X + 4} ${upY(152)}`;
      h += rotG(k * 15 + 7.5, `<path d="${d}" fill="none" stroke="#5d4a78" stroke-width="5.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#cfa9dc" stroke-width="3.4" stroke-linecap="round"/>`);
    }
    // couronne de choristes (24 médaillons)
    for (let k = 0; k < 24; k++) {
      const cy = upY(127);
      h += rotG(k * 15, `<ellipse cx="${X}" cy="${cy}" rx="8.6" ry="10.6" fill="#eef4fb" stroke="${INK}" stroke-width="1.3"/>`
        + `<path d="M${X - 7.4} ${cy + 4} C${X - 6} ${cy - 11} ${X + 6} ${cy - 11} ${X + 7.4} ${cy + 4} C${X + 4} ${cy - 2} ${X - 4} ${cy - 2} ${X - 7.4} ${cy + 4} Z" fill="#2e4a94" stroke="${INK}" stroke-width=".8"/>`
        + `<ellipse cx="${X}" cy="${cy}" rx="3.6" ry="4.5" fill="#f2d6c0" stroke="#7a4b35" stroke-width=".6"/>`
        + `<path d="M${X - 5} ${cy + 10} Q${X} ${cy + 5} ${X + 5} ${cy + 10}" fill="#7e5fb4" stroke="${INK}" stroke-width=".7"/>`);
    }
    // le soleil d'or
    h += `<circle cx="${X}" cy="200" r="98" fill="url(#paSun)"/>`;
    // flammes ondulées qui débordent dans le ciel
    for (let k = 0; k < 48; k++) {
      const L = k % 2 ? 116 : 140, w = k % 2 ? 2.4 : 3.6, b = 50;
      const d = `M${X - w} ${upY(b)} C${X - w - 4} ${upY(b + 20)} ${X + 5} ${upY(b + 38)} ${X} ${upY(L)} C${X + 5 + w} ${upY(b + 38)} ${X - 4 + w} ${upY(b + 20)} ${X + w} ${upY(b)} Z`;
      h += rotG(k * 7.5, `<path d="${d}" fill="${k % 2 ? '#fde9a0' : '#f9d462'}" stroke="#b8741f" stroke-width=".8"/>`);
    }
    // anneaux de pièces : grains orangés, joyaux, perles
    for (let k = 0; k < 40; k++) h += rotG(k * 9, `<ellipse cx="${X}" cy="${upY(64)}" rx="3.4" ry="5.6" fill="#e58f2c" stroke="#6e3010" stroke-width=".7"/>`);
    for (let k = 0; k < 28; k++) h += rotG(k * 360 / 28, `<circle cx="${X}" cy="${upY(42)}" r="4.2" fill="#f2b541" stroke="#5a230b" stroke-width=".9"/><circle cx="${X - 1}" cy="${upY(43)}" r="1.4" fill="#fff1c4"/>`);
    for (let k = 0; k < 20; k++) h += rotG(k * 18, `<circle cx="${X}" cy="${upY(30)}" r="3" fill="#7a2c10" stroke="#3a1505" stroke-width=".7"/>`);
    // cercles de fer (courbes)
    [24, 52, 98].forEach((r) => { h += `<circle cx="${X}" cy="200" r="${r}" fill="none" stroke="#3c2c1c" stroke-width="${r === 98 ? 4 : 2.6}"/>`; });
    // le cœur bleu clair
    h += `<circle cx="${X}" cy="200" r="22.7" fill="#d4ecf5"/>`;
    for (let k = 0; k < 12; k++) h += rotG(k * 30, `<circle cx="${X}" cy="${upY(15)}" r="2.4" fill="#6fb6d6" stroke="#355a6e" stroke-width=".5"/>`);
    return h;
  })();
  const PA_BG = '<rect width="400" height="400" rx="12" fill="url(#paCeil)"/><rect width="400" height="400" rx="12" filter="url(#ocStone)" opacity=".25"/><rect width="400" height="400" rx="12" fill="url(#ocVign)"/>';
  function paFrame(frac) {
    const on = Math.round(frac * 16);
    let h = '<circle cx="200" cy="200" r="196" fill="#2a2219"/><circle cx="200" cy="200" r="193" fill="#5a4630"/><circle cx="200" cy="200" r="190" fill="none" stroke="#d9b25a" stroke-width="2"/>';
    for (let k = 0; k < 16; k++) {
      const a = k * 22.5 + 11.25, C = P(a, 176), lit = k < on;
      for (let j = 0; j < 6; j++) { const E = { x: C.x + 5.2 * Math.cos(j * Math.PI / 3), y: C.y + 5.2 * Math.sin(j * Math.PI / 3) }; h += `<circle cx="${f(E.x)}" cy="${f(E.y)}" r="4.6" fill="${lit ? '#e07a86' : '#9b9893'}" stroke="#3a2a20" stroke-width=".8"/>`; }
      h += `<circle cx="${f(C.x)}" cy="${f(C.y)}" r="3.6" fill="${lit ? '#f2c65a' : '#c9c6c0'}" stroke="#3a2a20" stroke-width=".8" class="ocOpen${lit ? ' on' : ''}"/>`;
    }
    return h + '<circle cx="200" cy="200" r="162" fill="none" stroke="#d9b25a" stroke-width="2"/><circle cx="200" cy="200" r="160" fill="#1d1610"/><circle cx="200" cy="200" r="157" class="ocTore"/><circle cx="200" cy="200" r="157" class="ocToreH"/>';
  }

  /* ---- Inspiré de la rose de la Sainte-Chapelle (Paris) ----
     Remplage de pierre flamboyant : une petite rose au centre, une couronne de 12 lancettes, puis 24 grandes
     flammes (soufflets) ; dans chaque pièce, un petit personnage sur fond rouge ou bleu ; trilobes au bord. */
  const SC_ART = (() => {
    const X = 200, STONE = '#38332d', STONE2 = '#5e574d'; let h = '';
    h += `<circle cx="${X}" cy="200" r="150" fill="${STONE}"/><circle cx="${X}" cy="200" r="150" filter="url(#ocStone)" opacity=".4"/>`;
    // une pièce en forme de flamme (ogive), pointe vers l'extérieur, avec un personnage
    const flame = (r0, r1, w, bg, robe, accent) => {
      const m = r0 + (r1 - r0) * 0.42;
      const d = `M${X} ${upY(r0)} C${X + w * 1.15} ${upY(r0 + 2)} ${X + w} ${upY(m + (r1 - m) * 0.45)} ${X} ${upY(r1)} C${X - w} ${upY(m + (r1 - m) * 0.45)} ${X - w * 1.15} ${upY(r0 + 2)} ${X} ${upY(r0)} Z`;
      const cy = upY(r0 + (r1 - r0) * 0.55), s = Math.min(w / 7.5, (r1 - r0) / 52);
      let p = `<path d="${d}" fill="none" stroke="${STONE2}" stroke-width="5"/><path d="${d}" fill="${bg}"/>`;
      // fond en résille de petits carrés (mosaïque)
      p += `<path d="${d}" fill="url(#scMos)" opacity=".55"/>`;
      // le personnage : auréole, tête, robe, manteau
      p += `<circle cx="${X}" cy="${f(cy - 9 * s)}" r="${f(5.2 * s)}" fill="#e8b22e" stroke="${INK}" stroke-width=".7"/><circle cx="${X}" cy="${f(cy - 9 * s)}" r="${f(3.4 * s)}" fill="#f1dcc0" stroke="${INK}" stroke-width=".6"/>`;
      p += `<path d="M${f(X - 3 * s)} ${f(cy - 5 * s)} Q${f(X - 7 * s)} ${f(cy + 8 * s)} ${f(X - 6 * s)} ${f(cy + 15 * s)} L${f(X + 6 * s)} ${f(cy + 15 * s)} Q${f(X + 7 * s)} ${f(cy + 8 * s)} ${f(X + 3 * s)} ${f(cy - 5 * s)} Z" fill="${robe}" stroke="${INK}" stroke-width=".8"/>`;
      p += `<path d="M${f(X - 3 * s)} ${f(cy - 4 * s)} Q${f(X + 5 * s)} ${f(cy + 3 * s)} ${f(X + 5.5 * s)} ${f(cy + 13 * s)}" fill="none" stroke="${accent}" stroke-width="${f(2.2 * s)}" stroke-linecap="round"/>`;
      return p + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="${d}" fill="none" stroke="#e8b22e" stroke-width=".8" opacity=".6" transform="translate(0 0)"/>`;
    };
    const BG = ['#b3162d', '#1d3a94'], ROBE = ['#2457c4', '#c8343f', '#1f8a4e', '#e8b22e', '#7b3fa8', '#f1ece0'], ACC = ['#e8b22e', '#3f9a4a', '#c8343f', '#2457c4'];
    // 24 grandes flammes (deux tailles alternées)
    for (let k = 0; k < 24; k++) h += rotG(k * 15, flame(k % 2 ? 80 : 64, 146, k % 2 ? 12.5 : 16.5, BG[k % 2], ROBE[k % 6], ACC[k % 4]));
    // petits médaillons bleus entre les flammes
    for (let k = 0; k < 24; k++) h += rotG(k * 15 + 7.5, `<circle cx="${X}" cy="${upY(96)}" r="5.2" fill="${STONE2}"/><circle cx="${X}" cy="${upY(96)}" r="3.8" fill="${k % 2 ? '#2457c4' : '#1d3a94'}" stroke="${INK}" stroke-width=".7"/><circle cx="${X}" cy="${upY(96)}" r="1.3" fill="#f1ece0"/>`);
    // trilobes du bord, entre les pointes
    for (let k = 0; k < 24; k++) {
      const C = { x: X, y: upY(140) }; let t = '';
      for (let j = 0; j < 3; j++) { const a = (j * 120 - 90) * Math.PI / 180; t += `<circle cx="${f(C.x + 3.4 * Math.cos(a))}" cy="${f(C.y + 3.4 * Math.sin(a))}" r="3.4" fill="${k % 2 ? '#2457c4' : '#c8343f'}" stroke="${INK}" stroke-width=".7"/>`; }
      h += rotG(k * 15 + 7.5, `<circle cx="${C.x}" cy="${C.y}" r="8.6" fill="${STONE2}"/>` + t + `<circle cx="${C.x}" cy="${C.y}" r="1.6" fill="#e8b22e"/>`);
    }
    // couronne de 12 lancettes
    for (let k = 0; k < 12; k++) h += rotG(k * 30 + 15, flame(28, 76, 12, BG[(k + 1) % 2], ROBE[(k + 3) % 6], ACC[(k + 1) % 4]));
    // petites mouchettes entre les lancettes
    for (let k = 0; k < 12; k++) h += rotG(k * 30, `<path d="M${X} ${upY(52)} C${X + 6} ${upY(56)} ${X + 5} ${upY(68)} ${X} ${upY(74)} C${X - 5} ${upY(68)} ${X - 6} ${upY(56)} ${X} ${upY(52)} Z" fill="${STONE2}"/><path d="M${X} ${upY(55)} C${X + 4} ${upY(58)} ${X + 3.4} ${upY(67)} ${X} ${upY(71)} C${X - 3.4} ${upY(67)} ${X - 4} ${upY(58)} ${X} ${upY(55)} Z" fill="#e8b22e" stroke="${INK}" stroke-width=".7"/>`);
    // la petite rose du centre : 6 lobes autour d'un médaillon
    h += `<circle cx="${X}" cy="200" r="29" fill="${STONE2}"/>`;
    for (let k = 0; k < 6; k++) h += rotG(k * 60, `<circle cx="${X}" cy="${upY(16)}" r="8.6" fill="#1d3a94" stroke="${INK}" stroke-width="1.2"/><circle cx="${X}" cy="${upY(17)}" r="3" fill="#e8b22e" stroke="${INK}" stroke-width=".6"/>`);
    h += `<circle cx="${X}" cy="200" r="11.5" fill="#b3162d" stroke="${INK}" stroke-width="1.4"/>`;
    // bord de pierre
    h += `<circle cx="${X}" cy="200" r="148" fill="none" stroke="${STONE2}" stroke-width="4"/>`;
    return h;
  })();
  const SC_DEFS = `<defs><pattern id="scMos" width="5" height="5" patternUnits="userSpaceOnUse"><rect x=".5" y=".5" width="4" height="4" fill="none" stroke="#000" stroke-width=".5" opacity=".5"/><circle cx="2.5" cy="2.5" r=".7" fill="#fff" opacity=".35"/></pattern></defs>`;

  /** un petit personnage de vitrail (tête vers le haut du repère) : auréole, visage, robe, manteau, couronne éventuelle */
  const perso = (x, y, s, robe, acc, crown) => {
    let p = `<circle cx="${sF(x)}" cy="${sF(y - 9 * s)}" r="${sF(5.2 * s)}" fill="#e8b22e" stroke="${INK}" stroke-width=".6"/><circle cx="${sF(x)}" cy="${sF(y - 9 * s)}" r="${sF(3.4 * s)}" fill="#f1dcc0" stroke="${INK}" stroke-width=".5"/>`;
    if (crown) p += `<path d="M${sF(x - 3.4 * s)} ${sF(y - 11.6 * s)} l${sF(1.1 * s)} ${sF(-2.6 * s)} l${sF(1.2 * s)} ${sF(1.6 * s)} l${sF(1.1 * s)} ${sF(-2.4 * s)} l${sF(1.1 * s)} ${sF(2.4 * s)} l${sF(1.2 * s)} ${sF(-1.6 * s)} l${sF(1.1 * s)} ${sF(2.6 * s)} Z" fill="#f2c23c" stroke="${INK}" stroke-width=".5"/>`;
    p += `<path d="M${sF(x - 3 * s)} ${sF(y - 5 * s)} Q${sF(x - 7 * s)} ${sF(y + 8 * s)} ${sF(x - 6 * s)} ${sF(y + 15 * s)} L${sF(x + 6 * s)} ${sF(y + 15 * s)} Q${sF(x + 7 * s)} ${sF(y + 8 * s)} ${sF(x + 3 * s)} ${sF(y - 5 * s)} Z" fill="${robe}" stroke="${INK}" stroke-width=".7"/>`;
    return p + `<path d="M${sF(x - 3 * s)} ${sF(y - 4 * s)} Q${sF(x + 5 * s)} ${sF(y + 3 * s)} ${sF(x + 5.5 * s)} ${sF(y + 13 * s)}" fill="none" stroke="${acc}" stroke-width="${sF(2.2 * s)}" stroke-linecap="round"/>`;
  };
  const ring = (r, w, c) => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

  /* ---- Inspiré de la rose nord de la cathédrale de Chartres ----
     Fond bleu semé de fleurs de lys d'or ; au centre la Vierge ; 12 médaillons (colombes et anges) ; 12 losanges
     (les rois, couronnés) ; 12 grands médaillons au bord (les prophètes) ; quadrilobes rouges entre eux. */
  const CH_DEFS = `<defs><pattern id="chLys" width="15" height="15" patternUnits="userSpaceOnUse"><rect width="15" height="15" fill="#1a3790"/><path d="M7.5 2.5 C9 4.5 9 6.5 7.5 8.6 C6 6.5 6 4.5 7.5 2.5 Z M7.5 8.6 C5.6 6.6 3.2 7.2 3.6 9.4 C4.6 8.6 6 8.8 7.5 9.6 C9 8.8 10.4 8.6 11.4 9.4 C11.8 7.2 9.4 6.6 7.5 8.6 Z" fill="#e8b22e" opacity=".85"/><circle cx="7.5" cy="11.4" r="1" fill="#e8b22e" opacity=".85"/></pattern></defs>`;
  const CH_ART = (() => {
    const X = 200, ST = '#5e574d'; let h = `<circle cx="${X}" cy="200" r="150" fill="url(#chLys)"/>`;
    // remplage de pierre (cercles)
    h += ring(148, 5, ST) + ring(106, 4, ST) + ring(66, 4, ST) + ring(32, 4, ST);
    // 12 grands médaillons du bord : prophètes
    for (let k = 0; k < 12; k++) h += rotG(k * 30, `<circle cx="${X}" cy="${upY(127)}" r="20" fill="${ST}"/><circle cx="${X}" cy="${upY(127)}" r="18" fill="#b3162d" stroke="${INK}" stroke-width="1.2"/><circle cx="${X}" cy="${upY(127)}" r="14.5" fill="#2457c4" stroke="${INK}" stroke-width="1"/>${perso(X, upY(127) + 1, 0.82, ['#f1ece0', '#1f8a4e', '#e8b22e', '#c8343f'][k % 4], '#b3162d')}`);
    // quadrilobes rouges entre eux
    for (let k = 0; k < 12; k++) h += rotG(k * 30 + 15, `<path d="${qf(X, upY(130), 4.4, 5.4)}" fill="#b3162d" stroke="${INK}" stroke-width="1"/><circle cx="${X}" cy="${upY(130)}" r="2.2" fill="#e8b22e"/>`);
    // 12 losanges : les rois (côtés légèrement bombés)
    for (let k = 0; k < 12; k++) {
      const cy = upY(86), r = 17, b = 3;
      const d = `M${X} ${sF(cy - r)} Q${sF(X + r / 2 + b)} ${sF(cy - r / 2 - b)} ${sF(X + r)} ${sF(cy)} Q${sF(X + r / 2 + b)} ${sF(cy + r / 2 + b)} ${X} ${sF(cy + r)} Q${sF(X - r / 2 - b)} ${sF(cy + r / 2 + b)} ${sF(X - r)} ${sF(cy)} Q${sF(X - r / 2 - b)} ${sF(cy - r / 2 - b)} ${X} ${sF(cy - r)} Z`;
      h += rotG(k * 30 + 15, `<path d="${d}" fill="${ST}" stroke="${ST}" stroke-width="5"/><path d="${d}" fill="#b3162d" stroke="${INK}" stroke-width="1.2"/><path d="${d}" fill="#1d3a94" transform="translate(${X} ${sF(cy)}) scale(.78) translate(${-X} ${sF(-cy)})"/>${perso(X, cy + 1, 0.72, ['#c8343f', '#f1ece0', '#1f8a4e', '#7b3fa8'][k % 4], '#e8b22e', true)}`);
    }
    // 12 médaillons : colombes et anges
    for (let k = 0; k < 12; k++) {
      const cy = upY(49); let inner;
      if (k % 3 === 0) inner = `<circle cx="${X}" cy="${cy}" r="8.5" fill="#2457c4"/><ellipse cx="${X}" cy="${cy + 1}" rx="2.6" ry="4.4" fill="#f6f2e6" stroke="${INK}" stroke-width=".6"/><path d="M${X} ${cy - 1} Q${X - 7} ${cy - 6} ${X - 7} ${cy + 1} Q${X - 3} ${cy - 1} ${X} ${cy + 1} Q${X + 3} ${cy - 1} ${X + 7} ${cy + 1} Q${X + 7} ${cy - 6} ${X} ${cy - 1} Z" fill="#f6f2e6" stroke="${INK}" stroke-width=".6"/>`;
      else inner = `<circle cx="${X}" cy="${cy}" r="8.5" fill="#b3162d"/>${perso(X, cy + 1, 0.46, '#f1ece0', '#2457c4')}`;
      h += rotG(k * 30, `<circle cx="${X}" cy="${cy}" r="11" fill="${ST}"/><circle cx="${X}" cy="${cy}" r="9.6" fill="#e8b22e" stroke="${INK}" stroke-width="1"/>${inner}`);
    }
    // la Vierge au centre
    h += `<circle cx="${X}" cy="200" r="29" fill="${ST}"/><circle cx="${X}" cy="200" r="27" fill="#b3162d" stroke="${INK}" stroke-width="1.2"/><circle cx="${X}" cy="200" r="22" fill="#1d3a94" stroke="${INK}" stroke-width="1"/>`;
    h += perso(X - 4, 202, 1.05, '#2457c4', '#b3162d', true) + perso(X + 7, 205, 0.55, '#f1ece0', '#e8b22e');
    return h;
  })();

  /* ---- Inspiré des vitraux de Marc Chagall (cathédrale de Reims) ----
     Un patchwork de bleus aux plombs irréguliers, des taches de rouge, de jaune et de vert, et des figures peintes
     au trait noir : un soleil, des anges blancs, des oiseaux rouges, des étoiles. */
  const CG_ART = (() => {
    const X = 200, r = seeded(31); let h = `<circle cx="${X}" cy="200" r="150" fill="#12307a"/>`;
    const BL = ['#173a8f', '#1f4fb4', '#0f2464', '#2c62c4', '#3b7bd0', '#122b6e', '#245ab8', '#0c1f58'];
    const AC = ['#c8243a', '#f2c23c', '#2f9a5e', '#e9eef7', '#8e3fb0'];
    // pièces irrégulières (contours arrondis), les grandes d'abord
    const blob = (x, y, sz, fill) => {
      const n = 7, pts = []; const t0 = r() * Math.PI * 2;
      for (let k = 0; k < n; k++) { const a = t0 + (k / n) * Math.PI * 2 + (r() - 0.5) * 0.5, rr = sz * (0.65 + r() * 0.55); pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
      const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      let m = mid(pts[n - 1], pts[0]), d = `M${sF(m[0])} ${sF(m[1])}`;
      for (let k = 0; k < n; k++) { const q = mid(pts[k], pts[(k + 1) % n]); d += ` Q${sF(pts[k][0])} ${sF(pts[k][1])} ${sF(q[0])} ${sF(q[1])}`; }
      return `<path d="${d} Z" fill="${fill}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
    };
    for (let j = 0; j < 420; j++) {
      const big = j < 110, rr = 152 * Math.sqrt(r()), a = r() * Math.PI * 2, x = X + rr * Math.cos(a), y = 200 + rr * Math.sin(a);
      const sz = big ? 18 + r() * 14 : 7 + r() * 8, fill = r() < (big ? 0.06 : 0.1) ? AC[Math.floor(r() * AC.length)] : BL[Math.floor(r() * BL.length)];
      h += blob(x, y, sz, fill);
    }
    // traits peints
    for (let j = 0; j < 70; j++) { const rr = 145 * Math.sqrt(r()), a = r() * Math.PI * 2, x = X + rr * Math.cos(a), y = 200 + rr * Math.sin(a), l = 6 + r() * 10, t = r() * Math.PI * 2; h += `<path d="M${sF(x)} ${sF(y)} q${sF(l * Math.cos(t) / 2 + 3)} ${sF(l * Math.sin(t) / 2 - 3)} ${sF(l * Math.cos(t))} ${sF(l * Math.sin(t))}" fill="none" stroke="#050a1c" stroke-width=".9" opacity=".55"/>`; }
    // 3 anges blancs
    const angel = `<path d="M${X} ${upY(118)} C${X + 9} ${upY(110)} ${X + 8} ${upY(88)} ${X + 3} ${upY(78)} L${X - 4} ${upY(78)} C${X - 7} ${upY(92)} ${X - 6} ${upY(110)} ${X} ${upY(118)} Z" fill="#eef2fa" stroke="${INK}" stroke-width="1.2"/>`
      + `<path d="M${X + 3} ${upY(108)} C${X + 18} ${upY(118)} ${X + 26} ${upY(110)} ${X + 24} ${upY(96)} C${X + 18} ${upY(104)} ${X + 10} ${upY(102)} ${X + 4} ${upY(100)} Z" fill="#dfe6f4" stroke="${INK}" stroke-width="1.1"/>`
      + `<circle cx="${X}" cy="${upY(123)}" r="5.2" fill="#f1dcc0" stroke="${INK}" stroke-width="1"/><path d="M${X - 2} ${upY(104)} q4 -6 8 -3 M${X + 8} ${upY(102)} q6 0 12 -2" fill="none" stroke="#050a1c" stroke-width=".8" opacity=".7"/>`;
    const sc = (body, cx, cy, k) => `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${body}</g>`;
    for (let k = 0; k < 3; k++) h += rotG(k * 120 + 20, sc(angel, X, upY(100), 1.3));
    // 3 oiseaux rouges
    const bird = `<ellipse cx="${X}" cy="${upY(66)}" rx="9" ry="5" fill="#c8243a" stroke="${INK}" stroke-width="1.1"/><path d="M${X - 2} ${upY(68)} C${X - 6} ${upY(80)} ${X + 4} ${upY(84)} ${X + 6} ${upY(72)} Z" fill="#e0475a" stroke="${INK}" stroke-width="1"/><path d="M${X + 8} ${upY(66)} l7 -3 l-2 4 Z" fill="#f2c23c" stroke="${INK}" stroke-width=".8"/><path d="M${X - 9} ${upY(66)} q-6 -4 -9 2 q5 -1 9 1" fill="#c8243a" stroke="${INK}" stroke-width=".8"/>`;
    for (let k = 0; k < 3; k++) h += rotG(k * 120 + 80, sc(bird, X, upY(70), 1.6));
    // étoiles jaunes (branches arrondies)
    const star = (cx, cy, rr) => { let d = ''; for (let j = 0; j < 5; j++) { const a = (j * 72 - 90) * Math.PI / 180, b = a + 36 * Math.PI / 180; d += `${j ? 'Q' : 'M'}${j ? `${sF(cx + rr * 0.35 * Math.cos(a - 36 * Math.PI / 180))} ${sF(cy + rr * 0.35 * Math.sin(a - 36 * Math.PI / 180))} ` : ''}${sF(cx + rr * Math.cos(a))} ${sF(cy + rr * Math.sin(a))} `; void b; } return `<path d="${d}Q${sF(cx + rr * 0.35 * Math.cos(-126 * Math.PI / 180))} ${sF(cy + rr * 0.35 * Math.sin(-126 * Math.PI / 180))} ${sF(cx)} ${sF(cy - rr)} Z" fill="#f2c23c" stroke="${INK}" stroke-width="1"/>`; };
    for (let k = 0; k < 6; k++) h += rotG(k * 60 + 50, star(X, upY(104), 7));
    // le soleil
    h += `<circle cx="${X}" cy="200" r="27" fill="#f2c23c" stroke="${INK}" stroke-width="1.4"/><circle cx="${X}" cy="200" r="17" fill="#e0682a" stroke="${INK}" stroke-width="1"/><path d="M${X - 10} 196 q10 -8 20 0 M${X - 8} 206 q8 6 16 0" fill="none" stroke="#050a1c" stroke-width=".9" opacity=".7"/>`;
    return h;
  })();

  /* ---- Inspiré des vitraux de la Sagrada Família (Barcelone) ----
     Une gerbe de lumière : un cœur blanc, puis des éclats de verre dont la couleur passe du jaune au rouge d'un
     côté (chaud) et du vert au bleu de l'autre (froid), avec des couronnes de cercles clairs. */
  const SF_ART = (() => {
    const X = 200, r = seeded(58); let h = `<circle cx="${X}" cy="200" r="150" fill="#2a1d3a"/>`;
    const shards = [];
    for (let j = 0; j < 760; j++) {
      const rr = 150 * Math.sqrt(r()), a = r() * 360, x = X + rr * Math.cos(a * Math.PI / 180), y = 200 - rr * Math.sin(a * Math.PI / 180);
      const warm = Math.cos(a * Math.PI / 180) < 0.15, t = rr / 150;
      const hue = warm ? 52 - t * 52 + (r() - 0.5) * 14 : 150 + t * 75 + (r() - 0.5) * 20;
      const light = 82 - t * 40 + (r() - 0.5) * 10, sat = 72 + r() * 20, size = (4 + r() * 6) * (0.7 + t * 0.6);
      shards.push({ rr, s: `<ellipse cx="${sF(x)}" cy="${sF(y)}" rx="${sF(size)}" ry="${sF(size * (0.55 + r() * 0.4))}" transform="rotate(${sF(r() * 180)} ${sF(x)} ${sF(y)})" fill="hsl(${sF((hue + 360) % 360)},${sF(sat)}%,${sF(light)}%)" stroke="${INK}" stroke-width=".8"/>` });
    }
    shards.sort((p, q) => q.rr - p.rr).forEach((p) => { h += p.s; });
    // couronnes de cercles clairs
    [[58, 18, 4.2], [98, 26, 4.8], [134, 36, 5]].forEach(([rr, n, cr]) => { for (let k = 0; k < n; k++) h += rotG(k * 360 / n, `<circle cx="${X}" cy="${upY(rr)}" r="${cr}" fill="#fbf7ea" stroke="${INK}" stroke-width="1"/><circle cx="${X}" cy="${upY(rr)}" r="${sF(cr * 0.45)}" fill="#f2d36b"/>`); });
    // le cœur de lumière
    h += `<circle cx="${X}" cy="200" r="30" fill="#fff6d8" stroke="${INK}" stroke-width="1.4"/><circle cx="${X}" cy="200" r="20" fill="#fffdf4" stroke="#e9c766" stroke-width="2"/>`;
    for (let k = 0; k < 16; k++) h += rotG(k * 22.5, `<ellipse cx="${X}" cy="${upY(25)}" rx="2" ry="4" fill="#f6d77a" stroke="${INK}" stroke-width=".6"/>`);
    return h;
  })();
  const SF_BG = '<rect width="400" height="400" rx="12" fill="#cbc3b4"/><rect width="400" height="400" rx="12" filter="url(#ocStone)" opacity=".35"/><rect width="400" height="400" rx="12" fill="url(#ocVign)"/>';
  function sfFrame(frac) {
    const on = Math.round(frac * 16), HUE = [48, 30, 12, 0, 340, 200, 175, 150];
    let h = '<circle cx="200" cy="200" r="196" fill="#8f8677"/><circle cx="200" cy="200" r="193" fill="#ddd5c6"/><circle cx="200" cy="200" r="193" filter="url(#ocStone)" opacity=".3"/>';
    for (let k = 0; k < 16; k++) { const C = P(k * 22.5 + 11.25, 177), lit = k < on; h += `<circle cx="${f(C.x)}" cy="${f(C.y)}" r="8" fill="#6f6759"/><circle cx="${f(C.x)}" cy="${f(C.y)}" r="6.4" fill="${lit ? `hsl(${HUE[k % 8]},80%,58%)` : '#a9a399'}" class="ocOpen${lit ? ' on' : ''}"/>`; }
    return h + '<circle cx="200" cy="200" r="164" fill="url(#ocChamf)"/><circle cx="200" cy="200" r="157" class="ocTore"/><circle cx="200" cy="200" r="157" class="ocToreH"/>';
  }

  /* ---- Inspiré de la rose nord de Notre-Dame de Paris ----
     Un océan violet (mosaïque de petits verres bleus et rouges) ; au centre la Vierge à l'Enfant ; une couronne de
     16 médaillons sous des arcs, puis 32, puis 32 au bord, chacun avec un personnage ; trilobes tout autour. */
  const ND_DEFS = `<defs><pattern id="ndMos" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#2a3592"/><rect x=".4" y=".4" width="2.4" height="2.4" fill="#7a2a7e"/><rect x="3.2" y="3.2" width="2.4" height="2.4" fill="#9b2546"/><rect x="3.2" y=".4" width="2.4" height="2.4" fill="#2147a8"/><rect x=".4" y="3.2" width="2.4" height="2.4" fill="#1d2f86"/></pattern></defs>`;
  const ND_ART = (() => {
    const X = 200, ST = '#5a544b'; let h = `<circle cx="${X}" cy="200" r="150" fill="url(#ndMos)"/>`;
    const arch = (r0, r1, w) => `M${sF(X - w)} ${upY(r0)} L${sF(X - w)} ${upY(r1 - w * 1.4)} Q${sF(X - w)} ${upY(r1 - w * 0.2)} ${X} ${upY(r1)} Q${sF(X + w)} ${upY(r1 - w * 0.2)} ${sF(X + w)} ${upY(r1 - w * 1.4)} L${sF(X + w)} ${upY(r0)}`;
    h += ring(148, 5, ST) + ring(113, 4, ST) + ring(73, 4, ST) + ring(30, 4, ST);
    // 32 au bord
    for (let k = 0; k < 32; k++) h += rotG(k * 11.25, `<path d="${arch(116, 146, 9)}" fill="none" stroke="${ST}" stroke-width="2.6"/><circle cx="${X}" cy="${upY(128)}" r="8" fill="#b3162d" stroke="${INK}" stroke-width="1"/><circle cx="${X}" cy="${upY(128)}" r="6" fill="#2457c4"/>${perso(X, upY(128) + 1, 0.34, ['#f1ece0', '#1f8a4e', '#e8b22e'][k % 3], '#b3162d')}`);
    for (let k = 0; k < 32; k++) h += rotG(k * 11.25 + 5.625, `<circle cx="${X}" cy="${upY(143)}" r="3" fill="${k % 2 ? '#b3162d' : '#e8b22e'}" stroke="${INK}" stroke-width=".7"/>`);
    // 32 au milieu
    for (let k = 0; k < 32; k++) h += rotG(k * 11.25 + 5.625, `<path d="${arch(76, 111, 8)}" fill="none" stroke="${ST}" stroke-width="2.4"/><circle cx="${X}" cy="${upY(92)}" r="7" fill="#b3162d" stroke="${INK}" stroke-width="1"/><circle cx="${X}" cy="${upY(92)}" r="5.2" fill="#1d3a94"/>${perso(X, upY(92) + 1, 0.3, ['#e8b22e', '#f1ece0', '#c8343f'][k % 3], '#2457c4')}`);
    // 16 près du centre
    for (let k = 0; k < 16; k++) h += rotG(k * 22.5, `<path d="${arch(33, 71, 11)}" fill="none" stroke="${ST}" stroke-width="3"/><circle cx="${X}" cy="${upY(52)}" r="9.5" fill="#b3162d" stroke="${INK}" stroke-width="1.1"/><circle cx="${X}" cy="${upY(52)}" r="7.4" fill="#2457c4"/>${perso(X, upY(52) + 1, 0.42, ['#f1ece0', '#e8b22e', '#1f8a4e', '#c8343f'][k % 4], '#b3162d')}`);
    // la Vierge à l'Enfant
    h += `<circle cx="${X}" cy="200" r="27" fill="#b3162d" stroke="${INK}" stroke-width="1.3"/><circle cx="${X}" cy="200" r="22" fill="#2457c4" stroke="${INK}" stroke-width="1"/>`;
    h += perso(X - 3, 202, 1.05, '#1d3a94', '#b3162d', true) + perso(X + 7, 206, 0.52, '#f1ece0', '#e8b22e');
    return h;
  })();
  /** les verrières : dessin, décor autour, couronne, couleurs de lumière, mention */
  const WIN = {
    oculus: { art: OC_ART, bg: OC_WALL, frame: ocFrame, defs: '', spill: ['#3d63c9', '#c8343f', '#e3b23c', '#2f9a5e', '#7b4fc0', '#d0603a'] },
    palau: { art: PA_ART, bg: PA_BG, frame: paFrame, defs: PA_DEFS, spill: ['#f2c14e', '#7cc6dd', '#f0a03a', '#a9dcea'], credit: 'Inspiré de la verrière du Palau de la Música Catalana (Barcelone)' },
    chapelle: { art: SC_ART, bg: OC_WALL, frame: ocFrame, defs: SC_DEFS, spill: ['#2457c4', '#c8343f', '#e8b22e', '#7b3fa8'], credit: 'Inspiré de la rose de la Sainte-Chapelle (Paris)' },
    chartres: { art: CH_ART, bg: OC_WALL, frame: ocFrame, defs: CH_DEFS, spill: ['#2457c4', '#b3162d', '#e8b22e'], credit: 'Inspiré de la rose nord de la cathédrale de Chartres' },
    chagall: { art: CG_ART, bg: OC_WALL, frame: ocFrame, defs: '', spill: ['#2c62c4', '#1f4fb4', '#c8243a', '#3b7bd0'], credit: 'Inspiré des vitraux de Marc Chagall (cathédrale de Reims)' },
    sagrada: { art: SF_ART, bg: SF_BG, frame: sfFrame, defs: '', spill: ['#f2b23c', '#e0482a', '#2fae86', '#3a7bd8'], credit: 'Inspiré des vitraux de la Sagrada Família (Barcelone)' },
    notredame: { art: ND_ART, bg: OC_WALL, frame: ocFrame, defs: ND_DEFS, spill: ['#4a3ab0', '#9b2546', '#2a47b8'], credit: 'Inspiré de la rose nord de Notre-Dame de Paris' },
  };
  function oculusSVG(F, st, look) {
    const S = WIN[look] || WIN.oculus;
    const D = F.dirs, n = F.cases.length, lit = st.lit || new Map();
    const rnd = seeded(D.reduce((s, d) => s * 31 + d, 7));
    const isLit = (i) => F.given.has(i) || lit.has(i);
    let defs = '', spill = '', litClip = '', over = '', fine = '', fx = '', fresh = '';
    F.cases.forEach((c, i) => {
      const a1 = D[c.i], L = isLit(i), { M, r: mr } = medal(a1, c.v);
      if (L && st.fresh === i) {
        defs += `<clipPath id="ocFw"><path d="${wedgeD(a1, c.v, 151)}"/></clipPath><clipPath id="ocFc"><circle cx="${f(M.x)}" cy="${f(M.y)}" r="0"><animate attributeName="r" from="0" to="260" dur="1.3s" fill="freeze" calcMode="spline" keySplines=".3 0 .4 1" keyTimes="0;1"/></circle></clipPath>`;
        fresh = `<g clip-path="url(#ocFw)"><g clip-path="url(#ocFc)">${S.art}<circle cx="200" cy="200" r="150" fill="url(#ocLight)"/></g></g>`;
        fx += `<g class="ocSpark" style="transform-origin:${f(M.x)}px ${f(M.y)}px"><path d="M${f(M.x)} ${f(M.y - 26)} L${f(M.x + 4)} ${f(M.y - 4)} L${f(M.x + 26)} ${f(M.y)} L${f(M.x + 4)} ${f(M.y + 4)} L${f(M.x)} ${f(M.y + 26)} L${f(M.x - 4)} ${f(M.y + 4)} L${f(M.x - 26)} ${f(M.y)} L${f(M.x - 4)} ${f(M.y - 4)} Z"/></g>`;
      } else if (L) litClip += `<path d="${wedgeD(a1, c.v, 151)}"/>`;
      if (L) spill += wedge(a1, c.v, 199, '', `fill="${S.spill[i % S.spill.length]}"`);
      if (!L && st.sel === i) over += wedge(a1, c.v, R, 'ocSelFill');
      if (st.flash && st.flash.includes(i)) over += wedge(a1, c.v, R, 'ocFlashW');
      // médaillon de la mesure : anneau doré perlé (gris tant que la vitre est éteinte) ; en duel, liseré du joueur
      const own = lit.get(i); if (own === 'c0' || own === 'c1') fine += `<circle cx="${f(M.x)}" cy="${f(M.y)}" r="${f(mr + 3.5)}" fill="none" stroke="${own === 'c0' ? '#ff9f1c' : '#2fb6e8'}" stroke-width="5"/>`;
      fine += `<circle cx="${f(M.x)}" cy="${f(M.y)}" r="${f(mr)}" fill="${L ? '#d4a238' : '#8b8c86'}" stroke="${INK}" stroke-width="2.6"/><circle cx="${f(M.x)}" cy="${f(M.y)}" r="${f(mr - 4.5)}" fill="${L ? 'url(#ocParch)' : '#d6d5cd'}" stroke="${INK}" stroke-width="1.8"/>`;
      for (let k = 0; k < 12; k++) { const a = k * 30 * Math.PI / 180; fine += `<circle cx="${f(M.x + (mr - 2.2) * Math.cos(a))}" cy="${f(M.y + (mr - 2.2) * Math.sin(a))}" r="1.1" fill="${L ? '#fff3c2' : '#c4c5be'}"/>`; }
      if (!L && st.bad === i) {
        let d = `M${f(M.x)} ${f(M.y)}`; const ang = a1 + c.v / 2 + (rnd() - 0.5) * c.v * 0.5;
        for (let j = 1; j <= 5; j++) { const Q = P(ang + (rnd() - 0.5) * 14, Math.hypot(M.x - O.x, M.y - O.y) + j * 9); d += ` L${f(Q.x)} ${f(Q.y)}`; }
        const ang2 = a1 + c.v / 2 - (rnd() - 0.2) * c.v * 0.4; let d2 = `M${f(M.x)} ${f(M.y)}`;
        for (let j = 1; j <= 4; j++) { const Q = P(ang2 + (rnd() - 0.5) * 12, Math.hypot(M.x - O.x, M.y - O.y) - j * 10); d2 += ` L${f(Q.x)} ${f(Q.y)}`; }
        fx += `<path d="${d}" class="ocCrack"/><path d="${d2}" class="ocCrack"/>`;
      }
    });
    const frac = (F.given.size + lit.size) / n;
    let h = `<svg viewBox="0 0 ${W} ${W}" class="rose oculus win-${look || 'oculus'}" role="img" aria-label="Rose de vitrail : demi-droites de même origine O">${OC_DEFS}${S.defs}<defs>${defs}<clipPath id="ocLit">${litClip}</clipPath></defs>${S.bg}${S.frame(frac)}`;
    h += `<g class="ocSpill" filter="url(#ocBlur)">${spill}</g>`;
    // le dessin entier en grisaille, puis le même en couleur dans les vitres allumées
    h += `<g clip-path="url(#ocGlass)"><g filter="url(#ocGris)">${S.art}</g><circle cx="200" cy="200" r="150" fill="url(#ocDull)"/>`;
    h += `<g clip-path="url(#ocLit)">${S.art}<circle cx="200" cy="200" r="150" fill="url(#ocLight)"/></g>${fresh}`;
    h += `<rect x="50" y="50" width="300" height="300" filter="url(#ocNoise)" class="ocTex"/><circle cx="200" cy="200" r="150" fill="url(#ocShine)"/>${over}</g>`;
    // plombs maîtres : la figure (demi-droites et bord)
    D.forEach((d) => { const E = P(d, R); h += lead(`M${O.x} ${O.y} L${f(E.x)} ${f(E.y)}`, 8); });
    h += lead(circ(O, R), 9);
    F.bisec.forEach(({ b }) => { const E = P(b, R - 2); h += `<line x1="${O.x}" y1="${O.y}" x2="${f(E.x)}" y2="${f(E.y)}" class="bisl"/>`; });
    h += fine;
    if (st.sel !== null && st.sel !== undefined && !isLit(st.sel)) { const c = F.cases[st.sel]; h += wedge(D[c.i], c.v, R - 4, 'ocSel'); }
    (st.hint || []).forEach((i) => { const c = F.cases[i]; h += wedge(D[c.i], c.v, R - 3, 'hl'); });
    h += fx;
    // codages (mêmes que la rosace)
    F.rights.forEach(([p]) => { const a = D[p], s = 19, A = P(a, s), B = P(a + 90, s), Cc = { x: A.x + B.x - O.x, y: A.y + B.y - O.y }; h += `<path d="M${f(A.x)} ${f(A.y)} L${f(Cc.x)} ${f(Cc.y)} L${f(B.x)} ${f(B.y)}" class="code"/>`; });
    F.comp.forEach((c) => {
      const a1 = D[c.from], v = ccw(a1, D[c.to]), r = R * 0.9, p = P(a1, r), q = P(a1 + v, r);
      let m = a1 + v / 2; if (D.some((d) => Math.min(ccw(d, m), ccw(m, d)) < 8)) m += Math.min(10, v / 4);
      const T = P(m, R * 0.9);
      h += `<path d="M${f(p.x)} ${f(p.y)} A${r} ${r} 0 0 0 ${f(q.x)} ${f(q.y)}" class="carc"/><g class="medal"><circle cx="${f(T.x)}" cy="${f(T.y)}" r="17"/><text x="${f(T.x)}" y="${f(T.y + 1)}" text-anchor="middle" dominant-baseline="central">${c.v}°</text></g>`;
    });
    // le sommet O
    h += `<circle cx="${O.x}" cy="${O.y}" r="9" class="ocBoss"/><circle cx="${O.x}" cy="${O.y}" r="2.6" class="bossc"/>`;
    F.cases.forEach((c, i) => {
      const L = isLit(i), { M, r: mr } = medal(D[c.i], c.v), small = mr < 24;
      h += `<text x="${f(M.x)}" y="${f(M.y + 1)}" class="ocVal${L ? '' : ' q'}${small ? ' sm' : ''}" text-anchor="middle" dominant-baseline="central" pointer-events="none">${L ? c.v + '°' : '?'}</text>`;
    });
    D.forEach((d, i) => { const T = P(d, R + 13); h += `<text x="${f(T.x)}" y="${f(T.y)}" class="ocLbl" text-anchor="middle" dominant-baseline="central">${F.L[i]}</text>`; });
    F.cases.forEach((c, i) => { if (!isLit(i)) h += wedge(D[c.i], c.v, R, 'hit', `data-i="${i}"`); });
    const fg = st.finger ?? st.point;
    if (fg !== undefined && fg !== null) { const c = F.cases[fg], { M } = medal(D[c.i], c.v); h += `<text x="${f(M.x + 8)}" y="${f(M.y + 34)}" class="finger" text-anchor="middle" pointer-events="none">👆</text>`; }
    return h + '</svg>';
  }
  /** un vitrail en miniature (accueil, bilan) : allumé en couleur, sinon en grisaille */
  function miniWin(look, lit, cls = 'mini') {
    if (WIN[look] && WIN[look].og) return miniOg(look, lit, cls);
    const S = WIN[look] || WIN.oculus;
    return `<svg viewBox="36 36 328 328" class="${cls}" aria-hidden="true">${OC_DEFS}${S.defs}<circle cx="200" cy="200" r="163" fill="#2a2018"/><circle cx="200" cy="200" r="160" fill="url(#ocVouss)"/><circle cx="200" cy="200" r="154" fill="#120d09"/>`
      + `<g clip-path="url(#ocGlass)">${lit ? `${S.art}<circle cx="200" cy="200" r="150" fill="url(#ocLight)"/>` : `<g filter="url(#ocGris)">${S.art}</g><circle cx="200" cy="200" r="150" fill="url(#ocDull)"/>`}<circle cx="200" cy="200" r="150" fill="url(#ocShine)"/></g>`
      + `<circle cx="200" cy="200" r="150" fill="none" stroke="#0d0906" stroke-width="7"/></svg>`;
  }
  /** la façade de la cathédrale : les 6 vitraux en bas, la grande rose (étape 7) au centre */
  function facadeSVG(info, part = 'A') {
    const W2 = 1000, H2 = 720, r2 = seeded(5);
    let h = `<svg viewBox="0 0 ${W2} ${H2}" class="facade" role="group" aria-label="Façade : choisis un vitrail">${OC_DEFS}
      <defs><linearGradient id="faSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0a14"/><stop offset="1" stop-color="#2a1d14"/></linearGradient>
      <linearGradient id="faStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a745c"/><stop offset="1" stop-color="#4c3d2f"/></linearGradient>
      <clipPath id="faBody"><path d="M40 720 L40 120 L150 120 L150 70 L250 70 L250 120 L330 120 L500 18 L670 120 L750 120 L750 70 L850 70 L850 120 L960 120 L960 720 Z"/></clipPath></defs>
      <rect width="${W2}" height="${H2}" fill="url(#faSky)"/>`;
    // le corps de la façade, en pierres
    h += `<g clip-path="url(#faBody)"><rect width="${W2}" height="${H2}" fill="url(#faStone)"/>`;
    for (let y = 0, row = 0; y < H2; y += 34, row++) { let x = row % 2 ? -30 : 0; while (x < W2) { const w = 70 + Math.floor(r2() * 40); h += `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="30" rx="2" fill="#000" opacity="${(0.04 + r2() * 0.1).toFixed(2)}"/>`; x += w; } }
    h += `<rect width="${W2}" height="${H2}" filter="url(#ocStone)" opacity=".35"/></g>`;
    h += `<path d="M40 720 L40 120 L150 120 L150 70 L250 70 L250 120 L330 120 L500 18 L670 120 L750 120 L750 70 L850 70 L850 120 L960 120 L960 720" fill="none" stroke="#2a1f16" stroke-width="5"/>`;
    // contreforts
    [40, 960].forEach((x) => { h += `<rect x="${x - 14}" y="130" width="28" height="590" fill="#6d5a47" stroke="#2a1f16" stroke-width="3"/>`; });
    // une fenêtre : niche en arc brisé + vitrail + nom + étoiles
    const win = (i, cx, cy, rr) => {
      const z = info[i], cls = `fwin${z.lock ? ' locked' : ''}${z.next ? ' next' : ''}${z.boss ? ' boss' : ''}`;
      if (part === 'B') return lanc(z, i, cls, cx, cy, rr);
      const top = cy - rr * 1.75, nw = rr * 1.22;
      let g = `<g class="${cls}" data-z="${z.idx}" role="button" tabindex="${z.lock ? -1 : 0}" aria-label="${i + 1}. ${z.name}${z.lock ? ' (fermé)' : ''}">`;
      g += `<path d="M${cx - nw} ${cy + rr + 14} L${cx - nw} ${cy - rr * 0.4} Q${cx - nw} ${top + rr * 0.3} ${cx} ${top} Q${cx + nw} ${top + rr * 0.3} ${cx + nw} ${cy - rr * 0.4} L${cx + nw} ${cy + rr + 14} Z" fill="#2b2119" stroke="#1a130d" stroke-width="4"/>`;
      g += `<path d="M${cx - nw + 8} ${cy + rr + 14} L${cx - nw + 8} ${cy - rr * 0.4} Q${cx - nw + 8} ${top + rr * 0.3 + 8} ${cx} ${top + 10} Q${cx + nw - 8} ${top + rr * 0.3 + 8} ${cx + nw - 8} ${cy - rr * 0.4} L${cx + nw - 8} ${cy + rr + 14}" fill="none" stroke="#7d6852" stroke-width="3"/>`;
      g += `<g transform="translate(${cx - rr} ${cy - rr}) scale(${(2 * rr / 328).toFixed(4)})">${miniWin(z.look, z.lit, 'fmini').replace(/^<svg[^>]*>/, '<svg width="328" height="328" viewBox="36 36 328 328">')}</g>`;
      if (z.next) g += `<circle cx="${cx}" cy="${cy}" r="${rr + 5}" class="fnext"/>`;
      if (z.lock) g += `<text x="${cx}" y="${cy + 8}" class="flock" text-anchor="middle">🔒</text>`;
      g += `<text x="${cx}" y="${cy + rr + 42}" class="fname" text-anchor="middle">${i + 1}. ${z.name}</text>`;
      g += `<text x="${cx}" y="${cy + rr + 68}" class="fstars" text-anchor="middle">${'★'.repeat(z.st)}<tspan class="off">${'★'.repeat(3 - z.st)}</tspan></text>`;
      return g + `<rect x="${cx - nw}" y="${top}" width="${nw * 2}" height="${cy + rr + 80 - top}" fill="transparent"/></g>`;
    };
    // une lancette : niche en arc brisé + vitrail + nom + étoiles
    const lanc = (z, i, cls, cx, cy, rr) => {
      const hh = (2 * rr * 392) / 340, top = cy - hh / 2, bot = cy + hh / 2, nw = rr + 12;
      let g = `<g class="${cls}" data-z="${z.idx}" role="button" tabindex="${z.lock ? -1 : 0}" aria-label="${i + 1}. ${z.name}${z.lock ? ' (fermé)' : ''}">`;
      g += `<path d="M${cx - nw} ${bot + 10} L${cx - nw} ${top + hh * 0.42} Q${cx - nw} ${top - 4} ${cx} ${top - 22} Q${cx + nw} ${top - 4} ${cx + nw} ${top + hh * 0.42} L${cx + nw} ${bot + 10} Z" fill="#2b2119" stroke="#1a130d" stroke-width="4"/>`;
      g += `<g transform="translate(${cx - rr} ${top}) scale(${(2 * rr / 340).toFixed(4)})">${miniOg(z.look, z.lit, 'fmini').replace(/^<svg[^>]*>/, '<svg width="340" height="392" viewBox="30 8 340 392">')}</g>`;
      if (z.next) g += `<rect x="${cx - rr - 5}" y="${top - 5}" width="${2 * rr + 10}" height="${hh + 10}" rx="${rr}" class="fnext"/>`;
      if (z.lock) g += `<text x="${cx}" y="${cy + 8}" class="flock" text-anchor="middle">🔒</text>`;
      g += `<text x="${cx}" y="${bot + 36}" class="fname" text-anchor="middle">${i + 1}. ${z.name}</text>`;
      g += `<text x="${cx}" y="${bot + 62}" class="fstars" text-anchor="middle">${'★'.repeat(z.st)}<tspan class="off">${'★'.repeat(3 - z.st)}</tspan></text>`;
      return g + `<rect x="${cx - nw}" y="${top - 22}" width="${nw * 2}" height="${hh + 92}" fill="transparent"/></g>`;
    };
    if (part === 'B') {
      [130, 300, 700, 870].forEach((x, i) => { h += win(i, x, 478, 50); });
      h += win(4, 500, 318, 92);
      return h + '</svg>';
    }
    const xs = [100, 260, 420, 580, 740, 900];
    for (let i = 0; i < 6; i++) h += win(i, xs[i], 520, 56);
    h += win(6, 500, 210, 118);
    return h + '</svg>';
  }
  /* =========================================================
     PARTIE B — les Lancettes : des triangles (chapitre « Triangles », somme des angles = 180°)
     F.kind = 'tri' : des points et des triangles ; les plombs maîtres sont leurs côtés, tracés à la mesure exacte.
     Chaque vitre à trouver est un COIN de triangle. Contraintes : tri (somme 180°) · plat · opp · rect (les deux
     aigus : 90°) · equi (60°) · iso (angles à la base égaux). Le geste des 180° (comme demo-180.js) : quand on
     utilise la somme des angles, les trois coins glissent bout à bout sur un plomb droit et le remplissent.
     ========================================================= */
  const rad = (d) => (d * Math.PI) / 180;
  const dirP = (d, L = 1) => ({ x: L * Math.cos(rad(d)), y: L * Math.sin(rad(d)) });
  const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
  const COUL3 = ['#d64545', '#3b6fd8', '#2f9e5b'];
  // la fenêtre en arc brisé (repère 400 × 400)
  const AX0 = 48, AX1 = 352, AYS = 215, AYB = 384, AR = 190, ACL = AX0 + AR, ACR = AX1 - AR;
  const apexY = (o = 0) => AYS - Math.sqrt((AR + o) ** 2 - (ACL - 200) ** 2);
  const archD = (o = 0) => `M${f(AX0 - o)} ${f(AYB + o)} L${f(AX0 - o)} ${AYS} A${AR + o} ${AR + o} 0 0 1 200 ${f(apexY(o))} A${AR + o} ${AR + o} 0 0 1 ${f(AX1 + o)} ${AYS} L${f(AX1 + o)} ${f(AYB + o)} Z`;
  const inArch = (p, m) => p.x >= AX0 + m && p.x <= AX1 - m && p.y <= AYB - m && (p.y >= AYS || (Math.hypot(p.x - ACL, p.y - AYS) <= AR - m && Math.hypot(p.x - ACR, p.y - AYS) <= AR - m));
  /** un point du bord de la fenêtre, t de 0 à 1 (jambage gauche ↑, arc gauche, arc droit, jambage droit ↓), o = décalage vers l'extérieur */
  function archPt(t, o) {
    const R = AR + o, ay = apexY(o), pa = Math.atan2(ay - AYS, 200 - ACL), pb = Math.atan2(ay - AYS, 200 - ACR);
    if (t < 0.2) return { x: AX0 - o, y: AYB - ((AYB - AYS) * t) / 0.2 };
    if (t < 0.5) { const ph = -Math.PI + (pa + Math.PI) * ((t - 0.2) / 0.3); return { x: ACL + R * Math.cos(ph), y: AYS + R * Math.sin(ph) }; }
    if (t < 0.8) { const ph = pb - pb * ((t - 0.5) / 0.3); return { x: ACR + R * Math.cos(ph), y: AYS + R * Math.sin(ph) }; }
    return { x: AX1 + o, y: AYS + ((AYB - AYS) * (t - 0.8)) / 0.2 };
  }
  /** k valeurs entières dans [lo, hi], écartées d'au moins gap entre elles et des valeurs imposées */
  function pickGaps(lo, hi, k, gap, fixed) {
    if (fixed.some((x) => x < lo || x > hi)) return null;
    for (let t = 0; t < 80; t++) {
      const out = [...fixed]; let ok = true;
      for (let j = 0; j < k; j++) { const v = rand(lo, hi); if (out.some((x) => Math.abs(x - v) < gap)) { ok = false; break; } out.push(v); }
      if (ok) return out.sort((a, b) => a - b);
    }
    return null;
  }
  /* Les modèles de figures (repère mathématique, y vers le haut). Tous les angles sont entiers par construction. */
  const TPL = {
    /** un triangle ABC coupé par des droites issues du sommet C (« cevians ») qui tombent sur la base [AB] */
    fan(o) {
      const k = o.cev || 1, sps = (o.special || []).filter((x) => !(k > 1 && x === 'equi')), sp = sps.length ? pick(sps) : null;
      let al, be, fix = [];
      if (sp === 'alt') { al = rand(35, 66); be = Math.random() < 0.5 ? al : rand(35, 66); fix = [90]; }
      else if (sp === 'equi') { al = 60; fix = [120]; be = rand(24, 38); }
      else if (sp === 'isoSub') { al = rand(25, 40); fix = [2 * al]; be = rand(28, 70); }
      else if (sp === 'isoBig') { al = rand(40, 68); be = al; }
      else { al = rand(32, 80); be = rand(32, 80); }
      const g = 180 - al - be; if (g < 20 * (k + 1) || g > 100 + 4 * k) return null;
      const th = pickGaps(al + 20, 160 - be, k - fix.length, 20, fix);
      if (!th) return null;
      const C = dirP(al, Math.sin(rad(be)) / Math.sin(rad(g))), pts = [{ x: 0, y: 0 }, { x: 1, y: 0 }, C], tris = [];
      th.forEach((t) => pts.push({ x: C.x - C.y / Math.tan(rad(t)), y: 0 }));
      const base = [0, ...th.map((_, j) => 3 + j), 1];
      for (let j = 0; j + 1 < base.length; j++) tris.push([base[j], base[j + 1], 2]);
      return { pts, tris, rots: [0, 6, -6, 12, -12], bigIso: o.special && al === be ? [0, 1, 2] : null };
    },
    /** un pavage : copies d'un même triangle entre deux droites parallèles (sur chaque droite, les 3 coins se rejoignent) */
    strip(o) {
      const al = rand(42, 78), be = rand(42, 78), ga = 180 - al - be; if (ga < 38) return null;
      const w = dirP(al, Math.sin(rad(be)) / Math.sin(rad(ga))), m = o.n || 2, pts = [], tris = [];
      for (let k = 0; k <= m; k++) pts.push({ x: k, y: 0 });
      for (let k = 0; k <= m; k++) pts.push({ x: k + w.x, y: w.y });
      for (let k = 0; k < m; k++) { tris.push([k, k + 1, m + 1 + k]); tris.push([m + 1 + k, k + 1, m + 2 + k]); }
      return { pts, tris, rots: [0, 15, -15, 30, -30, 45, -45, 60, -60, 75, -75, 90], cols: [al, be, ga] };
    },
    /** deux triangles opposés par un sommet (le « nœud papillon »), le haut éventuellement recoupé */
    bow(o) {
      const a = rand(36, 64), b1 = rand(40, 180 - a - 40), b2 = rand(40, 180 - a - 40), d1 = 90 - a / 2 + rand(-12, 12);
      const y1 = 180 - a - b1, y2 = 180 - a - b2, P0 = { x: 0, y: 0 };
      const X = dirP(d1, Math.sin(rad(y1))), Y = dirP(d1 + a, Math.sin(rad(b1)));
      const s2 = 0.6 + Math.random() * 0.3, X2 = dirP(d1 + 180, s2 * Math.sin(rad(y2))), Y2 = dirP(d1 + a + 180, s2 * Math.sin(rad(b2)));
      const pts = [P0, X, Y, X2, Y2], tris = [];
      if (o.bowCev) {
        const lo = y1 + 22, hi = 180 - a - 22; if (hi < lo) return null;
        const ph = rand(lo, hi), PZ = (dist(P0, X) * Math.sin(rad(180 - a - ph))) / Math.sin(rad(ph));
        pts.push(dirP(d1 + a, PZ)); tris.push([0, 1, 5], [5, 1, 2]);
      } else tris.push([0, 1, 2]);
      tris.push([0, 3, 4]);
      return { pts, tris, rots: [0, 8, -8, 16, -16] };
    },
  };
  /** place la figure dans la fenêtre, le plus grand possible (on essaie plusieurs orientations) */
  function fitArch(T) {
    let best = null;
    for (const r0 of T.rots) {
      const c = Math.cos(rad(r0)), s = Math.sin(rad(r0));
      const Q = T.pts.map((p) => ({ x: p.x * c - p.y * s, y: -(p.x * s + p.y * c) }));
      const xs = Q.map((p) => p.x), ys = Q.map((p) => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      let sc = Math.min((AX1 - AX0 - 44) / (x1 - x0 || 1), (AYB - apexY() - 48) / (y1 - y0 || 1));
      const place = (k) => Q.map((p) => ({ x: 200 + (p.x - (x0 + x1) / 2) * k, y: AYB - 24 - (y1 - p.y) * k }));
      let P2 = place(sc), n = 0;
      while (!P2.every((p) => inArch(p, 22)) && n++ < 80) { sc *= 0.97; P2 = place(sc); }
      if (n >= 80) continue;
      // centrer verticalement dans la place libre, si la fenêtre le permet
      const slack = AYB - 24 - (apexY() + 46) - (y1 - y0) * sc;
      for (const fr of [0.5, 0.3, 0.15]) { const up = P2.map((p) => ({ x: p.x, y: p.y - slack * fr })); if (slack > 0 && up.every((p) => inArch(p, 22))) { P2 = up; break; } }
      if (!best || sc > best.sc) best = { sc, pts: P2 };
    }
    return best && best.pts;
  }
  const angTo = (p, q) => norm((Math.atan2(-(q.y - p.y), q.x - p.x) * 180) / Math.PI);
  function buildTri(o) {
    for (let tries = 0; tries < 300; tries++) {
      const T = TPL[pick([].concat(o.tpl || 'fan'))](o); if (!T) continue;
      const pts = fitArch(T); if (!pts) continue;
      const cases = [], tris = []; let bad = false;
      T.tris.forEach((t, ti) => {
        const [A, B, C] = t.map((k) => pts[k]), la = dist(B, C), lb = dist(A, C), lc = dist(A, B), per = la + lb + lc;
        const area = Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / 2, rho = (2 * area) / per;
        if (rho < (o.minR || 28)) bad = true;
        const tr = { p: t, rho, area, c: [], I: { x: (la * A.x + lb * B.x + lc * C.x) / per, y: (la * A.y + lb * B.y + lc * C.y) / per }, G: { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 } };
        t.forEach((p, k) => {
          const q = t[(k + 1) % 3], r = t[(k + 2) % 3];
          let s = angTo(pts[p], pts[q]), a = norm(angTo(pts[p], pts[r]) - s), from = q, to = r;
          if (a > 180) { s = angTo(pts[p], pts[r]); a = 360 - a; from = r; to = q; }
          const v = Math.round(a); if (Math.abs(a - v) > 0.35 || v < 15) bad = true;
          tr.c.push(cases.length); cases.push({ v, at: p, s, a, from, to, tri: ti });
        });
        tris.push(tr);
      });
      // pas d'angle droit « par hasard » sans codage (hors étapes des triangles particuliers)
      if (bad || (!o.special && cases.some((c) => c.v === 90))) continue;
      const cons = [], keys = new Set();
      const addC = (c, key) => { if (keys.has(key)) return; keys.add(key); cons.push(c); };
      tris.forEach((t, ti) => cons.push({ t: 'tri', set: [...t.c], tri: ti }));
      // autour de chaque point : angle plat (les coins d'un même côté d'une droite) et angles opposés par le sommet
      pts.forEach((_, p) => {
        const here = cases.map((c, i) => i).filter((i) => cases[i].at === p);
        const nb = [...new Set(T.tris.filter((t) => t.includes(p)).flatMap((t) => t.filter((x) => x !== p)))];
        nb.forEach((u) => nb.forEach((w) => {
          const du = angTo(pts[p], pts[u]); if (Math.abs(norm(angTo(pts[p], pts[w]) - du) - 180) > 0.5) return;
          const set = here.filter((i) => norm(cases[i].s - du + 0.5) - 0.5 + cases[i].a <= 180.5);
          if (set.length > 1 && Math.abs(set.reduce((t, i) => t + cases[i].a, 0) - 180) < 0.6) addC({ t: 'plat', set, at: p, p: u, q: w }, 'p' + [...set].sort().join());
        }));
        here.forEach((i) => here.forEach((j) => { if (i < j && Math.abs(norm(cases[j].s - cases[i].s) - 180) < 0.5 && Math.abs(cases[i].a - cases[j].a) < 0.5) addC({ t: 'opp', a: i, b: j }, 'o' + i + ',' + j); }));
      });
      // triangles particuliers (codés sur la figure)
      const fixed = new Set(), rights = [], ticks = [];
      if (o.special) {
        tris.forEach((t, ti) => {
          const v = t.c.map((i) => cases[i].v), r = v.indexOf(90);
          if (r >= 0) { fixed.add(t.c[r]); rights.push(t.c[r]); cons.push({ t: 'rect', set: t.c.filter((_, k) => k !== r), tri: ti, right: t.c[r] }); }
          else if (v.every((x) => x === 60)) { cons.push({ t: 'equi', set: [...t.c], tri: ti }); [0, 1, 2].forEach((k) => ticks.push([t.p[k], t.p[(k + 1) % 3]])); }
          else for (let k = 0; k < 3; k++) { const a = (k + 1) % 3, b = (k + 2) % 3; if (v[a] === v[b] && v[k] !== v[a]) { cons.push({ t: 'iso', a: t.c[a], b: t.c[b], apex: t.c[k], tri: ti }); ticks.push([t.p[k], t.p[a]], [t.p[k], t.p[b]]); } }
        });
        if (T.bigIso) { const [A, B, C] = T.bigIso; cons.push({ t: 'iso', a: cases.findIndex((c) => c.at === A), b: cases.findIndex((c) => c.at === B), apex: null, big: [A, B, C] }); ticks.push([A, C], [B, C]); }
        if (o.need && !cons.some((c) => c.t === 'rect' || c.t === 'equi' || c.t === 'iso')) continue;
      }
      // codage des côtés égaux : une classe de longueur = un nombre de traits
      const tk = [], lens = [], seen = new Set();
      ticks.forEach(([p, q]) => {
        const key = Math.min(p, q) + '-' + Math.max(p, q); if (seen.has(key)) return; seen.add(key);
        const l = dist(pts[p], pts[q]); let g = lens.findIndex((x) => Math.abs(x - l) < 1.5); if (g < 0) { lens.push(l); g = lens.length - 1; }
        tk.push({ p, q, n: g + 1 });
      });
      const segs = [], sk = new Set();
      T.tris.forEach((t) => [0, 1, 2].forEach((k) => { const p = t[k], q = t[(k + 1) % 3], key = Math.min(p, q) + '-' + Math.max(p, q); if (!sk.has(key)) { sk.add(key); segs.push([p, q]); } }));
      const L = shuffle([...LET]).slice(0, pts.length);
      cases.forEach((c) => {
        const t = tris[c.tri], V = pts[c.at], oth = t.p.filter((x) => x !== c.at), hV = (2 * t.area) / dist(pts[oth[0]], pts[oth[1]]);
        c.nm = L[c.from] + L[c.at] + L[c.to];
        c.M = { x: V.x + (t.I.x - V.x) * 0.6, y: V.y + (t.I.y - V.y) * 0.6 };
        c.mr = Math.max(13, Math.min(21, t.rho * 0.6 - 2));
        c.R = Math.min(hV - 5, dist(V, c.M) + c.mr + 26);
        const m1 = { x: (V.x + pts[c.from].x) / 2, y: (V.y + pts[c.from].y) / 2 }, m2 = { x: (V.x + pts[c.to].x) / 2, y: (V.y + pts[c.to].y) / 2 };
        c.kite = `M${f(V.x)} ${f(V.y)} L${f(m1.x)} ${f(m1.y)} L${f(t.G.x)} ${f(t.G.y)} L${f(m2.x)} ${f(m2.y)} Z`;
      });
      tris.forEach((t) => { t.nm = t.p.map((p) => L[p]).join(''); });
      const F = { kind: 'tri', pts, L, cases, tris, cons, comp: [], bisec: [], rights, fixed, ticks: tk, segs, cols: T.cols || null, dirs: [] };
      if (!chooseGivens(F, o)) continue;
      return F;
    }
    return null;
  }

  /* ---------- Dessin de la lancette ---------- */
  const polyD = (Q) => 'M' + Q.map((p) => `${f(p.x)} ${f(p.y)}`).join(' L') + ' Z';
  const uP = (V, d, r) => ({ x: V.x + r * Math.cos(rad(d)), y: V.y - r * Math.sin(rad(d)) });
  /** secteur angulaire d'un coin (bords sur les côtés du triangle, arc courbe) */
  const secD = (V, s, a, r) => { const p = uP(V, s, r), q = uP(V, s + a, r); return `M${f(V.x)} ${f(V.y)} L${f(p.x)} ${f(p.y)} A${f(r)} ${f(r)} 0 0 0 ${f(q.x)} ${f(q.y)} Z`; };
  const arcD = (V, s, a, r) => { const p = uP(V, s, r), q = uP(V, s + a, r); return `M${f(p.x)} ${f(p.y)} A${f(r)} ${f(r)} 0 0 0 ${f(q.x)} ${f(q.y)}`; };
  const OG_DEFS = `<defs><linearGradient id="ogStone" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#a08870"/><stop offset=".5" stop-color="#735e4a"/><stop offset="1" stop-color="#3a2e23"/></linearGradient></defs>`;
  const OG_BOX = '<rect x="30" y="10" width="340" height="385"';
  /** l'encadrement de pierre : claveaux, et 18 petits quadrilobes qui s'allument avec le progrès */
  function ogFrame(frac) {
    let h = `<rect x="30" y="${AYB + 2}" width="340" height="18" fill="#3a2e23"/><path d="${archD(18)}" fill="#1c150f"/><path d="${archD(16)}" fill="url(#ogStone)"/>`;
    for (let k = 1; k < 16; k++) { const t = 0.2 + (0.6 * k) / 16, a = archPt(t, 1), b = archPt(t, 16); h += `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" class="ocj"/>`; }
    [0.07, 0.14, 0.86, 0.93].forEach((t) => { const a = archPt(t, 1), b = archPt(t, 16); h += `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" class="ocj"/>`; });
    h += `<path d="${archD(16)}" filter="url(#ocStone)" opacity=".35"/>`;
    const N = 18, on = Math.round(frac * N);
    for (let k = 0; k < N; k++) {
      const C = archPt((k + 0.5) / N, 9), lit = k < on, pal = OC_PAL[k % 6];
      h += `<path d="${qf(C.x, C.y, 4.8, 5.8)}" fill="#120d09"/><path d="${qf(C.x, C.y, 3.9, 4.6)}" fill="${lit ? pal[k % 2] : '#7c7f78'}" class="ocOpen${lit ? ' on' : ''}"/><circle cx="${f(C.x)}" cy="${f(C.y)}" r="1.8" fill="${lit ? pal[2] : '#55584f'}"/>`;
    }
    return h + `<path d="${archD(3)}" class="ocTore"/><path d="${archD(3)}" class="ocToreH"/>`;
  }
  /** le geste des 180° : les trois coins du triangle quittent la figure et se posent bout à bout sur un plomb droit */
  function gesteSVG(F, set) {
    const D = 4.8, kt = '0;.2;.6;1', Q = { x: 200, y: 352 };
    let cum = 0, g = '';
    set.forEach((i, k) => {
      const c = F.cases[i], V = F.pts[c.at], R = ((((c.s - cum) % 360) + 540) % 360) - 180;
      g += `<g transform="translate(${f(V.x)} ${f(V.y)})"><animateTransform attributeName="transform" type="translate" values="${f(V.x)} ${f(V.y)};${f(V.x)} ${f(V.y)};${Q.x} ${Q.y};${Q.x} ${Q.y}" keyTimes="${kt}" dur="${D}s" fill="freeze"/>`
        + `<g><animateTransform attributeName="transform" type="rotate" values="0;0;${f(R)};${f(R)}" keyTimes="${kt}" dur="${D}s" fill="freeze"/><path d="${secD({ x: 0, y: 0 }, c.s, c.a, 42)}" fill="${COUL3[k]}" stroke="#fff8e0" stroke-width="1.6" stroke-linejoin="round"/></g></g>`;
      cum += c.a;
    });
    return `<g class="geste" pointer-events="none" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.9;1" dur="${D}s" fill="freeze"/>`
      + `<rect x="128" y="296" width="144" height="92" rx="14" fill="#0d0906" opacity=".8"/><path d="M140 ${Q.y} L260 ${Q.y}" stroke="#e8c66a" stroke-width="5" stroke-linecap="round"/>${g}`
      + `<text x="200" y="376" text-anchor="middle" dominant-baseline="central" class="gesteT" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.6;.66;1" dur="${D}s" fill="freeze"/>angle plat : 180°</text></g>`;
  }
  /** la lancette : même principe que la rose (dessin en grisaille, couleur dans les vitres connues) */
  function ogiveSVG(F, st, look) {
    const S = WIN[look] || WIN.belle, lit = st.lit || new Map(), P3 = F.pts;
    const isLit = (i) => F.given.has(i) || lit.has(i), full = (t) => t.c.every(isLit);
    const rnd = seeded(F.cases.reduce((s, c) => s * 31 + c.v, 7));
    let defs = '', litClip = '', fresh = '', over = '', fine = '', fx = '', marks = '';
    F.tris.forEach((t) => { if (full(t) && !t.c.includes(st.fresh)) litClip += `<path d="${polyD(t.p.map((k) => P3[k]))}"/>`; });
    F.cases.forEach((c, i) => {
      const L = isLit(i), t = F.tris[c.tri], V = P3[c.at], M = c.M, mr = c.mr, sec = secD(V, c.s, c.a, c.R);
      if (L && st.fresh === i) {
        defs += `<clipPath id="ocFw"><path d="${full(t) ? polyD(t.p.map((k) => P3[k])) : sec}"/></clipPath><clipPath id="ocFc"><circle cx="${f(M.x)}" cy="${f(M.y)}" r="0"><animate attributeName="r" from="0" to="300" dur="1.3s" fill="freeze" calcMode="spline" keySplines=".3 0 .4 1" keyTimes="0;1"/></circle></clipPath>`;
        fresh = `<g clip-path="url(#ocFw)"><g clip-path="url(#ocFc)">${S.art}${OG_BOX} fill="url(#ocLight)"/></g></g>`;
        fx += `<g class="ocSpark" style="transform-origin:${f(M.x)}px ${f(M.y)}px"><path d="M${f(M.x)} ${f(M.y - 24)} L${f(M.x + 4)} ${f(M.y - 4)} L${f(M.x + 24)} ${f(M.y)} L${f(M.x + 4)} ${f(M.y + 4)} L${f(M.x)} ${f(M.y + 24)} L${f(M.x - 4)} ${f(M.y + 4)} L${f(M.x - 24)} ${f(M.y)} L${f(M.x - 4)} ${f(M.y - 4)} Z"/></g>`;
      } else if (L && (!full(t) || t.c.includes(st.fresh))) litClip += `<path d="${sec}"/>`;
      if (!L && st.sel === i) over += `<path d="${sec}" class="ocSelFill"/>`;
      if (st.flash && st.flash.includes(i)) over += `<path d="${sec}" class="ocFlashW"/>`;
      // l'arc qui désigne l'angle (couleurs du pavage : les coins égaux ont la même couleur)
      const ra = Math.min(17, dist(V, M) - mr - 3);
      const col = F.cols ? COUL3[F.cols.indexOf(c.v)] || '#f3d48a' : '#f3d48a';
      if (!F.fixed.has(i) && ra > 7) marks += `<path d="${arcD(V, c.s, c.a, ra)}" class="ogArcB"/><path d="${arcD(V, c.s, c.a, ra)}" class="ogArc" stroke="${col}"/>`;
      if (F.fixed.has(i)) return;
      const own = lit.get(i); if (own === 'c0' || own === 'c1') fine += `<circle cx="${f(M.x)}" cy="${f(M.y)}" r="${f(mr + 3.5)}" fill="none" stroke="${own === 'c0' ? '#ff9f1c' : '#2fb6e8'}" stroke-width="5"/>`;
      fine += `<circle cx="${f(M.x)}" cy="${f(M.y)}" r="${f(mr)}" fill="${L ? '#d4a238' : '#8b8c86'}" stroke="${INK}" stroke-width="2.4"/><circle cx="${f(M.x)}" cy="${f(M.y)}" r="${f(mr - 4)}" fill="${L ? 'url(#ocParch)' : '#d6d5cd'}" stroke="${INK}" stroke-width="1.6"/>`;
      for (let k = 0; k < 10; k++) { const a = rad(k * 36); fine += `<circle cx="${f(M.x + (mr - 2) * Math.cos(a))}" cy="${f(M.y + (mr - 2) * Math.sin(a))}" r="1" fill="${L ? '#fff3c2' : '#c4c5be'}"/>`; }
      if (!L && st.bad === i) {
        let d = `M${f(M.x)} ${f(M.y)}`, d2 = d; const a0 = c.s + c.a / 2;
        for (let j = 1; j <= 4; j++) { const Q = uP(M, a0 + 180 + (rnd() - 0.5) * 50, j * 9); d += ` L${f(Q.x)} ${f(Q.y)}`; }
        for (let j = 1; j <= 3; j++) { const Q = uP(M, a0 + (rnd() - 0.5) * 40, j * 8); d2 += ` L${f(Q.x)} ${f(Q.y)}`; }
        fx += `<path d="${d}" class="ocCrack"/><path d="${d2}" class="ocCrack"/>`;
      }
    });
    const frac = (F.given.size + lit.size) / F.cases.length;
    let h = `<svg viewBox="0 0 400 400" class="rose oculus ogive win-${look}" role="img" aria-label="Vitrail en ogive : des triangles">${OC_DEFS}${OG_DEFS}${S.defs}<defs>${defs}<clipPath id="ogGlass"><path d="${archD(0)}"/></clipPath><clipPath id="ocLit">${litClip}</clipPath></defs>${OC_WALL}${ogFrame(frac)}`;
    h += `<g clip-path="url(#ogGlass)"><g filter="url(#ocGris)">${S.art}</g>${OG_BOX} fill="url(#ocDull)"/>`;
    h += `<g clip-path="url(#ocLit)">${S.art}${OG_BOX} fill="url(#ocLight)"/></g>${fresh}`;
    h += `${OG_BOX} filter="url(#ocNoise)" class="ocTex"/>${OG_BOX} fill="url(#ocShine)"/>${over}</g>`;
    // plombs maîtres : les côtés des triangles, et le bord de la fenêtre
    F.segs.forEach(([p, q]) => { h += lead(`M${f(P3[p].x)} ${f(P3[p].y)} L${f(P3[q].x)} ${f(P3[q].y)}`, 7); });
    h += lead(archD(0), 9);
    h += marks + fine;
    if (st.sel !== null && st.sel !== undefined && !isLit(st.sel)) { const c = F.cases[st.sel]; h += `<path d="${secD(P3[c.at], c.s, c.a, c.R - 3)}" class="ocSel"/>`; }
    (st.hint || []).forEach((i) => { const c = F.cases[i]; h += `<path d="${secD(P3[c.at], c.s, c.a, c.R - 2)}" class="hl"/>`; });
    h += fx;
    // codages : angle droit, côtés égaux
    F.rights.forEach((i) => { const c = F.cases[i], V = P3[c.at], A = uP(V, c.s, 15), B = uP(V, c.s + 90, 15), Cc = { x: A.x + B.x - V.x, y: A.y + B.y - V.y }; h += `<path d="M${f(A.x)} ${f(A.y)} L${f(Cc.x)} ${f(Cc.y)} L${f(B.x)} ${f(B.y)}" class="code"/>`; });
    F.ticks.forEach(({ p, q, n }) => {
      const A = P3[p], B = P3[q], l = dist(A, B), ux = (B.x - A.x) / l, uy = (B.y - A.y) / l, mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      for (let k = 0; k < n; k++) { const o = (k - (n - 1) / 2) * 5, cx = mx + ux * o, cy = my + uy * o; h += `<path d="M${f(cx - uy * 7)} ${f(cy + ux * 7)} L${f(cx + uy * 7)} ${f(cy - ux * 7)}" class="code tick"/>`; }
    });
    P3.forEach((p) => { h += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="5" class="ocBoss"/>`; });
    F.cases.forEach((c, i) => {
      if (F.fixed.has(i)) return;
      const L = isLit(i), small = c.mr < 18;
      h += `<text x="${f(c.M.x)}" y="${f(c.M.y + 1)}" class="ocVal${L ? '' : ' q'}${small ? ' sm' : ''}" text-anchor="middle" dominant-baseline="central" pointer-events="none">${L ? c.v + '°' : '?'}</text>`;
    });
    // les lettres, à l'extérieur de la figure
    P3.forEach((p, k) => {
      let dx = 0, dy = 0;
      F.tris.forEach((t) => { if (t.p.includes(k)) { const l = dist(p, t.G) || 1; dx += (p.x - t.G.x) / l; dy += (p.y - t.G.y) / l; } });
      const l = Math.hypot(dx, dy); if (l < 0.3) { dx = 0; dy = -1; } else { dx /= l; dy /= l; }
      h += `<text x="${f(p.x + dx * 16)}" y="${f(p.y + dy * 16)}" class="ocLbl" text-anchor="middle" dominant-baseline="central">${F.L[k]}</text>`;
    });
    F.cases.forEach((c, i) => { if (!isLit(i)) h += `<path d="${c.kite}" class="hit" data-i="${i}"/>`; });
    const fg = st.finger ?? st.point;
    if (fg !== undefined && fg !== null) { const M = F.cases[fg].M; h += `<text x="${f(M.x + 8)}" y="${f(M.y + 32)}" class="finger" text-anchor="middle" pointer-events="none">👆</text>`; }
    if (st.geste) h += gesteSVG(F, st.geste);
    return h + '</svg>';
  }
  /** une lancette en miniature (accueil, bilan) */
  function miniOg(look, lit, cls = 'mini') {
    const S = WIN[look];
    return `<svg viewBox="30 8 340 392" class="${cls} og" aria-hidden="true">${OC_DEFS}${S.defs}<defs><clipPath id="ogGlassM"><path d="${archD(0)}"/></clipPath></defs><path d="${archD(10)}" fill="#2a2018"/><path d="${archD(6)}" fill="#120d09"/>`
      + `<g clip-path="url(#ogGlassM)">${lit ? `${S.art}${OG_BOX} fill="url(#ocLight)"/>` : `<g filter="url(#ocGris)">${S.art}</g>${OG_BOX} fill="url(#ocDull)"/>`}${OG_BOX} fill="url(#ocShine)"/></g>`
      + `<path d="${archD(0)}" fill="none" stroke="#0d0906" stroke-width="7"/></svg>`;
  }

  /* ---------- Les cinq lancettes (un seul dessin chacune, tout l'ornement est courbe) ---------- */
  /** une forme organique fermée (morceau de verre irrégulier) */
  const blobD = (cx, cy, r, rnd, n = 7, k = 0.35) => {
    const P2 = Array.from({ length: n }, (_, j) => { const a = (j / n) * Math.PI * 2 + rnd() * 0.4, rr = r * (1 - k / 2 + rnd() * k); return { x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a) }; });
    const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    let d = `M${f(mid(P2[n - 1], P2[0]).x)} ${f(mid(P2[n - 1], P2[0]).y)}`;
    P2.forEach((p, j) => { const m = mid(p, P2[(j + 1) % n]); d += ` Q${f(p.x)} ${f(p.y)} ${f(m.x)} ${f(m.y)}`; });
    return d + ' Z';
  };
  /** une feuille en amande, pointe vers l'angle a (degrés écran), longueur l, largeur w */
  const leafD = (x, y, a, l, w) => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a)), T = (u, v) => `${f(x + u * c - v * s)} ${f(y + u * s + v * c)}`;
    return `M${T(0, 0)} Q${T(l * 0.45, -w)} ${T(l, 0)} Q${T(l * 0.45, w)} ${T(0, 0)} Z`;
  };
  const strokeP = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;

  /* B1 — Inspiré de « Notre-Dame de la Belle Verrière » (cathédrale de Chartres) :
     la Vierge en majesté, robe bleu clair, sur fond rubis ; l'Enfant sur ses genoux ; la colombe au-dessus ;
     anges dans des médaillons sur le bleu de Chartres ; bordure perlée. */
  const BV_ART = (() => {
    const r = seeded(31);
    let h = `${OG_BOX} fill="#1b3a94"/>`;
    // semis de petites fleurs rouges et or sur le bleu (fond en losanges courbes)
    for (let y = 18; y < 400; y += 22) for (let x = 36 + ((y / 22) % 2) * 11; x < 370; x += 22) {
      h += `<path d="${qf(x, y, 3.4, 4.2)}" fill="${r() < 0.5 ? '#a3142a' : '#24489f'}" stroke="${INK}" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="1.4" fill="#e8b22e"/>`;
    }
    h += `<g fill="none" stroke="#0f2262" stroke-width=".8" opacity=".6">${Array.from({ length: 20 }, (_, k) => `<path d="M30 ${10 + k * 20} q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/>`).join('')}</g>`;
    // mandorle rubis derrière la Vierge
    h += `<path d="M200 46 C292 70 318 220 296 330 Q250 392 200 392 Q150 392 104 330 C82 220 108 70 200 46 Z" fill="#a3142a" stroke="${INK}" stroke-width="3"/>`;
    h += `<path d="M200 60 C280 84 302 220 282 324 Q244 380 200 380 Q156 380 118 324 C98 220 120 84 200 60 Z" fill="none" stroke="#e8b22e" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>`;
    for (let k = 0; k < 40; k++) { const x = 120 + r() * 160, y = 80 + r() * 290; h += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1 + r() * 2)}" fill="#c8343f" opacity=".7"/>`; }
    // trône (arc doré), coussin vert
    h += `<path d="M132 262 Q132 214 200 212 Q268 214 268 262 L268 300 Q200 316 132 300 Z" fill="#e3b23c" stroke="${INK}" stroke-width="2.5"/><path d="M140 252 Q200 232 260 252 Q200 270 140 252 Z" fill="#1c7f4b" stroke="${INK}" stroke-width="1.8"/>`;
    // la Vierge : auréole, couronne, voile, visage, manteau bleu clair, robe pourpre
    h += `<circle cx="200" cy="112" r="34" fill="#e8b22e" stroke="${INK}" stroke-width="2.5"/><circle cx="200" cy="112" r="27" fill="none" stroke="#fff1b0" stroke-width="2" stroke-dasharray="2 5"/>`;
    h += `<path d="M178 96 l5 -14 l6 9 l11 -15 l11 15 l6 -9 l5 14 Z" fill="#f2c23c" stroke="${INK}" stroke-width="1.5"/><circle cx="200" cy="80" r="2.6" fill="#c8343f"/><circle cx="186" cy="87" r="2" fill="#2457c4"/><circle cx="214" cy="87" r="2" fill="#2457c4"/>`;
    h += `<path d="M176 104 Q172 140 160 158 Q200 150 240 158 Q228 140 224 104 Q200 92 176 104 Z" fill="#cfe0f2" stroke="${INK}" stroke-width="2"/>`;
    h += `<ellipse cx="200" cy="118" rx="14" ry="17" fill="#f1dcc0" stroke="${INK}" stroke-width="1.8"/><path d="M193 115 q3 -2 5 0 M203 115 q3 -2 5 0 M197 128 q3 2 6 0" fill="none" stroke="#5a3a26" stroke-width="1.2" stroke-linecap="round"/>`;
    h += `<path d="M160 158 Q132 240 120 360 Q200 378 280 360 Q268 240 240 158 Q200 148 160 158 Z" fill="#7fa9dc" stroke="${INK}" stroke-width="2.6"/>`;
    h += `<path d="M184 160 Q178 250 172 362 L228 362 Q222 250 216 160 Z" fill="#7b2f6e" stroke="${INK}" stroke-width="1.8"/>`;
    h += `<g fill="none" stroke="#3d5f93" stroke-width="2" stroke-linecap="round"><path d="M150 210 Q140 280 136 350"/><path d="M162 230 Q156 300 154 356"/><path d="M250 210 Q260 280 264 350"/><path d="M238 230 Q244 300 246 356"/></g>`;
    h += `<g fill="none" stroke="#e8b22e" stroke-width="2.2"><path d="M160 158 Q200 172 240 158"/><path d="M122 352 Q200 370 278 352"/></g>`;
    // mains, l'Enfant (auréole crucifère, robe rouge), bénissant
    h += `<circle cx="200" cy="208" r="17" fill="#e8b22e" stroke="${INK}" stroke-width="1.8"/><path d="M200 193 L200 223 M185 208 L215 208" stroke="#a3142a" stroke-width="3"/><circle cx="200" cy="208" r="10" fill="#f1dcc0" stroke="${INK}" stroke-width="1.5"/>`;
    h += `<path d="M186 220 Q178 256 182 286 Q200 296 218 286 Q222 256 214 220 Q200 214 186 220 Z" fill="#b3162d" stroke="${INK}" stroke-width="2"/><path d="M214 236 q12 -6 14 -16" stroke="#f1dcc0" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    h += `<ellipse cx="164" cy="270" rx="7" ry="5" fill="#f1dcc0" stroke="${INK}"/><ellipse cx="236" cy="270" rx="7" ry="5" fill="#f1dcc0" stroke="${INK}"/>`;
    // la colombe et ses rayons
    h += `<circle cx="200" cy="52" r="15" fill="#f3e6b8" stroke="${INK}" stroke-width="1.6"/><path d="M188 54 Q196 44 200 50 Q206 40 214 46 Q206 52 204 58 Q196 62 188 54 Z" fill="#fff" stroke="${INK}" stroke-width="1"/>`;
    for (let k = 0; k < 7; k++) { const a = rad(30 + k * 20); h += strokeP(`M${f(200 + 18 * Math.cos(a))} ${f(64 + 18 * Math.sin(a))} q${f(6 * Math.cos(a) + 3)} ${f(6 * Math.sin(a))} ${f(14 * Math.cos(a))} ${f(14 * Math.sin(a))}`, '#e8b22e', 1.6); }
    // anges en médaillons
    [[82, 128, '#b3162d', '#1c7f4b'], [318, 128, '#1c7f4b', '#b3162d'], [80, 268, '#e3b23c', '#b3162d'], [320, 268, '#b3162d', '#e8b22e'], [92, 352, '#1c7f4b', '#e8b22e'], [308, 352, '#e3b23c', '#1c7f4b']].forEach(([x, y, robe, aile]) => {
      h += `<circle cx="${x}" cy="${y}" r="28" fill="#a3142a" stroke="${INK}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="24" fill="#24489f" stroke="#e8b22e" stroke-width="2"/>`;
      h += `<path d="M${x - 4} ${y - 4} Q${x - 22} ${y - 18} ${x - 18} ${y + 6} Q${x - 10} ${y + 2} ${x - 4} ${y + 4} Z" fill="${aile}" stroke="${INK}" stroke-width=".8"/><path d="M${x + 4} ${y - 4} Q${x + 22} ${y - 18} ${x + 18} ${y + 6} Q${x + 10} ${y + 2} ${x + 4} ${y + 4} Z" fill="${aile}" stroke="${INK}" stroke-width=".8"/>`;
      h += perso(x, y + 2, 1.15, robe, '#f3e6b8', false);
    });
    // bordure perlée le long de la fenêtre
    h += `<path d="${archD(-7)}" fill="none" stroke="#b3162d" stroke-width="9"/><path d="${archD(-7)}" fill="none" stroke="#e8b22e" stroke-width="9" stroke-dasharray="9 9"/><path d="${archD(-7)}" fill="none" stroke="#fff6d8" stroke-width="3.4" stroke-dasharray="0 9" stroke-linecap="round"/>`;
    return h;
  })();

  /* B2 — Inspiré des grisailles cisterciennes (abbaye d'Aubazine) : verre presque incolore peint de rinceaux,
     réseau d'anneaux entrelacés, quelques touches de couleur (jaune d'argent, rouge, bleu) aux croisements. */
  const GR_ART = (() => {
    const r = seeded(12);
    let h = `${OG_BOX} fill="#dfe3d2"/>`;
    for (let k = 0; k < 220; k++) h += `<path d="${blobD(30 + r() * 340, 10 + r() * 385, 10 + r() * 14, r, 6, 0.5)}" fill="${pick2(r, ['#e9ecdc', '#d4dbc6', '#e4e1cb', '#cfd8cc', '#edeee2'])}" opacity=".85"/>`;
    // rinceaux peints en grisaille (brun fin)
    for (let y = 40; y < 400; y += 56) for (let x = 46 + ((y / 56) % 2) * 28; x < 370; x += 56) {
      for (let k = 0; k < 4; k++) { const a = k * 90 + 45; h += strokeP(`M${x} ${y} q${f(10 * Math.cos(rad(a)) - 6 * Math.sin(rad(a)))} ${f(10 * Math.sin(rad(a)) + 6 * Math.cos(rad(a)))} ${f(18 * Math.cos(rad(a)))} ${f(18 * Math.sin(rad(a)))}`, '#6b5a3c', 1.5, 'opacity=".75"'); h += `<path d="${leafD(x + 18 * Math.cos(rad(a)), y + 18 * Math.sin(rad(a)), a + 30, 9, 3.4)}" fill="#8a7a58" opacity=".55"/>`; }
      h += `<circle cx="${x}" cy="${y}" r="3.2" fill="none" stroke="#6b5a3c" stroke-width="1.2" opacity=".7"/>`;
    }
    // anneaux entrelacés (rubans clairs cernés de plomb)
    for (let y = 12; y < 420; y += 56) for (let x = 18; x < 400; x += 56) {
      h += `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#f4f1df" stroke-width="4.2"/>`;
    }
    for (let y = 12; y < 420; y += 56) for (let x = 18; x < 400; x += 56) {
      [[28, 0], [0, 28]].forEach(([dx, dy], j) => { const cx = x + dx, cy = y + dy; h += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${j ? '#b3162d' : '#2457c4'}" stroke="${INK}" stroke-width="1.6"/>`; });
      h += `<path d="${qf(x, y, 6, 7.4)}" fill="#e8b22e" stroke="${INK}" stroke-width="1.4"/>`;
    }
    h += `<path d="${archD(-7)}" fill="none" stroke="#e8b22e" stroke-width="10"/><path d="${archD(-7)}" fill="none" stroke="#b3162d" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`;
    return h;
  })();
  function pick2(r, a) { return a[Math.floor(r() * a.length)]; }

  /* B3 — Inspiré de « l'Arbre de vie » d'Henri Matisse (chapelle du Rosaire, Vence) :
     grandes feuilles jaune citron, pétales bleu outremer et vert bouteille, sur un fond clair ondulé. */
  const MT_ART = (() => {
    const r = seeded(8);
    let h = `${OG_BOX} fill="#f4efe0"/>`;
    // bandes verticales ondulées (bleu, vert) : le fond rythmé du vitrail
    const cols = ['#1f4fae', '#1e7a46', '#1f4fae', '#1e7a46', '#1f4fae', '#1e7a46', '#1f4fae'];
    for (let j = 0; j < 7; j++) {
      const x0 = 30 + j * 49, w = 49, c = cols[j];
      let d = `M${x0} 10`; for (let y = 10; y < 400; y += 40) d += ` Q${x0 + (j % 2 ? 6 : -6)} ${y + 20} ${x0} ${y + 40}`;
      d += ` L${x0 + w} 410`; for (let y = 410; y > 10; y -= 40) d += ` Q${x0 + w + (j % 2 ? -6 : 6)} ${y - 20} ${x0 + w} ${y - 40}`;
      h += `<path d="${d} Z" fill="${c}" opacity=".9"/>`;
    }
    // les feuilles jaunes (philodendron stylisé, lobées) et les pétales
    const bigLeaf = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 40 C-6 24 -30 26 -30 6 C-30 -10 -14 -12 -12 -20 C-18 -34 -4 -44 0 -46 C4 -44 18 -34 12 -20 C14 -12 30 -10 30 6 C30 26 6 24 0 40 Z" fill="#f2d43a" stroke="${INK}" stroke-width="2.4"/><path d="M0 38 Q-2 0 0 -40" fill="none" stroke="#c9a51c" stroke-width="2"/></g>`;
    for (let y = 40, row = 0; y < 420; y += 62, row++) for (let x = 54 + (row % 2) * 49; x < 380; x += 98) h += bigLeaf(x, y, 0.62 + r() * 0.12, (row % 2 ? 1 : -1) * (6 + r() * 10));
    for (let y = 70, row = 0; y < 420; y += 62, row++) for (let x = 103 - (row % 2) * 49; x < 380; x += 98) {
      h += `<path d="${leafD(x - 14, y, -60, 28, 9)}" fill="#2a5fc4" stroke="${INK}" stroke-width="1.8"/><path d="${leafD(x + 14, y, -120, 28, 9)}" fill="#2a5fc4" stroke="${INK}" stroke-width="1.8"/><path d="${leafD(x, y + 6, 90, 22, 7)}" fill="#2f9a5e" stroke="${INK}" stroke-width="1.6"/>`;
    }
    h += `<path d="${archD(-6)}" fill="none" stroke="#f2d43a" stroke-width="9"/><path d="${archD(-6)}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="14 6"/>`;
    return h;
  })();

  /* B4 — Inspiré des vitraux de Louis Comfort Tiffany (paysages aux iris et magnolias, verre opalescent) */
  const TF_ART = (() => {
    const r = seeded(19);
    let h = `<defs><linearGradient id="tfSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d6b8"/><stop offset=".35" stop-color="#f1c9cf"/><stop offset=".6" stop-color="#c9d2ee"/><stop offset="1" stop-color="#9fbbdc"/></linearGradient></defs>${OG_BOX} fill="url(#tfSky)"/>`;
    // verre opalescent du ciel : morceaux marbrés
    for (let k = 0; k < 120; k++) { const x = 30 + r() * 340, y = 10 + r() * 210; h += `<path d="${blobD(x, y, 12 + r() * 16, r, 6, 0.5)}" fill="${pick2(r, ['#f8e2c4', '#f3cfd8', '#e6d9f0', '#fbeed6', '#d9e2f6'])}" stroke="#7a6a64" stroke-width=".7" opacity=".85"/>`; }
    // montagnes lointaines et lac
    h += `<path d="M30 200 Q90 150 140 182 Q190 132 250 176 Q300 146 370 186 L370 250 L30 250 Z" fill="#8b8fcf" stroke="${INK}" stroke-width="1.8"/><path d="M30 222 Q120 200 200 214 Q290 198 370 220 L370 270 L30 270 Z" fill="#7aa9d6" stroke="${INK}" stroke-width="1.6"/>`;
    for (let k = 0; k < 8; k++) h += strokeP(`M${f(60 + r() * 260)} ${f(232 + r() * 30)} q14 -4 28 0`, '#e6f0fa', 1.6, 'opacity=".8"');
    // rive et rochers
    h += `<path d="M30 262 Q120 244 210 258 Q300 246 370 262 L370 400 L30 400 Z" fill="#5f8c46" stroke="${INK}" stroke-width="1.8"/>`;
    for (let k = 0; k < 16; k++) h += `<path d="${blobD(30 + r() * 340, 300 + r() * 95, 10 + r() * 14, r, 6, 0.5)}" fill="${pick2(r, ['#4c7a3a', '#6f9a4e', '#86a35c', '#3f6a33'])}" stroke="${INK}" stroke-width="1"/>`;
    // branche de magnolia (à gauche, en haut)
    h += strokeP('M30 120 Q90 112 130 80 Q160 58 196 54', '#4a3324', 8) + strokeP('M110 94 Q120 130 160 140', '#4a3324', 5) + strokeP('M150 66 Q170 30 214 24', '#4a3324', 4);
    [[132, 78], [194, 52], [160, 138], [214, 24], [92, 108], [60, 118]].forEach(([x, y], j) => {
      for (let k = 0; k < 5; k++) h += `<path d="${leafD(x, y, -90 + (k - 2) * 32 + (j % 2) * 12, 22, 8)}" fill="${k % 2 ? '#fbeef2' : '#f3c6d6'}" stroke="${INK}" stroke-width="1.2"/>`;
      h += `<circle cx="${x}" cy="${y}" r="3" fill="#d9a03a"/>`;
    });
    // les iris au premier plan : feuilles en lame courbe, fleurs violettes
    for (let k = 0; k < 14; k++) { const x = 40 + k * 24 + r() * 10, top = 250 + r() * 50, bend = (r() - 0.5) * 30; h += `<path d="M${f(x - 4)} 400 Q${f(x + bend)} ${f((top + 400) / 2)} ${f(x + bend * 0.6)} ${f(top)} Q${f(x + 4 + bend * 0.4)} ${f((top + 400) / 2)} ${f(x + 6)} 400 Z" fill="${k % 2 ? '#3f7d3a' : '#6aa84f'}" stroke="${INK}" stroke-width="1"/>`; }
    [[66, 262], [132, 286], [204, 250], [270, 280], [334, 258], [100, 330], [240, 334], [318, 326]].forEach(([x, y]) => {
      h += strokeP(`M${x} ${y + 10} L${x} 400`, '#3f6a33', 3);
      h += `<path d="${leafD(x, y, -90, 22, 9)}" fill="#8a6fd0" stroke="${INK}" stroke-width="1.2"/><path d="${leafD(x, y + 2, 150, 20, 8)}" fill="#5b3ea8" stroke="${INK}" stroke-width="1.2"/><path d="${leafD(x, y + 2, 30, 20, 8)}" fill="#5b3ea8" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="${y + 4}" r="2.6" fill="#f2c94c"/>`;
    });
    h += `<path d="${archD(-6)}" fill="none" stroke="#6b8f4e" stroke-width="10"/><path d="${archD(-6)}" fill="none" stroke="#f3e6c4" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/>`;
    return h;
  })();

  /* B5 — Inspiré de la mosquée Nasir-ol-Molk (Shiraz) : fenêtres à treillis de cercles entrelacés,
     verres rouges, roses, jaunes, verts et bleus, rosaces fleuries. */
  const NM_ART = (() => {
    const r = seeded(44), G = 44, cols = ['#c8243a', '#f0b429', '#1f8a5b', '#e06aa0', '#3a6fd8', '#e8542e'];
    let h = `${OG_BOX} fill="#1d2f8f"/>`;
    // treillis : cercles entrelacés (les pétales en amande apparaissent aux recouvrements)
    for (let y = 10, row = 0; y < 420; y += G, row++) for (let x = 30 + (row % 2) * (G / 2); x < 390; x += G) {
      h += `<circle cx="${x}" cy="${y}" r="${G / 2 + 6}" fill="${cols[(row * 3 + Math.round(x / G)) % 6]}" opacity=".55"/>`;
    }
    for (let y = 10, row = 0; y < 420; y += G, row++) for (let x = 30 + (row % 2) * (G / 2); x < 390; x += G) {
      h += `<circle cx="${x}" cy="${y}" r="${G / 2 + 6}" fill="none" stroke="${INK}" stroke-width="3"/>`;
      // rosace à 8 pétales
      for (let k = 0; k < 8; k++) h += `<path d="${leafD(x, y, k * 45, 13, 4.4)}" fill="${k % 2 ? '#fbe08a' : '#f6b7cf'}" stroke="${INK}" stroke-width=".9"/>`;
      h += `<circle cx="${x}" cy="${y}" r="3.4" fill="#c8243a" stroke="${INK}" stroke-width="1"/>`;
    }
    // petites fleurs aux interstices
    for (let y = 10 + G / 2, row = 0; y < 420; y += G, row++) for (let x = 30 + ((row + 1) % 2) * (G / 2); x < 390; x += G) {
      h += `<circle cx="${x}" cy="${y}" r="5" fill="${cols[Math.floor(r() * 6)]}" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="1.8" fill="#fff4c4"/>`;
    }
    h += `<path d="${archD(-7)}" fill="none" stroke="#f0b429" stroke-width="10"/><path d="${archD(-7)}" fill="none" stroke="#c8243a" stroke-width="5" stroke-dasharray="6 6"/><path d="${archD(-7)}" fill="none" stroke="#fff4c4" stroke-width="2" stroke-dasharray="0 12" stroke-linecap="round"/>`;
    return h;
  })();
  Object.assign(WIN, {
    belle: { og: true, art: BV_ART, defs: '', credit: 'Inspiré de « Notre-Dame de la Belle Verrière » (cathédrale de Chartres)' },
    grisaille: { og: true, art: GR_ART, defs: '', credit: 'Inspiré des grisailles cisterciennes (abbaye d’Aubazine, Corrèze)' },
    matisse: { og: true, art: MT_ART, defs: '', credit: 'Inspiré de « l’Arbre de vie » d’Henri Matisse (chapelle du Rosaire, Vence)' },
    tiffany: { og: true, art: TF_ART, defs: '', credit: 'Inspiré des vitraux de Louis Comfort Tiffany (iris et magnolias)' },
    shiraz: { og: true, art: NM_ART, defs: '', credit: 'Inspiré des vitraux de la mosquée Nasir-ol-Molk (Chiraz, Iran)' },
  });

  /** le dessin du vitrail selon la figure et l'étape */
  const vitrailSVG = (F, st, look) => (F.kind === 'tri' ? ogiveSVG(F, st, WIN[look] && WIN[look].og ? look : 'belle') : WIN[look] && !WIN[look].og ? oculusSVG(F, st, look) : roseSVG(F, st));
  /** les cartes « propriété » ; kit = null (illimité) ou { t: nombre } */
  function trayHTML(F, kit, sel, opts = {}) {
    const present = new Set(F.cons.map((c) => c.t));
    return `<p class="trayt">Quelle <b>propriété</b> donne sa mesure ?</p><div class="tray">${TOOLS.filter((t) => present.has(t.id)).map((t) => {
      const n = kit ? kit[t.id] || 0 : null;
      return `<button type="button" class="tool${sel === t.id ? ' on' : ''}${opts.finger === t.id || opts.hint === t.id ? ' fing' : ''}" data-t="${t.id}" ${n === 0 || opts.off ? 'disabled' : ''}>${icon(t.id)}<span class="tn">${t.nom}</span><span class="ts">${t.sub}</span>${n !== null ? `<span class="cnt">×${n}</span>` : ''}</button>`;
    }).join('')}</div>`;
  }

  /* =========================================================
     Étapes (solo)
     ========================================================= */
  const LEVELS = [
    { id: 'n1', name: 'La croisée', tag: 'Opposés · angle plat', look: 'oculus', o: { lines: 2, minFind: 3 } },
    { id: 'n2', name: 'Le soleil', tag: 'Angle plat (180°)', look: 'palau', o: { lines: 1, extra: 2, minFind: 2 } },
    { id: 'n3', name: 'L’équerre', tag: 'Angle droit (90°)', look: 'chartres', o: { lines: 1, perp: true, extra: 1, minFind: 3 } },
    { id: 'n4', name: 'Le partage', tag: 'Bissectrice · propriétés comptées', look: 'chagall', o: { lines: 1, extra: 2, bis: true, minFind: 3 }, kit: true },
    { id: 'n5', name: 'La gerbe', tag: 'Adjacents · propriétés comptées', look: 'sagrada', o: { lines: 1, extra: 2, comp: 1, minFind: 3 }, kit: true },
    { id: 'n6', name: 'La grande rose', tag: 'Longues chaînes · comptées', look: 'chapelle', o: { lines: 2, extra: 2, bis: true, minFind: 5, minSteps: 3, maxRays: 8 }, kit: true },
    { id: 'n7', name: 'La cathédrale', tag: 'Tout le chapitre · comptées', boss: true, look: 'notredame', o: { lines: 2, perp: true, bis: true, comp: 1, minFind: 5, minSteps: 3, maxRays: 8 }, kit: true },
    // partie B — les lancettes (chapitre « Triangles »)
    { id: 'b1', part: 'B', name: 'La lancette', tag: 'Somme des angles du triangle', look: 'belle', o: { tri: true, tpl: 'fan', cev: 1, minFind: 3 } },
    { id: 'b2', part: 'B', name: 'Le pavage', tag: 'Triangle et angle plat', look: 'grisaille', o: { tri: true, tpl: 'strip', n: 2, minFind: 6 } },
    { id: 'b3', part: 'B', name: 'L’arbre de vie', tag: 'Rectangle · équilatéral · isocèle', look: 'matisse', o: { tri: true, tpl: 'fan', cev: 1, special: ['alt', 'equi', 'isoSub', 'isoBig'], need: true, minFind: 3 } },
    { id: 'b4', part: 'B', name: 'Les iris', tag: 'Longues chaînes · comptées', look: 'tiffany', o: { tri: true, tpl: ['fan', 'bow'], cev: 2, bowCev: true, minFind: 5, minSteps: 3 }, kit: true },
    { id: 'b5', part: 'B', name: 'Le jardin de lumière', tag: 'Tous les triangles · comptées', boss: true, look: 'shiraz', o: { tri: true, tpl: 'fan', cev: 2, special: ['alt', 'isoSub', 'isoBig'], need: true, minFind: 5, minSteps: 3 }, kit: true },
  ];
  const partOf = (z) => z.part || 'A';
  const ROUNDS = 3;
  const unlocked = (i) => { const z = LEVELS[i], prev = LEVELS[i - 1]; return ALL_OPEN || !prev || partOf(prev) !== partOf(z) || (S.d.stars[prev.id] || 0) > 0; };
  const starStr = (n) => '★'.repeat(n) + `<i>${'★'.repeat(3 - n)}</i>`;
  const figure = (o) => {
    if (o.tri) { for (let t = 0; t < 20; t++) { const F = buildTri(o); if (F) return F; } return buildTri({ tri: true, tpl: 'fan', cev: 1, minFind: 2 }); }
    for (let t = 0; t < 30; t++) { const F = buildFigure(o); if (F) return F; } return buildFigure({ lines: 2, minFind: 2 });
  };

  let G = null, demoT = null;
  const stopDemo = () => { if (demoT) clearTimeout(demoT); demoT = null; };
  const ROSE_MINI = (n, lock) => `<svg viewBox="0 0 60 60" class="mini" aria-hidden="true"><circle cx="30" cy="30" r="28" class="ms"/>${Array.from({ length: n }, (_, k) => { const a = (k * 360) / n, b = ((k + 1) * 360) / n, p = [30 + 24 * Math.cos(a * Math.PI / 180), 30 - 24 * Math.sin(a * Math.PI / 180)], q = [30 + 24 * Math.cos(b * Math.PI / 180), 30 - 24 * Math.sin(b * Math.PI / 180)]; return `<path d="M30 30 L${f(p[0])} ${f(p[1])} A24 24 0 0 0 ${f(q[0])} ${f(q[1])} Z" class="${lock ? 'mu' : JEWELS[k % 6]}"/>`; }).join('')}<circle cx="30" cy="30" r="13" class="mring"/><circle cx="30" cy="30" r="4" class="mboss"/></svg>`;

  function home(part) {
    G = null; stopDemo();
    if (part !== 'A' && part !== 'B') part = null;
    part = part || S.d.part || (N5 ? 'B' : 'A'); S.d.part = part; S.save();
    const total = LEVELS.reduce((s, z) => s + (S.d.stars[z.id] || 0), 0);
    const nextI = LEVELS.findIndex((z, i) => partOf(z) === part && unlocked(i) && !S.d.stars[z.id]);
    const info = LEVELS.map((z, i) => ({ idx: i, part: partOf(z), name: z.name, look: z.look, boss: z.boss, lock: !unlocked(i), next: i === nextI, st: S.d.stars[z.id] || 0, lit: !!S.d.stars[z.id] })).filter((z) => z.part === part);
    app.innerHTML = `<div class="screen home">
      <header class="brand"><h1>Le Vitrail</h1><p class="sub">${part === 'B' ? 'Rallume les lancettes, triangle par triangle' : 'Rallume la rosace, vitre par vitre'}</p><span class="lvl">${NIV} · ★ ${total}/${LEVELS.length * 3}</span></header>
      <div class="parts" role="tablist"><button type="button" role="tab" class="ptab${part === 'A' ? ' on' : ''}" data-part="A" aria-selected="${part === 'A'}">🌹 Les rosaces<small>les angles</small></button><button type="button" role="tab" class="ptab${part === 'B' ? ' on' : ''}" data-part="B" aria-selected="${part === 'B'}">⛪ Les lancettes<small>les triangles</small></button></div>
      <div class="nave">${facadeSVG(info, part)}</div>
      <button type="button" class="duel-btn" data-act="duel"><span aria-hidden="true">⚔️</span> <b>Duel</b><small>chacun son tour allume une vitre et gagne ses degrés</small></button>
      <button type="button" class="howbtn" data-act="how">❔ Comment jouer</button></div>`;
    app.querySelectorAll('.fwin[data-z]').forEach((b) => {
      const go = () => { if (b.classList.contains('locked')) return; Snd.init(); brief(LEVELS[Number(b.dataset.z)]); };
      b.addEventListener('click', go); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    app.querySelectorAll('.ptab').forEach((b) => b.addEventListener('click', () => { Snd.init(); home(b.dataset.part); }));
    app.querySelector('[data-act="duel"]').addEventListener('click', () => { Snd.init(); duel(); });
    app.querySelector('[data-act="how"]').addEventListener('click', () => { Snd.init(); brief(null); });
  }

  /* ---------- La règle, montrée ---------- */
  function brief(Z) {
    stopDemo();
    app.innerHTML = `<div class="screen brief"><h2 class="bt">${Z ? `${Z.name}` : 'Comment jouer'}</h2>${Z && WIN[Z.look] && WIN[Z.look].credit ? `<p class="credit">${WIN[Z.look].credit}</p>` : ''}
      <div class="demo"><div class="dleft"><div class="dfig" id="dfig"></div><div id="dtray"></div></div>
        <div class="steps">
          <div class="step" data-s="0"><span class="si">👆</span><span>Touche une vitre <b>?</b></span></div>
          <div class="step" data-s="1"><span class="si">${icon(Z && Z.o.tri ? 'tri' : 'opp')}</span><span>Choisis la <b>propriété</b> qui donne sa mesure</span></div>
          <div class="step" data-s="2"><span class="si">🔢</span><span>Tape la <b>mesure</b> ✔</span></div>
          <div class="step" data-s="3"><span class="si">✨</span><span>La vitre s’allume… et aide à trouver les autres</span></div>
          <div class="step" data-s="4"><span class="si">💡</span><span>Bloqué ? Demande un <b>indice</b></span></div>
        </div></div>
      ${Z && Z.kit ? `<p class="goal">⚠️ Ici, chaque propriété ne sert qu’un nombre de fois limité (×2, ×1…) : réfléchis à l’ordre !</p>` : '<p class="goal">Mesure juste <b>et</b> bonne propriété, sinon la vitre se fêle.</p>'}
      <div class="row"><button type="button" class="btn ghost" data-act="back">← Retour</button>${Z ? '<button type="button" class="btn go" data-act="go">▶ Jouer</button>' : ''}</div></div>`;
    app.querySelector('[data-act="back"]').addEventListener('click', home);
    const go = app.querySelector('[data-act="go"]');
    if (go) { go.addEventListener('click', () => { stopDemo(); G = { Z, r: 0, stars: [] }; round(); }); go.focus(); }
    runDemo(Z);
  }
  function runDemo(Z) {
    const tri = !!(Z && Z.o.tri), F = U.withSeed(11, () => figure(tri ? { tri: true, tpl: 'fan', cev: 1, minFind: 3 } : { lines: 2, minFind: 3 }));
    const known = new Set(F.given);
    let target = null, cons = null;
    for (const c of F.cons) { if (c.t !== (tri ? 'tri' : 'opp')) continue; const d = deducible(c, known); if (d.length) { target = d[0]; cons = c; break; } }
    if (target === null) { for (const c of F.cons) { const d = deducible(c, known); if (d.length) { target = d[0]; cons = c; break; } } }
    const fig = document.getElementById('dfig'), tray = document.getElementById('dtray');
    const frames = [
      { st: { finger: target }, s: 0, tool: null },
      { st: { sel: target }, s: 1, tool: null, finger: cons.t },
      { st: { sel: target }, s: 2, tool: cons.t, typed: `${F.cases[target].v}°` },
      { st: { lit: new Map([[target, 'j3']]), flash: consCells(cons), fresh: target, geste: cons.t === 'tri' ? cons.set : null }, s: 3, tool: null, t: cons.t === 'tri' ? 5200 : 2200 },
      { st: { lit: new Map([[target, 'j3']]), hint: consCells(cons) }, s: 4, tool: null, t: 1800 },
    ];
    let k = 0;
    const step = () => {
      if (!document.body.contains(fig)) return;
      const fr = frames[k % frames.length];
      fig.innerHTML = vitrailSVG(F, fr.st, Z && Z.look);
      tray.innerHTML = trayHTML(F, null, fr.tool, { finger: fr.finger }).replace(/<p class="trayt">.*?<\/p>/, '') + (fr.typed ? `<div class="typed">${fr.typed} ✔</div>` : '');
      document.querySelectorAll('.step').forEach((e) => e.classList.toggle('on', Number(e.dataset.s) === fr.s));
      k++;
      demoT = setTimeout(step, fr.t || 1300);
    };
    step();
  }

  /* ---------- Une rosace (solo) ---------- */
  function round() {
    if (G.r >= ROUNDS) { endLevel(); return; }
    const F = figure(G.Z.o);
    G.F = F; G.kit = G.Z.kit ? toolKit(F) : null; G.kit0 = G.kit ? { ...G.kit } : null;
    G.lit = new Map(); G.sel = null; G.tool = null; G.err = 0; G.hints = 0; G.hl = 0; G.wrong = new Map(); G.log = []; G.msg = ''; G.flash = null; G.hint = null; G.hintTool = null; G.point = null; G.bad = null;
    draw();
  }
  const knownSet = () => new Set([...G.F.given, ...G.lit.keys()]);
  function draw() {
    const F = G.F, Z = G.Z, left = F.cases.length - F.given.size - G.lit.size;
    app.innerHTML = `<div class="screen play">
      <div class="hud"><button type="button" class="quit" data-act="quit" aria-label="Arrêter">✕</button><span class="zn">${Z.name}</span>
        <span class="dots">${Array.from({ length: ROUNDS }, (_, i) => `<i class="${G.stars[i] === 3 ? 'ok' : G.stars[i] ? 'mid' : i === G.r ? 'cur' : ''}"></i>`).join('')}</span>
        <span class="right">? ${left} · <span class="crack">💔 ${G.err}</span> · 💡 ${G.hints}</span></div>
      <div class="game"><div class="field" id="field">${vitrailSVG(F, { lit: G.lit, sel: G.sel, flash: G.flash, bad: G.bad, hint: G.hint, point: G.point, fresh: G.fresh, geste: G.geste }, Z.look)}</div>
        <div class="side">
          ${WIN[Z.look] && WIN[Z.look].credit ? `<p class="credit">${WIN[Z.look].credit}</p>` : ''}
          ${G.sel === null ? '<p class="ask">👆 Touche une vitre <b>?</b></p>' : ''}
          ${trayHTML(F, G.kit, G.tool, { off: G.sel === null, hint: G.hintTool })}
          <div class="padrow"><div id="pad" class="${G.sel === null ? 'off' : ''}"></div>
            <button type="button" class="hintb" data-act="hint" ${G.sel === null && left ? '' : ''}>💡<span>Indice</span></button></div>
          ${G.kit ? '<button type="button" class="reset" data-act="reset">↺ Tout éteindre et recommencer</button>' : ''}
          <div class="msg">${G.msg}</div>
          ${G.log.length ? `<details class="log"><summary>📜 Ma rédaction (${G.log.length})</summary>${G.log.map((l) => `<p>${l}</p>`).join('')}</details>` : ''}</div></div></div>`;
    app.querySelector('[data-act="quit"]').addEventListener('click', () => { if (confirm(Z.o.tri ? 'Quitter ce vitrail ?' : 'Quitter cette rosace ?')) home(); });
    app.querySelectorAll('#field [data-i]').forEach((el) => U.tap(el, () => {
      const i = Number(el.dataset.i);
      if (G.sel !== i) { G.hl = 0; G.hint = null; G.hintTool = null; G.msg = ''; }
      G.sel = i; G.bad = null; G.point = null; Snd.key(); draw();
    }));
    app.querySelectorAll('.tray .tool').forEach((b) => U.tap(b, () => { if (b.disabled) return; G.tool = b.dataset.t; Snd.key(); app.querySelectorAll('.tray .tool').forEach((x) => x.classList.toggle('on', x === b)); }));
    const pad = window.Moteur.pad(document.getElementById('pad'), { unit: '°', ok: '✔ Allumer', keyboard: true, sound: Snd, onSubmit: (v) => submit(v) });
    pad.enable(G.sel !== null);
    U.tap(app.querySelector('[data-act="hint"]'), hint);
    app.querySelector('[data-act="reset"]')?.addEventListener('click', () => {
      G.lit = new Map(); G.kit = { ...G.kit0 }; G.err++; G.sel = null; G.tool = null; G.log = []; G.hint = null; G.hintTool = null; G.point = null;
      G.msg = '<div class="explain">↺ Rosace éteinte (compte comme une fêlure). Cherche un autre ordre !</div>'; draw();
    });
    G.flash = null; G.fresh = null; G.geste = null;
  }
  /** une contrainte qui permet de trouver la vitre i maintenant (et dont la propriété est encore disponible) */
  function wayFor(F, i, known, kit) {
    for (const t of TOOLS) { if (kit && !(kit[t.id] > 0)) continue; const c = usable(F, t.id, i, known); if (c) return c; }
    return null;
  }
  /** une vitre qu'on peut trouver tout de suite (en gardant la rosace faisable) */
  function nextFindable(F, known, kit) {
    for (const c of F.cons) {
      if (kit && !(kit[c.t] > 0)) continue;
      for (const i of deducible(c, known)) { if (!kit) return i; const k2 = new Set(known); k2.add(i); if (canFinish(F, k2, { ...kit, [c.t]: kit[c.t] - 1 })) return i; }
    }
    return null;
  }
  /* L'indice, en 3 marches : 1) quelles vitres regarder et quelle propriété ; 2) le calcul avec « ? » ; 3) la réponse */
  function hint() {
    const F = G.F, known = knownSet();
    if (F.given.size + G.lit.size >= F.cases.length) return;
    if (G.sel === null) {
      const j = nextFindable(F, known, G.kit);
      G.point = j; G.msg = '<div class="explain hint">💡 Commence par la vitre que montre la main 👆 : on peut la trouver tout de suite.</div>';
      Snd.key(); draw(); return;
    }
    const i = G.sel, c = wayFor(F, i, known, G.kit);
    if (!c) {
      const j = nextFindable(F, known, G.kit);
      G.point = j; G.hint = null;
      G.msg = `<div class="explain hint">💡 Cette vitre ne peut <b>pas encore</b> être trouvée : il manque des mesures autour. Commence par celle que montre la main 👆.</div>`;
      Snd.key(); draw(); return;
    }
    G.hl++; G.hints++; Snd.key();
    G.hint = consCells(c); F.known = known;
    if (G.hl === 1) {
      G.hintTool = c.t; if (c.t === 'tri') G.geste = c.set;
      const tn = TOOLS.find((t) => t.id === c.t);
      G.msg = `<div class="explain hint">💡 Regarde les vitres qui brillent. La propriété à utiliser : <b>${tn.nom}</b> ${icon(c.t)}<br><small>Encore bloqué ? Touche 💡 à nouveau.</small></div>`;
    } else if (G.hl === 2) {
      G.hintTool = c.t;
      G.msg = `<div class="explain hint">💡 ${plain(F, c, i, true)}</div>`;
    } else {
      // la solution : la vitre s'allume, on explique
      if (G.kit) G.kit[c.t]--;
      G.lit.set(i, 'j0'); G.fresh = i; G.flash = consCells(c); G.log.unshift('💡 ' + sentence(F, c, i)); if (c.t === 'tri') G.geste = c.set;
      G.msg = `<div class="explain">💡 La solution : ${plain(F, c, i, false)}</div>`;
      G.sel = null; G.tool = null; G.hl = 0; G.hint = null; G.hintTool = null;
      draw(); checkDone(); return;
    }
    draw();
  }
  /** vérifie : { ok, kind, cons } */
  function judge(F, known, i, v, tool) {
    const c = F.cases[i], cons = usable(F, tool, i, known);
    if (v !== c.v) return { ok: false, kind: cons ? 'calc' : 'both', cons };
    if (!cons) return { ok: false, kind: 'prop' };
    return { ok: true, cons };
  }
  function failMsg(r, v) {
    if (r.kind === 'calc') return `💔 Bonne propriété ! Mais ce n’est pas ${v}°. <b>Refais le calcul</b> avec les vitres qui brillent.`;
    if (r.kind === 'prop') return `💔 ${v}° est la bonne mesure, mais ce n’est pas <b>cette propriété</b> qui la donne ici. Regarde les vitres voisines.`;
    return '💔 Pas encore. Touche <b>💡 Indice</b> si tu es bloqué.';
  }
  /** suivi des élèves : la propriété choisie et la mesure tapée pour une vitre */
  function suiviVitre(F, known, i, v, tool, r, aide) {
    const nom = (t) => (TOOLS.find((x) => x.id === t) || {}).nom || t, way = r.ok ? r.cons : wayFor(F, i, known, null);
    return { jeu: 'vitrail', ch: F.kind === 'tri' ? 'triangles' : 'angles', comp: 'vitrail:' + tool, ok: r.ok, rep: `${nom(tool)} · ${v}°`,
      att: r.ok ? null : `${F.cases[i].v}°${way ? ' · ' + nom(way.t) : ''}`, err: r.ok ? null : { calc: 'bonne propriété, mauvais calcul', prop: 'bonne mesure, mauvaise propriété', both: 'propriété et mesure' }[r.kind], aide };
  }
  function submit(v) {
    const F = G.F, i = G.sel;
    if (i === null) return;
    if (!G.tool) { const tr = app.querySelector('.tray'); tr.classList.remove('need'); void tr.offsetWidth; tr.classList.add('need'); return; }
    const known = knownSet(), r = judge(F, known, i, v, G.tool);
    window.Moteur.trace(Object.assign(suiviVitre(F, known, i, v, G.tool, r, G.hl), { extra: { essai: (G.wrong.get(i) || 0) + 1 } }));
    if (!r.ok) {
      G.err++; Snd.crack(); G.bad = i;
      const w = (G.wrong.get(i) || 0) + 1; G.wrong.set(i, w);
      G.msg = `<div class="explain bad">${failMsg(r, v)}</div>`;
      if (r.kind === 'calc') G.hint = consCells(r.cons);
      // après 2 erreurs sur la même vitre, l'indice s'ouvre tout seul
      if (w >= 2 && wayFor(F, i, known, G.kit)) { draw(); hint(); return; }
      draw(); return;
    }
    if (G.kit) G.kit[G.tool]--;
    Snd.glass();
    F.known = known; if (r.cons.t === 'tri') G.geste = r.cons.set;
    G.lit.set(i, JEWELS[(i * 5 + 2) % 6]); G.fresh = i; G.flash = consCells(r.cons); G.sel = null; G.tool = null; G.bad = null; G.hint = null; G.hintTool = null; G.hl = 0; G.point = null;
    G.log.unshift('✨ ' + sentence(F, r.cons, i));
    G.msg = `<div class="explain good">✨ ${plain(F, r.cons, i, false)}</div>`;
    if (G.kit && G.lit.size + F.given.size < F.cases.length && !canFinish(F, knownSet(), G.kit)) {
      G.msg += `<div class="explain bad">⚠️ Avec les propriétés qui restent, impossible d’allumer tout le vitrail… Une propriété a servi là où une autre marchait aussi. <b>↺ Recommence</b> dans un autre ordre.</div>`;
    }
    draw(); checkDone();
  }
  function checkDone() {
    const F = G.F;
    if (F.given.size + G.lit.size < F.cases.length) return;
    const pen = G.err + G.hints / 2, stars = pen === 0 ? 3 : pen <= 2 ? 2 : 1;
    window.Moteur.trace({ jeu: 'vitrail', ch: F.kind === 'tri' ? 'triangles' : 'angles', comp: 'vitrail:rosace', ok: stars === 3, aide: G.hints, extra: { etoiles: stars, feleures: G.err, rosace: G.r + 1 } });
    G.stars[G.r] = stars; G.r++;
    Snd.win(); U.confetti(stars * 20, ['#e0453a', '#2f6fd6', '#f2b632', '#3aa66b', '#9b4fd1', '#fff3c4']);
    app.querySelector('.rose').classList.add('glow');
    app.querySelector('.msg').insertAdjacentHTML('afterbegin', `<div class="explain good big">${F.kind === 'tri' ? '⛪ Vitrail rallumé !' : '🌹 Rosace rallumée !'} <span class="stars">${starStr(stars)}</span></div><button type="button" class="btn go" data-act="nx">${G.r >= ROUNDS ? 'Bilan' : F.kind === 'tri' ? 'Vitrail suivant ▶' : 'Rosace suivante ▶'}</button>`);
    app.querySelector('[data-act="nx"]').addEventListener('click', round);
    const pad = document.getElementById('pad'); if (pad) pad.innerHTML = '';
  }
  function endLevel() {
    const Z = G.Z, idx = LEVELS.indexOf(Z), next = LEVELS[idx + 1] && partOf(LEVELS[idx + 1]) === partOf(Z) ? LEVELS[idx + 1] : null;
    const avg = G.stars.reduce((a, b) => a + b, 0) / G.stars.length, stars = avg >= 2.6 ? 3 : avg >= 1.6 ? 2 : 1;
    const old = S.d.stars[Z.id] || 0; S.d.stars[Z.id] = Math.max(old, stars); S.save();
    app.innerHTML = `<div class="screen brief"><h2 class="bt">${Z.name}</h2>${miniWin(Z.look, true, 'mini big')}${WIN[Z.look] && WIN[Z.look].credit ? `<p class="credit">${WIN[Z.look].credit}</p>` : ''}
      <div class="bigstars">${[0, 1, 2].map((i) => `<span class="${i < stars ? 'on' : ''}" style="animation-delay:${0.2 + i * 0.25}s">★</span>`).join('')}</div>
      <p class="goal">${stars === 3 ? 'Aucune fêlure, aucun indice : bravo, maître verrier !' : 'Pour 3 ★ : aucune fêlure et pas d’indice. Avant de taper, regarde les vitres voisines : laquelle te donne la mesure ?'}</p>
      <div class="row"><button type="button" class="btn ghost" data-act="home">← ${Z.o.tri ? 'Lancettes' : 'Rosaces'}</button><button type="button" class="btn${next ? '' : ' go'}" data-act="again">↻ Rejouer</button>${next ? '<button type="button" class="btn go" data-act="next">Suivant ▶</button>' : ''}</div></div>`;
    app.querySelector('[data-act="home"]').addEventListener('click', () => home());
    app.querySelector('[data-act="again"]').addEventListener('click', () => { G = { Z, r: 0, stars: [] }; round(); });
    app.querySelector('[data-act="next"]')?.addEventListener('click', () => brief(next));
  }

  /* =========================================================
     DUEL : une rosace commune ; chacun son tour allume une vitre et gagne ses degrés
     ========================================================= */
  const MODES = [
    { id: '1', nom: 'Le soleil', desc: 'Opposés, angle plat · Palau de la Música', look: 'palau', o: { lines: 2, extra: 2, minFind: 4, maxRays: 7 } },
    { id: '2', nom: 'La rose de Chartres', desc: 'Avec angle droit', look: 'chartres', o: { lines: 2, perp: true, extra: 2, minFind: 5, minSteps: 2, maxRays: 8 } },
    { id: '3', nom: 'La rose de Notre-Dame', desc: 'Tout le chapitre', look: 'notredame', o: { lines: 2, bis: true, extra: 3, comp: 1, minFind: 6, minSteps: 3, maxRays: 10 } },
    { id: '4', nom: 'Le pavage', desc: 'Triangles · somme des angles et angle plat', look: 'grisaille', o: { tri: true, tpl: 'strip', n: 2, minFind: 6 } },
    { id: '5', nom: 'Le jardin de lumière', desc: 'Tous les triangles (rectangle, isocèle…)', look: 'shiraz', o: { tri: true, tpl: 'fan', cev: 2, special: ['alt', 'isoSub', 'isoBig'], need: true, minFind: 5, minSteps: 2 } },
  ];
  function duel() {
    window.Moteur.match({ jeu: N5 ? 'vitrail-5e' : 'vitrail-6e', ch: 'angles', titre: 'Le Vitrail', niveauScolaire: NIV, theme: 'vitrail', icone: '🌹', sound: Snd, modes: MODES, quitter: home,
      start: (ctx) => duelPlay(ctx) });
  }
  function duelPlay(ctx) {
    const M = MODES.find((m) => m.id === ctx.mode) || MODES[0];
    const F = figure(M.o);
    const D = { turn: rand(0, 1), lit: new Map(), sel: [null, null], tool: [null, null], pts: [0, 0], errors: [0, 0], msg: ['', ''], flash: null, bad: null, hint: null };
    const nm = (k) => U.esc(ctx.P[k].nom);
    function render() {
      ctx.turn(D.turn);
      ctx.P.forEach((p) => {
        const k = p.k, mine = D.turn === k, el = p.el;
        el.innerHTML = `<div class="dz"><div class="dhead"><b class="c0">${nm(0)} ${D.pts[0]}°</b><span class="vs">·</span><b class="c1">${nm(1)} ${D.pts[1]}°</b></div>
          <div class="dbody"><div class="dfield">${vitrailSVG(F, { lit: D.lit, sel: mine ? D.sel[k] : null, flash: D.flash, bad: D.bad, hint: D.hint, fresh: D.fresh, geste: D.geste }, M.look)}</div>
          <div class="dside"><p class="m-turnmsg">${mine ? (D.sel[k] === null ? '👆 À toi : touche une vitre ?' : 'Propriété + mesure') : `⏳ ${nm(1 - k)} joue…`}</p>
            ${mine && D.sel[k] !== null ? `${trayHTML(F, null, D.tool[k]).replace(/<p class="trayt">.*?<\/p>/, '')}<div class="dpad"></div>` : ''}
            <div class="dmsg">${D.msg[k]}</div></div></div></div>`;
        if (mine) {
          el.querySelectorAll('.dfield [data-i]').forEach((x) => U.tap(x, () => { D.sel[k] = Number(x.dataset.i); D.bad = null; D.hint = null; Snd.key(); render(); }));
          el.querySelectorAll('.tray .tool').forEach((b) => U.tap(b, () => { D.tool[k] = b.dataset.t; Snd.key(); el.querySelectorAll('.tray .tool').forEach((x) => x.classList.toggle('on', x === b)); }));
          const ph = el.querySelector('.dpad');
          if (ph) window.Moteur.pad(ph, { unit: '°', ok: '✔', sound: Snd, onSubmit: (v) => play(k, v) });
        }
      });
      D.flash = null; D.fresh = null; D.geste = null;
    }
    function play(k, v) {
      if (D.turn !== k) return;
      const i = D.sel[k];
      if (!D.tool[k]) { const tr = ctx.P[k].el.querySelector('.tray'); tr.classList.remove('need'); void tr.offsetWidth; tr.classList.add('need'); return; }
      const known = new Set([...F.given, ...D.lit.keys()]), r = judge(F, known, i, v, D.tool[k]);
      ctx.trace(k, suiviVitre(F, known, i, v, D.tool[k], r, 0));
      D.sel[k] = null; D.tool[k] = null;
      if (r.ok) {
        const deg = F.cases[i].v;
        F.known = known; if (r.cons.t === 'tri') D.geste = r.cons.set;
        D.lit.set(i, k === 0 ? 'c0' : 'c1'); D.fresh = i; D.pts[k] += deg; D.flash = consCells(r.cons); D.bad = null; D.hint = null; Snd.glass();
        D.msg[k] = `✨ +${deg}° ! ${plain(F, r.cons, i, false)}`; D.msg[1 - k] = `${nm(k)} allume une vitre : +${deg}°.`;
      } else {
        D.errors[k]++; Snd.crack(); D.bad = i;
        const c = wayFor(F, i, known, null);
        D.hint = c ? consCells(c) : null;
        D.msg[k] = `${failMsg(r, v).replace(' Touche <b>💡 Indice</b> si tu es bloqué.', '')} À l’autre !`; D.msg[1 - k] = `${nm(k)} a fêlé une vitre : à toi !`;
      }
      if (F.given.size + D.lit.size >= F.cases.length) {
        const w = D.pts[0] > D.pts[1] ? 0 : D.pts[1] > D.pts[0] ? 1 : null;
        ctx.end({ winner: w, score: [0, 1].map((x) => `${D.pts[x]}°`), stats: [0, 1].map((x) => ({ degres: D.pts[x], vitres: [...D.lit.values()].filter((c) => c === `c${x}`).length, erreurs: D.errors[x] })),
          text: [0, 1].map(() => `<p class="m-dim"><b>${nm(0)}</b> : ${D.pts[0]}° · <b>${nm(1)}</b> : ${D.pts[1]}° · fêlures : ${D.errors[0]} et ${D.errors[1]}</p><div class="endrose">${vitrailSVG(F, { lit: D.lit }, M.look)}</div>`) });
        return;
      }
      D.turn = 1 - k; render();
    }
    render();
  }

  window.__vitrail = { vitrailSVG, buildFigure, buildTri, consCells, deducible, closure, judge, sentence, plain, LEVELS, MODES, figure, usable, toolKit, canFinish, get G() { return G; } };
  { const m = location.search.match(/[?&]partie=([AB])/i); home(m ? m[1].toUpperCase() : undefined); }
})();

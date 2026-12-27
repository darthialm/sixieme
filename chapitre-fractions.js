'use strict';
/* =========================================================
   CHAPITRE 9 — FRACTIONS (exercices en ligne, devoirs)
   Chargé après script.js et AVANT chapitres-p2.js (qui déclare le chapitre et retire les pages fermées).
   Clés fr-… : une ou deux par séance du classeur (S27 à S39, table NOTIONS).
   Même vocabulaire que le cours : bande unité, droite graduée, robot (« 4 en 3 sauts »), quotient.
   ========================================================= */
(function () {
  const fiche = (t) => `Relis « ${t} » dans ${ficheLink('fractions')}.`;
  const PARTS = { 2: 'demis', 3: 'tiers', 4: 'quarts', 5: 'cinquièmes', 6: 'sixièmes', 7: 'septièmes', 8: 'huitièmes', 9: 'neuvièmes', 10: 'dixièmes', 12: 'douzièmes' };
  const PART1 = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 7: 'septième', 8: 'huitième', 9: 'neuvième', 10: 'dixième', 12: 'douzième' };
  const mots = (n, d) => `${n} ${n > 1 ? PARTS[d] : PART1[d]}`;
  const s = (n) => (n > 1 ? 's' : '');
  const irr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : F(n / g, d / g); };
  const premiers = (dMax, nMax) => { let n, d; do { d = rand(2, dMax); n = rand(1, nMax(d)); } while (gcd(n, d) !== 1); return [n, d]; };
  const saisie = () => (CTL_PAPER ? '' : '<p class="hint">Pour écrire une fraction, utilise la barre oblique : 7/3.</p>');
  /* Contrôle papier : question rédigée, corrigée par le professeur (msg = réponse attendue) */
  const papier = (forme, q, msg) => ({ _forme: 'papier-' + forme, q, reveal: () => ({ ok: false, msg }), check: () => null });
  const TRAIT = '<p><span class="blank long" style="min-width:16em"></span></p>';
  const cadre = (cls = '') => (CTL_PAPER ? `<div class="work ${cls}"></div>` : '');
  const trou = '<span class="blank"></span>', court = '<span class="blank" style="min-width:3.2em"></span>', bloc = (h) => `<span style="white-space:nowrap">${h}</span>`;
  const entiers = (x) => x && x.isFrac && Number.isInteger(x.n) && Number.isInteger(x.d);

  /* ---------- Figures ---------- */
  /** bandes : [[parts par unité, parts coloriées, nombre d'unités]] ; chaque unité a un contour épais */
  function bandes(L) {
    const W = 600, U = Math.max(...L.map((l) => l[2])), gap = 14, w = Math.min(280, (W - gap * (U - 1)) / U), h = 44;
    let c = '';
    L.forEach(([d, k, u], r) => {
      const y = 4 + r * (h + 12);
      for (let j = 0; j < u; j++) {
        const x = 3 + j * (w + gap);
        for (let i = 0; i < d; i++) c += `<rect x="${(x + i * w / d).toFixed(2)}" y="${y}" width="${(w / d).toFixed(2)}" height="${h}" style="fill:${j * d + i < k ? 'var(--accent)' : 'transparent'};fill-opacity:.45;stroke:var(--ink);stroke-width:1.2"/>`;
        c += `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:none;stroke:var(--ink);stroke-width:3.5"/>`;
      }
    });
    const tot = U * w + gap * (U - 1) + 8;
    return `<svg viewBox="0 0 ${tot.toFixed(0)} ${L.length * (h + 12)}" style="width:100%;max-width:${tot.toFixed(0)}px;height:auto;display:block;margin:10px 0" role="img" aria-label="Bandes partagées en parts égales, certaines parts sont coloriées">${c}</svg>`;
  }
  /** droite de 0 à u, d parts par unité ; pts [[k, 'A']] ; sauts n = arcs du robot ; clic : graduations à choisir */
  function droite(u, d, { pts = [], clic = false, sauts = null } = {}) {
    const lg = CTL_PAPER ? 640 : 700, x = (k) => 30 + (k * lg) / (u * d); // papier : la page garde 720 de large (paperHTML)
    let c = `<line class="axis" x1="30" y1="62" x2="${lg + 68}" y2="62"/><path class="arrow" d="M${lg + 78} 62l-14 -7v14z"/>`;
    for (let k = 0; k <= u * d; k++) {
      const M = k % d === 0;
      c += `<line class="tk${M ? ' major' : ''}" x1="${x(k)}" x2="${x(k)}" y1="${M ? 48 : 54}" y2="${M ? 76 : 70}"/>`;
      if (M) c += `<text class="lbl" x="${x(k)}" y="100">${k / d}</text>`;
    }
    if (sauts) for (let i = 0; i < sauts[0]; i++) { const a = x(i * sauts[1]), b = x((i + 1) * sauts[1]); c += `<path d="M${a} 60Q${(a + b) / 2} ${-2} ${b} 60" style="fill:none;stroke:var(--accent);stroke-width:3"/>`; }
    pts.forEach(([k, l]) => { c += `<circle class="pt" cx="${x(k)}" cy="62" r="6"/><text class="pt-lbl" x="${x(k)}" y="36">${l}</text>`; });
    if (clic) for (let k = 0; k <= u * d; k++) c += `<circle class="mark" data-i="${k}" cx="${x(k)}" cy="62" r="9"/><rect class="hit" data-i="${k}" x="${x(k) - 350 / (u * d)}" y="10" width="${700 / (u * d)}" height="96"/>`;
    return `<div class="nl"><svg class="nl-svg"${CTL_PAPER ? ' style="width:100%;min-width:0"' : ' style="min-width:460px"'} viewBox="0 0 790 110" role="img" aria-label="Demi-droite graduée de 0 à ${u}">${c}</svg></div>`;
  }

  /** question à une seule réponse « fraction » (toute fraction égale est acceptée, sauf si simple) */
  const frac = ({ st, big, v, sol, hints, remed, forme, nombreOk = true, apres = saisie() }) => ({
    _forme: forme, hints,
    remediate(r) { const x = val(r); if (!x || eq(x.value, v)) return null; return (remed && remed(x)) || null; },
    q: `<div class="statement">${st}</div><p class="big">${big}</p>${apres}`,
    check(r) {
      const x = val(r); if (!x) return null;
      if (!x.isFrac && !nombreOk) return { retry: true, msg: 'Écris ta réponse sous forme de fraction, avec la barre oblique : 7/3.' };
      const ok = eq(x.value, v); markInput(r, 0, ok);
      return { ok, msg: sol };
    },
  });

  /* ---------- Séance 1 : écrire la fraction coloriée ---------- */
  function genBande() {
    const d = rand(3, 8), grand = Math.random() < 0.6;
    const n = grand ? rand(d + 1, 2 * d - 1) : rand(1, d - 1), u = grand ? 2 : 1;
    return frac({
      forme: grand ? 'plus-que-1' : 'moins-que-1',
      st: `Un rectangle épais, c'est <b>1 unité</b>. Quelle fraction de l'unité est coloriée ?${bandes([[d, n, u]])}`,
      big: inp('frac', 'Fraction coloriée'), v: n / d,
      hints: [fiche('La fraction pour mesurer'), `En combien de parts égales est partagée <b>une</b> unité ? Ce nombre est le <b>dénominateur</b>.`, `L'unité est partagée en ${d} : une part, c'est ${F(1, d)}. Combien de parts sont coloriées ?`],
      remed: (x) => {
        if (grand && eq(x.value, n / (2 * d))) return `Tu as compté les parts des <b>deux</b> rectangles. L'unité, c'est <b>un seul</b> rectangle épais : il a ${d} parts.`;
        if (eq(x.value, d / n)) return 'Tu as échangé les deux nombres. Le <b>dénominateur</b> dit en combien on partage l\'unité.';
        if (x.isFrac && x.d === u * d - n) return 'Tu as compté les parts blanches. Le dénominateur, c\'est <b>toutes</b> les parts d\'une unité.';
        if (grand && eq(x.value, (n - d) / d)) return 'Tu as oublié le premier rectangle : il est entièrement colorié.';
        return null;
      },
      sol: `L'unité est partagée en ${d} parts égales et ${n} part${s(n)} ${n > 1 ? 'sont coloriées' : 'est coloriée'} : <b>${F(n, d)}</b>.${grand ? ` C'est plus grand que 1.` : ''}`,
    });
  }

  /* ---------- Séance 1 et 2 : entier + fraction, encadrer ---------- */
  function genEntier() {
    const d = rand(2, 8), E = rand(1, 4), r0 = rand(1, d - 1), n = E * d + r0;
    if (CTL_PAPER) return papier('entier', `<p class="statement">Complète avec des nombres entiers et une fraction <b>plus petite que 1</b>.</p><div style="margin:1.5mm 0">${F(n, d)} = ${court} + ${court}</div><div style="margin:1.5mm 0">Donc ${court} &lt; ${F(n, d)} &lt; ${court}</div>`,
      `${F(n, d)} = <b>${E} + ${F(r0, d)}</b>, donc <b>${E} &lt; ${F(n, d)} &lt; ${E + 1}</b>.`);
    if (Math.random() < 0.5) {
      return {
        _forme: 'decomposer',
        hints: [fiche('La fraction est un nombre'), `Une unité, c'est ${mots(d, d)}. Combien d'unités entières dans ${mots(n, d)} ?`, `${n} = ${d} × ${E} + … : il y a ${E} unité${s(E)} entière${s(E)}. Que reste-t-il ?`],
        q: `<p class="statement">Écris cette fraction comme un <b>nombre entier</b> plus une <b>fraction plus petite que 1</b>.</p><p class="big">${F(n, d)} = ${inp('num', 'Nombre entier')} + ${inp('frac', 'Fraction plus petite que 1')}</p>${saisie()}`,
        remediate(r) {
          const a = val(r, 0), b = val(r, 1); if (!a || !b) return null;
          if (eq(a.value + b.value, n / d) && b.value >= 1) return 'C\'est bien égal, mais ta fraction est encore plus grande que 1 : il reste des unités entières à sortir.';
          if (!eq(a.value, E)) return `Compte les unités entières : il faut ${mots(d, d)} pour faire 1.`;
          return 'La partie entière est juste. Combien de parts reste-t-il ? Le dénominateur ne change pas.';
        },
        check(r) {
          const a = val(r, 0), b = val(r, 1); if (!a || !b) return null;
          const oa = eq(a.value, E), ob = eq(b.value, r0 / d); markInput(r, 0, oa); markInput(r, 1, ob);
          return { ok: oa && ob, msg: `${mots(n, d)}, c'est ${E} unité${s(E)} (${E * d} ${PARTS[d]}) et encore ${mots(r0, d)} : ${F(n, d)} = <b>${E} + ${F(r0, d)}</b>.` };
        },
      };
    }
    return {
      _forme: 'encadrer',
      hints: [fiche('La fraction est un nombre'), `Une unité, c'est ${mots(d, d)}. Combien d'unités entières dans ${mots(n, d)} ?`, `${d} × ${E} = ${d * E} et ${d} × ${E + 1} = ${d * (E + 1)}. Où se place ${n} ?`],
      q: `<p class="statement">Encadre la fraction entre deux nombres <b>entiers qui se suivent</b>.</p><p class="big">${inp('num', 'Entier juste avant')} &lt; ${F(n, d)} &lt; ${inp('num', 'Entier juste après')}</p>`,
      remediate(r) {
        const a = val(r, 0), b = val(r, 1); if (!a || !b) return null;
        if (eq(a.value, n - 1) && eq(b.value, n + 1)) return `Tu as encadré ${n}, pas ${F(n, d)}. Combien d'<b>unités</b> dans ${mots(n, d)} ?`;
        if (a.value < n / d && b.value > n / d) return 'L\'encadrement est vrai, mais les deux entiers doivent se suivre.';
        return `Il faut ${mots(d, d)} pour faire 1. Combien pour faire 2 ? et 3 ?`;
      },
      check(r) {
        const a = val(r, 0), b = val(r, 1); if (!a || !b) return null;
        const oa = eq(a.value, E), ob = eq(b.value, E + 1); markInput(r, 0, oa); markInput(r, 1, ob);
        return { ok: oa && ob, msg: `${F(n, d)} = ${E} + ${F(r0, d)}, donc <b>${E} &lt; ${F(n, d)} &lt; ${E + 1}</b>.` };
      },
    };
  }

  /* ---------- Séance 2 : lire, placer ---------- */
  const tirage = () => { const d = rand(2, 8), u = d > 5 ? 2 : 3; let k; do { k = rand(1, u * d - 1); } while (k % d === 0); return { d, u, k }; };
  function genLire() {
    const { d, u, k } = tirage();
    return frac({
      forme: k > d ? 'plus-que-1' : 'moins-que-1', st: `Quelle est l'abscisse du point <b>A</b> ?${droite(u, d, { pts: [[k, 'A']] })}`, big: `A ( ${inp('frac', 'Abscisse de A')} )`, v: k / d,
      hints: [fiche('La fraction est un nombre'), 'Entre 0 et 1, compte les <b>intervalles</b>, pas les traits.', `L'unité est partagée en ${d} : un intervalle vaut ${F(1, d)}. Combien d'intervalles de 0 à A ?`],
      remed: (x) => {
        if (eq(x.value, k)) return 'Tu as compté les intervalles, mais un intervalle ne vaut pas 1. Combien vaut-il ?';
        if (eq(x.value, k / (d + 1)) || (d > 2 && eq(x.value, k / (d - 1)))) return 'Compte les <b>intervalles</b> entre 0 et 1, pas les traits.';
        if (eq(x.value, k / (u * d))) return 'Le dénominateur, c\'est le nombre d\'intervalles dans <b>une</b> unité (de 0 à 1), pas sur toute la droite.';
        if (k > d && eq(x.value, (k % d) / d)) return 'Tu as compté à partir du nombre entier juste avant. Il faut compter à partir de <b>0</b>.';
        if (eq(Math.abs(x.value - k / d), 1 / d)) return 'Tu es à un intervalle près : recompte à partir de 0.';
        return null;
      },
      sol: `L'unité est partagée en ${d}, et A est à ${k} intervalle${s(k)} de 0 : <b>A(${F(k, d)})</b>.`,
    });
  }
  function genPlacer() {
    const { d, u, k } = tirage();
    return {
      _forme: k > d ? 'plus-que-1' : 'moins-que-1',
      hints: [fiche('La fraction est un nombre'), 'En combien d\'intervalles est partagée <b>une</b> unité ?', `Un intervalle vaut ${F(1, d)}. Il faut donc en compter ${k} à partir de 0.`],
      q: `<p class="statement">Place le nombre ${F(k, d)} : clique sur la bonne graduation.</p>${droite(u, d, { clic: true })}`,
      mount(r) {
        const nl = r.querySelector('.nl');
        nl.querySelectorAll('.hit').forEach((h) => h.addEventListener('click', () => { nl.dataset.sel = h.dataset.i; nl.querySelectorAll('.mark').forEach((c) => c.classList.toggle('on', c.dataset.i === h.dataset.i)); }));
      },
      remediate(r) {
        const nl = r.querySelector('.nl'); if (nl.dataset.sel === undefined) return null;
        const y = Number(nl.dataset.sel); if (y === k) return null;
        if (y === k * d) return `Tu as placé ${k}. Ici, on compte des ${PARTS[d]}, pas des unités.`;
        if (Math.abs(y - k) === 1) return 'Tu es à un intervalle près : le premier intervalle commence à 0.';
        return `Compte ${k} intervalle${s(k)} à partir de 0. Un intervalle vaut ${F(1, d)}.`;
      },
      check(r) {
        const nl = r.querySelector('.nl'); if (nl.dataset.sel === undefined) return null;
        const ok = Number(nl.dataset.sel) === k; nl.querySelector(`.mark[data-i="${k}"]`).classList.add('good');
        return { ok, msg: `Un intervalle vaut ${F(1, d)} : ${F(k, d)} est à ${k} intervalle${s(k)} de 0 (point vert).` };
      },
    };
  }

  /* ---------- Séance 3 : le robot ---------- */
  function genRobot() {
    if (CTL_PAPER) { // la droite est donnée, chaque unité entière : l'élève coupe, trace les sauts et écrit la longueur
      const [a, b] = pick([[2, 3], [3, 2], [2, 5], [3, 4], [4, 3], [3, 5]]);
      return papier('robot', `<div class="statement">Le robot part de 0. Il va à <b>${a}</b> en <b>${b} sauts égaux</b>. Trace ses sauts.${droite(a, 1)}</div><p>Un saut mesure ${trou}</p>`,
        `Je coupe chaque unité en ${b}. Un saut mesure <b>${F(a, b)}</b>. Vérification : ${b} × ${F(a, b)} = ${a}.`);
    }
    const [a, b] = (() => { let x, y; do { x = rand(1, 7); y = rand(2, 8); } while (gcd(x, y) !== 1); return [x, y]; })();
    const dessin = !CTL_PAPER && a <= 4 && b <= 5;
    return frac({
      forme: dessin ? 'dessin' : 'sans-dessin',
      st: `${CTL_PAPER ? '' : '🤖 '}Le robot part de 0. Il va à <b>${a}</b> en <b>${b} sauts égaux</b>, et il arrive pile.${dessin ? droite(a, b) : ''}`,
      big: `Un saut mesure ${inp('frac', 'Longueur d\'un saut')}`, v: a / b,
      hints: [fiche('Les deux sens d\'une fraction'), `Pour aller à <b>1</b> en ${b} sauts, je coupe l'unité en ${b} : un saut mesure ${F(1, b)}.`, a === 1 ? `Il va à 1 en ${b} sauts : combien mesure un saut ?` : `Aller à ${a}, c'est ${a} fois plus loin qu'aller à 1 : le saut est ${a} fois plus long que ${F(1, b)}.`],
      remed: (x) => {
        if (a !== 1 && eq(x.value, b / a)) return `Vérifie : ${b} sauts de ${F(b, a)}, est-ce que ça arrive à ${a} ? Le <b>nombre de sauts</b> dit en combien on coupe l'unité.`;
        if (eq(x.value, 1 / b)) return `C'est le saut pour aller à 1. Il va à ${a}, c'est ${a} fois plus loin.`;
        if (!x.isFrac && Math.abs(x.value - a / b) < 0.06) return `Presque, mais il n'arrive pas pile : ${b} × ${fmt(x.value)} n'est pas égal à ${a}. Écris le nombre exact avec une fraction.`;
        return null;
      },
      sol: `Pour aller à 1, un saut mesure ${F(1, b)}. Pour aller à ${a}${a > 1 ? `, c'est ${a} fois plus` : ''} : <b>${F(a, b)}</b>. Vérification : ${b} × ${F(a, b)} = ${a}.`,
    });
  }

  /* ---------- Séance 4 : quotient ---------- */
  function genQuotient() {
    const b = rand(2, 9); let a; do { a = rand(1, 25); } while (a % b === 0);
    if (CTL_PAPER) { let e; do { e = rand(1, 12); } while (e % 7 === 0); return papier('quotient', `<p class="statement">Complète avec une fraction.</p><div>${bloc(`${b} × ${court} = ${a}`)} &nbsp;&nbsp;&nbsp; ${bloc(`${court} × 7 = ${e}`)}</div>`, `${b} × <b>${F(a, b)}</b> = ${a} et <b>${F(e, 7)}</b> × 7 = ${e}.`); }
    const m = rand(0, 2);
    if (m === 2) {
      return frac({ forme: 'produit', st: 'Complète, sans poser de calcul.', big: `${b} × ${F(a, b)} = ${inp('num', 'Résultat')}`, v: a, apres: '',
        hints: [fiche('Le quotient'), `Pense au robot : il fait ${b} sauts de ${F(a, b)}. Où arrive-t-il ?`, `${F(a, b)} est le nombre qui, multiplié par ${b}, donne…`],
        remed: (x) => (eq(x.value, b) ? `${b}, c'est le nombre de sauts. Où arrive le robot ?` : eq(x.value, a * b) ? `Tu as calculé ${b} × ${a}. Mais on multiplie par ${F(a, b)}, pas par ${a}.` : null),
        sol: `${F(a, b)} est le nombre qui, multiplié par ${b}, donne ${a} : ${b} × ${F(a, b)} = <b>${a}</b>.` });
    }
    return frac({ forme: m ? 'division' : 'trou', st: m ? 'Écris le résultat exact avec une fraction.' : 'Trouve le nombre caché. Écris-le avec une fraction.', big: m ? `${a} ÷ ${b} = ${inp('frac', 'Quotient')}` : `${b} × ${inp('frac', 'Nombre caché')} = ${a}`, v: a / b, 
      hints: [fiche('Le quotient'), m ? `${a} ÷ ${b}, c'est le nombre qui, multiplié par ${b}, donne ${a}.` : `Pense au robot : il va à ${a} en ${b} sauts. Combien mesure un saut ?`, `Exemple : 3 × ${F(4, 3)} = 4, donc 4 ÷ 3 = ${F(4, 3)}.`],
      remed: (x) => (a !== b && eq(x.value, b / a) ? `Vérifie : ${b} × ${F(b, a)}, est-ce que ça donne ${a} ?` : eq(x.value, a - b) ? 'Tu as fait une soustraction. On cherche le nombre qui, <b>multiplié</b>, donne le résultat.' : !x.isFrac && Math.abs(x.value - a / b) < 0.06 ? 'C\'est une valeur <b>approchée</b>. Écris le résultat exact avec une fraction.' : null),
      sol: `${b} × ${F(a, b)} = ${a}, donc le nombre cherché est <b>${F(a, b)}</b>${Number.isInteger((a / b) * 1000) ? ` (= ${fmt(a / b)})` : ''}.` });
  }
  function genFamille() {
    if (CTL_PAPER) {
      const e = rand(3, 9), k = rand(2, 5), [p, q] = pick([[3, 4], [5, 2], [7, 2], [7, 5], [3, 5], [5, 4], [9, 10], [1, 4]]), [u, v] = pick([[1, 3], [2, 3], [5, 3], [4, 3], [7, 3], [1, 6], [5, 6], [2, 9], [4, 9]]);
      return papier('famille', `<p class="statement">Donne l'écriture décimale quand c'est possible. Sinon, écris « impossible ».</p><p>${shuffle([[e * k, e], [p, q], [u, v]]).map((x) => bloc(`${F(...x)} = ${court}`)).join(' &nbsp; ')}</p>${cadre()}`,
        `${F(e * k, e)} = <b>${k}</b> ; ${F(p, q)} = <b>${fmt(p / q)}</b> ; ${F(u, v)} : <b>impossible</b>, la division ne s'arrête jamais.`);
    }
    const [f, i] = pick([
      () => { const d = rand(2, 9); return [[d * rand(2, 5), d], 0]; },
      () => { const d = pick([2, 4, 5, 10]); return [[pick([1, 3, 7, 9, 11, 13].filter((n) => gcd(n, d) === 1)), d], 1]; },
      () => { const d = pick([3, 6, 7, 9]); return [[pick([1, 2, 4, 5, 7, 8, 10, 11].filter((n) => gcd(n, d) === 1)), d], 2]; },
    ])();
    const [n, d] = f, ex = i === 0 ? `${n} ÷ ${d} = ${n / d} : c'est un nombre <b>entier</b>.` : i === 1 ? `${n} ÷ ${d} = ${fmt(n / d)} : la division s'arrête, c'est un nombre <b>décimal</b>.` : `${n} ÷ ${d} = ${String(Math.floor((n / d) * 10000) / 10000).replace('.', ',')}… : la division ne s'arrête jamais. Le nombre exact s'écrit seulement avec une <b>fraction</b>.`;
    const o = withRemed(withHints(mcq(`<p class="statement">Le nombre ${F(n, d)} est…</p>`, ['un nombre entier', 'un nombre décimal, pas entier', 'ni entier, ni décimal'], i, ex, { keepOrder: true, col: true }),
      [fiche('Le quotient'), `${F(n, d)}, c'est ${n} ÷ ${d}. Commence la division.`, `Est-ce que ${n} est dans la table de ${d} ? Sinon, la division s'arrête-t-elle après la virgule ?`]),
    (k) => (k === 0 ? `Est-ce que ${n} est dans la table de ${d} ?` : i === 0 ? `Regarde la table de ${d} : ${n} y est-il ?` : k === 1 ? 'Continue la division : est-ce que le reste devient 0 ?' : 'Continue la division : le reste finit-il par être 0 ?'));
    o._forme = ['entier', 'decimal', 'ni'][i]; return o;
  }

  /* ---------- Séance 5 : fractions égales, simplifier ---------- */
  function genEgales(hard = false) {
    const [n, d] = premiers(9, (x) => 2 * x - 1), k = rand(2, hard ? 9 : 5), haut = Math.random() < 0.5, inv = hard || Math.random() < 0.3;
    const A = inv ? [n * k, d * k] : [n, d], B = inv ? [n, d] : [n * k, d * k];
    const rep = haut ? B[0] : B[1], op = inv ? '÷' : '×';
    return frac({
      forme: (inv ? 'diviser' : 'multiplier') + (haut ? '-num' : '-den'), st: 'Trouve le nombre caché pour que les deux fractions soient égales.', apres: '',
      big: `${F(A[0], A[1])} = ${F(haut ? '?' : B[0], haut ? B[1] : '?')} <span style="margin-left:.8em">? = </span>${inp('num', 'Nombre caché')}`, v: rep,
      hints: [fiche('Fractions égales'), haut ? `Comment passe-t-on de ${A[1]} à ${B[1]} ? (× ou ÷)` : `Comment passe-t-on de ${A[0]} à ${B[0]} ? (× ou ÷)`, `On a fait ${op} ${k}. Fais <b>la même chose</b> avec l'autre nombre.`],
      remed: (x) => (eq(x.value, haut ? A[0] + B[1] - A[1] : A[1] + B[0] - A[0]) ? 'Tu as <b>ajouté</b> ou <b>enlevé</b> le même nombre : la fraction change. Il faut <b>multiplier</b> ou <b>diviser</b>.' : eq(x.value, haut ? A[0] : A[1]) ? 'Tu as gardé le même nombre. Les deux nombres de la fraction doivent changer ensemble.' : null),
      sol: `${F(`${A[0]} ${op} ${k}`, `${A[1]} ${op} ${k}`)} = ${F(B[0], B[1])} : le nombre caché est <b>${rep}</b>.`,
    });
  }
  function genSimplifier() {
    const [n, d] = premiers(9, (x) => 2 * x - 1), k = pick([2, 3, 4, 5, 6, 10]), N = n * k, D = d * k;
    return {
      hints: [fiche('Fractions égales'), `Quel nombre divise à la fois ${N} et ${D} ? Pense aux tables de 2, 3, 5 et 10.`, `Exemple : ${F(12, 18)} = ${F('12 ÷ 6', '18 ÷ 6')} = ${F(2, 3)}. On s'arrête quand aucun nombre ne divise les deux.`],
      q: `<p class="statement">Simplifie la fraction <b>le plus possible</b>.</p>${CTL_PAPER ? `<div style="margin:1.5mm 0">${F(N, D)} = ${inp('frac', 'Fraction simplifiée')}</div>` : `<p class="big">${F(N, D)} = ${inp('frac', 'Fraction simplifiée')}</p>`}${saisie()}`,
      remediate(r) {
        const x = val(r); if (!entiers(x) || eq(x.value, n / d)) return null;
        if (N - x.n === D - x.d) return 'Tu as <b>enlevé</b> le même nombre : la fraction change. Pour simplifier, on <b>divise</b>.';
        if (N % x.n === 0 && D % x.d === 0) return `Tu as divisé ${N} par ${N / x.n} et ${D} par ${D / x.d}. Il faut diviser les deux par le <b>même</b> nombre.`;
        return null;
      },
      check(r) {
        const x = val(r); if (!x) return null;
        if (!entiers(x)) return { retry: true, msg: 'Écris une fraction, avec la barre oblique : 7/3.' };
        const ok = eq(x.value, n / d);
        if (ok && gcd(x.n, x.d) !== 1) return { retry: true, msg: `${F(x.n, x.d)} est bien égale à ${F(N, D)}, mais on peut encore la simplifier.` };
        markInput(r, 0, ok); return { ok, msg: `${F(`${N} ÷ ${k}`, `${D} ÷ ${k}`)} = <b>${F(n, d)}</b>. On ne peut plus simplifier.` };
      },
    };
  }

  /* ---------- Séance 6 : comparer, ranger ---------- */
  function genComparer(hard = false) {
    if (CTL_PAPER) { // deux comparaisons, dont une à expliquer ; ★ : mettre au même dénominateur, ou regarder ce qui manque pour faire 1
      const d = rand(5, 11), n = rand(2, 4), [d1, d2] = shuffle([5, 7, 8, 9, 11]).slice(0, 2), SI = (p, q) => (p[0] * q[1] < q[0] * p[1] ? '&lt;' : '&gt;');
      const A = [[n, d1], [n, d2]]; let B, pq;
      if (hard) { const x = rand(4, 8); B = shuffle([[x - 1, x], [x, x + 1]]); pq = `Il manque ${F(1, x)} à ${F(x - 1, x)} et ${F(1, x + 1)} à ${F(x, x + 1)} pour faire 1.`; } else { const e = rand(3, 5), k = 2, a = rand(1, e - 1), N = a * k + pick([-1, 1]); B = shuffle([[a, e], [N, e * k]]); pq = `${F(a, e)} = ${F(a * k, e * k)}.`; }
      return papier('comparer' + d % 2, `<p class="statement">Complète avec &lt; ou &gt;.</p><p>${F(...A[0])} <span class="blank sign"></span> ${F(...A[1])} &nbsp;&nbsp;&nbsp;&nbsp; ${F(...B[0])} <span class="blank sign"></span> ${F(...B[1])}</p><p class="statement">Explique ta deuxième réponse :</p>${TRAIT}`,
        `${F(...A[0])} <b>${SI(...A)}</b> ${F(...A[1])} (même nombre de parts : les plus grosses gagnent). ${F(...B[0])} <b>${SI(...B)}</b> ${F(...B[1])}. ${pq}`);
    }
    const t = hard ? pick(['mult', 'unite']) : pick(['den', 'num', 'un', 'mult']);
    let a, b, why;
    if (t === 'den') { const d = rand(4, 12); let x, y; do { x = rand(1, d + 3); y = rand(1, d + 3); } while (x === y); a = [x, d]; b = [y, d]; why = `Les parts ont la même taille (${PARTS[d] || 'même dénominateur'}) : le plus de parts gagne.`; }
    else if (t === 'num') { const n = rand(2, 9); let x, y; do { x = rand(3, 12); y = rand(3, 12); } while (x === y); a = [n, x]; b = [n, y]; why = 'Il y a le même nombre de parts. Plus on partage, plus les parts sont petites : le plus petit dénominateur gagne.'; }
    else if (t === 'un') { const x = rand(4, 11), y = rand(4, 11); a = [x - 1, x]; b = [y + 1, y]; why = `${F(...a)} est plus petit que 1 et ${F(...b)} est plus grand que 1.`; }
    else if (t === 'unite') { const x = rand(4, 9), y = x + rand(1, 3); a = [x - 1, x]; b = [y - 1, y]; why = `Il manque ${F(1, x)} à la première et ${F(1, y)} à la seconde pour faire 1. La plus grande est celle à qui il manque le moins.`; }
    else { const d = rand(2, 6), k = rand(2, 3), n = rand(1, 2 * d - 1), N = Math.max(1, n * k + pick([-1, 0, 1])); a = [n, d]; b = [N, d * k]; why = `Je mets le même dénominateur : ${F(n, d)} = ${F(n * k, d * k)}. Puis je compare avec ${F(N, d * k)}.`; }
    if (Math.random() < 0.5) [a, b] = [b, a];
    const x = a[0] / a[1], y = b[0] / b[1], c = eq(x, y) ? 0 : x < y ? -1 : 1, SG = ['&lt;', '=', '&gt;'];
    const o = withRemed(withHints(mcq(`<p class="statement">Complète avec &lt;, = ou &gt;.</p><p class="big">${F(...a)} … ${F(...b)}</p>`, SG, c + 1, `${why} Donc <b>${F(...a)} ${SG[c + 1]} ${F(...b)}</b>.`, { keepOrder: true, cls: 'signs' }),
      [fiche('Comparer des fractions'), 'Regarde d\'abord ce qui est pareil : le dénominateur ? le numérateur ? Sinon, compare chaque fraction à 1.', { den: 'Même dénominateur : les parts ont la même taille.', num: 'Même numérateur : plus on partage, plus les parts sont petites.', un: 'Une de ces fractions dépasse 1. Laquelle ?', unite: 'Combien manque-t-il à chaque fraction pour faire 1 ?', mult: `Un dénominateur est un multiple de l'autre : écris les deux fractions avec le même dénominateur, ${Math.max(a[1], b[1])}.` }[t]]),
    (i) => (i - 1 === -c && c ? (t === 'num' ? 'Attention : quand le dénominateur est plus grand, les parts sont plus <b>petites</b>.' : 'Attention au sens du signe : la pointe est du côté du plus <b>petit</b> nombre.') : c ? 'Ces deux fractions ne sont pas égales. Dessine une bande pour chacune.' : 'Écris-les avec le même dénominateur : que remarques-tu ?'));
    o._forme = t; return o;
  }
  function genRanger() {
    const t = CTL_PAPER ? 'mult' : pick(['den', 'num', 'mult']);
    let L;
    if (t === 'den') { const d = rand(5, 11); L = shuffle([...Array(d + 4).keys()].slice(1)).slice(0, 3).map((n) => [n, d]); }
    else if (t === 'num') { const n = rand(2, 7); L = shuffle([3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3).map((d) => [n, d]); }
    else { const d = pick([2, 3, 4]), D = d * pick([2, 3]); const ns = shuffle([...Array(2 * D).keys()].slice(1)); const n1 = rand(1, 2 * d - 1), k = D / d; const r = ns.filter((n) => n !== n1 * k).slice(0, 2); L = shuffle([[n1, d], [r[0], D], [r[1], D]]); }
    const key = (l) => l.map((f) => F(...f)).join(' &lt; '), tri = [...L].sort((p, q) => p[0] / p[1] - q[0] / q[1]);
    if (CTL_PAPER) return papier('ranger', `<p class="statement">Range de la plus petite à la plus grande :</p><p>${L.map((f) => F(...f)).join(' &nbsp;;&nbsp; ')}</p>${cadre()}<div>${court} &lt; ${court} &lt; ${court}</div>`, `Avec le dénominateur ${Math.max(...L.map((f) => f[1]))} : ${L.map((f) => F(f[0] * Math.max(...L.map((g) => g[1])) / f[1], Math.max(...L.map((g) => g[1])))).join(' ; ')}. Donc <b>${key(tri)}</b>.`);
    const [p, q, r] = tri, piege = [...L].sort((u, v) => u[1] - v[1] || u[0] - v[0]);
    const opts = [...new Set([key(tri), key([r, q, p]), key(piege), key([q, p, r]), key([p, r, q])])].slice(0, 4);
    const o = withRemed(withHints(mcq('<p class="statement">Range ces fractions de la plus <b>petite</b> à la plus <b>grande</b>. Quel est le bon ordre ?</p>' + `<p class="big">${L.map((f) => F(...f)).join(' &nbsp;;&nbsp; ')}</p>`, opts, 0,
      `${t === 'den' ? 'Même dénominateur : je range les numérateurs.' : t === 'num' ? 'Même numérateur : plus le dénominateur est grand, plus la fraction est petite.' : `J'écris tout avec le dénominateur ${Math.max(...L.map((f) => f[1]))}, puis je range.`} <b>${key(tri)}</b>.`, { col: true }),
    [fiche('Comparer des fractions'), 'Qu\'est-ce qui est pareil dans les trois fractions ?', t === 'den' ? 'Les parts ont la même taille : compte-les.' : t === 'num' ? 'Plus on partage, plus les parts sont petites.' : 'Écris les trois fractions avec le même dénominateur.']),
    (i) => (i === 1 ? 'Tu as rangé dans l\'autre sens : on commence par la plus petite.' : 'Compare les fractions deux par deux.'));
    o._forme = t; return o;
  }

  /* ---------- Séances 8 et 9 : additionner, soustraire ---------- */
  function calcul(a, b, plus, forme) { // a et b : [n, d]
    const D = Math.max(a[1], b[1]), A = a[0] * D / a[1], B = b[0] * D / b[1], N = plus ? A + B : A - B, g = plus ? '+' : '−', meme = a[1] === b[1];
    return frac({
      forme, st: CTL_PAPER ? 'Calcule. Écris les étapes.' : 'Calcule. Écris le résultat avec une fraction.', big: `${F(...a)} ${g} ${F(...b)} = ${inp('frac', 'Résultat')}`, apres: CTL_PAPER ? cadre() : saisie(), v: N / D,
      hints: meme ? [fiche('Additionner et soustraire'), `Dis-le en mots : ${mots(a[0], D)} ${plus ? 'plus' : 'moins'} ${mots(b[0], D)}.`, `La taille des parts ne change pas : le résultat est en ${PARTS[D]}.`]
        : [fiche('Additionner et soustraire'), `Les parts n'ont pas la même taille. Écris les deux fractions avec le dénominateur ${D}.`, a[1] === D ? `${F(...b)} = ${F('…', D)}` : `${F(...a)} = ${F('…', D)}`],
      remed: (x) => {
        if (entiers(x) && x.n === (plus ? a[0] + b[0] : a[0] - b[0]) && x.d === (plus ? a[1] + b[1] : Math.abs(a[1] - b[1]))) return plus ? 'Tu as additionné les dénominateurs. Le dénominateur est le <b>nom</b> des parts : on ne l\'additionne pas.' : 'Tu as soustrait les dénominateurs. Le dénominateur est le <b>nom</b> des parts : il ne se soustrait pas.';
        if (entiers(x) && x.d === 2 * D && meme) return `Le dénominateur est le <b>nom</b> des parts : on compte des ${PARTS[D]}, le résultat est en ${PARTS[D]}.`;
        if (!meme && eq(x.value, (plus ? a[0] + b[0] : a[0] - b[0]) / D)) return 'Tu as changé le dénominateur sans changer le numérateur. Les deux changent ensemble.';
        if (eq(x.value, plus ? (A - B) / D : (A + B) / D)) return 'Regarde bien le signe de l\'opération.';
        return null;
      },
      sol: `${meme ? '' : `${F(...a)} ${g} ${F(...b)} = `}${F(A, D)} ${g} ${F(B, D)} = <b>${F(N, D)}</b>${gcd(N, D) > 1 ? ` = ${irr(N, D)}` : ''}.`,
    });
  }
  function genAddMeme() {
    if (CTL_PAPER) {
      const d = pick([5, 7, 8, 9]), a = rand(1, d - 2), b = rand(1, d - 1 - a), e = pick([4, 5, 6, 7, 8].filter((x) => x !== d)), m = rand(1, e - 1), plus = Math.random() < 0.5;
      return papier('meme', `<p class="statement">Calcule.</p><p>${plus ? `${F(a, d)} + ${F(b, d)}` : `${F(a + b, d)} − ${F(b, d)}`} = ${court} &nbsp;&nbsp; ${bloc(`1 − ${F(m, e)} = ${court}`)}</p>`,
        `${plus ? `${F(a, d)} + ${F(b, d)} = <b>${F(a + b, d)}</b>` : `${F(a + b, d)} − ${F(b, d)} = <b>${F(a, d)}</b>`} ; 1 − ${F(m, e)} = ${F(e, e)} − ${F(m, e)} = <b>${F(e - m, e)}</b>.`);
    }
    const d = rand(3, 12) === 11 ? 12 : pick([3, 4, 5, 6, 7, 8, 9, 10, 12]);
    if (Math.random() < 0.25) {
      const n = rand(1, d - 1);
      return frac({ forme: 'un-moins', st: 'Calcule. Écris le résultat avec une fraction.', big: `1 − ${F(n, d)} = ${inp('frac', 'Résultat')}`, v: (d - n) / d,
        hints: [fiche('Additionner et soustraire'), `1, c'est la bande entière : combien de ${PARTS[d]} ?`, `1 = ${F(d, d)}`],
        remed: (x) => (eq(x.value, n / d) ? `C'est ce qu'on enlève. Combien de ${PARTS[d]} reste-t-il ?` : null), sol: `1 = ${F(d, d)}, et ${F(d, d)} − ${F(n, d)} = <b>${F(d - n, d)}</b>.` });
    }
    const plus = Math.random() < 0.6, x = rand(1, d), y = plus ? rand(1, d) : rand(1, d);
    return plus ? calcul([x, d], [y, d], true, 'plus') : calcul([x + y, d], [y, d], false, 'moins');
  }
  function genAddDiff(hard = false) {
    const d = pick([2, 3, 4, 5]), k = pick(hard ? [3, 4] : d < 4 ? [2, 3] : [2]), D = d * k;
    if (!PARTS[D]) return genAddDiff(hard);
    if (hard && Math.random() < 0.5) { // le nombre caché
      const n = rand(1, d - 1), m = rand(1, D - 1), t = n * k + m;
      return frac({ forme: 'trou', st: 'Trouve la fraction cachée.', big: `${F(n, d)} + ${inp('frac', 'Fraction cachée')} = ${F(t, D)}`, v: m / D,
        hints: [fiche('Additionner et soustraire'), `Écris ${F(n, d)} avec le dénominateur ${D}.`, `${F(n * k, D)} + ? = ${F(t, D)}`], sol: `${F(n, d)} = ${F(n * k, D)}. Il manque <b>${F(m, D)}</b>, car ${n * k} + ${m} = ${t}.` });
    }
    const plus = Math.random() < 0.6, n = rand(1, d - 1 || 1); let m = rand(1, D - 1); if (!plus && m === n * k) m = m > 1 ? m - 1 : m + 1;
    const a = [n, d], b = [m, D];
    if (plus) return Math.random() < 0.5 ? calcul(a, b, true, 'plus') : calcul(b, a, true, 'plus');
    return n * k > m ? calcul(a, b, false, 'moins') : calcul(b, a, false, 'moins');
  }

  /* ---------- Séance 10 : fraction d'un nombre, multiplier par un entier ---------- */
  function genNombre(hard = false) {
    const d = rand(3, 9), p = rand(2, 9), T = d * p; let n; do { n = rand(2, d - 1); } while (gcd(n, d) !== 1);
    const [q, un] = pick([['€', '€'], ['élèves', 'élèves'], ['km', 'km'], ['œufs', 'œufs'], ['pages', 'pages']]);
    if (hard) return frac({ forme: 'retrouver', apres: cadre(), st: `Les ${F(n, d)} d'un nombre font <b>${n * p}</b>. Quel est ce nombre&nbsp;?`, big: inp('num', 'Nombre de départ'), v: T,
      hints: [fiche('Fraction d\'un nombre'), `${mots(n, d)} font ${n * p}. Combien fait <b>un</b> ${PART1[d]} ?`, `Un ${PART1[d]} vaut ${p}. Combien de ${PARTS[d]} dans le nombre entier ?`],
      remed: (x) => (eq(x.value, p) ? `C'est la valeur d'<b>une</b> part. Le nombre entier en contient ${d}.` : null), sol: `Un ${PART1[d]} vaut ${n * p} ÷ ${n} = ${p}. Le nombre entier : ${d} × ${p} = <b>${T}</b>.` });
    return frac({ forme: 'calcul', apres: cadre(), st: `Calcule les ${F(n, d)} de <b>${T} ${q}</b>.`, big: `${inp('num', 'Résultat')} ${un}`, v: n * p,
      hints: [fiche('Fraction d\'un nombre'), `Partage d'abord ${T} en ${d} parts égales.`, `Une part : ${T} ÷ ${d}. Il en faut ${n}.`],
      remed: (x) => (n > 1 && eq(x.value, p) ? `C'est <b>une</b> part (${F(1, d)}). Il en faut ${n}.` : eq(x.value, T / n) ? `Tu as partagé en ${n}. C'est le <b>dénominateur</b> qui dit en combien partager.` : eq(x.value, T - n * p) ? 'C\'est ce qui reste. On demande la partie prise.' : null),
      sol: `${T} ÷ ${d} = ${p}, puis ${n} × ${p} = <b>${n * p} ${un}</b>.` });
  }
  function genFois() {
    const d = rand(3, 9), n = rand(1, d - 1), k = rand(2, 6);
    return frac({ st: 'Calcule. Écris le résultat avec une fraction.', big: `${k} × ${F(n, d)} = ${inp('frac', 'Résultat')}`, v: (k * n) / d,
      hints: [fiche('Fraction d\'un nombre'), `Dis-le en mots : ${k} fois ${mots(n, d)}.`, `Combien de ${PARTS[d]} en tout ? La taille des parts ne change pas.`],
      remed: (x) => (entiers(x) && x.n === k * n && x.d === k * d ? `Tu as multiplié les deux nombres : ${F(k * n, k * d)} = ${F(n, d)}, rien n'a changé ! On multiplie seulement le numérateur.` : entiers(x) && x.n === n && x.d === k * d ? 'Tu as multiplié le dénominateur : les parts deviennent plus petites. Il faut <b>plus de parts</b>.' : eq(x.value, k + n / d) ? 'Tu as additionné. Ici, on répète la fraction plusieurs fois.' : null),
      sol: `${k} fois ${mots(n, d)} = ${mots(k * n, d)} : <b>${F(k * n, d)}</b>${gcd(k * n, d) > 1 ? ` = ${irr(k * n, d)}` : ''}.` });
  }

  /* ---------- Séance 11 : problèmes ---------- */
  function genPb(hard = false) {
    const t = CTL_PAPER ? (hard ? 'deux' : 'reste') : hard ? pick(['deux', 'reste2']) : pick(['reste', 'prend', 'somme', 'partage']); // papier : même type de problème pour tous
    const H = (...h) => [fiche('Résoudre un problème'), 'Dessine une barre pour le tout, puis coupe-la.', ...h];
    if (t === 'reste' || t === 'prend') {
      const d = pick([3, 4, 5, 6, 8]), p = rand(3, 9), T = d * p; let n; do { n = rand(2, d - 1); } while (gcd(n, d) !== 1);
      const [deb, qr, qp, un] = pick([
        [`Une classe a ${T} élèves. Les ${F(n, d)} viennent à vélo.`, 'Combien d\'élèves ne viennent pas à vélo&nbsp;?', 'Combien d\'élèves viennent à vélo ?', 'élèves'],
        [`Un livre a ${T} pages. J'ai lu les ${F(n, d)} du livre.`, 'Combien de pages me reste-t-il à lire ?', 'Combien de pages ai-je lues ?', 'pages'],
        [`J'avais ${T} €. J'ai dépensé les ${F(n, d)} de mon argent.`, 'Combien me reste-t-il ?', 'Combien ai-je dépensé ?', '€']]);
      const R = t === 'reste', v = R ? T - n * p : n * p;
      return frac({ forme: t, apres: cadre('tall'), st: `${deb}<br><b>${R ? qr : qp}</b>`, big: `${inp('num', 'Réponse')} ${un}`, v, hints: H(`Une part : ${T} ÷ ${d} = ${p}.${R ? ' Combien de parts restent ?' : ' Combien de parts faut-il prendre ?'}`),
        remed: (x) => (eq(x.value, T - v) ? `Relis la question : ${R ? 'on demande ce qui <b>reste</b>' : 'on demande la partie <b>prise</b>, pas le reste'}.` : eq(x.value, p) ? 'C\'est la valeur d\'<b>une</b> part.' : null),
        sol: `Une part : ${T} ÷ ${d} = ${p}. ${R ? `Il reste ${d - n} part${s(d - n)} : ${d - n} × ${p}` : `${n} parts : ${n} × ${p}`} = <b>${v} ${un}</b>.` });
    }
    if (t === 'partage') {
      const b = pick([3, 4, 5, 6, 8]); let a; do { a = rand(2, 9); } while (a % b === 0);
      return frac({ forme: t, st: `${b} amis se partagent équitablement <b>${a} pizzas</b>.<br><b>Quelle quantité de pizza reçoit chacun ?</b>`, big: `${inp('frac', 'Part de chacun')} de pizza`, v: a / b, hints: H(`C'est ${a} ÷ ${b}. Écris ce quotient avec une fraction.`),
        remed: (x) => (eq(x.value, b / a) ? 'Tu as échangé les deux nombres. Que partage-t-on ? En combien ?' : eq(x.value, 1 / b) ? `C'est la part de chacun pour <b>une</b> pizza. Il y en a ${a}.` : null), sol: `${a} partagé en ${b} : ${a} ÷ ${b} = <b>${F(a, b)}</b> de pizza.` });
    }
    if (t === 'somme') {
      const d = pick([2, 4, 5]), D = d * 2, n = rand(1, d - 1), m = pick([1, 3].filter((x) => x < D)), N = n * 2 + m;
      return frac({ forme: t, st: `J'ai marché ${F(n, d)} km, puis ${F(m, D)} km.<br><b>Quelle distance ai-je parcourue en tout ?</b>`, big: `${inp('frac', 'Distance')} km`, v: N / D, hints: H(`${F(n, d)} = ${F(n * 2, D)}. Tu peux maintenant additionner.`),
        remed: (x) => (entiers(x) && x.n === n + m ? 'Tu as additionné les numérateurs sans mettre le même dénominateur.' : null), sol: `${F(n, d)} + ${F(m, D)} = ${F(n * 2, D)} + ${F(m, D)} = <b>${F(N, D)}</b> km.` });
    }
    if (t === 'deux') { // deux fractions du même tout
      const [a, b, D] = pick([[2, 4, 4], [3, 6, 6], [2, 6, 6], [2, 8, 8], [4, 8, 8], [5, 10, 10]]), p = rand(2, 8), T = D * p, r0 = D - D / a - D / b;
      return frac({ forme: t, apres: cadre('tall'), st: `Dans un club de <b>${T} élèves</b>, ${F(1, a)} des élèves font du foot et ${F(1, b)} des élèves font du judo. Les autres font du tennis.<br><b>Combien d'élèves font du tennis ?</b>`, big: `${inp('num', 'Réponse')} élèves`, v: r0 * p, hints: H(`Coupe la barre en ${D}. Combien de parts pour le foot ? pour le judo ? Combien en reste-t-il ?`),
        remed: (x) => (eq(x.value, T - r0 * p) ? 'C\'est le nombre d\'élèves qui font du foot ou du judo. On demande les autres.' : null), sol: `${F(1, a)} + ${F(1, b)} = ${F(D / a + D / b, D)}. Il reste ${F(r0, D)} : ${T} ÷ ${D} = ${p}, puis ${r0} × ${p} = <b>${r0 * p} élèves</b>.` });
    }
    const a = pick([2, 3, 4]), b = pick([2, 3]), p = rand(2, 6), R1 = b * p, T = a === 2 ? 2 * R1 : a * R1; // la fraction du reste
    const apresA = T - T / a, k = apresA % b === 0, v = k ? apresA - apresA / b : null;
    if (!k) return genPb(true);
    return frac({ forme: 'reste2', apres: '', st: `J'ai <b>${T} €</b>. Je dépense ${F(1, a)} de mon argent, puis ${F(1, b)} <b>de ce qui me reste</b>.<br><b>Combien me reste-t-il à la fin ?</b>`, big: `${inp('num', 'Réponse')} €`, v, hints: H(`Après la première dépense, il reste ${apresA} €. Prends maintenant ${F(1, b)} de ${apresA}.`),
      remed: (x) => (eq(x.value, T - T / a - T / b) ? `La deuxième fraction est une fraction <b>du reste</b>, pas des ${T} €.` : eq(x.value, apresA) ? 'Il y a encore une deuxième dépense.' : null), sol: `${T} − ${T / a} = ${apresA} €. Puis ${apresA} ÷ ${b} = ${apresA / b}, et ${apresA} − ${apresA / b} = <b>${v} €</b>.` });
  }

  Object.assign(GENS, {
    'fr-bande': { ch: 'fractions', f: genBande, label: 'Écrire la fraction coloriée', t: 1.5 },
    'fr-entier': { ch: 'fractions', f: genEntier, label: 'Nombre entier + fraction, encadrer', t: 2.5 },
    'fr-lire': { ch: 'fractions', f: genLire, label: 'Lire une fraction sur une droite', t: 1.5 },
    'fr-placer': { ch: 'fractions', f: genPlacer, label: 'Placer une fraction sur une droite', t: 1.5 },
    'fr-robot': { ch: 'fractions', f: genRobot, label: 'Les robots : la longueur d\'un saut', t: 2 },
    'fr-quotient': { ch: 'fractions', f: genQuotient, label: 'La fraction est un quotient', t: 2 },
    'fr-famille': { ch: 'fractions', f: genFamille, label: 'Entier, décimal, ou ni l\'un ni l\'autre', t: 3 },
    'fr-egales': { ch: 'fractions', f: genEgales, label: 'Compléter des fractions égales', hard: true, t: 1.5 },
    'fr-simplifier': { ch: 'fractions', f: genSimplifier, label: 'Simplifier une fraction', t: 2 },
    'fr-comparer': { ch: 'fractions', f: genComparer, label: 'Comparer deux fractions', hard: true, t: 3 },
    'fr-ranger': { ch: 'fractions', f: genRanger, label: 'Ranger des fractions', t: 3 },
    'fr-add': { ch: 'fractions', f: genAddMeme, label: 'Additionner, soustraire : même dénominateur', t: 2 },
    'fr-add2': { ch: 'fractions', f: genAddDiff, label: 'Additionner, soustraire : dénominateurs différents', hard: true, t: 2.5 },
    'fr-nombre': { ch: 'fractions', f: genNombre, label: 'Prendre une fraction d\'un nombre', hard: true, t: 2 },
    'fr-fois': { ch: 'fractions', f: genFois, label: 'Multiplier une fraction par un entier', t: 1.5 },
    'fr-pb': { ch: 'fractions', f: genPb, label: 'Problèmes avec des fractions', hard: true, t: 4.5 },
  });

  /* figures de la fiche : <div data-frac="bandes|4,7,2"> ou "droite|3,4|3:A;5:B" ou "sauts|4,3" */
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-frac]').forEach((e) => {
    const [t, ...a] = e.dataset.frac.split('|');
    if (t === 'bandes') e.innerHTML = bandes(a.map((x) => x.split(',').map(Number)));
    else if (t === 'sauts') { const [x, b] = a[0].split(',').map(Number); e.innerHTML = droite(x, b, { sauts: [b, x] }); }
    else { const [u, d] = a[0].split(',').map(Number); e.innerHTML = droite(u, d, { pts: (a[1] || '').split(';').filter(Boolean).map((p) => { const [k, l] = p.split(':'); return [Number(k), l]; }) }); }
  }));
}());

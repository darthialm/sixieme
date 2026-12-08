'use strict';

/* =========================================================
   RÉGLAGE DU PROFESSEUR
   Code d'accès à l'Espace professeur : remplace « prof6e » par ton propre code.
   (Protection légère : un élève très curieux peut lire ce fichier.)
   ========================================================= */
const CODE_PROF = 'prof6e';

/** Version du site : doit être la même que dans index.html (sinon le navigateur utilise un ancien fichier) */
const SITE_VERSION = '2026-12-06.4';

/* =========================================================
   Outils
   ========================================================= */
const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[rand(0, arr.length - 1)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = rand(0, i); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const eq = (a, b) => Math.abs(a - b) < 1e-9;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const round1 = (v) => Math.round(v * 10) / 10;
const P10 = (k) => 10 ** k;
const NB = ' '; // espace fine insécable (séparateur des milliers)

/** Groupe les chiffres d'un entier par tranches de trois : "4819035621" -> "4 819 035 621" */
const groupInt = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, NB);

/** Écriture décimale à la française : 2.5 -> "2,5", 7418 -> "7 418" */
function fmt(x) {
  const neg = x < 0;
  const s = (Math.round(Math.abs(x) * 1e6) / 1e6).toFixed(6).replace(/\.?0+$/, '');
  const [i, d] = s.split('.');
  return (neg ? '−' : '') + groupInt(i) + (d ? ',' + d : '');
}
/** Nombre m / 10^k écrit avec exactement k décimales (garde les zéros) */
function decStr(m, k, group = true) {
  if (k === 0) return group ? groupInt(String(m)) : String(m);
  const s = String(m).padStart(k + 1, '0');
  const i = s.slice(0, s.length - k), d = s.slice(s.length - k);
  return (group ? groupInt(i) : i) + ',' + d;
}

/** Fraction affichée (HTML) */
function F(n, d) {
  if (typeof n === 'number' && n < 0) return '−' + F(-n, d);
  return `<span class="frac"><span>${typeof n === 'number' ? groupInt(n) : n}</span><span>${typeof d === 'number' ? groupInt(d) : d}</span></span>`;
}

/** Lit une réponse : "7/3", "2,5", "4 819", "4" */
function parse(str) {
  if (str == null) return null;
  const s = String(str).trim().replace(/\s+/g, '').replace(/,/g, '.').replace(/[−–]/g, '-').replace(/[÷:]/g, '/');
  if (!s) return null;
  const m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (m) {
    const n = Number(m[1]), d = Number(m[2]);
    if (d === 0) return null;
    return { value: n / d, n, d, isFrac: true, raw: s };
  }
  if (/^-?\d+(\.\d+)?$/.test(s) || /^-?\.\d+$/.test(s)) return { value: Number(s), isFrac: false, raw: s };
  return null;
}

/** Champ de réponse */
function inp(kind = 'frac', label = 'Réponse') {
  const mode = kind === 'num' ? 'decimal' : 'text';
  return `<input class="ans ${kind}" type="text" inputmode="${mode}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${label}">`;
}
const val = (root, i = 0) => parse(root.querySelectorAll('.ans')[i]?.value);
const markInput = (root, i, ok) => root.querySelectorAll('.ans')[i]?.classList.add(ok ? 'right' : 'wrong');

/** « Tes chiffres sont bons, regarde la virgule » : raw = ce que l'élève a tapé ; isOk(texte) dit si un autre texte serait juste.
    On essaie les mêmes chiffres avec la virgule ailleurs (ou sans virgule, ou avec des zéros en plus). Ne donne jamais la réponse. */
function commaDiag(raw, isOk) {
  const s = String(raw ?? '').trim().replace(/[\s  ]/g, '').replace(/\./g, ',');
  if (!/^\d+(,\d+)?$/.test(s) || !/[1-9]/.test(s)) return null;
  const had = s.includes(','), me = parse(s).value;
  const D = s.replace(',', '').replace(/^0+(?=\d)/, '');
  const cands = [];
  for (let p = 1; p <= D.length; p++) cands.push([D.slice(0, p) + (p < D.length ? ',' + D.slice(p) : ''), false]);
  for (let z = 0; z <= 3; z++) cands.push(['0,' + '0'.repeat(z) + D, z > 0]);
  for (let z = 1; z <= 3; z++) cands.push([D + '0'.repeat(z), 'end']);
  for (const [c, zeros] of cands) {
    const v = parse(c); if (!v || Math.abs(v.value - me) < 1e-9) continue;
    let ok = false; try { ok = !!isOk(c); } catch (e) { ok = false; }
    if (!ok) continue;
    const tail = ' Où doit-elle se placer ? Vérifie avec un <b>ordre de grandeur</b> : ton résultat est-il raisonnable ?';
    if (zeros === 'end') return `Presque ! ${had ? 'Regarde <b>la virgule</b> et les <b>zéros</b>' : 'As-tu oublié un ou des <b>zéros</b> à la fin'} ? Vérifie avec un <b>ordre de grandeur</b> : ton résultat est-il raisonnable ?`;
    if (!had) return `Tes chiffres sont les bons, mais tu as <b>oublié la virgule</b> !${zeros ? ' (Attention aussi aux zéros.)' : ''}${tail}`;
    if (!c.includes(',')) return 'Tes chiffres sont les bons, mais regarde <b>la virgule</b> : en faut-il vraiment une ici ?';
    return `Tes chiffres sont les bons, mais <b>la virgule</b> n'est pas au bon endroit.${zeros ? ' (Attention aussi aux zéros.)' : ''}${tail}`;
  }
  return null;
}
/** Essai « à blanc » d'une question à cases (.ans) : la virgule est-elle la seule erreur ? */
function commaProbe(cur, qEl) {
  if (!cur || !cur.check || qEl._pz) return null;
  const ins = [...qEl.querySelectorAll('input.ans')];
  if (!ins.length || ins.length > 6) return null;
  try { const cl = qEl.cloneNode(true); const ci = [...cl.querySelectorAll('input.ans')]; ins.forEach((x, j) => { if (ci[j]) ci[j].value = x.value; }); const r0 = cur.check(cl); if (!r0 || r0.ok || r0.retry) return null; } catch (e) { return null; }
  for (let i = 0; i < ins.length; i++) {
    if (!/\d/.test(ins[i].value)) continue;
    const m = commaDiag(ins[i].value, (c) => {
      const cl = qEl.cloneNode(true);
      const ci = [...cl.querySelectorAll('input.ans')];
      ins.forEach((x, j) => { if (ci[j]) ci[j].value = x.value; });
      ci[i].value = c;
      const res = cur.check(cl);
      return res && res.ok && !res.retry;
    });
    if (m) return ins.length > 1 ? `Case n°${i + 1} : ${m}` : m;
  }
  return null;
}
const ficheLink = (ch, t = 'la fiche') => `<a href="#/${ch}/fiche">${t}</a>`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Nombres en lettres (orthographe rectifiée : traits d'union partout) ---------- */
const UNITS_W = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS_W = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
function under100(n) {
  if (n < 17) return UNITS_W[n];
  if (n < 20) return 'dix-' + UNITS_W[n - 10];
  const t = Math.floor(n / 10), u = n % 10;
  if (t === 7) return n === 71 ? 'soixante-et-onze' : 'soixante-' + under100(n - 60);
  if (t === 8) return u === 0 ? 'quatre-vingts' : 'quatre-vingt-' + UNITS_W[u];
  if (t === 9) return 'quatre-vingt-' + under100(n - 80);
  if (u === 0) return TENS_W[t];
  return TENS_W[t] + (u === 1 ? '-et-un' : '-' + UNITS_W[u]);
}
function under1000(n) {
  const h = Math.floor(n / 100), r = n % 100;
  let s = h === 0 ? '' : h === 1 ? 'cent' : UNITS_W[h] + '-cent' + (r === 0 ? 's' : '');
  if (r) s = s ? s + '-' + under100(r) : under100(r);
  return s || 'zéro';
}
function numWords(n) {
  if (n < 1000) return under1000(n);
  const t = Math.floor(n / 1000), r = n % 1000;
  const tw = t === 1 ? 'mille' : under1000(t).replace(/(cent|vingt)s$/, '$1') + '-mille';
  return r ? tw + '-' + under1000(r) : tw;
}

/* =========================================================
   Briques de questions
   ========================================================= */
const withHints = (o, h) => { o.hints = h; return o; };
/** Remédiation d'un QCM : fn(indexChoisi, texteChoisi) renvoie un message (ou null) si la réponse est fausse */
const withRemed = (o, fn) => {
  o.remediate = (r) => {
    const sel = r.querySelector('.rb:checked'); if (!sel) return null;
    const i = Number(sel.dataset.o);
    return i === o._correct ? null : fn(i, o._opts[i]);
  };
  return o;
};

/** QCM générique (boutons radio) ; options : HTML. order: false pour garder l'ordre */
function mcq(prompt, options, correct, explain, { col = false, label, keepOrder = false, cls = '' } = {}) {
  const order = keepOrder ? options.map((_, i) => i) : shuffle(options.map((_, i) => i));
  const name = 'q' + Math.random().toString(36).slice(2);
  return {
    label,
    _correct: correct,
    _opts: options,
    q: `${prompt}<div class="choices${col ? ' col' : ''} ${cls}">${order.map((oi) => `<label class="choice${col ? ' text' : ''}"><input type="radio" name="${name}" class="rb" data-o="${oi}"> <span>${options[oi]}</span></label>`).join('')}</div>`,
    check(r) {
      const sel = r.querySelector('.rb:checked');
      if (!sel) return null;
      const ok = Number(sel.dataset.o) === correct;
      r.querySelectorAll('.rb').forEach((x) => {
        x.disabled = true;
        if (Number(x.dataset.o) === correct) x.parentElement.classList.add('is-good');
        else if (x.checked) x.parentElement.classList.add('is-bad');
      });
      return { ok, msg: typeof explain === 'function' ? explain(ok) : explain };
    },
  };
}

/** Cases à cocher : items [{html, ok, kind}] ; remed(kind, item) pour une case fausse cochée */
function multiQ(prompt, items, explain, remed, { col = false } = {}) {
  return {
    _items: items,
    q: `${prompt}<div class="choices${col ? ' col' : ''}">${items.map((it, j) => `<label class="choice${col ? ' text' : ''}"><input type="checkbox" class="cb" data-j="${j}"> <span>${it.html}</span></label>`).join('')}</div>`,
    remediate(r) {
      const cbs = [...r.querySelectorAll('.cb')];
      if (!cbs.some((c) => c.checked)) return null;
      const wrong = items.find((it, j) => !it.ok && cbs[j].checked);
      if (wrong) return remed(wrong.kind, wrong);
      const missing = items.filter((it, j) => it.ok && !cbs[j].checked).length;
      if (missing) return `Ce que tu as coché est juste, mais il en manque ${missing > 1 ? 'plusieurs' : 'une'}. Regarde à nouveau chaque proposition.`;
      return null;
    },
    check(r) {
      const cbs = [...r.querySelectorAll('.cb')];
      if (!cbs.some((c) => c.checked)) return null;
      let ok = true;
      cbs.forEach((c, j) => {
        const it = items[j];
        if (c.checked !== it.ok) ok = false;
        if (it.ok) c.parentElement.classList.add('is-good');
        else if (c.checked) c.parentElement.classList.add('is-bad');
        c.disabled = true;
      });
      return { ok, msg: explain };
    },
  };
}

/** Choisir des éléments dans l'ordre (ranger) : renvoie la liste des index cliqués */
function orderPicker(r) { return (r.dataset.order || '').split(',').filter((x) => x !== '').map(Number); }
function mountOrder(r) {
  const btns = [...r.querySelectorAll('.ordbtn')];
  const refresh = () => {
    const ord = orderPicker(r);
    btns.forEach((b) => {
      const k = ord.indexOf(Number(b.dataset.i));
      b.classList.toggle('sel', k >= 0);
      b.querySelector('.rk').textContent = k >= 0 ? k + 1 : '';
    });
    const out = r.querySelector('.ord-out');
    if (out) out.innerHTML = ord.length ? ord.map((i) => btns[i].dataset.txt).join(` <span class="sym">${r.dataset.sym || ''}</span> `) : '<span class="muted">Clique sur les nombres dans l\'ordre.</span>';
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    let ord = orderPicker(r); const i = Number(b.dataset.i);
    ord = ord.includes(i) ? ord.filter((x) => x !== i) : [...ord, i];
    r.dataset.order = ord.join(',');
    refresh();
  }));
  r.querySelector('.ord-reset')?.addEventListener('click', () => { r.dataset.order = ''; refresh(); });
  refresh();
}
/* =========================================================
   GÉOMÉTRIE : calcul, planche de tracé, figures, animations
   ========================================================= */
const G = {
  add: (a, b) => ({ x: a.x + b.x, y: a.y + b.y }),
  sub: (a, b) => ({ x: a.x - b.x, y: a.y - b.y }),
  mul: (a, k) => ({ x: a.x * k, y: a.y * k }),
  dot: (a, b) => a.x * b.x + a.y * b.y,
  cross: (a, b) => a.x * b.y - a.y * b.x,
  len: (a) => Math.hypot(a.x, a.y),
  dist: (a, b) => Math.hypot(a.x - b.x, a.y - b.y),
  norm: (a) => { const l = Math.hypot(a.x, a.y) || 1; return { x: a.x / l, y: a.y / l }; },
  rot: (a, deg) => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return { x: a.x * c - a.y * s, y: a.x * s + a.y * c }; },
  perp: (a) => ({ x: -a.y, y: a.x }),
  mid: (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }),
};
const angDeg = (u, v) => (Math.acos(clamp(G.dot(u, v) / (G.len(u) * G.len(v) || 1), -1, 1)) * 180) / Math.PI;
const cm = (x) => `${fmt(x)} cm`;
const centroid = (...p) => ({ x: p.reduce((s, q) => s + q.x, 0) / p.length, y: p.reduce((s, q) => s + q.y, 0) / p.length });
/** distance d'un point à la droite qui porte l'objet linéaire */
const distToLine = (L, p) => Math.abs(G.cross(G.norm(L.d), G.sub(p, L.P)));
/** angle entre deux directions de droites, entre 0 et 90° */
const lineAngle = (d1, d2) => { const a = angDeg(d1, d2); return Math.min(a, 180 - a); };
const isPerp = (d1, d2, tol = 2) => Math.abs(lineAngle(d1, d2) - 90) <= tol;
const isPar = (d1, d2, tol = 2) => lineAngle(d1, d2) <= tol;
const okMark = (b) => (b ? '✔' : '✘');

function interLL(a, b) {
  const den = G.cross(a.d, b.d);
  if (Math.abs(den) < 1e-9) return [];
  const w = G.sub(b.P, a.P);
  const t = G.cross(w, b.d) / den, s = G.cross(w, a.d) / den;
  const e = 1e-6;
  if (t < a.t0 - e || t > a.t1 + e || s < b.t0 - e || s > b.t1 + e) return [];
  return [G.add(a.P, G.mul(a.d, t))];
}
function interLC(l, c) {
  const f = G.sub(l.P, c.c);
  const A = G.dot(l.d, l.d), B = 2 * G.dot(f, l.d), C = G.dot(f, f) - c.r * c.r;
  const disc = B * B - 4 * A * C;
  if (disc < 0) return [];
  const sq = Math.sqrt(disc), out = [];
  for (const t of [(-B - sq) / (2 * A), (-B + sq) / (2 * A)]) if (t >= l.t0 - 1e-6 && t <= l.t1 + 1e-6) out.push(G.add(l.P, G.mul(l.d, t)));
  return out;
}
function interCC(a, b) {
  const d = G.dist(a.c, b.c);
  if (d < 1e-9 || d > a.r + b.r + 1e-9 || d < Math.abs(a.r - b.r) - 1e-9) return [];
  const x = (d * d + a.r * a.r - b.r * b.r) / (2 * d);
  const h = Math.sqrt(Math.max(0, a.r * a.r - x * x));
  const u = G.norm(G.sub(b.c, a.c)), m = G.add(a.c, G.mul(u, x)), p = G.perp(u);
  return h < 1e-9 ? [m] : [G.add(m, G.mul(p, h)), G.sub(m, G.mul(p, h))];
}

/* ---------- Codage des points (comme dans le cours) ---------- */
/** croix × centrée en p ; s = demi-taille */
const crossSVG = (p, s, cls) => `<path d="M${(p.x - s).toFixed(3)} ${(p.y - s).toFixed(3)} L${(p.x + s).toFixed(3)} ${(p.y + s).toFixed(3)} M${(p.x - s).toFixed(3)} ${(p.y + s).toFixed(3)} L${(p.x + s).toFixed(3)} ${(p.y - s).toFixed(3)}" class="${cls}"/>`;
/** petit trait qui coupe la droite de direction dir */
const dashSVG = (p, dir, s, cls) => { const n = G.mul(G.norm(G.perp(dir)), s); return `<line x1="${(p.x - n.x).toFixed(3)}" y1="${(p.y - n.y).toFixed(3)}" x2="${(p.x + n.x).toFixed(3)}" y2="${(p.y + n.y).toFixed(3)}" class="${cls}"/>`; };

/* =========================================================
   Planche de construction
   ========================================================= */
const TOOLS = [
  { id: 'seg', icon: '📏', label: 'Règle' },
  { id: 'hray', icon: '↗', label: 'Demi-droite' },
  { id: 'line', icon: '⟷', label: 'Droite' },
  { id: 'circle', icon: '◯', label: 'Compas' },
  { id: 'point', icon: '×', label: 'Point' },
  { id: 'perp', icon: '⊥', label: 'Équerre' },
  { id: 'par', icon: '∥', label: 'Parallèle' },
  { id: 'pan', icon: '✋', label: 'Déplacer' },
  { id: 'prot', icon: '◠', label: 'Rapporteur', extra: true },
];
/* Mode d'emploi de chaque instrument : les étapes s'affichent au-dessus de la feuille, l'étape en cours en gras.
   Les lignes après les étapes (tip) sont des conseils. Le rapporteur a sa propre liste (prSteps). */
const HELP = {
  seg: { t: '📏 Règle', s: ['Clique sur le point de départ.', 'Bouge la souris (ou ton doigt) : la longueur s\'affiche. Clique pour finir le segment.'], tip: 'Pas la bonne longueur ? Corrige avec les boutons − et + (au millimètre).' },
  hray: { t: '↗ Demi-droite', s: ['Clique sur son origine (le point de départ).', 'Clique sur un point par lequel elle passe (par exemple ta marque).'] },
  line: { t: '⟷ Droite', s: ['Clique sur un premier point.', 'Clique sur un deuxième point de la droite.'] },
  circle: { t: '◯ Compas', s: ['Clique sur le centre : la pointe sèche du compas.', 'Écarte le compas : l\'écartement s\'affiche sur la feuille. Clique pour le garder.', 'Tourne le compas pour tracer l\'arc, puis clique pour le finir.'], tip: 'Écartement pas juste ? Corrige avec − et + (au millimètre). ⭘ Tour complet trace le cercle entier.' },
  point: { t: '× Point', s: ['Choisis la lettre dans « Prochain point », puis clique à l\'endroit voulu. Le point s\'accroche aux croisements et aux tracés.'] },
  pan: { t: '✋ Déplacer', s: ['Fais glisser la feuille pour déplacer toute la figure (si elle sort du cadre).'] },
  perp: { t: '⊥ Équerre', s: ['Clique sur la droite (ou le segment) de départ.', 'Clique sur le point par lequel doit passer la perpendiculaire.'] },
  par: { t: '∥ Parallèle', s: ['Clique sur la droite (ou le segment) de départ.', 'Clique sur le point par lequel doit passer la parallèle.'] },
};

/* =========================================================
   Rapporteur à manipuler, comme un vrai : on le fait GLISSER (centre sur le sommet), on le TOURNE avec la
   poignée ↻ (la ligne du 0 sur un côté), puis on CHOISIT le 0 qui est sur le côté : sa graduation devient orange.
   P = { c: centre, a: direction (degrés, à l'écran) du 0 de la graduation extérieure, R: rayon,
         on: point sous le centre, side: { z: 0 posé sur un côté ('out' extérieur, 'in' intérieur) }, z: 0 choisi }
   ========================================================= */
const PROT_R = 3.8;
const protBN = (P) => { const b = G.rot({ x: 1, y: 0 }, P.a); return { b, n: { x: b.y, y: -b.x } }; };
/** point du rapporteur à k degrés de la graduation extérieure, à la distance rr du centre */
const prPt = (P, k, rr) => { const { b, n } = protBN(P), r = (k * Math.PI) / 180; return G.add(P.c, G.add(G.mul(b, rr * Math.cos(r)), G.mul(n, rr * Math.sin(r)))); };
const prKnob = (P) => G.add(P.c, G.mul(protBN(P).n, P.R + 0.6));
const prZero = (P, z) => (z === 'out' ? prPt(P, 0, P.R - 0.62) : prPt(P, 180, P.R - 1.05));
function prInside(P, p) {
  const { b, n } = protBN(P), v = G.sub(p, P.c), al = G.dot(v, b), up = G.dot(v, n);
  return (up >= -0.55 && up <= 0.05 && Math.abs(al) <= P.R + 0.3) || (up >= 0 && G.len(v) <= P.R + 0.1);
}
/** angle (0 à 180, compté depuis le 0 extérieur) sous lequel le centre voit le point p ; null sous la base */
function prAngleOf(P, p) {
  const { b, n } = protBN(P), v = G.sub(p, P.c); if (G.len(v) < 0.3 || G.dot(v, n) < -0.3) return null;
  return clamp((Math.atan2(Math.max(0, G.dot(v, n)), G.dot(v, b)) * 180) / Math.PI, 0, 180);
}
/** dessin : double graduation (extérieure en bleu, intérieure en violet), poignée, et les deux 0 à choisir si pick */
function prSVG(P, { pick = false } = {}) {
  const { b, n } = protBN(P), R = P.R, c = P.c, f = (q) => `${q.x.toFixed(3)} ${q.y.toFixed(3)}`;
  const sw = G.cross(b, n) > 0 ? 1 : 0, ri = R - 1.35;
  const e0 = G.add(c, G.mul(b, R)), e1 = G.sub(c, G.mul(b, R)), s0 = G.add(c, G.mul(b, R + 0.3)), s1 = G.sub(c, G.mul(b, R + 0.3)), dn = G.mul(n, -0.55);
  let s = `<g class="pr${P.z ? ' pr-z-' + P.z : ''}">`;
  s += `<path d="M${f(s0)} L${f(e0)} A ${R} ${R} 0 0 ${sw} ${f(e1)} L${f(s1)} L${f(G.add(s1, dn))} L${f(G.add(s0, dn))} Z" class="pr-body"/>`;
  s += `<path d="M${f(prPt(P, 0, ri))} A ${ri} ${ri} 0 0 ${sw} ${f(prPt(P, 180, ri))}" class="pr-arc"/>`;
  for (let k = 0; k <= 180; k++) {
    const L = k % 10 === 0 ? 0.42 : k % 5 === 0 ? 0.28 : 0.15;
    s += `<line x1="${f(prPt(P, k, R)).replace(' ', '" y1="')}" x2="${f(prPt(P, k, R - L)).replace(' ', '" y2="')}" class="pr-tk${k % 10 ? '' : ' pr-tk10'}"/>`;
    if (k % 10 === 0) {
      // nombres tournés comme sur un vrai rapporteur : le haut des chiffres vers l'extérieur
      const o = prPt(P, k, R - 0.62), i = prPt(P, k, R - 1.05), d = G.sub(o, c), phi = ((Math.atan2(d.y, d.x) * 180) / Math.PI + 90).toFixed(1);
      const tx = (q, cls, t) => `<text x="${q.x.toFixed(3)}" y="${q.y.toFixed(3)}" transform="rotate(${phi} ${q.x.toFixed(3)} ${q.y.toFixed(3)})" class="${cls}">${t}</text>`;
      s += tx(o, 'pr-out', k) + tx(i, 'pr-in', 180 - k);
    }
  }
  s += `<line x1="${f(e1).replace(' ', '" y1="')}" x2="${f(e0).replace(' ', '" y2="')}" class="pr-base"/>`;
  s += `<path d="M${f(G.sub(c, G.mul(b, 0.3)))} L${f(G.add(c, G.mul(b, 0.3)))} M${f(G.sub(c, G.mul(n, 0.3)))} L${f(G.add(c, G.mul(n, 0.3)))}" class="pr-ctr"/>`;
  const K = prKnob(P), Kb = G.add(c, G.mul(n, R));
  s += `<line x1="${f(Kb).replace(' ', '" y1="')}" x2="${f(K).replace(' ', '" y2="')}" class="pr-stalk"/><circle cx="${K.x.toFixed(3)}" cy="${K.y.toFixed(3)}" r="0.45" class="pr-knob"/><text x="${K.x.toFixed(3)}" y="${K.y.toFixed(3)}" class="pr-knob-t">↻</text>`;
  if (pick) ['out', 'in'].forEach((z) => { const q = prZero(P, z); s += `<circle cx="${q.x.toFixed(3)}" cy="${q.y.toFixed(3)}" r="0.38" class="pr-zero"/>`; });
  return s + '</g>';
}
/** attraper : la poignée tourne, le corps se déplace */
function prGrab(P, p) {
  if (G.dist(p, prKnob(P)) < 0.65) return { mode: 'rot', a0: P.a, t0: Math.atan2(p.y - P.c.y, p.x - P.c.x), p0: p };
  if (prInside(P, p)) return { mode: 'move', off: G.sub(P.c, p), p0: p };
  return null;
}
function prMoveTo(P, g, p) {
  if (g.mode === 'move') P.c = G.add(p, g.off);
  else P.a = g.a0 + ((Math.atan2(p.y - P.c.y, p.x - P.c.x) - g.t0) * 180) / Math.PI;
}
/** aimant d'un vrai geste : le centre se colle sur un point proche, puis la ligne du 0 se colle sur un tracé
    qui part de ce point (dirsAt : directions des tracés depuis ce point). Change de côté : le 0 choisi s'efface. */
function prSnap(P, pts, dirsAt) {
  let on = null, bd = 0.42;
  for (const q of pts) { const d = G.dist(P.c, q); if (d < bd) { bd = d; on = q; } }
  P.on = on; if (on) P.c = { x: on.x, y: on.y };
  let side = null;
  if (on) for (const d of dirsAt(on)) {
    const da = (Math.atan2(d.y, d.x) * 180) / Math.PI;
    for (const [off, z] of [[0, 'out'], [180, 'in']]) {
      const diff = ((((P.a - da - off) % 360) + 540) % 360) - 180;
      if (Math.abs(diff) < 5) { P.a = da + off; side = { z, d }; }
    }
  }
  if (!side || !P.side || side.z !== P.side.z || G.dot(side.d, P.side.d) < 0.999) P.z = null;
  P.side = side;
}
/** clic sur un 0 : 'ok', 'bad' (l'autre 0) ou null (pas sur un 0) */
function prPickZero(P, p) {
  const z = ['out', 'in'].find((x) => G.dist(p, prZero(P, x)) < 0.5); if (!z) return null;
  if (P.side && P.side.z === z) { P.z = z; return 'ok'; }
  return 'bad';
}
/** lecture de la graduation choisie pour un angle k compté depuis le 0 extérieur */
const prRead = (P, k) => (P.z === 'in' ? 180 - k : k);
/** coordonnées d'un événement souris/doigt dans le repère (cm) d'un svg */
function svgPt(svg, e) {
  const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
  const q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY;
  const r = q.matrixTransform(m.inverse()); return { x: r.x, y: r.y };
}

const TAU = 2 * Math.PI;
/** instruments de la carte des constructions, à choisir avant de construire (opts.choose) */
const PICK = [['seg', '📏', 'Règle'], ['circle', '◯', 'Compas'], ['perp', '⊥', 'Équerre'], ['prot', '◠', 'Rapporteur']];
function createBoard(host, opts = {}) {
  const W = 16, H = 11;
  const st = { points: [], objs: [], hist: [], tool: 'seg', step: 0, tmp: {}, cur: null, next: null, adj: null, uid: 1, P: null };
  const taskNames = opts.names || [];
  const tools = opts.tools ? opts.tools.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean) : TOOLS.filter((t) => !t.extra || opts.prot);

  host.innerHTML = `<div class="geo">
    ${opts.choose ? `<div class="geo-pick"><p class="geo-pick-q">🧰 <b>Mes instruments :</b> de quoi as-tu besoin pour cette construction ? Touche-les, comme sur ta carte des constructions.</p>
      <div class="geo-pick-row">${PICK.map(([id, ic, lb]) => `<button type="button" class="pick" data-p="${id}" aria-pressed="false"><span class="pick-ic">${ic}</span>${lb}</button>`).join('')}</div>
      <button type="button" class="btn primary small geo-go">C'est parti →</button><span class="geo-pick-w"></span></div>` : ''}
    <div class="geo-tools" role="toolbar" aria-label="Instruments"${opts.choose ? ' hidden' : ''}>
      ${tools.map((t) => `<button type="button" class="tool" data-t="${t.id}">${t.icon}<span>${t.label}</span></button>`).join('')}
      ${opts.choose ? '<button type="button" class="tool" data-a="pick">🧰<span>Mes instruments</span></button>' : ''}
      <span class="sep"></span>
      <button type="button" class="tool" data-a="undo">↶<span>Annuler</span></button>
      <button type="button" class="tool" data-a="clear">✕<span>Effacer</span></button>
    </div>
    <div class="geo-names"></div>
    <div class="geo-help"><b class="geo-ht"></b><ol class="geo-steps"></ol></div>
    <div class="geo-status"><span class="geo-msg"></span><span class="geo-read"></span><span class="geo-adj" hidden><button type="button" data-d="-1" aria-label="Diminuer">−</button><button type="button" data-d="1" aria-label="Augmenter">+</button><button type="button" class="geo-full" data-full="1" hidden>⭘ Tour complet</button></span></div>
    <div class="geo-wrap"><svg class="geo-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Feuille de construction">
      <g class="g-grid"></g><g class="g-objs"></g><g class="g-prev"></g><g class="g-pts"></g><g class="g-prot no-print"></g></svg></div>
  </div>`;
  const svg = host.querySelector('.geo-svg');
  const gProt = svg.querySelector('.g-prot'), elSteps = host.querySelector('.geo-steps'), elHt = host.querySelector('.geo-ht');
  const gObjs = svg.querySelector('.g-objs'), gPts = svg.querySelector('.g-pts'), gPrev = svg.querySelector('.g-prev');
  const elMsg = host.querySelector('.geo-msg'), elRead = host.querySelector('.geo-read'), elAdj = host.querySelector('.geo-adj');
  const elFull = host.querySelector('.geo-full');
  const elNames = host.querySelector('.geo-names');

  let grid = '';
  for (let x = 1; x < W; x++) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" class="grid"/>`;
  for (let y = 1; y < H; y++) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" class="grid"/>`;
  svg.querySelector('.g-grid').innerHTML = grid;

  const pt = (id) => st.points.find((p) => p.id === id);
  const byName = (n) => st.points.find((p) => p.name === n);
  const used = (n) => st.points.some((p) => p.name === n);

  /* ----- noms des points ----- */
  function autoName() {
    const pool = [...taskNames, ...'ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('')];
    return pool.find((n) => !used(n)) || 'P' + st.uid;
  }
  function takeName() {
    const n = st.next && !used(st.next) ? st.next : autoName();
    st.next = taskNames.find((x) => !used(x) && x !== n) || null;
    return n;
  }
  function renderNames() {
    if (!taskNames.length) { elNames.innerHTML = ''; return; }
    if (!st.next || used(st.next)) st.next = taskNames.find((x) => !used(x)) || null;
    elNames.innerHTML = `<span>Prochain point :</span>${taskNames.map((n) => `<button type="button" class="chip${st.next === n ? ' on' : ''}" data-n="${n}"${used(n) ? ' disabled' : ''}>${n}</button>`).join('')}${st.next ? '' : '<span>(lettres suivantes automatiques)</span>'}`;
  }
  elNames.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b || b.disabled) return;
    st.next = b.dataset.n; renderNames();
  });

  function addPoint(x, y, created, locked = false, name = null, hidden = false) {
    const p = { id: st.uid++, x, y, name: name || takeName(), locked, hidden };
    st.points.push(p);
    if (created) created.push(p.id);
    return p;
  }

  /* ----- géométrie des objets ----- */
  function lin(o) {
    if (o.kind === 'seg') { const A = pt(o.a), B = pt(o.b); return { P: A, d: G.sub(B, A), t0: 0, t1: 1 }; }
    if (o.kind === 'line') { const A = pt(o.a), B = pt(o.b); return { P: A, d: G.sub(B, A), t0: -Infinity, t1: Infinity }; }
    if (o.kind === 'hray') { const A = pt(o.a), B = pt(o.b); return { P: A, d: G.sub(B, A), t0: 0, t1: Infinity }; }
    if (o.kind === 'perp' || o.kind === 'par') return { P: pt(o.p), d: o.d, t0: -Infinity, t1: Infinity };
    return null;
  }
  const circ = (o) => ({ c: pt(o.c), r: o.r });
  function project(o, p) {
    if (o.kind === 'circle') {
      const c = circ(o), q = G.add(c.c, G.mul(G.norm(G.sub(p, c.c)), c.r));
      if (onArc(o, q)) return q;
      const [e0, e1] = [arcPt(c.c, c.r, o.a0), arcPt(c.c, c.r, o.a0 + o.sw)];
      return G.dist(p, e0) < G.dist(p, e1) ? e0 : e1;
    }
    const L = lin(o); const dd = G.dot(L.d, L.d); if (dd < 1e-12) return null;
    const t = clamp(G.dot(G.sub(p, L.P), L.d) / dd, L.t0, L.t1);
    return G.add(L.P, G.mul(L.d, t));
  }
  function intersections() {
    const out = [];
    for (let i = 0; i < st.objs.length; i++) for (let j = i + 1; j < st.objs.length; j++) {
      const a = st.objs[i], b = st.objs[j];
      const ca = a.kind === 'circle', cb = b.kind === 'circle';
      if (ca && cb) out.push(...interCC(circ(a), circ(b)).filter((q) => onArc(a, q) && onArc(b, q)));
      else if (ca) out.push(...interLC(lin(b), circ(a)).filter((q) => onArc(a, q)));
      else if (cb) out.push(...interLC(lin(a), circ(b)).filter((q) => onArc(b, q)));
      else out.push(...interLL(lin(a), lin(b)));
    }
    return out.filter((p) => p.x > -0.01 && p.y > -0.01 && p.x < W + 0.01 && p.y < H + 0.01);
  }
  const th = () => { const m = svg.getScreenCTM(); return 16 / (m && m.a ? m.a : 40); };
  function snap(p, o = {}) {
    const T = th();
    let best = null, bd = T;
    for (const q of st.points) { if (q.hidden || q.id === o.exclude) continue; const d = G.dist(p, q); if (d < bd) { bd = d; best = { x: q.x, y: q.y, type: 'point', pid: q.id }; } }
    if (best) return best;
    bd = T;
    for (const q of intersections()) { const d = G.dist(p, q); if (d < bd) { bd = d; best = { x: q.x, y: q.y, type: 'inter' }; } }
    if (best) return best;
    bd = T * 0.75;
    for (const ob of st.objs) { const pr = project(ob, p); if (!pr) continue; const d = G.dist(p, pr); if (d < bd) { bd = d; best = { x: pr.x, y: pr.y, type: 'on' }; } }
    if (best) return best;
    return { x: clamp(p.x, 0.1, W - 0.1), y: clamp(p.y, 0.1, H - 0.1), type: 'free' };
  }
  function nearestLinear(p) {
    let best = null, bd = th();
    for (const o of st.objs) { if (o.kind === 'circle') continue; const pr = project(o, p); const d = G.dist(p, pr); if (d < bd) { bd = d; best = o; } }
    return best;
  }

  /* ----- instruments ----- */
  function rulerEnd(p) {
    const A = pt(st.tmp.a);
    const s = snap(p, { exclude: st.tmp.a });
    if (s.type === 'point' || s.type === 'inter') return { ...s, L: G.dist(A, s) };
    const v = G.sub(s, A), L = G.len(v);
    if (L < 1e-6) return { ...s, L: 0 };
    const Lr = Math.max(0.1, round1(L));
    const u = G.mul(v, 1 / L);
    return { x: A.x + u.x * Lr, y: A.y + u.y * Lr, type: s.type, L: Lr };
  }
  function compassR(p) {
    const C = pt(st.tmp.c);
    const s = snap(p, { exclude: st.tmp.c });
    if (s.type === 'point' || s.type === 'inter') return G.dist(C, s);
    return Math.max(0.1, round1(G.dist(C, p)));
  }
  /* compas : un tracé est un arc (centre c, rayon r, angle de départ a0, balayage sw en radians ; |sw| = 2π : cercle) */
  const angOf = (C, p) => Math.atan2(p.y - C.y, p.x - C.x);
  const isFull = (o) => o.sw == null || Math.abs(o.sw) >= TAU - 1e-6;
  const arcPt = (C, r, a) => ({ x: C.x + r * Math.cos(a), y: C.y + r * Math.sin(a) });
  function onArc(o, p) {
    if (isFull(o)) return true;
    let d = (angOf(pt(o.c), p) - o.a0) * Math.sign(o.sw);
    d = ((d % TAU) + TAU) % TAU;
    return d <= Math.abs(o.sw) + 0.03 || d >= TAU - 0.03;
  }
  function arcSVG(C, r, a0, sw, cls) {
    if (Math.abs(sw) >= TAU - 1e-6) return `<circle cx="${C.x}" cy="${C.y}" r="${r}" class="${cls}"/>`;
    const p0 = arcPt(C, r, a0), p1 = arcPt(C, r, a0 + sw);
    return `<path d="M${p0.x.toFixed(3)} ${p0.y.toFixed(3)} A ${r} ${r} 0 ${Math.abs(sw) > Math.PI ? 1 : 0} ${sw > 0 ? 1 : 0} ${p1.x.toFixed(3)} ${p1.y.toFixed(3)}" class="${cls}"/>`;
  }
  /** le compas dessiné sur la feuille : pointe sèche en C, mine à l'angle a, écartement écrit sous la branche */
  function compassSVG(C, r, a) {
    const E = arcPt(C, r, a), u = { x: Math.cos(a), y: Math.sin(a) };
    let n = G.perp(u); if (n.y > 0) n = G.mul(n, -1);
    const M = G.mid(C, E), Hc = G.add(M, G.mul(n, clamp(r * 0.5, 0.9, 2.6))), T = G.add(Hc, G.mul(n, 0.5));
    const lp = G.add(M, G.mul(n, -0.5));
    return L2(C, E, 'pv-dash') + L2(C, Hc, 'cp-leg') + L2(Hc, E, 'cp-leg cp-pen') + L2(Hc, T, 'cp-leg')
      + `<circle cx="${Hc.x}" cy="${Hc.y}" r="0.14" class="cp-hinge"/><circle cx="${E.x}" cy="${E.y}" r="0.09" class="snap"/>`
      + `<text x="${lp.x}" y="${lp.y}" class="pv-txt cp-txt">${cm(r)}</text>`;
  }
  /** pendant le tracé de l'arc : le compas tourne avec la souris (ou le doigt) */
  function trackArc() {
    if (st.tool !== 'circle' || st.step !== 2 || !st.cur) return;
    const C = pt(st.tmp.c); if (G.dist(C, st.cur) < 0.1) return;
    const a = angOf(C, st.cur);
    let d = a - st.tmp.last; d -= TAU * Math.round(d / TAU);
    st.tmp.last = a; st.tmp.sw = clamp(st.tmp.sw + d, -TAU, TAU);
  }
  function finishArc(full = false) {
    let { a0, sw } = st.tmp;
    if (full || Math.abs(sw) >= TAU - 0.05) { sw = TAU; }
    else if (Math.abs(sw) < 0.12) { a0 -= 0.35; sw = 0.7; }
    const o = { id: st.uid++, kind: 'circle', c: st.tmp.c, r: st.tmp.r, a0, sw };
    st.objs.push(o); st.tmp.created.push(o.id); commit(st.tmp.created);
    st.adj = { kind: 'rad', o }; st.step = 0; st.tmp = {}; help(); render();
  }

  /* ----- actions ----- */
  function msg(t, warn = false) { elMsg.textContent = t; elMsg.classList.toggle('warn', warn); }
  function help() {
    msg('');
    if (st.tool !== 'prot' && !HELP[st.tool]) { elHt.textContent = ''; elSteps.innerHTML = '<li class="now">Lis l\'énoncé, puis choisis ton instrument dans la barre.</li>'; return; }
    const prot = st.tool === 'prot', h = prot ? { t: '◠ Rapporteur', s: PROT_STEPS } : HELP[st.tool], now = prot ? protNow() : st.step;
    // seulement la consigne de l'étape en cours (toute la liste était illisible, surtout sur téléphone)
    elHt.textContent = '';
    elSteps.innerHTML = `<li class="now">${h.s[Math.min(now, h.s.length - 1)]}</li>`;
  }
  function commit(ids) { st.hist.push(ids); st.adj = null; }
  function cancel() {
    if (st.step > 0 && st.tmp.created) {
      const ids = new Set(st.tmp.created);
      st.points = st.points.filter((p) => !ids.has(p.id));
    }
    st.step = 0; st.tmp = {};
  }
  function setTool(t) {
    cancel(); st.tool = t; st.adj = null;
    host.querySelectorAll('.tool[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === t));
    svg.classList.toggle('panning', t === 'pan');
    help(); render();
  }
  function startPoint(s) {
    if (s.pid) return s.pid;
    return addPoint(s.x, s.y, st.tmp.created).id;
  }

  /* ----- rapporteur à manipuler (voir prSVG) ----- */
  function protState() {
    if (!st.P) st.P = { c: { x: W - 4.3, y: 4.9 }, a: -14, R: PROT_R, on: null, side: null, z: null };
    return st.P;
  }
  /** directions des tracés qui partent du point q (segments, demi-droites, droites qui passent par q) */
  function dirsAt(q) {
    const out = [];
    st.objs.forEach((o) => {
      if (o.kind === 'circle') return;
      const L = lin(o), dd = G.dot(L.d, L.d); if (dd < 1e-9 || distToLine(L, q) > 0.05) return;
      const t = G.dot(G.sub(q, L.P), L.d) / dd, u = G.norm(L.d);
      if (t < L.t1 - 0.02) out.push(u);
      if (t > L.t0 + 0.02) out.push(G.mul(u, -1));
    });
    return out;
  }
  // outil pour relier le sommet à la marque : la demi-droite si elle est proposée, sinon la règle
  const LINK = tools.some((t) => t.id === 'hray') ? '↗ Demi-droite' : '📏 Règle';
  const PROT_STEPS = [
    'Fais glisser le rapporteur : sa croix ✛ sur le <b>sommet</b>.',
    'Tourne-le avec <b>↻</b> : la ligne du 0 sur le <b>côté de départ</b>.',
    'Touche le <b>0</b> qui est sur le côté de départ.',
    'Glisse <b>le long du bord</b> et lâche sur la bonne mesure.',
    `Prends <b>${LINK}</b> : relie le sommet à ta marque.`,
  ];
  /** graduation visée au point p (en degrés depuis le 0 extérieur), aimantée sur les multiples de 5 de la
      graduation choisie (à 2° près, comme l'œil sur les grands traits) ; null si p n'est pas au bord */
  function protAim(P, p) {
    const k = prAngleOf(P, p), r = G.dist(p, P.c);
    if (k === null || r < P.R - 1.7 || r > P.R + 0.9) return null;
    let kk = Math.round(k);
    const rd = prRead(P, kk), r5 = Math.round(rd / 5) * 5;
    if (Math.abs(rd - r5) <= 2) kk = P.z === 'in' ? 180 - r5 : r5;
    return kk;
  }
  function protNow() {
    const P = protState();
    if (!P.on) return 0; if (!P.side) return 1; if (!P.z) return 2;
    return st.adj && st.adj.kind === 'ang' ? 4 : 3;
  }
  function renderProt() {
    if (st.tool !== 'prot') { gProt.innerHTML = ''; return; }
    const P = protState();
    let s = prSVG(P, { pick: !!(P.side && !P.z) });
    // le rapporteur est bien placé : la mesure visée s'affiche sous la souris, avant de cliquer
    // (souris : au survol ; doigt : pendant qu'il glisse le long du bord, voir down.aim)
    if (P.on && P.side && P.z && st.cur && (!down || down.aim)) {
      const kk = protAim(P, st.cur);
      if (kk !== null) {
        // au doigt, l'étiquette est plus loin du bord pour ne pas être cachée sous le doigt
        const m = prPt(P, kk, P.R + 0.15), t = prPt(P, kk, P.R + (down && down.touch ? 1.4 : 0.75));
        s += `<line x1="${P.c.x.toFixed(3)}" y1="${P.c.y.toFixed(3)}" x2="${m.x.toFixed(3)}" y2="${m.y.toFixed(3)}" class="pv-dash"/><circle cx="${m.x.toFixed(3)}" cy="${m.y.toFixed(3)}" r="0.11" class="snap"/><text x="${t.x.toFixed(3)}" y="${t.y.toFixed(3)}" class="pv-txt">${prRead(P, kk)}°</text>`;
        elRead.textContent = `Mesure lue : ${prRead(P, kk)}°`;
      }
    }
    gProt.innerHTML = s;
  }
  function protTap(p) {
    const P = protState(), z = prPickZero(P, p);
    if (z === 'ok') { help(); msg('Bravo : c\'est le bon 0.'); renderProt(); return; }
    if (z === 'bad') {
      msg(P.side ? 'Non : ce 0 est au bout opposé, il ne touche pas ton côté de départ. Choisis le 0 qui est posé sur le côté.' : 'D\'abord : le centre sur le sommet, puis la ligne du 0 sur un côté.', true); return;
    }
    const k = prAngleOf(P, p), r = G.dist(p, P.c);
    if (!prInside(P, p) && r > P.R + 0.9) { msg('Attrape le rapporteur : le corps pour le déplacer, la poignée ↻ pour le tourner.', true); return; }
    if (k === null || r < P.R - 1.7) { msg('Pour faire une marque, clique au bord du rapporteur, en face de la bonne graduation.', true); return; }
    if (!P.on || !P.side) { msg('Place d\'abord le rapporteur : la croix sur le sommet, la ligne du 0 sur le côté de départ.', true); return; }
    if (!P.z) { msg('Avant de faire ta marque, clique sur le 0 qui est sur ton côté de départ.', true); return; }
    const kk = protAim(P, p) ?? Math.round(k), m = prPt(P, kk, P.R + 0.15);
    const q = { id: st.uid++, x: m.x, y: m.y, name: '', tick: true };
    st.points.push(q); commit([q.id]);
    st.adj = { kind: 'ang', q, k: kk, P: { ...P, c: { ...P.c } } };
    help(); msg(`Marque faite à ${prRead(P, kk)}°.`);
    render();
  }

  function handle(p) {
    const t = st.tool;
    if (!HELP[t]) { msg('Choisis d\'abord ton instrument dans la barre.', true); return; }
    if (t === 'point') {
      const s = snap(p);
      if (s.type === 'point') {
        const q = pt(s.pid);
        if (q && q.tick) { q.tick = false; q.name = takeName(); st.adj = null; commit([]); help(); render(); return; }
        msg('Il y a déjà un point ici.', true); return;
      }
      const c = []; addPoint(s.x, s.y, c); commit(c); help(); render(); return;
    }
    if (t === 'seg' || t === 'line' || t === 'hray') {
      if (st.step === 0) { st.tmp = { created: [] }; st.tmp.a = startPoint(snap(p)); st.step = 1; help(); render(); return; }
      const e = t === 'seg' ? rulerEnd(p) : snap(p, { exclude: st.tmp.a });
      if (e.pid === st.tmp.a || G.dist(e, pt(st.tmp.a)) < 0.05) { msg('Choisis un autre point.', true); return; }
      const b = e.pid || addPoint(e.x, e.y, st.tmp.created).id;
      const o = { id: st.uid++, kind: t, a: st.tmp.a, b };
      st.objs.push(o); st.tmp.created.push(o.id);
      commit(st.tmp.created);
      if (t === 'seg' && !e.pid && e.type !== 'inter') st.adj = { kind: 'len', o };
      st.step = 0; st.tmp = {}; help(); render(); return;
    }
    if (t === 'circle') {
      if (st.step === 0) { st.tmp = { created: [] }; st.tmp.c = startPoint(snap(p)); st.step = 1; help(); render(); return; }
      if (st.step === 1) {
        const C = pt(st.tmp.c);
        if (G.dist(C, p) < 0.15) { msg('Écarte le compas : éloigne-toi du centre.', true); return; }
        const a = angOf(C, p);
        Object.assign(st.tmp, { r: compassR(p), a0: a, last: a, sw: 0 }); st.step = 2; help(); render(); return;
      }
      finishArc(); return;
    }
    if (t === 'perp' || t === 'par') {
      if (st.step === 0) {
        const o = nearestLinear(p); if (!o) { msg('Clique d\'abord sur un segment ou une droite déjà tracé.', true); return; }
        st.tmp = { created: [], l: o.id }; st.step = 1; help(); render(); return;
      }
      const ref = st.objs.find((o) => o.id === st.tmp.l);
      const pid = startPoint(snap(p));
      const u = G.norm(lin(ref).d);
      const o = { id: st.uid++, kind: t, p: pid, d: t === 'perp' ? G.perp(u) : u };
      st.objs.push(o); st.tmp.created.push(o.id); commit(st.tmp.created);
      st.step = 0; st.tmp = {}; help(); render();
    }
  }

  function undo() {
    if (st.step > 0) { cancel(); help(); render(); return; }
    const ids = st.hist.pop(); if (!ids) return;
    const s = new Set(ids);
    st.objs = st.objs.filter((o) => !s.has(o.id));
    st.points = st.points.filter((p) => !s.has(p.id));
    st.adj = null; render();
  }
  function clearAll() {
    cancel();
    st.objs = st.objs.filter((o) => o.locked);
    st.points = st.points.filter((p) => p.locked);
    st.hist = []; st.adj = null; render();
  }
  function adjust(d) {
    if (st.tool === 'circle' && st.step === 2) { st.tmp.r = Math.max(0.1, round1(st.tmp.r + d * 0.1)); render(); return; }
    const a = st.adj; if (!a) return;
    if (a.kind === 'len') {
      const A = pt(a.o.a), B = pt(a.o.b);
      const L = round1(G.dist(A, B) + d * 0.1); if (L < 0.1) return;
      const u = G.norm(G.sub(B, A)); B.x = A.x + u.x * L; B.y = A.y + u.y * L;
    } else if (a.kind === 'rad') {
      a.o.r = Math.max(0.1, round1(a.o.r + d * 0.1));
    } else if (a.kind === 'ang') {
      a.k = clamp(a.k + (a.P.z === 'in' ? -d : d), 0, 180);
      const m = prPt(a.P, a.k, a.P.R + 0.15); a.q.x = m.x; a.q.y = m.y;
    }
    render();
  }

  /* ----- affichage ----- */
  const L2 = (a, b, cls) => `<line x1="${a.x.toFixed(3)}" y1="${a.y.toFixed(3)}" x2="${b.x.toFixed(3)}" y2="${b.y.toFixed(3)}" class="${cls}"/>`;
  const far = (P, d, k) => G.add(P, G.mul(G.norm(d), k));
  function objSVG(o, cls) {
    if (o.kind === 'circle') { const c = circ(o); return arcSVG(c.c, c.r, isFull(o) ? 0 : o.a0, isFull(o) ? TAU : o.sw, cls || 'g-circ'); }
    const L = lin(o);
    let s;
    if (o.kind === 'seg') s = L2(L.P, G.add(L.P, L.d), cls || (o.locked ? 'g-given' : 'g-seg'));
    else if (o.kind === 'hray') s = L2(L.P, far(L.P, L.d, 40), cls || 'g-ray');
    else s = L2(far(L.P, L.d, -40), far(L.P, L.d, 40), cls || (o.locked ? 'g-given-line' : o.kind === 'line' ? 'g-line' : 'g-built'));
    if (o.lbl && !cls) {
      const q = G.add(o.lblAt, G.mul(G.norm(G.perp(L.d)), -0.45));
      s += `<text x="${q.x}" y="${q.y}" class="g-lbl g-lname">${o.lbl}</text>`;
    }
    return s;
  }
  function readout() {
    const a = st.adj, arcing = st.tool === 'circle' && st.step === 2;
    elFull.hidden = !arcing;
    if (arcing) { elAdj.hidden = false; elRead.textContent = `Écartement : ${cm(st.tmp.r)}`; return; }
    if (a && st.step === 0) {
      elAdj.hidden = false;
      if (a.kind === 'len') elRead.textContent = `Longueur : ${cm(G.dist(pt(a.o.a), pt(a.o.b)))}`;
      if (a.kind === 'rad') elRead.textContent = `Écartement : ${cm(a.o.r)}`;
      if (a.kind === 'ang') elRead.textContent = `Marque à ${prRead(a.P, a.k)}°`;
    } else if (st.step === 0) { elAdj.hidden = true; elRead.textContent = ''; }
    else elAdj.hidden = true;
  }
  function render() {
    let lab = '';
    if (st.adj && st.adj.kind === 'rad' && st.step === 0 && st.objs.includes(st.adj.o)) {
      const o = st.adj.o, C = pt(o.c), a = isFull(o) ? -Math.PI / 4 : o.a0 + o.sw / 2;
      const E = arcPt(C, o.r, a), lp = G.add(G.mid(C, E), G.mul(G.norm(G.perp(G.sub(E, C))), -0.4));
      lab = L2(C, E, 'pv-dash') + `<text x="${lp.x}" y="${lp.y}" class="pv-txt cp-txt">${cm(o.r)}</text>`;
    }
    gObjs.innerHTML = st.objs.map((o) => objSVG(o)).join('') + lab;
    const all = st.points.filter((p) => !p.hidden);
    const named = all.filter((p) => !p.tick);
    const c = named.length ? centroid(...named) : { x: 8, y: 5 };
    gPts.innerHTML = all.map((p) => {
      let d = G.sub(p, c); d = G.len(d) < 0.3 ? { x: 0.3, y: -1 } : d;
      const l = G.add(p, G.mul(G.norm(G.add(G.mul(G.norm(d), 0.6), { x: 0.7, y: -0.7 })), 0.45));
      if (p.tick) return `<circle cx="${p.x}" cy="${p.y}" r="0.09" class="snap"/>`;
      return `${p.mark && p.mark.dash ? dashSVG(p, p.mark.dash, 0.2, 'g-pt') : crossSVG(p, 0.11, 'g-pt')}<text x="${l.x}" y="${l.y}" class="g-lbl">${p.name}</text>`;
    }).join('');
    renderNames(); readout(); preview(); renderProt();
  }
  function preview() {
    const p = st.cur;
    let s = '';
    if (st.step > 0) {
      const A = pt(st.tmp.a || st.tmp.c);
      if (A) s += `<circle cx="${A.x}" cy="${A.y}" r="0.22" class="pv-ring"/>`;
    }
    if (!p && !(st.tool === 'circle' && st.step === 2)) { gPrev.innerHTML = s; return; }
    const t = st.tool;
    if ((t === 'seg' || t === 'line' || t === 'hray') && st.step === 1) {
      const A = pt(st.tmp.a);
      if (t === 'seg') {
        const e = rulerEnd(p);
        s += L2(A, e, 'pv') + `<circle cx="${e.x}" cy="${e.y}" r="0.09" class="snap"/>`;
        const m = G.mid(A, e), n = G.norm(G.perp(G.sub(e, A)));
        const lp = G.add(m, G.mul(n, -0.45));
        s += `<text x="${lp.x}" y="${lp.y}" class="pv-txt">${cm(e.L)}</text>`;
        elRead.textContent = `Longueur : ${cm(e.L)}`;
      } else {
        const e = snap(p, { exclude: st.tmp.a });
        if (G.dist(A, e) > 0.05) s += L2(t === 'hray' ? A : far(A, G.sub(e, A), -40), far(A, G.sub(e, A), 40), 'pv-dash');
        elRead.textContent = '';
      }
    } else if (t === 'circle' && st.step === 1) {
      const C = pt(st.tmp.c);
      if (G.dist(C, p) > 0.1) { const r = compassR(p); s += compassSVG(C, r, angOf(C, p)); elRead.textContent = `Écartement : ${cm(r)}`; }
    } else if (t === 'circle' && st.step === 2) {
      const C = pt(st.tmp.c), { r, a0, sw } = st.tmp;
      if (Math.abs(sw) > 0.01) s += arcSVG(C, r, a0, sw, 'pv');
      s += compassSVG(C, r, a0 + sw);
      elRead.textContent = `Écartement : ${cm(r)}`;
    } else if ((t === 'perp' || t === 'par') && st.step === 0) {
      const o = nearestLinear(p); if (o) s += objSVG(o, 'hl');
    } else if ((t === 'perp' || t === 'par') && st.step === 1) {
      const ref = st.objs.find((o) => o.id === st.tmp.l);
      const sp = snap(p);
      s += objSVG(ref, 'hl');
      const u = G.norm(lin(ref).d), d = t === 'perp' ? G.perp(u) : u;
      s += L2(far(sp, d, -40), far(sp, d, 40), 'pv-dash');
    }
    if (p && st.step === 0 && t !== 'perp' && t !== 'par' && t !== 'prot') {
      const sp = snap(p);
      if (sp.type === 'point' || sp.type === 'inter') s += `<circle cx="${sp.x}" cy="${sp.y}" r="0.12" class="snap"/>`;
    }
    gPrev.innerHTML = s;
  }

  /* ----- souris et doigt ----- */
  function toCm(e) {
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
    const q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY;
    const r = q.matrixTransform(m.inverse()); return { x: r.x, y: r.y };
  }
  let down = null;
  svg.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    e.preventDefault();
    try { svg.setPointerCapture(e.pointerId); } catch (_) { /* rien */ }
    const p = toCm(e); st.cur = p;
    if (st.tool === 'pan') { down = { p, pan: true }; svg.classList.add('grabbing'); return; }
    if (st.tool === 'prot') {
      // rapporteur posé et 0 choisi : appuyer près du bord sert à VISER (glisser le doigt le long du bord, lâcher sur
      // la mesure), pas à déplacer le rapporteur ; on le déplace en l'attrapant plus près du centre
      const P = protState();
      if (P.on && P.side && P.z && G.dist(p, P.c) >= P.R - 1.2 && protAim(P, p) !== null) {
        down = { p, aim: true, touch: e.pointerType !== 'mouse' }; renderProt(); return;
      }
      down = { p, prot: true, g: prGrab(P, p) }; if (down.g) svg.classList.add('grabbing'); return;
    }
    if (st.tool === 'circle' && st.step === 2) {
      // reprise au doigt : le compas repart d'où l'on pose le doigt (sans sauter)
      const a = angOf(pt(st.tmp.c), p); st.tmp.last = a;
      if (Math.abs(st.tmp.sw) < 1e-9) st.tmp.a0 = a;
    }
    down = { p, started: st.step === 0 };
    if (st.step === 0) handle(p);
  });
  svg.addEventListener('pointermove', (e) => {
    st.cur = toCm(e);
    if (down && down.pan) {
      const dx = st.cur.x - down.p.x, dy = st.cur.y - down.p.y;
      st.points.forEach((q) => { q.x += dx; q.y += dy; });
      st.objs.forEach((o) => { if (o.lblAt) o.lblAt = G.add(o.lblAt, { x: dx, y: dy }); });
      down.p = st.cur; render(); return;
    }
    trackArc();
    if (down && down.aim) { renderProt(); return; }
    if (down && down.prot) {
      if (!down.g) return;
      const P = protState(); prMoveTo(P, down.g, st.cur);
      P.c = { x: clamp(P.c.x, 0, W), y: clamp(P.c.y, 0, H) };
      prSnap(P, st.points.filter((q) => !q.hidden && !q.tick), dirsAt);
      down.moved = down.moved || G.dist(st.cur, down.p) > 0.15;
      renderProt(); if (down.moved) help(); return;
    }
    preview();
    if (st.tool === 'prot') renderProt();
  });
  svg.addEventListener('pointerup', (e) => {
    if (!down) return;
    if (down.pan) { down = null; svg.classList.remove('grabbing'); return; }
    if (down.aim) { down = null; protTap(toCm(e)); return; }
    if (down.prot) { svg.classList.remove('grabbing'); const tap = !down.moved && G.dist(toCm(e), down.p) < 0.15; down = null; if (tap) protTap(toCm(e)); return; }
    const p = toCm(e); st.cur = p;
    const moved = G.dist(p, down.p) > 0.35;
    if (!down.started) handle(p);
    else if (moved && st.step > 0) handle(p);
    down = null;
  });
  svg.addEventListener('pointerleave', () => { if (!down) { st.cur = null; preview(); } });

  host.querySelector('.geo-tools').addEventListener('click', (e) => {
    const b = e.target.closest('.tool'); if (!b) return;
    if (b.dataset.t) setTool(b.dataset.t);
    else if (b.dataset.a === 'undo') undo();
    else if (b.dataset.a === 'clear') clearAll();
    else if (b.dataset.a === 'pick') openPick();
  });
  /* ----- « Mes instruments » : l'élève choisit ses instruments avant de construire ----- */
  const elPick = host.querySelector('.geo-pick'), elTools = host.querySelector('.geo-tools');
  function openPick() {
    if (!elPick) return;
    setTool('none'); elPick.hidden = false; elTools.hidden = true;
    msg('Choisis tes instruments, puis clique sur « C' + "'" + 'est parti ».');
  }
  if (elPick) {
    elPick.addEventListener('click', (e) => {
      const b = e.target.closest('.pick');
      if (b) { const on = !b.classList.contains('on'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); elPick.querySelector('.geo-pick-w').textContent = ''; return; }
      if (!e.target.closest('.geo-go')) return;
      const chosen = [...elPick.querySelectorAll('.pick.on')].map((x) => x.dataset.p);
      if (!chosen.length) { elPick.querySelector('.geo-pick-w').textContent = 'Choisis au moins un instrument.'; return; }
      const keep = new Set([...chosen, 'point', 'pan', ...(chosen.includes('seg') ? ['hray'] : [])]);
      st.picked = chosen;
      elTools.querySelectorAll('.tool[data-t]').forEach((x) => { x.hidden = !keep.has(x.dataset.t); });
      elPick.hidden = true; elTools.hidden = false; setTool('none');
    });
    msg('Choisis tes instruments, puis clique sur « C' + "'" + 'est parti ».');
  }
  elAdj.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.full) { if (st.tool === 'circle' && st.step === 2) finishArc(true); return; }
    adjust(Number(b.dataset.d));
  });

  /* ----- éléments imposés par l'énoncé ----- */
  if (opts.given) {
    (opts.given.points || []).forEach((g) => { const q = addPoint(g.x, g.y, null, true, g.name, !!g.hidden); q.mark = g.mark || null; });
    (opts.given.segs || []).forEach(([a, b]) => st.objs.push({ id: st.uid++, kind: 'seg', a: byName(a).id, b: byName(b).id, locked: true }));
    (opts.given.lines || []).forEach(([a, b, lbl]) => {
      const A = byName(a), B = byName(b);
      st.objs.push({ id: st.uid++, kind: 'line', a: A.id, b: B.id, locked: true, lbl, lblAt: { x: B.x, y: B.y } });
    });
  }
  setTool(opts.tool || 'seg');
  if (elPick) openPick();

  /* ----- API pour la correction ----- */
  return {
    byName,
    hasSeg(n1, n2) {
      const a = byName(n1), b = byName(n2); if (!a || !b) return false;
      return st.objs.some((o) => o.kind === 'seg' && ((o.a === a.id && o.b === b.id) || (o.a === b.id && o.b === a.id)));
    },
    linears(includeLocked = false) {
      return st.objs.filter((o) => o.kind !== 'circle' && (includeLocked || !o.locked)).map((o) => ({ kind: o.kind, ...lin(o) }));
    },
    circles() { return st.objs.filter((o) => o.kind === 'circle').map((o) => ({ c: { x: pt(o.c).x, y: pt(o.c).y }, r: o.r, full: isFull(o) })); },
    lockedLine(i = 0) { const o = st.objs.filter((x) => x.locked && x.kind === 'line')[i]; return o ? lin(o) : null; },
    drawnCount: () => st.hist.length,
    picked: () => st.picked || null,
  };
}

/* =========================================================
   Petites figures (fiches et corrections) — unités en cm
   marks : { A: 'x' | 'none' | {dash: direction} } ; par défaut une croix
   ========================================================= */
function figure(pts, items, { pad = 0.9, labels = true, center = null, extra = [], marks = {}, box = null, cls = '' } = {}) {
  const P = Object.values(pts).concat(extra);
  let minx, maxx, miny, maxy;
  if (box) [minx, miny, maxx, maxy] = box;
  else {
    minx = Math.min(...P.map((p) => p.x)) - pad; maxx = Math.max(...P.map((p) => p.x)) + pad;
    miny = Math.min(...P.map((p) => p.y)) - pad; maxy = Math.max(...P.map((p) => p.y)) + pad;
  }
  const named = Object.entries(pts).filter(([n]) => !n.startsWith('_'));
  const c = center || (named.length ? centroid(...named.map(([, p]) => p)) : { x: (minx + maxx) / 2, y: (miny + maxy) / 2 });
  let lbl = '';
  if (labels) {
    for (const [n, p] of named) {
      const mk = marks[n] === undefined ? 'x' : marks[n];
      if (mk === 'x') lbl += crossSVG(p, 0.12, 'f-cross');
      else if (mk && mk.dash) lbl += dashSVG(p, mk.dash, 0.18, 'f-mark f-dash');
      let u = G.len(G.sub(p, c)) < 0.2 ? { x: 0, y: -1 } : G.norm(G.sub(p, c));
      if (mk && mk.dash) { const n2 = G.norm(G.perp(mk.dash)); u = G.dot(n2, u) >= 0 ? n2 : G.mul(n2, -1); u = G.norm(G.add(u, G.mul(G.norm(mk.dash), 0.5))); }
      const q = G.add(p, G.mul(u, 0.42));
      lbl += `<text x="${q.x}" y="${q.y}" class="f-lbl">${n}</text>`;
    }
  }
  const k = Math.max(1, (maxx - minx) / 8.5).toFixed(2);
  return `<svg class="fig ${cls}" style="--k:${k}" viewBox="${minx.toFixed(2)} ${miny.toFixed(2)} ${(maxx - minx).toFixed(2)} ${(maxy - miny).toFixed(2)}" role="img" aria-label="Figure">${items.join('')}${lbl}</svg>`;
}
const F2 = {
  seg: (a, b, c = 'f-seg') => `<line x1="${a.x.toFixed(3)}" y1="${a.y.toFixed(3)}" x2="${b.x.toFixed(3)}" y2="${b.y.toFixed(3)}" class="${c}"/>`,
  xline: (p, d, c = 'f-red', k = 30) => { const u = G.norm(d); return F2.seg(G.sub(p, G.mul(u, k)), G.add(p, G.mul(u, k)), c); },
  ray: (o, through, c = 'f-seg', k = 30) => F2.seg(o, G.add(o, G.mul(G.norm(G.sub(through, o)), k)), c),
  circle: (c, r, cls = 'f-circ') => `<circle cx="${c.x}" cy="${c.y}" r="${r}" class="${cls}"/>`,
  disk: (c, r) => `<circle cx="${c.x}" cy="${c.y}" r="${r}" class="f-disk"/>`,
  arcAround: (c, r, toward, spread = 18, cls = 'f-arc') => {
    const u = G.norm(G.sub(toward, c));
    const a = G.add(c, G.mul(G.rot(u, -spread), r)), b = G.add(c, G.mul(G.rot(u, spread), r));
    return `<path d="M${a.x} ${a.y} A ${r} ${r} 0 0 1 ${b.x} ${b.y}" class="${cls}"/>`;
  },
  arcPts: (c, r, a, b, cls = 'f-arc') => `<path d="M${a.x} ${a.y} A ${r} ${r} 0 0 ${G.cross(G.sub(a, c), G.sub(b, c)) > 0 ? 1 : 0} ${b.x} ${b.y}" class="${cls}"/>`,
  right: (f, u, v, s = 0.28) => {
    const a = G.add(f, G.mul(G.norm(u), s)), b = G.add(a, G.mul(G.norm(v), s)), c = G.add(f, G.mul(G.norm(v), s));
    return `<path d="M${a.x} ${a.y} L${b.x} ${b.y} L${c.x} ${c.y}" class="f-mark"/>`;
  },
  ticks: (a, b, n = 2) => {
    const m = G.mid(a, b), u = G.norm(G.sub(b, a)), v = G.perp(u);
    let s = '';
    for (let i = 0; i < n; i++) {
      const o = G.add(m, G.mul(u, (i - (n - 1) / 2) * 0.12));
      s += F2.seg(G.add(G.add(o, G.mul(v, 0.16)), G.mul(u, 0.05)), G.sub(G.sub(o, G.mul(v, 0.16)), G.mul(u, 0.05)), 'f-mark');
    }
    return s;
  },
  len: (a, b, txt, c) => {
    const m = G.mid(a, b);
    let n = G.norm(G.perp(G.sub(b, a)));
    if (c && G.dot(n, G.sub(m, c)) < 0) n = G.mul(n, -1);
    const q = G.add(m, G.mul(n, 0.38));
    return `<text x="${q.x}" y="${q.y}" class="f-len">${txt}</text>`;
  },
  text: (p, txt, cls = 'f-len') => `<text x="${p.x}" y="${p.y}" class="${cls}">${txt}</text>`,
  /** extrémité d'un segment : petit trait perpendiculaire (├──┤) */
  end: (p, dir) => dashSVG(p, dir, 0.3, 'f-seg'),
};

/* =========================================================
   ANIMATIONS DES CONSTRUCTIONS
   ========================================================= */
const ln = (a, b, cls) => `<line x1="${a.x.toFixed(3)}" y1="${a.y.toFixed(3)}" x2="${b.x.toFixed(3)}" y2="${b.y.toFixed(3)}" class="${cls}"/>`;
const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const ang2 = (v) => Math.atan2(v.y, v.x);
function arcPath(c, r, a0, a1) {
  const p0 = { x: c.x + r * Math.cos(a0), y: c.y + r * Math.sin(a0) };
  const p1 = { x: c.x + r * Math.cos(a1), y: c.y + r * Math.sin(a1) };
  return `M${p0.x.toFixed(3)} ${p0.y.toFixed(3)} A ${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p1.x.toFixed(3)} ${p1.y.toFixed(3)}`;
}
/** point nommé ; mark : 'x' (croix), 'none' (intersection, sommet), {dash: dir} */
function ptSVG(name, p, center, alpha = 1, mark = 'x') {
  let u = G.len(G.sub(p, center)) < 0.2 ? { x: 0, y: -1 } : G.norm(G.sub(p, center));
  if (mark && mark.dash) { const n2 = G.norm(G.perp(mark.dash)); u = G.dot(n2, u) >= 0 ? n2 : G.mul(n2, -1); }
  const q = G.add(p, G.mul(u, 0.42));
  const m = mark === 'x' ? crossSVG(p, 0.12, 'f-cross') : mark && mark.dash ? dashSVG(p, mark.dash, 0.18, 'f-mark f-dash') : '';
  return `<g style="opacity:${alpha.toFixed(2)}">${m}<text x="${q.x}" y="${q.y}" class="f-lbl">${name}</text></g>`;
}

/** Les instruments dessinés */
const INSTR = {
  pencil(p) {
    const q = { x: p.x + 0.45, y: p.y - 1.05 };
    return ln(p, q, 'a-pencil') + `<circle cx="${p.x}" cy="${p.y}" r="0.07" class="a-tip"/>`;
  },
  ruler(A, B, side) {
    const u = G.norm(G.sub(B, A)), L = G.dist(A, B);
    const a = G.sub(A, G.mul(u, 0.4)), b = G.add(B, G.mul(u, 0.7)), w = 0.85;
    const poly = [a, b, G.add(b, G.mul(side, w)), G.add(a, G.mul(side, w))];
    let s = `<polygon points="${poly.map((p) => `${p.x.toFixed(3)},${p.y.toFixed(3)}`).join(' ')}" class="a-ruler"/>`;
    const n = Math.floor((L + 0.6) * 2);
    for (let k = 0; k <= n; k++) {
      const p = G.add(A, G.mul(u, k * 0.5));
      s += ln(p, G.add(p, G.mul(side, k % 2 ? 0.16 : 0.3)), 'a-tick');
      if (k % 2 === 0) { const q = G.add(p, G.mul(side, 0.52)); s += `<text x="${q.x}" y="${q.y}" class="a-txt">${k / 2}</text>`; }
    }
    return s;
  },
  compass(C, P) {
    const r = G.dist(C, P), m = G.mid(C, P);
    let n = G.norm(G.perp(G.sub(P, C)));
    if (n.y > 0) n = G.mul(n, -1);
    const H = G.add(m, G.mul(n, Math.max(0.8, r * 0.4)));
    return ln(C, H, 'a-leg') + ln(P, H, 'a-leg') + ln(H, G.add(H, G.mul(n, 0.45)), 'a-leg')
      + `<circle cx="${H.x}" cy="${H.y}" r="0.13" class="a-hinge"/><circle cx="${P.x}" cy="${P.y}" r="0.07" class="a-tip"/>`;
  },
  square(F, u, v, a = 1.7, b = 2.6) {
    const p = [F, G.add(F, G.mul(G.norm(u), a)), G.add(F, G.mul(G.norm(v), b))];
    return `<polygon points="${p.map((q) => `${q.x.toFixed(3)},${q.y.toFixed(3)}`).join(' ')}" class="a-square"/>` + F2.right(F, u, v, 0.3);
  },
};

/** Fabriques d'étapes : draw(t, final) renvoie le dessin à l'avancement t (0 → 1) */
const STEP = {
  seg(A, B, text, { side, ends = [], center, cls = 'f-seg', endMarks = false }) {
    return {
      text,
      draw(t, final) {
        const E = lerp(A, B, final ? 1 : t);
        let s = F2.seg(A, E, cls);
        ends.forEach(([n, p, mk], i) => { if (i === 0 || final || t >= 1) s += ptSVG(n, p, center, 1, mk || 'x'); });
        if (!final) s += INSTR.ruler(A, B, G.mul(side, -1)) + INSTR.pencil(E);
        return s;
      },
    };
  },
  arc(C, r, a0, a1, text) {
    return {
      text,
      draw(t, final) {
        const a = a0 + (a1 - a0) * (final ? 1 : t);
        let s = t > 0.01 || final ? `<path d="${arcPath(C, r, a0, a)}" class="f-arc"/>` : '';
        if (!final) s += INSTR.compass(C, { x: C.x + r * Math.cos(a), y: C.y + r * Math.sin(a) });
        return s;
      },
    };
  },
  fullCircle(C, r, text, a0 = -Math.PI / 2) {
    return {
      text, dur: 2600,
      draw(t, final) {
        if (final || t >= 0.999) return F2.circle(C, r, 'f-circ');
        const a = a0 + 2 * Math.PI * t;
        return (t > 0.01 ? `<path d="${arcPath(C, r, a0, a)}" class="f-circ"/>` : '') + INSTR.compass(C, { x: C.x + r * Math.cos(a), y: C.y + r * Math.sin(a) });
      },
    };
  },
  point(name, p, center, text, extra = '', mark = 'none') {
    return { text, dur: 900, draw: (t, final) => (final ? extra : '') + ptSVG(name, p, center, final ? 1 : Math.min(1, t * 1.6), mark) };
  },
  measure(B, C, M, text, side) {
    return { text, draw: (t, final) => (final ? '' : INSTR.ruler(B, C, G.mul(side, -1)) + INSTR.pencil(lerp(B, M, t))) };
  },
  xline(P, Q, text, side, cls = 'f-red', ext = 1) {
    return {
      text,
      draw(t, final) {
        const u = G.norm(G.sub(Q, P)), a = G.sub(P, G.mul(u, ext)), b = G.add(Q, G.mul(u, ext));
        const E = lerp(a, b, final ? 1 : t);
        return F2.seg(a, E, cls) + (final ? '' : INSTR.ruler(a, b, side) + INSTR.pencil(E));
      },
    };
  },
  slide(start, F, u, v, text) {
    return { text, draw: (t, final) => (final ? '' : INSTR.square(lerp(start, F, t), u, v)) };
  },
  /** équerre qui glisse le long d'une règle fixe (tracé d'une parallèle) */
  slideRuler(R0, R1, side, start, F, u, v, text) {
    return { text, dur: 2200, draw: (t, final) => (final ? '' : INSTR.ruler(R0, R1, side) + INSTR.square(lerp(start, F, t), u, v)) };
  },
  marks(svg, text) { return { text, dur: 900, draw: () => svg }; },
};
const awayFrom = (A, B, other) => { let n = G.norm(G.perp(G.sub(B, A))); if (G.dot(n, G.sub(other, A)) > 0) n = G.mul(n, -1); return n; };

/* ---------- Lecteur ---------- */
function makePlayer(host, scene, { atEnd = false } = {}) {
  const P = scene.pts, pad = 1.4;
  let minx = Math.min(...P.map((p) => p.x)) - pad, maxx = Math.max(...P.map((p) => p.x)) + pad;
  let miny = Math.min(...P.map((p) => p.y)) - pad - 0.8, maxy = Math.max(...P.map((p) => p.y)) + pad;
  if (scene.box) [minx, miny, maxx, maxy] = scene.box;
  const k = Math.max(1, (maxx - minx) / 8.5).toFixed(2);
  host.innerHTML = `<div class="player">
    <svg class="fig anim-svg" style="--k:${k}" viewBox="${minx.toFixed(2)} ${miny.toFixed(2)} ${(maxx - minx).toFixed(2)} ${(maxy - miny).toFixed(2)}" role="img" aria-label="Animation de la construction"></svg>
    <p class="pl-text" aria-live="polite"></p>
    <div class="pl-bar">
      <button type="button" data-a="restart" title="Recommencer" aria-label="Recommencer">⏮</button>
      <button type="button" data-a="prev" title="Étape précédente" aria-label="Étape précédente">◀</button>
      <button type="button" data-a="play" class="pl-play" aria-label="Lecture">▶ Lecture</button>
      <button type="button" data-a="next" title="Étape suivante" aria-label="Étape suivante">▶|</button>
    </div></div>`;
  const svg = host.querySelector('svg'), txt = host.querySelector('.pl-text'), bPlay = host.querySelector('.pl-play');
  const n = scene.steps.length;
  let cur = atEnd ? n : 0, t = 0, playing = false, last = 0, pause = 0;
  function draw() {
    let s = (scene.base || []).join('');
    for (let i = 0; i < Math.min(cur, n); i++) s += scene.steps[i].draw(1, true);
    if (cur < n) s += scene.steps[cur].draw(t, false);
    s += (scene.top || []).join('');
    svg.innerHTML = s;
    txt.innerHTML = cur < n ? `<b>Étape ${cur + 1} / ${n} :</b> ${scene.steps[cur].text}` : `<b>${scene.endText || 'Construction terminée.'}</b> Clique sur ▶ pour la revoir.`;
    bPlay.textContent = playing ? '⏸ Pause' : '▶ Lecture';
  }
  function frame(ts) {
    if (!playing || !svg.isConnected) { playing = false; return; }
    const dt = last ? ts - last : 16; last = ts;
    if (pause > 0) {
      pause -= dt;
      if (pause <= 0) { cur++; t = 0; if (cur >= n) { playing = false; draw(); return; } }
    } else {
      t = Math.min(1, t + dt / (scene.steps[cur].dur || 1800));
      if (t >= 1) pause = 700;
    }
    draw();
    requestAnimationFrame(frame);
  }
  function play() { if (cur >= n) { cur = 0; t = 0; } playing = true; last = 0; pause = 0; requestAnimationFrame(frame); draw(); }
  host.querySelector('.pl-bar').addEventListener('click', (e) => {
    const a = e.target.closest('button')?.dataset.a; if (!a) return;
    if (a === 'play') { if (playing) { playing = false; draw(); } else play(); return; }
    playing = false;
    if (a === 'restart') { cur = 0; t = 0; play(); return; }
    if (a === 'prev') { if (cur >= n) { cur = n - 1; t = 1; } else if (cur > 0) { cur--; t = 1; } else t = 0; }
    if (a === 'next') { if (cur < n && t < 1) t = 1; else if (cur < n) { cur++; t = cur < n ? 1 : 0; } }
    draw();
  });
  draw();
  return { play };
}
/* =========================================================
   CHAPITRE 1 — DROITES (parallèles et perpendiculaires)
   ========================================================= */
const PRIME = '′';
const dName = (s) => `(${s})`;
const BOX = [0, 0, 10, 6];
const dirDeg = (deg) => G.rot({ x: 1, y: 0 }, deg);
/** nom d'une droite écrit sur la figure, près du bord droit de la boîte */
function lineLabel(P, u, txt, box = BOX, off = 0.35) {
  const [x0, y0, x1, y1] = box;
  let best = null;
  for (let t = -20; t <= 20; t += 0.05) {
    const q = G.add(P, G.mul(u, t));
    if (q.x > x0 + 0.4 && q.x < x1 - 0.5 && q.y > y0 + 0.45 && q.y < y1 - 0.45 && (!best || q.x > best.x)) best = q;
  }
  if (!best) return '';
  let n = G.norm(G.perp(u)); if (n.y > 0) n = G.mul(n, -1);
  const q = G.add(G.add(best, G.mul(u, u.x > 0 ? -0.25 : 0.25)), G.mul(n, off));
  return F2.text(q, txt, 'f-lname');
}

/* ---------- 1. Codage d'un point ---------- */
const CODAGE = {
  seul: { good: ['x', 'plus'], bad: ['under', 'glued', 'square', 'letter'], q: 'Quel est le bon codage pour un point P <b>seul</b> sur la feuille ?' },
  droite: { good: ['dash'], bad: ['xon', 'near'], q: 'Le point P est <b>sur la droite</b>. Quel est le bon codage ?' },
  inter: { good: ['plain'], bad: ['xadd', 'vbar'], q: 'P est le point d\'<b>intersection</b> des deux droites. Quel est le bon codage ?' },
  sommet: { good: ['plain'], bad: ['xall'], q: 'A, B et C sont les <b>sommets</b> du triangle. Quel est le bon codage ?' },
};
const CODAGE_MSG = {
  under: 'La lettre est juste sous la croix, collée à elle : le dessin devient confus. On écrit le nom <b>à côté</b> de la croix, un peu décalé.',
  glued: 'La lettre est collée à la croix. On l\'écrit un peu à côté, sans la toucher.',
  square: 'On ne marque pas un point avec un carré : on trace une petite croix (× ou +).',
  letter: 'Une lettre seule ne montre pas où est exactement le point : il faut une croix.',
  xon: 'Sur une droite, on ne fait pas de croix : on marque le point par un <b>petit trait</b> qui coupe la droite.',
  near: 'Sans marque, on ne sait pas où est P sur la droite. On trace un <b>petit trait</b> qui coupe la droite.',
  xadd: 'À l\'intersection de deux droites, le croisement marque déjà le point : on <b>n\'ajoute rien</b>, on écrit seulement son nom.',
  vbar: 'À l\'intersection, le croisement suffit : on n\'ajoute pas de trait, on écrit seulement le nom.',
  xall: 'Les sommets sont déjà marqués par les « coins » de la figure : on n\'ajoute pas de croix.',
};
const CODAGE_RULE = {
  seul: 'Un point seul se marque par une petite croix (× ou +), avec son nom écrit à côté, un peu décalé.',
  droite: 'Un point sur une droite se marque par un petit trait qui coupe la droite, avec son nom à côté.',
  inter: 'Un point à l\'intersection de deux droites est déjà marqué par le croisement : on écrit seulement son nom.',
  sommet: 'Les sommets d\'une figure sont déjà marqués par les coins : on écrit seulement les noms.',
};
function codageSVG(ctx, kind) {
  const X = (x, y, s = 4) => `<path d="M${x - s} ${y - s} L${x + s} ${y + s} M${x - s} ${y + s} L${x + s} ${y - s}" class="cd-mk"/>`;
  const T = (x, y, t) => `<text x="${x}" y="${y}" class="cd-lbl">${t}</text>`;
  let s = '';
  if (ctx === 'seul') {
    if (kind === 'x') s = X(28, 25) + T(38, 17, 'P');
    if (kind === 'plus') s = `<path d="M23 25 H33 M28 20 V30" class="cd-mk"/>` + T(38, 17, 'P');
    if (kind === 'under') s = X(30, 16) + T(30, 29, 'P');
    if (kind === 'glued') s = T(24, 26, 'P') + X(33, 24);
    if (kind === 'square') s = `<rect x="23" y="19" width="12" height="12" class="cd-mk"/>` + T(29, 26, 'P');
    if (kind === 'letter') s = T(30, 25, 'P');
  } else if (ctx === 'droite') {
    s = '<line x1="4" y1="34" x2="56" y2="12" class="cd-ln"/>';
    const p = { x: 30, y: 23 }, n = G.norm({ x: 22, y: 52 });
    if (kind === 'dash') s += `<line x1="${p.x - n.x * 5}" y1="${p.y - n.y * 5}" x2="${p.x + n.x * 5}" y2="${p.y + n.y * 5}" class="cd-mk"/>` + T(25, 14, 'P');
    if (kind === 'xon') s += X(p.x, p.y) + T(25, 14, 'P');
    if (kind === 'near') s += T(25, 14, 'P');
  } else if (ctx === 'inter') {
    s = '<line x1="6" y1="36" x2="54" y2="8" class="cd-ln"/><line x1="8" y1="8" x2="52" y2="36" class="cd-ln"/>';
    const c = { x: 30.4, y: 22 };
    if (kind === 'xadd') s += X(c.x, c.y, 4.5);
    if (kind === 'vbar') s += `<line x1="${c.x}" y1="${c.y - 6}" x2="${c.x}" y2="${c.y + 6}" class="cd-mk"/>`;
    s += T(c.x, c.y - 9, 'P');
  } else {
    s = '<path d="M10 36 L50 36 L26 8 Z" class="cd-ln"/>';
    if (kind === 'xall') s += X(10, 36) + X(50, 36) + X(26, 8);
    s += T(5, 40, 'A') + T(55, 40, 'B') + T(26, 4.5, 'C');
  }
  return `<svg class="cd-svg" viewBox="0 0 60 42" role="img" aria-label="Codage">${s}</svg>`;
}
function genCodage() {
  const ctx = pick(Object.keys(CODAGE)), C = CODAGE[ctx];
  const good = pick(C.good);
  const bads = shuffle([...C.bad]).slice(0, Math.min(3, C.bad.length));
  const kinds = [good, ...bads];
  const o = mcq(`<p class="statement">${C.q}</p>`, kinds.map((k) => codageSVG(ctx, k)), 0,
    `${CODAGE_RULE[ctx]}`, { cls: 'pics' });
  return withRemed(withHints(o, [
    `Relis « Partie 1 : le point » dans ${ficheLink('droites')}. Où se trouve le point : seul, sur une droite, à une intersection, ou comme sommet ?`,
    'Exemple : pour un point M seul, on trace une petite croix et on écrit M à côté, un peu décalé (et pas collé à la croix).',
    'Outil — le codage dépend de la situation :<ul><li>point seul → une croix × ou + ;</li><li>point sur une droite → un petit trait qui coupe la droite ;</li><li>intersection ou sommet → rien à ajouter, juste le nom.</li></ul>',
  ]), (i) => CODAGE_MSG[kinds[i]]);
}

/* ---------- Figures de droites ---------- */
/** droite de direction aléatoire passant près du centre de la boîte */
function randLine(maxDeg = 28, c = { x: 5, y: 3 }) {
  const u = dirDeg(rand(-maxDeg, maxDeg) || 7);
  return { P: c, u };
}
const NAMESETS = [['A', 'B', 'C', 'D', 'E'], ['M', 'N', 'P', 'R', 'S'], ['E', 'F', 'G', 'H', 'K'], ['R', 'S', 'T', 'U', 'V'], ['I', 'J', 'K', 'L', 'M']];

/** droite (d) avec des points dessus (petit trait) et en dehors (croix) */
function membershipScene() {
  const L = randLine(25), names = shuffle([...pick(NAMESETS)]);
  const nOn = 3, on = names.slice(0, nOn), off = names.slice(nOn);
  const pts = {}, marks = {};
  const ts = shuffle([-3.6, -1.9, -0.2, 1.3, 2.6]).slice(0, nOn).sort((a, b) => a - b);
  on.forEach((n, i) => { pts[n] = G.add(L.P, G.mul(L.u, ts[i])); marks[n] = { dash: L.u }; });
  const nrm = G.perp(L.u);
  off.forEach((n, i) => {
    const t = [-2.4, 1.2][i] + rand(-4, 4) / 10, s = (i ? -1 : 1) * (rand(9, 15) / 10);
    pts[n] = G.add(G.add(L.P, G.mul(L.u, t)), G.mul(nrm, s)); marks[n] = 'x';
  });
  const fig = (lbl = dName('d')) => figure(pts, [F2.xline(L.P, L.u, 'f-seg'), lineLabel(L.P, L.u, lbl)], { box: BOX, marks });
  return { L, on, off, pts, fig };
}

/* ---------- 2. Appartenance et alignement ---------- */
function genAppartient(hard = false) {
  const S = membershipScene();
  const v = hard ? rand(1, 2) : rand(0, 2); // ★ : droite nommée par deux de ses points, ou points alignés
  if (v < 2) {
    const isOn = Math.random() < 0.5;
    const X = isOn ? pick(S.on) : pick(S.off);
    let lineTxt = dName('d'), figHtml = S.fig();
    if (v === 1) { const [a, b] = shuffle(S.on.filter((n) => n !== X)).slice(0, 2); lineTxt = `(${a}${b})`; figHtml = S.fig(''); }
    return withRemed(withHints(mcq(`<p>Regarde la figure, puis complète avec ∈ ou ∉.</p>${figHtml}<p class="big">${X} … ${lineTxt}</p>`,
      [`${X} ∈ ${lineTxt}`, `${X} ∉ ${lineTxt}`], isOn ? 0 : 1,
      `${X} ${isOn ? 'est' : 'n\'est pas'} sur la droite ${lineTxt}, donc on écrit <b>${X} ${isOn ? '∈' : '∉'} ${lineTxt}</b> (« ${X} ${isOn ? 'appartient' : 'n\'appartient pas'} à la droite ${lineTxt} »).`, { keepOrder: true }),
    [`Que veulent dire les symboles ∈ et ∉ ? Relis « Appartenance » dans ${ficheLink('droites')}.`,
      'Exemple : si le point K est sur la droite (d), on écrit K ∈ (d) ; s\'il n\'y est pas, on écrit K ∉ (d).',
      'Outil : regarde le codage. Un point marqué par un petit trait est sur la droite ; un point marqué par une croix à l\'écart n\'y est pas.']),
    () => (isOn ? `Le point ${X} est marqué par un petit trait qui coupe la droite : il est <b>sur</b> la droite.` : `Le point ${X} est marqué par une croix, à l\'écart de la droite : il n'est <b>pas</b> dessus. ∈ veut dire « appartient à ».`));
  }
  const yes = Math.random() < 0.5;
  const trio = yes ? shuffle([...S.on]) : shuffle([...shuffle([...S.on]).slice(0, 2), pick(S.off)]);
  return withRemed(withHints(mcq(`<p>Les points ${trio.join(', ')} sont-ils alignés ?</p>${S.fig()}`,
    ['Oui', 'Non'], yes ? 0 : 1,
    yes ? `${trio.join(', ')} sont tous les trois sur la droite (d) : ils sont <b>alignés</b>.` : `${trio.find((n) => S.off.includes(n))} n'est pas sur la droite (d) qui passe par les deux autres : les points ne sont <b>pas alignés</b>.`, { keepOrder: true }),
  ['Des points alignés sont des points qui se trouvent sur une même droite. Est-ce le cas ici ?', 'Outil : pose ta règle sur deux des points. Le troisième est-il le long de la règle ?']),
  () => (yes ? 'Regarde bien : les trois points sont marqués d\'un petit trait sur la même droite.' : 'Un des trois points n\'est pas sur la droite : regarde les croix.'));
}

/* ---------- 3. Tous les noms d'une droite ---------- */
function genNoms() {
  const S = membershipScene();
  const [a, b, c] = S.on, [x, y] = S.off;
  const goods = shuffle([[a, b], [b, a], [a, c], [c, a], [b, c], [c, b]]).slice(0, 4).map(([p, q]) => ({ html: `(${p}${q})`, ok: true }));
  const bads = shuffle([
    { html: `(${a}${x})`, ok: false, kind: 'off', n: x },
    { html: `(${y}${c})`, ok: false, kind: 'off', n: y },
    { html: `[${a}${c}]`, ok: false, kind: 'seg' },
    { html: `(${x}${y})`, ok: false, kind: 'off', n: x },
  ]).slice(0, 3);
  const items = shuffle([...goods, ...bads]);
  const o = multiQ(`<p>Coche <b>tous</b> les noms possibles de la droite (h).</p>${S.fig('(h)')}`, items,
    `Les points ${a}, ${b} et ${c} sont sur (h). Deux de ces points suffisent pour nommer la droite, dans n'importe quel ordre : (${a}${b}), (${b}${a}), (${a}${c}), (${c}${a}), (${b}${c}), (${c}${b}).`,
    (kind, it) => (kind === 'seg' ? `${it.html} : les crochets désignent un <b>segment</b>. Une droite se note avec des <b>parenthèses</b>.`
      : `Dans ${it.html}, le point ${it.n} n'est pas sur la droite (h) : regarde, il est marqué par une croix à l'écart.`), { col: false });
  return withHints(o, [
    `Quels points sont sur la droite (h) ? Relis « La droite » dans ${ficheLink('droites')}.`,
    'Exemple : si M, N et P sont sur une droite, on peut l\'appeler (MN), (NM), (MP), (PM), (NP) ou (PN).',
    'Outil : une droite se nomme avec deux de ses points, entre parenthèses. L\'ordre des lettres ne compte pas.',
  ]);
}

/* ---------- 4. Position de deux droites ---------- */
function genPosition(hard = false) {
  // ★ : sécantes en dehors du cadre, ou sécantes presque perpendiculaires (à vérifier à l'équerre)
  const kind = hard ? pick(['out', 'sec']) : pick(['par', 'perp', 'sec', 'out', 'out']);
  const c = { x: rand(40, 60) / 10, y: rand(26, 34) / 10 };
  let L1, L2, X = null, extBox = null;
  if (kind === 'par') {
    const u = dirDeg(rand(-30, 30)), n = G.perp(u), h = rand(14, 22) / 10;
    L1 = { P: G.add(c, G.mul(n, -h / 2)), u }; L2 = { P: G.add(c, G.mul(n, h / 2)), u };
  } else if (kind === 'perp' || kind === 'sec') {
    const a = rand(-60, 60), u = dirDeg(a);
    const v = kind === 'perp' ? G.perp(u) : dirDeg(a + pick([1, -1]) * (hard ? rand(72, 80) : rand(32, 62)));
    L1 = { P: c, u }; L2 = { P: c, u: v }; X = c;
  } else {
    // sécantes en dehors du cadre : elles ont l'air parallèles
    const right = Math.random() < 0.5;
    X = { x: right ? rand(130, 170) / 10 : -rand(70, 110) / 10, y: rand(25, 35) / 10 };
    const xe = right ? 0 : 10, y1 = rand(5, 18) / 10, y2 = rand(42, 55) / 10;
    L1 = { P: X, u: G.norm(G.sub({ x: xe, y: y1 }, X)) }; L2 = { P: X, u: G.norm(G.sub({ x: xe, y: y2 }, X)) };
    extBox = right ? [0, -0.5, X.x + 1.2, 6.5] : [X.x - 1.2, -0.5, 10, 6.5];
  }
  const items = [F2.xline(L1.P, L1.u, 'f-seg'), F2.xline(L2.P, L2.u, 'f-blue'), lineLabel(L1.P, L1.u, '(d)'), lineLabel(L2.P, L2.u, `(d${PRIME})`)];
  if (kind === 'perp') items.push(F2.right(X, L1.u, L2.u, 0.32));
  let fig = figure({}, items, { box: BOX, labels: false });
  if (extBox) fig = fig.replace('</svg>', `<g class="ext" style="display:none">${F2.xline(L1.P, L1.u, 'f-dashed')}${F2.xline(L2.P, L2.u, 'f-dashed')}<circle cx="${X.x}" cy="${X.y}" r="0.12" class="f-special"/></g></svg>`);
  const correct = kind === 'par' ? 0 : kind === 'perp' ? 1 : 2;
  const opts = [`(d) // (d${PRIME}) : elles sont parallèles`, `(d) ⊥ (d${PRIME}) : elles sont perpendiculaires`, 'Elles sont sécantes, mais pas perpendiculaires'];
  const expl = ['Les deux droites ne se coupent jamais : elles sont <b>parallèles</b>, on note (d) // (d′).',
    'Les deux droites se coupent en formant un <b>angle droit</b> (le petit carré le code) : elles sont perpendiculaires, on note (d) ⊥ (d′).',
    kind === 'out' ? 'Si on prolonge les deux droites, elles finissent par se couper, en dehors du cadre : elles sont <b>sécantes</b>. Une droite est illimitée : ce qu\'on voit n\'en est qu\'un morceau !'
      : 'Les deux droites se coupent, mais sans angle droit : elles sont <b>sécantes</b> (pas de notation particulière).'][correct];
  const o = mcq(`<p>Quelle est la position des droites (d) et (d${PRIME}) ?</p><div class="figwrap">${fig}</div>`, opts, correct, expl, { col: true, keepOrder: true });
  return withRemed(withHints(o, [
    `Relis le tableau « Position » dans ${ficheLink('droites')}. Les droites se coupent-elles ? Si oui, forment-elles un angle droit ?`,
    extBox ? { html: 'Outil : une droite est illimitée. Regarde ce qui se passe si on <b>prolonge</b> les deux droites (en pointillés sur la figure).', act: (r) => { const s = r.querySelector('.figwrap svg'); s.setAttribute('viewBox', extBox.map((x, i) => (i > 1 ? x - extBox[i - 2] : x)).join(' ')); s.querySelector('.ext').style.display = ''; } }
      : 'Outil : une droite est illimitée. Imagine-les prolongées avec ta règle : se coupent-elles ? Regarde aussi s\'il y a un angle droit codé.',
  ]), (i) => {
    if (kind === 'out' && i === 0) return 'Elles ont l\'air parallèles… mais l\'écart entre elles diminue ! Une droite est illimitée : prolonge-les avec ta règle, se coupent-elles en dehors du cadre ?';
    if (kind === 'perp') return 'Regarde le petit carré à l\'intersection : il code un <b>angle droit</b>.';
    if (kind === 'sec' && i === 1) return 'Il n\'y a pas d\'angle droit codé, et l\'angle formé n\'est pas droit (vérifie avec ton équerre).';
    if (kind === 'sec' && i === 0) return 'Les deux droites se coupent sur la figure : peuvent-elles être parallèles ?';
    if (kind === 'par') return 'Mesure l\'écart entre les deux droites à gauche et à droite : il est le même. Se coupent-elles un jour ?';
    return 'Les droites se coupent-elles (même en dehors du cadre) ? Si oui, forment-elles un angle droit ?';
  });
}

/* ---------- 5. Propriété : deux perpendiculaires à une même droite ---------- */
function genPropPar(hard = false) {
  const sub = (k) => `(d<sub>${k}</sub>)`;
  const v = hard ? 1 : rand(0, 1); // ★ : perpendiculaire à une perpendiculaire
  const stmt = v === 0 ? `${sub(1)} ⊥ (d) et ${sub(2)} ⊥ (d).<br>Que peut-on dire des droites ${sub(1)} et ${sub(2)} ?`
    : `${sub(1)} ⊥ (d) et ${sub(2)} ⊥ ${sub(1)}.<br>Que peut-on dire des droites (d) et ${sub(2)} ?`;
  const pair = v === 0 ? `${sub(1)} et ${sub(2)}` : `(d) et ${sub(2)}`;
  const common = v === 0 ? '(d)' : sub(1);
  const opts = ['Elles sont parallèles', 'Elles sont perpendiculaires', 'Elles sont sécantes, mais pas perpendiculaires', 'On ne peut pas savoir'];
  // schéma (indice 2)
  const u = { x: 1, y: 0 }, base = { x: 5, y: 3 };
  const schema = v === 0
    ? figure({}, [F2.xline(base, u, 'f-seg'), F2.xline({ x: 3.4, y: 3 }, { x: 0, y: 1 }, 'f-blue'), F2.xline({ x: 6.6, y: 3 }, { x: 0, y: 1 }, 'f-red'), F2.right({ x: 3.4, y: 3 }, { x: 1, y: 0 }, { x: 0, y: -1 }), F2.right({ x: 6.6, y: 3 }, { x: 1, y: 0 }, { x: 0, y: -1 }), F2.text({ x: 9.3, y: 2.6 }, '(d)', 'f-lname'), F2.text({ x: 3.95, y: 0.6 }, '(d₁)', 'f-lname'), F2.text({ x: 7.15, y: 0.6 }, '(d₂)', 'f-lname')], { box: BOX, labels: false })
    : figure({}, [F2.xline(base, u, 'f-seg'), F2.xline({ x: 4, y: 3 }, { x: 0, y: 1 }, 'f-blue'), F2.xline({ x: 4, y: 1.4 }, u, 'f-red'), F2.right({ x: 4, y: 3 }, { x: 1, y: 0 }, { x: 0, y: -1 }), F2.right({ x: 4, y: 1.4 }, { x: 1, y: 0 }, { x: 0, y: 1 }), F2.text({ x: 9.3, y: 3.45 }, '(d)', 'f-lname'), F2.text({ x: 4.55, y: 5.6 }, '(d₁)', 'f-lname'), F2.text({ x: 9.3, y: 1.0 }, '(d₂)', 'f-lname')], { box: BOX, labels: false });
  const o = mcq(`<p class="statement">${stmt}</p>`, opts, 0,
    `${pair} sont toutes les deux perpendiculaires à la même droite ${common}. Or, deux droites perpendiculaires à une même droite sont <b>parallèles</b>. Donc ${pair} sont parallèles.${schema}`, { col: true, keepOrder: true });
  return withRemed(withHints(o, [
    `Relis la phrase sous « Tracer des droites parallèles » dans ${ficheLink('droites')} : que sait-on de deux droites perpendiculaires à une même droite ?`,
    { html: `Outil : fais un schéma à main levée, en traçant d'abord ${common}. Le voici :`, act: (r) => { r.insertAdjacentHTML('beforeend', `<div class="hint-fig">${schema}</div>`); } },
  ]), (i) => (i === 3 ? 'On peut savoir ! Il existe une propriété : deux droites perpendiculaires à une <b>même</b> droite sont toujours…'
    : `Fais un schéma : trace ${common}, puis les deux autres droites qui lui sont perpendiculaires. Se coupent-elles ?`));
}

/* ---------- 6. Tracer une perpendiculaire / une parallèle (planche) ---------- */
function boardLine() {
  const u = dirDeg(rand(-28, 28) || 6), c = { x: 8, y: rand(55, 75) / 10 };
  return { P: c, u, A1: G.add(c, G.mul(u, -9)), A2: G.add(c, G.mul(u, 6.6)) };
}
function placeA(L, onLine) {
  if (onLine) return G.add(L.P, G.mul(L.u, rand(-30, 30) / 10));
  let n = G.perp(L.u); if (n.y > 0) n = G.mul(n, -1);
  const h = rand(22, 38) / 10 * (Math.random() < 0.8 ? 1 : -1);
  return G.add(G.add(L.P, G.mul(L.u, rand(-25, 25) / 10)), G.mul(n, h));
}
function scenePerp(L, A, nA = 'A', onLine = false, nameD = '(d)') {
  const u = L.u, H = G.add(L.P, G.mul(u, G.dot(G.sub(A, L.P), u)));
  let v = onLine ? G.perp(u) : G.norm(G.sub(A, H)); if (onLine && v.y > 0) v = G.mul(v, -1);
  const top = onLine ? G.add(H, G.mul(v, 2.4)) : A;
  const box = [H.x - 4.6, Math.min(H.y, top.y, A.y) - 2.2, H.x + 4.6, Math.max(H.y, top.y, A.y) + 1.8];
  return {
    pts: [], box,
    base: [F2.xline(L.P, u, 'f-seg', 40), lineLabel(L.P, u, nameD, box), ptSVG(nA, A, G.add(A, G.mul(v, -1)), 1, onLine ? { dash: u } : 'x')],
    steps: [
      STEP.slide(G.add(H, G.mul(u, -2.4)), H, u, v, `Pose un côté de l'angle droit de l'équerre bien le long de ${nameD}, puis fais glisser l'équerre jusqu'au point ${nA}.`),
      STEP.xline(H, top, `Trace la droite le long de l'autre côté de l'angle droit : elle passe par ${nA}.`, G.mul(u, -1), 'f-red', 1.6),
      STEP.marks(F2.right(H, G.mul(u, H.x - A.x > 0 ? -1 : 1), v), `Code l'angle droit : la droite tracée est perpendiculaire à ${nameD}.`),
    ],
  };
}
function scenePar(L, A, nA = 'A', nameD = '(d)') {
  const u = L.u, H = G.add(L.P, G.mul(u, G.dot(G.sub(A, L.P), u)));
  const v = G.norm(G.sub(A, H)), h = G.dist(A, H);
  const F0 = G.add(H, G.mul(u, -0.9)), F1 = G.add(F0, G.mul(v, h));
  const R0 = G.add(F0, G.mul(v, -0.9)), R1 = G.add(F1, G.mul(v, 0.9)), side = G.mul(u, -1);
  const box = [H.x - 4.8, Math.min(H.y, A.y) - 1.8, H.x + 4.8, Math.max(H.y, A.y) + 1.8];
  return {
    pts: [], box,
    base: [F2.xline(L.P, u, 'f-seg', 40), lineLabel(L.P, u, nameD, box), ptSVG(nA, A, G.add(A, G.mul(v, -1)), 1, 'x')],
    steps: [
      { text: `Place un côté de l'équerre le long de ${nameD}, et la règle contre l'autre côté de l'équerre.`, dur: 1600, draw: (t, final) => (final ? '' : INSTR.ruler(R0, R1, side) + INSTR.square(F0, u, v)) },
      STEP.slideRuler(R0, R1, side, F0, F1, u, v, `Tiens bien la règle et fais glisser l'équerre le long de la règle, jusqu'au point ${nA}.`),
      STEP.xline(G.add(A, G.mul(u, -2.6)), G.add(A, G.mul(u, 2.6)), `Trace la droite le long de l'équerre : c'est la parallèle à ${nameD} passant par ${nA}.`, v, 'f-red', 1.2),
    ],
    endText: `La droite rouge est parallèle à ${nameD}.`,
  };
}
function traceExercise(kind) {
  const L = boardLine();
  const onLine = kind === 'perp' && Math.random() < 0.3;
  const A = placeA(L, onLine), nA = pick(['A', 'M', 'K', 'E']);
  const isPerpK = kind === 'perp';
  const goodLine = (Lx) => distToLine(Lx, A) <= 0.12 && (isPerpK ? isPerp(Lx.d, L.u) : isPar(Lx.d, L.u));
  const word = isPerpK ? 'perpendiculaire' : 'parallèle';
  const figFix = (cls) => {
    const H = G.add(L.P, G.mul(L.u, G.dot(G.sub(A, L.P), L.u)));
    const d = isPerpK ? G.perp(L.u) : L.u;
    const items = [F2.xline(L.P, L.u, 'f-seg'), F2.xline(A, d, 'f-red', 30), lineLabel(L.P, L.u, '(d)', [H.x - 5, H.y - 4, H.x + 5, H.y + 3])];
    if (isPerpK) items.push(F2.right(H, L.u, G.perp(L.u)));
    return figure({ [nA]: A }, items, { box: [H.x - 5, Math.min(A.y, H.y) - 2, H.x + 5, Math.max(A.y, H.y) + 2], marks: { [nA]: onLine ? { dash: L.u } : 'x' }, cls });
  };
  return {
    hints: isPerpK ? [
      `Relis « Tracer des droites perpendiculaires » dans ${ficheLink('droites')}. Quel instrument permet de tracer un angle droit ?`,
      'Outil : l\'Équerre de la planche. On clique d\'abord sur la droite de référence, puis sur le point par lequel la perpendiculaire doit passer.',
      'Clique sur « 🎬 Voir un exemple » pour voir l\'équerre en action sur une autre droite.',
    ] : [
      `Relis « Tracer des droites parallèles » dans ${ficheLink('droites')}. Quels instruments utilise-t-on ?`,
      'Outil : l\'outil Parallèle (règle + équerre). Autre méthode : deux perpendiculaires successives avec l\'Équerre, car deux droites perpendiculaires à une même droite sont parallèles.',
      'Clique sur « 🎬 Voir un exemple » pour voir la règle et l\'équerre en action.',
    ],
    anim: () => (isPerpK ? scenePerp(L, A, nA, onLine) : scenePar(L, A, nA)),
    example: () => { const L2 = boardLine(); L2.P = { x: 0, y: 0 }; const A2 = placeA(L2, false); return isPerpK ? scenePerp(L2, A2, 'Z') : scenePar(L2, A2, 'Z'); },
    remediate(r) {
      const lins = r._board.linears(); if (!lins.length) return null;
      if (lins.some(goodLine)) return null;
      const via = lins.some((Lx) => distToLine(Lx, A) <= 0.12), dirOk = lins.some((Lx) => (isPerpK ? isPerp(Lx.d, L.u) : isPar(Lx.d, L.u)));
      if (via) {
        const best = lins.filter((Lx) => distToLine(Lx, A) <= 0.12)[0];
        return `Ta droite passe bien par ${nA}, mais elle n'est pas ${word} à (d) : elle fait un angle de ${Math.round(lineAngle(best.d, L.u))}° avec (d)${isPerpK ? ' au lieu de 90°' : ''}. ${isPerpK ? 'Utilise l\'équerre plutôt que de tracer à l\'œil.' : 'Utilise la règle et l\'équerre plutôt que de tracer à l\'œil.'}`;
      }
      if (dirOk) return `Ta droite est bien ${word} à (d), mais elle ne passe pas par le point ${nA}. Clique bien sur ${nA} en deuxième.`;
      return null;
    },
    _t: { L, A, nA, kind },
    q: `<p class="statement">Trace la droite <b>${word}</b> à (d) passant par le point ${nA}.</p><div class="board"></div>`,
    mount(r) {
      r._board = createBoard(r.querySelector('.board'), {
        tool: kind, names: [],
        given: { points: [{ name: '_d1', ...L.A1, hidden: true }, { name: '_d2', ...L.A2, hidden: true }, { name: nA, ...A, mark: onLine ? { dash: L.u } : null }], lines: [['_d1', '_d2', '(d)']] },
      });
    },
    check(r) {
      const lins = r._board.linears();
      if (!lins.length) return r._board.drawnCount() ? { retry: true, msg: 'Trace une droite (avec l\'Équerre, l\'outil Parallèle ou l\'outil Droite).' } : null;
      const good = lins.some(goodLine);
      return {
        ok: good,
        msg: good ? `Ta droite passe par ${nA} et elle est bien ${word} à (d).${isPerpK ? '' : ' On note (d′) // (d).'}`
          : `La droite cherchée passe par ${nA} et elle est ${word} à (d).<b> Méthode :</b><ol class="method">${isPerpK
            ? '<li>Équerre : clique sur la droite (d).</li><li>Clique sur le point ' + nA + ' : la perpendiculaire est tracée.</li>'
            : '<li>Outil Parallèle : clique sur la droite (d).</li><li>Clique sur le point ' + nA + ' : la parallèle est tracée.</li><li>Autre méthode : trace la perpendiculaire à (d) passant par ' + nA + ', puis la perpendiculaire à cette nouvelle droite passant par ' + nA + '.</li>'}</ol>${figFix()}`,
      };
    },
  };
}
const genTracePerp = () => traceExercise('perp');
const genTracePar = () => traceExercise('par');

/** Figures de la fiche « Droites » */
function renderDroitesFiche() {
  const box = (id) => document.querySelector(`[data-fig="${id}"]`);
  document.querySelectorAll('[data-cd]').forEach((el) => { const [c, k] = el.dataset.cd.split(':'); el.innerHTML = codageSVG(c, k); });
  // positions
  const par = figure({}, [F2.xline({ x: 5, y: 2 }, dirDeg(-12), 'f-seg'), F2.xline({ x: 5, y: 4 }, dirDeg(-12), 'f-blue'), F2.text({ x: 1.3, y: 1.9 }, '(d)', 'f-lname'), F2.text({ x: 1.3, y: 3.9 }, '(d′)', 'f-lname')], { box: BOX, labels: false });
  const sec = figure({ O: { x: 5, y: 3 } }, [F2.xline({ x: 5, y: 3 }, dirDeg(-20), 'f-seg'), F2.xline({ x: 5, y: 3 }, dirDeg(35), 'f-blue'), F2.text({ x: 1.3, y: 3.9 }, '(d)', 'f-lname'), F2.text({ x: 1.7, y: 0.9 }, '(d′)', 'f-lname')], { box: BOX, marks: { O: 'none' } });
  const per = figure({}, [F2.xline({ x: 5, y: 3 }, dirDeg(-15), 'f-seg'), F2.xline({ x: 5, y: 3 }, dirDeg(75), 'f-blue'), F2.right({ x: 5, y: 3 }, dirDeg(-15), dirDeg(-105), 0.35), F2.text({ x: 1.3, y: 4.5 }, '(d)', 'f-lname'), F2.text({ x: 6.4, y: 0.7 }, '(d′)', 'f-lname')], { box: BOX, labels: false });
  if (box('pos-par')) box('pos-par').innerHTML = par;
  if (box('pos-sec')) box('pos-sec').innerHTML = sec;
  if (box('pos-perp')) box('pos-perp').innerHTML = per;
  // exemple de la méthode (points A, C, E sur (h))
  if (box('ex-noms')) {
    const u = dirDeg(20), A = { x: 1.3, y: 1.1 }, C = G.add(A, G.mul(u, 3.4)), E = G.add(A, G.mul(u, 6.6));
    const B = { x: 7.6, y: 1.1 }, D = { x: 7.6, y: 5.3 };
    box('ex-noms').innerHTML = figure({ A, C, E, B, D }, [F2.xline(A, u, 'f-seg'), F2.seg({ x: 0, y: 1.1 }, { x: 10, y: 1.1 }, 'f-blue'), F2.seg({ x: 0, y: 5.3 }, { x: 10, y: 5.3 }, 'f-blue'), F2.seg({ x: 7.6, y: 0 }, { x: 7.6, y: 6 }, 'f-red'),
      F2.right(B, { x: 1, y: 0 }, { x: 0, y: 1 }), F2.right(D, { x: 1, y: 0 }, { x: 0, y: -1 }),
      F2.text({ x: 9.4, y: 0.75 }, '(d)', 'f-lname'), F2.text({ x: 9.4, y: 4.95 }, '(d′)', 'f-lname'), F2.text({ x: 5.4, y: 4.2 }, '(h)', 'f-lname')], { box: BOX, marks: { A: 'none', C: { dash: u }, E: { dash: u }, B: 'none', D: 'none' } });
  }
  const L = { P: { x: 0, y: 0 }, u: dirDeg(-22) };
  if (box('anim-perp')) makePlayer(box('anim-perp'), scenePerp(L, G.add(G.mul(L.u, 0.6), G.mul(G.perp(L.u), -2.6)), 'A'), { atEnd: true });
  if (box('anim-par')) makePlayer(box('anim-par'), scenePar(L, G.add(G.mul(L.u, 0.4), G.mul(G.perp(L.u), -2.4)), 'A'), { atEnd: true });
}
/* =========================================================
   CHAPITRE 2 — NOMBRES DÉCIMAUX (PARTIE 1) : écriture des nombres
   ========================================================= */
const INT_RANKS = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille', 'unités de millions', 'dizaines de millions', 'centaines de millions', 'unités de milliards'];
const DEC_RANKS = ['dixièmes', 'centièmes', 'millièmes'];
const rankName = (p) => (p >= 0 ? INT_RANKS[p] : DEC_RANKS[-p - 1]);
const des = (r) => (/^[aeiouéu]/.test(r) ? 'des ' + r : 'des ' + r);
const CLASSES = ['unités', 'mille', 'millions', 'milliards'];

/** Nombre aléatoire : chaîne de chiffres (premier non nul) */
function digitsStr(n, { first = true, zeros = 0.15 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) s += i === 0 && first ? rand(1, 9) : Math.random() < zeros ? 0 : rand(1, 9);
  return s;
}

/** Tableau de numération (HTML) ; intS, decS : chaînes de chiffres ; hl : position surlignée */
function numTable(intS, decS = '', { hl = null, empty = false } = {}) {
  const nCls = Math.max(1, Math.ceil(intS.length / 3));
  const intCols = nCls * 3;
  const padded = intS.padStart(intCols, ' ');
  let h1 = '', h2 = '', row = '';
  for (let c = nCls - 1; c >= 0; c--) h1 += `<th colspan="3" class="cls">Classe des ${CLASSES[c]}</th>`;
  if (decS.length) h1 += `<th colspan="${decS.length}" class="cls dec">Partie décimale</th>`;
  for (let i = 0; i < intCols; i++) {
    const p = intCols - 1 - i, k = p % 3;
    h2 += `<th class="${k === 0 ? 'u' : ''}">${['U', 'D', 'C'][k]}</th>`;
    const d = padded[i] === ' ' ? '' : padded[i];
    row += `<td class="${k === 0 ? 'u' : ''}${hl === p ? ' hl' : ''}${p === 0 && decS.length ? ' comma' : ''}">${empty ? '' : d}</td>`;
  }
  for (let j = 0; j < decS.length; j++) {
    h2 += `<th>${['dixièmes', 'centièmes', 'millièmes', 'dix-millièmes', 'cent-millièmes'][j] || ''}</th>`;
    row += `<td class="${hl === -j - 1 ? 'hl' : ''}">${empty ? '' : decS[j]}</td>`;
  }
  return `<div class="table-wrap"><table class="numtab"><thead><tr>${h1}</tr><tr>${h2}</tr></thead><tbody><tr>${row}</tr></tbody></table></div>`;
}
const numStr = (intS, decS) => groupInt(intS) + (decS ? ',' + decS : '');

/* ---------- 1. Rang d'un chiffre ---------- */
function genRang(hard = false) {
  // ★ : grands nombres (rang des millions ou plus) ou rang des centièmes / millièmes
  const isDec = Math.random() < 0.5;
  const intS = isDec ? digitsStr(hard ? rand(2, 3) : rand(1, 3)) : digitsStr(hard ? rand(8, 10) : rand(4, 10));
  const decS = isDec ? digitsStr(hard ? 3 : rand(1, 3), { first: false, zeros: 0.1 }).replace(/0$/, String(rand(1, 9))) : '';
  // position : p >= 0 partie entière (0 = unités), p < 0 partie décimale
  const choices = [];
  for (let p = 0; p < intS.length; p++) if (intS[intS.length - 1 - p] !== '0') choices.push(p);
  for (let j = 0; j < decS.length; j++) if (decS[j] !== '0') choices.push(-j - 1);
  let p = pick(choices);
  if (isDec && Math.random() < 0.6 && decS.length) p = pick(choices.filter((x) => x < 0)) ?? p;
  if (hard) p = pick(choices.filter((x) => (isDec ? x <= -2 : x >= 6))) ?? p;
  const fromLeft = p >= 0 ? intS.length - 1 - p : null;
  const opts = [{ p, kind: 'ok' }];
  const add = (q, kind) => { if (q !== undefined && q !== null && rankName(q) && !opts.some((o) => o.p === q)) opts.push({ p: q, kind }); };
  if (p >= 1 && p <= 3) add(-p, 'swap');
  if (p <= -1 && p >= -3) add(-p, 'swap');
  if (fromLeft !== null && fromLeft !== p) add(fromLeft, 'left');
  add(p + 1, 'adj'); add(p - 1, 'adj'); add(p + 2, 'adj');
  const o4 = opts.slice(0, 4);
  // affichage avec le chiffre souligné
  let html = '';
  const g = groupInt(intS);
  let cnt = 0;
  for (let i = g.length - 1; i >= 0; i--) {
    const ch = g[i];
    if (/\d/.test(ch)) { html = (cnt === p ? `<u class="ul">${ch}</u>` : ch) + html; cnt++; } else html = ch + html;
  }
  if (decS) html += ',' + [...decS].map((d, j) => (-j - 1 === p ? `<u class="ul">${d}</u>` : d)).join('');
  const digit = p >= 0 ? intS[intS.length - 1 - p] : decS[-p - 1];
  const exI = isDec ? '309' : '72450000', exD = isDec ? '175' : '';
  const o = mcq(`<p>Quel est le rang du chiffre souligné ?</p><p class="big"><span class="numdisp">${html}</span></p>`,
    o4.map((x) => `chiffre ${des(rankName(x.p))}`), 0,
    `${digit} est le chiffre ${des(rankName(p))}.${numTable(intS, decS, { hl: p })}`, { col: true });
  return withRemed(withHints(o, [
    `Repère d'abord le chiffre des unités${decS ? ' (juste avant la virgule)' : ' (le dernier chiffre à droite)'}. Ensuite, compte les rangs à partir de lui. Relis ${ficheLink('decimaux1')}.`,
    `Exemple : dans ${numStr(exI, exD)}, ${isDec ? '7 est le chiffre des centièmes' : '7 est le chiffre des dizaines de millions'} :${numTable(exI, exD, { hl: isDec ? -2 : 7 })}`,
    `Outil — recopie le nombre dans un tableau de numération, en plaçant le chiffre des unités dans la colonne U de la classe des unités :${numTable(intS, decS, { empty: true })}`,
  ]), (i) => {
    const k = o4[i].kind;
    if (k === 'swap') return 'Attention aux terminaisons : les <b>dizaines, centaines</b> sont à <b>gauche</b> de la virgule ; les <b>dixièmes, centièmes</b> sont à <b>droite</b>.';
    if (k === 'left') return 'Tu as compté les rangs à partir de la gauche. On repère les rangs à partir du chiffre des <b>unités</b>.';
    return 'Tu es à un rang près. Repars du chiffre des unités et compte un rang à la fois.';
  });
}

/* ---------- 2. Nombre de dizaines, de dixièmes… ---------- */
function genCombien(hard = false) {
  // ★ : nombre de dixièmes / centièmes dans un nombre décimal
  if (!hard && Math.random() < 0.5) {
    const n = Number(digitsStr(rand(4, 6), { zeros: 0.1 }));
    const p = pick([1, 2, 3]);
    const word = ['', 'dizaines', 'centaines', 'milliers'][p];
    const ans = Math.floor(n / 10 ** p), digit = Math.floor(n / 10 ** p) % 10;
    const exN = 9382;
    return {
      hints: [
        `Ne confonds pas « le chiffre des ${word} » (un seul chiffre) et « le nombre de ${word} » (combien de ${word} en tout). Relis ${ficheLink('decimaux1')}.`,
        n === exN ? 'Exemple : dans 7 418, il y a 741 dizaines, car 741 × 10 = 7 410.' : `Exemple : dans 9 382, il y a 938 dizaines (938 × 10 = 9 380) et 93 centaines (93 × 100 = 9 300).`,
        `Outil : cache tous les chiffres situés à droite du chiffre des ${word}. Le nombre qui reste, c'est le nombre de ${word}.`,
      ],
      remediate(r) {
        const x = val(r); if (!x || eq(x.value, ans)) return null;
        if (eq(x.value, digit)) return `${digit} est le <b>chiffre</b> des ${word}. Mais on demande le <b>nombre</b> de ${word} : combien de ${word} y a-t-il en tout dans ${fmt(n)} ?`;
        if ([1, 2, 3, 4].some((q) => q !== p && eq(x.value, Math.floor(n / 10 ** q)))) return 'Tu t\'es arrêté(e) au mauvais rang. Où est le chiffre des ' + word + ' ?';
        return null;
      },
      q: `<p class="statement">Dans le nombre <b>${fmt(n)}</b>, combien y a-t-il de <b>${word}</b> ?</p><p class="big">${inp('num', 'Nombre')} ${word}</p>`,
      check(r) {
        const x = val(r); if (!x) return null;
        const ok = eq(x.value, ans); markInput(r, 0, ok);
        return { ok, msg: `Dans ${fmt(n)}, il y a <b>${fmt(ans)} ${word}</b>, car ${fmt(ans)} × ${fmt(10 ** p)} = ${fmt(ans * 10 ** p)}. (Le chiffre des ${word} est ${digit}.)` };
      },
    };
  }
  const m = Number(digitsStr(rand(4, 5), { zeros: 0.1 }).replace(/0$/, '7')); // 3 décimales
  const x = m / 1000, k = hard ? 2 : pick([1, 2]);
  const word = ['', 'dixièmes', 'centièmes'][k];
  const ans = Math.floor(m / 10 ** (3 - k)), digit = ans % 10;
  return {
    hints: [
      `Combien de ${word} dans une unité ? (1 unité, c'est ${k === 1 ? '10 dixièmes' : '100 centièmes'}.) Relis ${ficheLink('decimaux1')}.`,
      'Exemple : dans 83,614, il y a 836 dixièmes et 8 361 centièmes.',
      `Outil : écris le nombre sans la virgule, puis garde tous les chiffres jusqu'au chiffre des ${word} (inclus).`,
    ],
    remediate(r) {
      const v = val(r); if (!v || eq(v.value, ans)) return null;
      if (eq(v.value, digit)) return `${digit} est le <b>chiffre</b> des ${word}. On demande le <b>nombre</b> de ${word} : combien y en a-t-il en tout ?`;
      if (eq(v.value, Math.floor(x))) return 'Tu as donné le nombre d\'unités. Une unité contient beaucoup de ' + word + ' !';
      if (eq(v.value, Math.floor(m / 10 ** (2 - k))) || eq(v.value, Math.floor(m / 10 ** (4 - k)))) return 'Tu t\'es arrêté(e) au mauvais rang. Où est le chiffre des ' + word + ' ?';
      return null;
    },
    q: `<p class="statement">Dans le nombre <b>${fmt(x)}</b>, combien y a-t-il de <b>${word}</b> ?</p><p class="big">${inp('num', 'Nombre')} ${word}</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      const ok = eq(v.value, ans); markInput(r, 0, ok);
      return { ok, msg: `Dans ${fmt(x)}, il y a <b>${fmt(ans)} ${word}</b> : ${fmt(x)} = ${F(ans, 10 ** k)} + … (le chiffre des ${word} est ${digit}).` };
    },
  };
}

/* ---------- 3. Tranches de trois chiffres ---------- */
function genTranches(hard = false) {
  const s = digitsStr(hard ? rand(10, 12) : rand(7, 10), { zeros: hard ? 0.4 : 0.25 }), L = s.length;
  const good = new Set(), left = new Set();
  for (let i = 0; i < L - 1; i++) { if ((L - 1 - i) % 3 === 0) good.add(i); if ((i + 1) % 3 === 0) left.add(i); }
  const html = [...s].map((d, i) => `<span class="dg">${d}</span>${i < L - 1 ? `<button type="button" class="gap" data-i="${i}" aria-label="Espace après le chiffre ${i + 1}"></button>` : ''}`).join('');
  const sel = (r) => new Set([...r.querySelectorAll('.gap.on')].map((b) => Number(b.dataset.i)));
  const same = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
  return {
    hints: [
      `Par quel côté du nombre commence-t-on les tranches ? Relis « Principes de numération » dans ${ficheLink('decimaux1')}.`,
      'Exemple : 4819035621 s\'écrit 4 819 035 621 : on fait des paquets de 3 chiffres en partant de la <b>droite</b>.',
      `Outil — le tableau de numération : chaque classe contient 3 chiffres.${numTable('481903', '')}`,
    ],
    remediate(r) {
      const S = sel(r); if (!S.size || same(S, good)) return null;
      if (same(S, left)) return 'Tu as fait les tranches à partir de la <b>gauche</b>. On les fait à partir de la <b>droite</b> (du chiffre des unités).';
      return 'Les tranches doivent avoir exactement 3 chiffres, en partant de la droite (seule la tranche de gauche peut en avoir moins).';
    },
    q: `<p>Clique entre les chiffres pour placer les espaces, afin que le nombre soit facile à lire.</p><div class="digits">${html}</div>`,
    mount(r) { r.querySelectorAll('.gap').forEach((b) => b.addEventListener('click', () => b.classList.toggle('on'))); },
    check(r) {
      const S = sel(r); if (!S.size) return null;
      const ok = same(S, good);
      r.querySelectorAll('.gap').forEach((b) => { const i = Number(b.dataset.i); if (good.has(i)) b.classList.add('good'); else if (b.classList.contains('on')) b.classList.add('bad'); });
      return { ok, msg: `On regroupe les chiffres par tranches de trois en partant de la droite : <b>${groupInt(s)}</b>.${numTable(s, '')}` };
    },
  };
}

/* ---------- 4. Décomposer / recomposer ---------- */
const P10S = (p) => fmt(10 ** p);
function genDecomp(hard = false) {
  // ★ : 6 à 7 chiffres avec des rangs vides, parenthèses dans le désordre
  let s; do { s = digitsStr(hard ? rand(6, 7) : rand(4, 6), { zeros: 0.35 }); } while (!/0/.test(s.slice(1)) && (hard || Math.random() < 0.7));
  const L = s.length, n = Number(s);
  const terms = [...s].map((d, i) => ({ d: Number(d), p: L - 1 - i }));
  const full = terms.filter((t) => t.d).map((t) => `(${t.d} × ${P10S(t.p)})`).join(' + ');
  if (!hard && Math.random() < 0.5) {
    return {
      hints: [
        `Quel est le chiffre des unités, des dizaines, des centaines… ? Relis « Décomposition » dans ${ficheLink('decimaux1')}.`,
        'Exemple : 7 418 = (7 × 1 000) + (4 × 100) + (1 × 10) + (8 × 1).',
        `Outil — place le nombre dans le tableau de numération :${numTable(s, '', { empty: true })}`,
      ],
      remediate(r) {
        const vs = terms.map((_, i) => val(r, i)); if (vs.some((v) => !v)) return null;
        const bad = terms.filter((t, i) => !eq(vs[i].value, t.d));
        if (!bad.length) return null;
        if (bad.some((t) => t.d === 0)) return `Attention : un rang peut être vide. Quel est le chiffre des ${rankName(bad.find((t) => t.d === 0).p)} dans ${fmt(n)} ? Il faut alors écrire 0.`;
        return `Regarde le chiffre des ${rankName(bad[0].p)} : place ${fmt(n)} dans un tableau de numération pour le trouver.`;
      },
      q: `<p>Décompose le nombre selon ses rangs :</p><p class="big decomp">${fmt(n)} = ${terms.map((t) => `(${inp('num', 'Chiffre des ' + rankName(t.p))} × ${P10S(t.p)})`).join(' + ')}</p>`,
      check(r) {
        const vs = terms.map((_, i) => val(r, i)); if (vs.some((v) => !v)) return null;
        let ok = true;
        terms.forEach((t, i) => { const g = eq(vs[i].value, t.d); ok = ok && g; markInput(r, i, g); });
        return { ok, msg: `${fmt(n)} = ${terms.map((t) => `(${t.d} × ${P10S(t.p)})`).join(' + ')}<br>On écrit souvent seulement les rangs non nuls : ${fmt(n)} = ${full}.` };
      },
    };
  }
  const shown = terms.filter((t) => t.d);
  const order = hard || Math.random() < 0.5 ? shuffle([...shown]) : shown;
  const concat = Number(order.map((t) => t.d).join(''));
  return {
    hints: [
      'Chaque parenthèse donne le chiffre d\'un rang. Quel est le plus grand rang ? Quels rangs manquent ?',
      'Exemple : (3 × 100 000) + (6 × 10 000) + (5 × 100) + (2 × 10) = 360 520. Les rangs des milliers et des unités sont vides : on y écrit 0.',
      `Outil — remplis un tableau de numération : un chiffre par parenthèse, puis des 0 dans les colonnes vides.${numTable(s, '', { empty: true })}`,
    ],
    remediate(r) {
      const x = val(r); if (!x || eq(x.value, n)) return null;
      if (eq(x.value, concat)) return 'Tu as écrit les chiffres les uns après les autres. Mais certains rangs sont vides (il faut y écrire 0), et l\'ordre des parenthèses peut être mélangé : regarde par quoi chaque chiffre est multiplié.';
      if (eq(x.value, Number(shown.map((t) => t.d).join('')))) return 'Il manque des zéros : certains rangs n\'apparaissent pas dans la décomposition. Leur chiffre est 0.';
      return null;
    },
    q: `<p>Écris le nombre correspondant :</p><p class="big decomp">${order.map((t) => `(${t.d} × ${P10S(t.p)})`).join(' + ')} = ${inp('num', 'Nombre')}</p>`,
    check(r) {
      const x = val(r); if (!x) return null;
      const ok = eq(x.value, n); markInput(r, 0, ok);
      return { ok, msg: `${order.map((t) => `(${t.d} × ${P10S(t.p)})`).join(' + ')} = <b>${fmt(n)}</b>${numTable(s, '')}` };
    },
  };
}

/* ---------- 5. Zéros inutiles ---------- */
function genZeros(hard = false) {
  const t = hard ? pick(['mid', 'small']) : pick(['lead', 'mid', 'unit', 'small', 'int']);
  let intS, decS;
  if (t === 'lead') { intS = '0'.repeat(rand(1, 2)) + digitsStr(rand(1, 2), { zeros: 0 }); decS = String(rand(1, 9)) + '0'.repeat(rand(1, 2)); }
  else if (t === 'mid') { intS = String(rand(1, 9)) + '0' + rand(1, 9); decS = '0' + rand(1, 9) + '0'.repeat(rand(1, 2)); }
  else if (t === 'unit') { intS = '0' + rand(1, 9); decS = String(rand(1, 9)) + '0'.repeat(rand(1, 2)); }
  else if (t === 'small') { intS = '0'.repeat(rand(1, 2)) + '0'; decS = '0' + rand(1, 9) + '0'.repeat(rand(1, 2)); }
  else { intS = String(rand(1, 9)) + rand(1, 9) + '0'; decS = '0'.repeat(rand(1, 2)); }
  if (Math.random() < 0.3 && t !== 'small' && !intS.startsWith('0')) intS = '0' + intS;
  // rôle de chaque chiffre
  const chars = [];
  const intCore = intS.replace(/^0+(?=\d)/, '');
  const nLead = intS.length - intCore.length;
  [...intS].forEach((c, i) => chars.push({ c, part: 'int', i, useless: i < nLead, why: i < nLead ? '' : c === '0' ? (i === intS.length - 1 ? (intCore === '0' ? 'unit0' : 'units') : 'intmid') : '' }));
  const decCore = decS.replace(/0+$/, '');
  [...decS].forEach((c, j) => chars.push({ c, part: 'dec', j, useless: j >= decCore.length, why: j < decCore.length && c === '0' ? 'decmid' : '' }));
  const result = intCore + (decCore ? ',' + decCore : '');
  const html = chars.map((ch, k) => (ch.c === '0' ? `<button type="button" class="zbtn" data-k="${k}">0</button>` : `<span class="dg">${ch.c}</span>`) + (ch.part === 'int' && ch.i === intS.length - 1 ? '<span class="dg">,</span>' : '')).join('');
  const sel = (r) => [...r.querySelectorAll('.zbtn.on')].map((b) => Number(b.dataset.k));
  const WHY = {
    units: `Ce zéro est le chiffre des <b>unités</b> : si on l'enlève, ${groupInt(intCore)} devient ${groupInt(intCore.slice(0, -1))} !`,
    intmid: 'Ce zéro est entre deux chiffres : il occupe un rang. Si on l\'enlève, tous les chiffres changent de rang (402 deviendrait 42).',
    unit0: 'On garde toujours un chiffre avant la virgule : on écrit 0,5 et pas ,5.',
    decmid: `Ce zéro est avant un autre chiffre de la partie décimale : si on l'enlève, le nombre change (0,05 n'est pas 0,5).`,
  };
  return {
    _forme: t,
    hints: [
      `Où peut-on enlever des zéros sans changer la valeur du nombre ? Relis la « Règle des zéros inutiles » dans ${ficheLink('decimaux1')}.`,
      'Exemple : 0402,0800 = 402,08. Les zéros tout au début de la partie entière et tout à la fin de la partie décimale sont inutiles. Le 0 de 402 et le 0 de ,08 sont utiles.',
      `Outil — place le nombre dans le tableau : un zéro inutile est un zéro qui ne sert à rien pour situer les autres chiffres.${numTable(intCore, decS)}`,
    ],
    remediate(r) {
      const S = sel(r); if (!S.length) return null;
      const wrong = S.map((k) => chars[k]).find((ch) => !ch.useless);
      if (wrong) return WHY[wrong.why] || 'Ce zéro est utile : il occupe un rang.';
      if (S.length < chars.filter((c) => c.useless).length) return 'C\'est juste, mais il reste des zéros inutiles : regarde au <b>début</b> de la partie entière et à la <b>fin</b> de la partie décimale.';
      return null;
    },
    q: `<p>Clique sur les <b>zéros inutiles</b> pour les barrer.</p><div class="digits zeros">${html}</div>`,
    mount(r) { r.querySelectorAll('.zbtn').forEach((b) => b.addEventListener('click', () => b.classList.toggle('on'))); },
    check(r) {
      const S = new Set(sel(r));
      if (!S.size) return null;
      const ok = chars.every((ch, k) => ch.useless === S.has(k));
      r.querySelectorAll('.zbtn').forEach((b) => { const ch = chars[Number(b.dataset.k)]; if (ch.useless) b.classList.add('good'); else if (b.classList.contains('on')) b.classList.add('bad'); });
      const extra = !decCore ? ' Toute la partie décimale est faite de zéros : on enlève aussi la virgule.' : '';
      return { ok, msg: `${intS},${decS} = <b>${groupInt(intCore)}${decCore ? ',' + decCore : ''}</b>.${extra}` };
    },
    _result: result,
  };
}

/* ---------- 6. Fractions décimales ---------- */
function randDec(kMax = 3) {
  const k = rand(1, kMax), I = rand(0, 99);
  const d = digitsStr(k, { first: false, zeros: 0.2 }).replace(/0$/, String(rand(1, 9)));
  return { I, d, k, m: Number(String(I) + d), x: Number(`${I}.${d}`) };
}
const RANKW = ['', 'dixièmes', 'centièmes', 'millièmes'];
function genFracDec() {
  if (Math.random() < 0.5) {
    const D = randDec(), den = 10 ** D.k, last = D.d[D.k - 1];
    return {
      hints: [
        `Quel est le rang du <b>dernier</b> chiffre après la virgule ? Relis « Fractions décimales » dans ${ficheLink('decimaux1')}.`,
        D.x === 3.7 ? 'Exemple : 82,19 = 8 219/100, car 9 est le chiffre des centièmes.' : `Exemple : 3,7 = ${F(37, 10)}, car 7 est le chiffre des dixièmes ; 82,19 = ${F(8219, 100)}, car 9 est le chiffre des centièmes.`,
        'Outil : 1 chiffre après la virgule → dénominateur 10 ; 2 chiffres → 100 ; 3 chiffres → 1 000. Au numérateur, on écrit le nombre sans la virgule.',
      ],
      remediate(r) {
        const v = val(r); if (!v || !v.isFrac || eq(v.value, D.x)) return null;
        if (v.n === D.I && v.d === Number(D.d)) return `Attention : la virgule n'est pas une barre de fraction ! ${fmt(D.x)} n'est pas ${F(v.n, v.d)}. Combien de ${RANKW[D.k]} y a-t-il dans ${fmt(D.x)} ?`;
        if (eq(v.value, D.x / 10) || eq(v.value, D.x * 10) || eq(v.value, D.x / 100) || eq(v.value, D.x * 100)) return `Vérifie le dénominateur : le dernier chiffre, ${last}, est le chiffre des ${RANKW[D.k]}. Le dénominateur est donc ${fmt(den)}.`;
        return null;
      },
      q: `<p class="big">${fmt(D.x)} = ${inp('frac')}</p><p class="hint">Écris ce nombre sous forme de fraction décimale (exemple de saisie : 37/10).</p>`,
      check(r) {
        const v = val(r); if (!v) return null;
        if (!v.isFrac) return { retry: true, msg: 'On attend une fraction, écrite avec une barre : 37/10.' };
        if (![10, 100, 1000, 10000].includes(v.d) || !Number.isInteger(v.n)) return { retry: true, msg: 'Une fraction décimale a pour dénominateur 10, 100 ou 1 000. Corrige ta fraction.' };
        const ok = eq(v.value, D.x); markInput(r, 0, ok);
        return { ok, msg: `${fmt(D.x)} = <b>${F(D.m, den)}</b> (car ${last} est le chiffre des ${RANKW[D.k]}).` };
      },
    };
  }
  const k = rand(1, 3), den = 10 ** k;
  let n; do { n = rand(3, 9999); } while (n % 10 === 0);
  const x = n / den;
  return {
    hints: [
      `Que vaut ${F(1, den)} en écriture décimale ? Relis le tableau des fractions décimales dans ${ficheLink('decimaux1')}.`,
      k === 2 && n === 73 ? `Exemple : ${F(841, 10)} = 84,1.` : `Exemple : ${F(73, 100)} = 0,73 et ${F(841, 10)} = 84,1.`,
      `Outil : diviser par ${fmt(den)}, c'est décaler la virgule de ${k} rang${k > 1 ? 's' : ''} vers la gauche (le dernier chiffre devient le chiffre des ${RANKW[k]}).`,
    ],
    remediate(r) {
      const v = val(r); if (!v || v.isFrac || eq(v.value, x)) return null;
      if (eq(v.value, Number(`${n}.${den}`))) return `${F(n, den)} ne s'écrit pas ${n},${den} : la barre de fraction n'est pas une virgule. Elle veut dire « divisé par ».`;
      if ([10, 100, 0.1, 0.01].some((f) => eq(v.value, x * f))) return `La virgule n'est pas au bon endroit : le dernier chiffre de ${n} doit être le chiffre des <b>${RANKW[k]}</b>.`;
      return null;
    },
    q: `<p class="big">${F(n, den)} = ${inp('num')}</p><p class="hint">Donne l'écriture décimale.</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      if (v.isFrac) return { retry: true, msg: 'On attend une écriture décimale, par exemple 0,73.' };
      const ok = eq(v.value, x); markInput(r, 0, ok);
      return { ok, msg: `${F(n, den)} = <b>${fmt(x)}</b> : ${n} ${RANKW[k]}, le dernier chiffre est au rang des ${RANKW[k]}.` };
    },
  };
}

/* ---------- 7. Des lettres aux chiffres ---------- */
function genLettres(hard = false) {
  // ★ : « … unités et … millièmes » avec des zéros à placer (12 unités et 7 millièmes = 12,007)
  if (!hard && Math.random() < 0.55) {
    const k = rand(1, 3);
    let N = pick([rand(2, 19), rand(20, 99), rand(100, 999)]);
    if (N % 10 === 0) N++;
    const x = N / 10 ** k, rk = RANKW[k];
    const words = `${numWords(N)} ${rk}`;
    return {
      hints: [
        `Combien de chiffres après la virgule pour des ${rk} ? Relis le tableau des fractions décimales dans ${ficheLink('decimaux1')}.`,
        'Exemple : seize centièmes = 16/100 = 0,16 ; trois-cent-deux dixièmes = 302/10 = 30,2.',
        `Outil : écris d'abord la fraction : ${numWords(N)} ${rk} = ${F('…', 10 ** k)}.`,
      ],
      remediate(r) {
        const v = val(r); if (!v || eq(v.value, x)) return null;
        if (eq(v.value, N)) return `Tu as écrit ${N} unités. Mais ce sont des <b>${rk}</b> : le nombre est beaucoup plus petit.`;
        if (eq(v.value, x * 10) || eq(v.value, x / 10)) return `Vérifie le rang : le dernier chiffre doit être le chiffre des <b>${rk}</b> (${k === 1 ? '1er' : k + 'e'} chiffre après la virgule).`;
        return null;
      },
      q: `<p class="statement">Écris en chiffres (écriture décimale) :</p><p class="big"><i>${cap(words)}</i> = ${inp('num')}</p>`,
      check(r) {
        const v = val(r); if (!v) return null;
        if (v.isFrac) { if (eq(v.value, x)) return { retry: true, msg: `C'est la bonne fraction ! Écris maintenant ce nombre en écriture décimale.` }; return { retry: true, msg: 'On attend une écriture décimale, avec une virgule.' }; }
        const ok = eq(v.value, x); markInput(r, 0, ok);
        return { ok, msg: `${cap(words)} = ${F(N, 10 ** k)} = <b>${fmt(x)}</b>.` };
      },
    };
  }
  const E = pick([rand(1, 20), rand(21, 999)]), k = hard ? 3 : rand(2, 3);
  const N = hard ? (() => { let v; do { v = rand(1, 99); } while (v % 10 === 0); return v; })() : Math.random() < 0.5 ? rand(1, 9) : rand(10, 10 ** k - 1);
  const x = E + N / 10 ** k, rk = RANKW[k];
  const words = `${numWords(E)} unité${E > 1 ? 's' : ''} et ${numWords(N)} ${N > 1 ? rk : rk.slice(0, -1)}`;
  return {
    hints: [
      `Écris d'abord la partie entière, puis cherche où placer les ${rk}.`,
      'Exemple : 614 unités et 28 centièmes = 614,28 ; 3 unités et 5 centièmes = 3,05 (le 5 est au 2e rang après la virgule).',
      `Outil : ${N} ${rk} = ${F(N, 10 ** k)} = ${fmt(N / 10 ** k)}.`,
    ],
    remediate(r) {
      const v = val(r); if (!v || eq(v.value, x)) return null;
      if (eq(v.value, Number(`${E}.${N}`))) return `${numWords(N)} ${rk}, ce n'est pas 0,${N} ! Le dernier chiffre doit être au rang des <b>${rk}</b> : il faut peut-être des zéros après la virgule.`;
      return null;
    },
    q: `<p class="statement">Écris en chiffres (écriture décimale) :</p><p class="big"><i>${cap(words)}</i> = ${inp('num')}</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      if (v.isFrac) return { retry: true, msg: 'On attend une écriture décimale, avec une virgule.' };
      const ok = eq(v.value, x); markInput(r, 0, ok);
      return { ok, msg: `${cap(words)} = ${fmt(E)} + ${F(N, 10 ** k)} = <b>${decStr(Math.round(x * 10 ** k), k)}</b>.` };
    },
  };
}

/* ---------- 8. Différentes écritures d'un nombre ---------- */
function genFormes(hard = false) {
  // ★ : trois décimales, avec des zéros (5,047)
  const k = hard ? 3 : pick([1, 2, 2, 3]), I = rand(1, 999);
  const d = digitsStr(k, { first: false, zeros: hard ? 0.45 : 0.2 }).replace(/0$/, String(rand(1, 9)));
  const den = 10 ** k, dn = Number(d), m = Number(String(I) + d), x = m / den;
  const exk = (I === 614 ? '12,35' : '614,28');
  return {
    hints: [
      `Combien de chiffres après la virgule ? C'est ce qui donne le dénominateur. Relis « À retenir » dans ${ficheLink('decimaux1')}.`,
      exk === '614,28' ? `Exemple : 614,28 = ${F(61428, 100)} = 614 + ${F(28, 100)}.` : `Exemple : 12,35 = ${F(1235, 100)} = 12 + ${F(35, 100)}.`,
      `Outil : la partie entière de ${fmt(x)} est ${fmt(I)} ; sa partie décimale est 0,${d}.`,
    ],
    remediate(r) {
      const a = val(r, 0), e = val(r, 1), f = val(r, 2);
      if (!a || !e || !f) return null;
      const msgs = [];
      if (!(a.isFrac && [10, 100, 1000].includes(a.d) && eq(a.value, x))) {
        markInput(r, 0, false);
        msgs.push(a.isFrac && a.n === I ? 'Ligne 1 : au numérateur, on écrit <b>tout</b> le nombre sans la virgule.' : `Ligne 1 : combien de chiffres après la virgule dans ${fmt(x)} ? Cela donne le dénominateur.`);
      }
      if (!eq(e.value, I)) { markInput(r, 1, false); msgs.push('Ligne 2 : la partie entière, c\'est le nombre écrit avant la virgule.'); }
      if (!(f.isFrac && [10, 100, 1000].includes(f.d) && eq(f.value, dn / den))) { markInput(r, 2, false); msgs.push(`Ligne 2 : la fraction décimale doit valoir la partie décimale, 0,${d}.`); }
      return msgs.length ? `<ul>${msgs.map((t) => `<li>${t}</li>`).join('')}</ul>` : null;
    },
    q: `<p>Écris le nombre <b>${fmt(x)}</b> de deux autres façons :</p>
      <div class="form-lines">
        <div class="form-line">${fmt(x)} = ${inp('frac', 'Fraction décimale')}<small>une fraction décimale</small></div>
        <div class="form-line">${fmt(x)} = ${inp('num', 'Partie entière')} + ${inp('frac', 'Fraction décimale inférieure à 1')}<small>la somme d'un entier et d'une fraction décimale</small></div>
      </div>`,
    check(r) {
      const a = val(r, 0), e = val(r, 1), f = val(r, 2);
      if (!a || !e || !f) return null;
      const ok1 = a.isFrac && [10, 100, 1000].includes(a.d) && eq(a.value, x);
      const ok2 = eq(e.value, I), ok3 = f.isFrac && [10, 100, 1000].includes(f.d) && eq(f.value, dn / den);
      [ok1, ok2, ok3].forEach((o, i) => markInput(r, i, o));
      return { ok: ok1 && ok2 && ok3, msg: `${fmt(x)} = ${F(m, den)} = ${fmt(I)} + ${F(dn, den)}` };
    },
  };
}

/** Tableaux de la fiche */
function renderDec1Fiche() {
  document.querySelectorAll('[data-numtab]').forEach((el) => { const [i, d] = el.dataset.numtab.split(','); el.innerHTML = numTable(i, d || ''); });
}
/* =========================================================
   CHAPITRE 3 — DISTANCE ET CERCLE
   ========================================================= */
const PAIRS = [['A', 'B'], ['E', 'F'], ['M', 'N'], ['R', 'S'], ['C', 'D'], ['K', 'L']];

/** Figure pour une notation : kind = seg | ray (origine a, passe par b) | line | len */
function notationFig(kind, nA, nB, len = null) {
  const A = { x: 2.6, y: 2.2 }, B = { x: 6.2, y: 1.6 }, u = G.norm(G.sub(B, A));
  const box = [0, 0, 10, 3.6];
  const items = [];
  let marks = { [nA]: 'none', [nB]: 'none' };
  if (kind === 'seg' || kind === 'len') {
    items.push(F2.seg(A, B), F2.end(A, u), F2.end(B, u));
    if (kind === 'len') items.push(F2.len(A, B, len, { x: 4.4, y: 3 }));
  } else if (kind === 'line') {
    items.push(F2.xline(A, u, 'f-seg'));
    marks = { [nA]: { dash: u }, [nB]: { dash: u } };
  } else {
    const [O, T] = kind === 'ray' ? [A, B] : [B, A];
    items.push(F2.ray(O, T, 'f-seg'), F2.end(O, u));
    marks = { [nA]: 'none', [nB]: 'none' };
    marks[kind === 'ray' ? nB : nA] = { dash: u };
  }
  return figure({ [nA]: A, [nB]: B }, items, { box, marks, center: { x: 4.4, y: 4 } });
}

/* ---------- 1. Notations : segment, demi-droite, droite ---------- */
function genNotation() {
  const [a, b] = pick(PAIRS);
  const kinds = ['seg', 'ray', 'rayr', 'line'];
  const NOT = { seg: `[${a}${b}]`, ray: `[${a}${b})`, rayr: `[${b}${a})`, line: `(${a}${b})` };
  const NOM = { seg: `le segment [${a}${b}]`, ray: `la demi-droite [${a}${b}) d'origine ${a}, qui passe par ${b}`, rayr: `la demi-droite [${b}${a}) d'origine ${b}, qui passe par ${a}`, line: `la droite (${a}${b})` };
  const k = pick(kinds), ci = kinds.indexOf(k);
  const MSG = {
    seg: 'Les deux crochets [ ] désignent un <b>segment</b> : il s\'arrête à ses deux extrémités.',
    ray: `[${a}${b}) est une demi-droite d'origine <b>${a}</b> : elle part de ${a} et continue après ${b}.`,
    rayr: `[${b}${a}) est une demi-droite d'origine <b>${b}</b> : elle part de ${b} et continue après ${a}.`,
    line: 'Les parenthèses ( ) désignent une <b>droite</b> : elle est illimitée des deux côtés.',
  };
  const hints = [
    `Relis le tableau des notations dans ${ficheLink('cercle')}. Le tracé s'arrête-t-il d'un côté ? des deux côtés ? d'aucun côté ?`,
    'Outil : le crochet [ se met du côté où le tracé s\'arrête ; la parenthèse ( ou ) du côté où il continue. Pour une demi-droite, la première lettre est l\'origine.',
  ];
  if (Math.random() < 0.5) {
    const kk = kinds.map((x) => x === 'rayr' ? 'rayr' : x);
    const o = mcq(`<p>Quelle est la notation de la figure tracée ?</p>${notationFig(k === 'rayr' ? 'rayr' : k, a, b)}`, kk.map((x) => NOT[x]), ci,
      `C'est ${NOM[k]} : on note <b>${NOT[k]}</b>.`, { keepOrder: false });
    return withRemed(withHints(o, hints), (i) => {
      if (k.startsWith('ray') && kinds[i].startsWith('ray')) return 'Regarde d\'où part le tracé : la première lettre d\'une demi-droite est son <b>origine</b>, le point où elle commence.';
      if (k === 'seg') return 'Ici, le tracé s\'arrête des deux côtés : il a deux extrémités.';
      if (k === 'line') return 'Ici, le tracé ne s\'arrête d\'aucun côté : il est illimité.';
      return 'Ici, le tracé s\'arrête d\'un côté seulement, et continue de l\'autre.';
    });
  }
  const o = mcq(`<p>Quelle figure représente <b>${NOT[k]}</b> ?</p>`, kinds.map((x) => notationFig(x, a, b)), ci,
    `${NOT[k]} : c'est ${NOM[k]}. ${MSG[k]}`, { cls: 'pics wide' });
  return withRemed(withHints(o, hints), (i) => `Tu as choisi ${NOM[kinds[i]]}. ${MSG[k]}`);
}

/* ---------- 2. Écrire correctement ---------- */
function genEcrire() {
  const [a, b] = pick(PAIRS), L = rand(15, 95) / 10, M = pick(['M', 'P', 'T']), I = 'I';
  const v = rand(0, 2);
  if (v === 0) {
    const opts = [`${a}${b} = ${cm(L)}`, `[${a}${b}] = ${cm(L)}`, `(${a}${b}) = ${cm(L)}`, `[${a}${b}) = ${cm(L)}`];
    return withRemed(withHints(mcq(`<p class="statement">Le segment [${a}${b}] mesure ${cm(L)}. Quelle écriture est correcte ?</p>`, opts, 0,
      `[${a}${b}] désigne la figure (le segment) ; ${a}${b}, sans crochets, désigne un <b>nombre</b> : sa longueur. On écrit donc <b>${a}${b} = ${cm(L)}</b>, jamais [${a}${b}] = ${cm(L)}.`, { col: true }),
    [`Relis « Attention aux notations » dans ${ficheLink('cercle')} : laquelle de ces écritures désigne un nombre ?`, 'Outil : une figure ne peut pas être égale à un nombre. Seule la longueur (sans crochets ni parenthèses) peut valoir 5 cm.']),
    (i) => (i === 1 ? `[${a}${b}] est le segment, c'est-à-dire un dessin. Il ne peut pas être égal à un nombre ! Sa longueur s'écrit ${a}${b}.` : `Une droite ou une demi-droite est illimitée : elle n'a pas de longueur. Et c'est la longueur ${a}${b} qu'on cherche à écrire.`));
  }
  if (v === 1) {
    const opts = [`${M} ∈ [${a}${b}]`, `${M} ∈ ${a}${b}`, `${M} = [${a}${b}]`, `${M} ∉ [${a}${b}]`];
    return withRemed(withHints(mcq(`<p class="statement">Le point ${M} est <b>sur</b> le segment [${a}${b}]. Quelle écriture est correcte ?</p>`, opts, 0,
      `Le symbole ∈ veut dire « appartient à ». ${M} appartient au segment [${a}${b}] (la figure, avec ses crochets) : on écrit <b>${M} ∈ [${a}${b}]</b>.`, { col: true }),
    ['Que veut dire le symbole ∈ ? Et ∉ ?', `Outil : un point appartient à une <b>figure</b> (un segment, une droite…). ${a}${b} sans crochets est un nombre : un point ne peut pas lui appartenir.`]),
    (i) => (i === 1 ? `${a}${b} sans crochets est une longueur, un nombre. Le point appartient au <b>segment</b> [${a}${b}].` : i === 2 ? 'Un point n\'est pas égal à un segment : il est <b>sur</b> le segment. On utilise le symbole ∈.' : '∉ veut dire « n\'appartient pas à ». Or le point est sur le segment.'));
  }
  const opts = [`${I} ∈ [${a}${b}] et ${a}${I} = ${I}${b}`, `${a}${I} = ${I}${b}`, `${I} ∈ [${a}${b}]`, `[${a}${I}] = [${I}${b}]`];
  return withRemed(withHints(mcq(`<p class="statement">« ${I} est le milieu du segment [${a}${b}] » signifie :</p>`, opts, 0,
    `Le milieu est un point <b>du segment</b> qui le partage en deux longueurs <b>égales</b> : ${I} ∈ [${a}${b}] et ${a}${I} = ${I}${b}. Les deux conditions sont nécessaires.`, { col: true }),
  [`Relis la définition du milieu dans ${ficheLink('cercle')}. Combien de conditions faut-il ?`, 'Outil : dessine un point à égale distance de A et de B, mais pas sur [AB]. Est-ce le milieu ? Dessine un point de [AB] plus près de A. Est-ce le milieu ?']),
  (i) => (i === 1 ? `Un point peut être à la même distance de ${a} et de ${b} sans être sur le segment (au-dessus, par exemple). Il manque une condition.` : i === 2 ? `Beaucoup de points sont sur [${a}${b}] ! Lequel est le milieu ? Il manque une condition.` : `[${a}${I}] et [${I}${b}] sont des figures : on compare leurs <b>longueurs</b>, ${a}${I} et ${I}${b}.`));
}

/* ---------- 3. Milieu d'un segment ---------- */
function genMilieu(hard = false) {
  const [a, b] = pick(PAIRS);
  // ★ : longueur avec un nombre impair de dixièmes (7,3 cm → 3,65 cm)
  if (hard || Math.random() < 0.4) {
    const half = hard ? (2 * rand(12, 48) + 1) / 20 : rand(12, 48) / 10;
    const fromWhole = hard ? true : Math.random() < 0.5;
    const ans = fromWhole ? half : 2 * half;
    const given = fromWhole ? `${a}${b} = ${cm(2 * half)}` : `${a}I = ${cm(half)}`;
    const asked = fromWhole ? `${a}I` : `${a}${b}`;
    return {
      hints: [`Que sais-tu des longueurs ${a}I et I${b} quand I est le milieu de [${a}${b}] ?`,
        fromWhole ? 'Exemple : si EF = 7 cm et K est le milieu de [EF], alors EK = KF = 7 ÷ 2 = 3,5 cm.' : 'Exemple : si K est le milieu de [EF] et EK = 3,5 cm, alors EF = 2 × 3,5 = 7 cm.',
        { html: 'Outil : fais un schéma codé.', act: (r) => r.insertAdjacentHTML('beforeend', `<div class="hint-fig">${figure({ [a]: { x: 1, y: 1 }, I: { x: 5, y: 1 }, [b]: { x: 9, y: 1 } }, [F2.seg({ x: 1, y: 1 }, { x: 9, y: 1 }), F2.end({ x: 1, y: 1 }, { x: 1, y: 0 }), F2.end({ x: 9, y: 1 }, { x: 1, y: 0 }), F2.ticks({ x: 1, y: 1 }, { x: 5, y: 1 }), F2.ticks({ x: 5, y: 1 }, { x: 9, y: 1 })], { box: [0, 0, 10, 2], marks: { [a]: 'none', [b]: 'none', I: { dash: { x: 1, y: 0 } } }, center: { x: 5, y: 3 } })}</div>`) }],
      remediate(r) {
        const v = val(r); if (!v || eq(v.value, ans)) return null;
        if (fromWhole && eq(v.value, 2 * half)) return `${a}${b} est la longueur du segment entier. ${a}I n'en est qu'une partie.`;
        if (fromWhole && eq(v.value, 4 * half)) return `Le milieu partage le segment en deux : faut-il multiplier ou diviser par 2 ?`;
        if (!fromWhole && eq(v.value, half)) return `${a}I n'est que la moitié du segment. Combien mesure le segment entier ?`;
        if (!fromWhole && eq(v.value, half / 2)) return 'Le segment entier est plus long que sa moitié : faut-il multiplier ou diviser par 2 ?';
        return null;
      },
      q: `<p class="statement">I est le milieu du segment [${a}${b}] et ${given}.</p><p class="big">${asked} = ${inp('num', 'Longueur')} cm</p>`,
      check(r) {
        const v = val(r); if (!v) return null;
        const ok = eq(v.value, ans); markInput(r, 0, ok);
        return { ok, msg: fromWhole ? `I est le milieu de [${a}${b}], donc ${a}I = I${b} = ${fmt(2 * half)} ÷ 2 = <b>${cm(half)}</b>.` : `I est le milieu de [${a}${b}], donc I${b} = ${a}I = ${cm(half)} et ${a}${b} = 2 × ${fmt(half)} = <b>${cm(2 * half)}</b>.` };
      },
    };
  }
  const kind = pick(['yes', 'notOn', 'unequal']);
  const A = { x: 1.2, y: 3 }, B = { x: 8.8, y: 2.4 }, u = G.norm(G.sub(B, A)), Lab = G.dist(A, B);
  const scale = rand(16, 22) / 10 / (Lab / 2); // longueur affichée en cm
  let I, l1, l2;
  if (kind === 'yes') { I = G.mid(A, B); l1 = l2 = round1((Lab / 2) * scale); }
  else if (kind === 'unequal') { const t = pick([0.42, 0.57]); I = lerp(A, B, t); l1 = round1(Lab * t * scale); l2 = round1(Lab * (1 - t) * scale); if (eq(l1, l2)) l2 = round1(l2 + 0.2); }
  else { I = G.add(G.mid(A, B), G.mul(G.perp(u), -1.5)); l1 = l2 = round1(G.dist(A, I) * scale); }
  const items = [F2.seg(A, B), F2.end(A, u), F2.end(B, u)];
  if (kind === 'notOn') items.push(F2.seg(A, I, 'f-dashed'), F2.seg(I, B, 'f-dashed'));
  items.push(F2.len(A, I, cm(l1), kind === 'notOn' ? B : { x: 5, y: 6 }), F2.len(I, B, cm(l2), kind === 'notOn' ? A : { x: 5, y: 6 }));
  const fig = figure({ [a]: A, [b]: B, I }, items, { box: [0, 0, 10, 4.4], marks: { [a]: 'none', [b]: 'none', I: kind === 'notOn' ? 'x' : { dash: u } }, center: { x: 5, y: 1 } });
  const yes = kind === 'yes';
  const expl = { yes: `I est sur [${a}${b}] et ${a}I = I${b} = ${cm(l1)} : I est bien le milieu de [${a}${b}].`,
    notOn: `${a}I = I${b}, mais I n'est <b>pas sur</b> le segment [${a}${b}] : ce n'est pas son milieu.`,
    unequal: `I est sur [${a}${b}], mais ${a}I = ${cm(l1)} et I${b} = ${cm(l2)} : les longueurs ne sont <b>pas égales</b>. Ce n'est pas le milieu.` }[kind];
  return withRemed(withHints(mcq(`<p>Le point I est-il le milieu du segment [${a}${b}] ?</p>${fig}`, ['Oui', 'Non'], yes ? 0 : 1, expl, { keepOrder: true }),
    [`Relis la définition du milieu dans ${ficheLink('cercle')} : il y a <b>deux</b> conditions. Vérifie-les une par une.`, 'Outil : 1) I est-il sur le segment ? 2) Les deux longueurs sont-elles égales ?']),
  () => ({ yes: 'Vérifie les deux conditions : I est-il sur [' + a + b + '] ? Les deux longueurs sont-elles égales ? Ici, les deux sont vraies.',
    notOn: 'Les deux longueurs sont égales… mais I est-il <b>sur</b> le segment ?',
    unequal: 'I est bien sur le segment… mais compare les deux longueurs écrites.' })[kind]);
}

/* ---------- 4. Tracer : demi-droite, milieu (planche) ---------- */
function sceneRay(nO, nT, O, T) {
  const u = G.norm(G.sub(T, O)), E = G.add(O, G.mul(u, G.dist(O, T) + 2.6)), c = G.add(G.mid(O, T), G.mul(G.perp(u), -3));
  return {
    pts: [O, T, E],
    base: [ptSVG(nO, O, c), ptSVG(nT, T, c)],
    steps: [STEP.seg(O, E, `Place la règle sur ${nO} et ${nT}. Pars de ${nO} et trace en <b>dépassant</b> ${nT}, jusqu'au bord.`, { side: G.perp(u), center: c }),
      STEP.marks(F2.end(O, u), `Le tracé s'arrête en ${nO} (l'origine) et continue après ${nT} : c'est la demi-droite [${nO}${nT}).`)],
  };
}
function sceneMilieu(nA, nB, A, B, L, nI = 'I') {
  const M = G.mid(A, B), u = G.norm(G.sub(B, A)), c = G.add(M, G.mul(G.perp(u), 3));
  return {
    pts: [A, B],
    base: [F2.seg(A, B), F2.end(A, u), F2.end(B, u), ptSVG(nA, A, c, 1, 'none'), ptSVG(nB, B, c, 1, 'none')],
    steps: [
      STEP.measure(A, B, M, `${nA}${nB} = ${cm(L)}. La moitié : ${fmt(L)} ÷ 2 = ${cm(L / 2)}. Pose la règle avec le 0 sur ${nA} et repère ${cm(L / 2)}.`, awayFrom(A, B, c)),
      STEP.point(nI, M, c, `Place ${nI} à ${cm(L / 2)} de ${nA} : ${nA}${nI} = ${nI}${nB} = ${cm(L / 2)}.`, F2.ticks(A, M) + F2.ticks(M, B), { dash: u }),
    ],
  };
}
function genTracer() {
  if (Math.random() < 0.5) {
    const [a, b] = pick(PAIRS), rev = Math.random() < 0.5;
    const [nO, nT] = rev ? [b, a] : [a, b];
    const phi = rand(-25, 25), u = dirDeg(phi), c = { x: 7, y: 5.5 }, dd = rand(30, 45) / 10;
    const A = G.add(c, G.mul(u, -dd / 2)), B = G.add(c, G.mul(u, dd / 2));
    const P = { [a]: A, [b]: B }, O = P[nO], T = P[nT];
    const isGood = (Lx) => Lx.kind === 'hray' && G.dist(Lx.P, O) < 0.12 && distToLine(Lx, T) < 0.12 && G.dot(Lx.d, G.sub(T, O)) > 0;
    return {
      hints: [`Quelle est l'origine de la demi-droite [${nO}${nT}) ? Relis le tableau des notations dans ${ficheLink('cercle')}.`,
        `Exemple : [ST) part de S, passe par T et continue après T. [TS) part de T, passe par S et continue après S.`,
        'Clique sur « 🎬 Voir un exemple » pour voir le tracé à la règle.'],
      anim: () => sceneRay(nO, nT, O, T),
      example: () => sceneRay('S', 'T', { x: 0, y: 0 }, { x: 3.4, y: -0.8 }),
      remediate(r) {
        const lins = r._board.linears(); if (!lins.length || lins.some(isGood)) return null;
        if (lins.some((Lx) => Lx.kind === 'hray' && G.dist(Lx.P, T) < 0.12 && distToLine(Lx, O) < 0.12)) return `Ta demi-droite part de ${nT}. Mais [${nO}${nT}) a pour <b>origine ${nO}</b> : la première lettre, à côté du crochet.`;
        if (lins.some((Lx) => Lx.kind === 'line')) return `Tu as tracé une <b>droite</b>, illimitée des deux côtés. Une demi-droite s'arrête d'un côté : utilise l'outil Demi-droite.`;
        if (lins.some((Lx) => Lx.kind === 'seg')) return `Tu as tracé un <b>segment</b> : il s'arrête des deux côtés. La demi-droite continue après ${nT}.`;
        return null;
      },
      _t: { kind: 'ray', O, T },
      q: `<p class="statement">Trace la demi-droite <b>[${nO}${nT})</b>.</p><div class="board"></div>`,
      mount(r) { r._board = createBoard(r.querySelector('.board'), { tool: 'hray', names: [], given: { points: [{ name: a, ...A }, { name: b, ...B }] } }); },
      check(r) {
        const lins = r._board.linears(); if (!lins.length) return null;
        const good = lins.some(isGood);
        return { ok: good, msg: good ? `C'est bien la demi-droite [${nO}${nT}) : elle part de ${nO} et continue après ${nT}.` : `[${nO}${nT}) est la demi-droite d'<b>origine ${nO}</b> qui passe par ${nT} : elle s'arrête en ${nO} et continue après ${nT}.<br>Outil Demi-droite : clique sur ${nO}, puis sur ${nT}.${notationFig(nO === a ? 'ray' : 'rayr', a, b)}` };
      },
    };
  }
  const [a, b] = pick(PAIRS), L = (2 * rand(20, 52)) / 10;
  const phi = rand(-25, 25), u = dirDeg(phi), c = { x: 8, y: 5.5 };
  const A = G.add(c, G.mul(u, -L / 2)), B = G.add(c, G.mul(u, L / 2)), M = G.mid(A, B);
  const segL = { P: A, d: G.sub(B, A), t0: 0, t1: 1 };
  const onSeg = (p) => { const t = clamp(G.dot(G.sub(p, A), segL.d) / G.dot(segL.d, segL.d), 0, 1); return G.dist(p, G.add(A, G.mul(segL.d, t))) < 0.1; };
  return {
    hints: [`Le milieu partage [${a}${b}] en deux longueurs égales. Quelle est la moitié de ${cm(L)} ?`,
      'Exemple : si EF = 7,4 cm, le milieu K est sur [EF] à 7,4 ÷ 2 = 3,7 cm de E.',
      'Outil : avec la Règle, pars de ' + a + ' et glisse le long de [' + a + b + '] : la longueur s\'affiche. Arrête-toi à la moitié. Le point créé prend le nom choisi dans « Prochain point ».'],
    anim: () => sceneMilieu(a, b, A, B, L),
    example: () => sceneMilieu('E', 'F', { x: 0, y: 0 }, { x: 7.4, y: 0 }, 7.4, 'K'),
    remediate(r) {
      const I = r._board.byName('I'); if (!I || G.dist(I, M) <= 0.12) return null;
      if (!onSeg(I)) return `Le point I doit être <b>sur</b> le segment [${a}${b}].`;
      return `I est bien sur [${a}${b}], mais ${a}I = ${cm(round1(G.dist(A, I)))} et I${b} = ${cm(round1(G.dist(I, B)))} : ce n'est pas le milieu. Combien mesure la moitié de ${cm(L)} ?`;
    },
    _t: { kind: 'mil', A, B, M },
    q: `<p class="statement">Le segment [${a}${b}] mesure ${cm(L)}. Place son milieu <b>I</b>.</p><div class="board"></div>`,
    mount(r) { r._board = createBoard(r.querySelector('.board'), { tool: 'seg', names: ['I'], given: { points: [{ name: a, ...A }, { name: b, ...B }], segs: [[a, b]] } }); },
    check(r) {
      const I = r._board.byName('I');
      if (!I) return r._board.drawnCount() ? { retry: true, msg: 'Aucun point ne s\'appelle I. Choisis « I » dans « Prochain point » avant de le placer.' } : null;
      const good = G.dist(I, M) <= 0.12;
      return { ok: good, msg: good ? `${a}I = I${b} = ${cm(L / 2)} et I est sur [${a}${b}] : c'est bien le milieu.` : `Le milieu I est sur [${a}${b}], à ${fmt(L)} ÷ 2 = ${cm(L / 2)} de ${a}.${figure({ [a]: A, [b]: B, I: M }, [F2.seg(A, B), F2.end(A, u), F2.end(B, u), F2.ticks(A, M), F2.ticks(M, B), F2.len(A, M, cm(L / 2), G.add(M, G.mul(G.perp(u), 4)))], { marks: { [a]: 'none', [b]: 'none', I: { dash: u } }, center: G.add(M, G.mul(G.perp(u), -3)) })}` };
    },
  };
}

/* ---------- 5. Médiatrice : propriété et réciproque ---------- */
function genMedProp(hard = false) {
  const [A, B] = pick(PAIRS), M = pick(['M', 'P', 'K']);
  const x = rand(15, 95) / 10;
  // ★ : la réciproque
  if (!hard && Math.random() < 0.6) {
    return {
      hints: [`Relis la propriété d'équidistance de la médiatrice dans ${ficheLink('cercle')}.`,
        A === 'R' ? 'Exemple : P est sur la médiatrice de [EF] et PE = 3 cm. Alors PF = 3 cm.' : 'Exemple : P est sur la médiatrice de [RS] et PR = 3 cm. Alors PS = 3 cm.',
        'Outil : « équidistant » veut dire « à égale distance ».'],
      remediate(r) {
        const v = val(r); if (!v || eq(v.value, x)) return null;
        if (eq(v.value, 2 * x) || eq(v.value, x / 2)) return `${M} est sur la médiatrice : que dit la propriété sur les distances ${M}${A} et ${M}${B} ? Le milieu n'a rien à voir ici.`;
        return null;
      },
      q: `<p class="statement">Le point ${M} est sur la médiatrice du segment [${A}${B}] et ${M}${A} = ${cm(x)}.</p><p class="big">${M}${B} = ${inp('num', 'Longueur')} cm</p>`,
      check(r) {
        const v = val(r); if (!v) return null;
        const ok = eq(v.value, x); markInput(r, 0, ok);
        return { ok, msg: `${M} est sur la médiatrice de [${A}${B}], donc il est à égale distance de ${A} et de ${B} : ${M}${B} = ${M}${A} = <b>${cm(x)}</b>.` };
      },
    };
  }
  const opts = [`${M} est sur la médiatrice de [${A}${B}]`, `${M} est le milieu de [${A}${B}]`, `${M} est sur le segment [${A}${B}]`, 'On ne peut rien dire'];
  return withRemed(withHints(mcq(`<p class="statement">${M}${A} = ${M}${B} = ${cm(x)}. Que peut-on dire du point ${M} ?</p>`, opts, 0,
    `${M} est équidistant de ${A} et de ${B}. D'après la <b>réciproque</b> de la propriété, ${M} est sur la médiatrice de [${A}${B}].`, { col: true }),
  [`Relis la réciproque dans ${ficheLink('cercle')} : que sait-on d'un point équidistant de deux points ?`, 'Outil : dessine plusieurs points à égale distance de A et de B. Où sont-ils tous ?']),
  (i) => (i === 1 || i === 2 ? `Rien ne dit que ${M} est sur le segment : ${M} peut être au-dessus ou en dessous de [${A}${B}], tout en étant à la même distance de ${A} et de ${B}.` : 'On peut dire quelque chose : relis la réciproque de la propriété de la médiatrice.'));
}

/* ---------- 6. Tracer la médiatrice au compas ---------- */
function sceneMediatrice6([nA, nB], A, B, [nE, nF]) {
  const L = G.dist(A, B), r = round1(L * 0.72), ctr = G.mid(A, B);
  const u = G.norm(G.sub(B, A)), n = G.perp(u), h = Math.sqrt(r * r - (L / 2) ** 2);
  const E = G.add(ctr, G.mul(n, -h)), Fp = G.add(ctr, G.mul(n, h));
  const aE = ang2(G.sub(E, A)), aF = ang2(G.sub(Fp, A)), bE = ang2(G.sub(E, B)), bF = ang2(G.sub(Fp, B)), e = 0.32;
  return {
    pts: [A, B, E, Fp], center: ctr,
    base: [F2.seg(A, B), F2.end(A, u), F2.end(B, u), ptSVG(nA, A, ctr, 1, 'none'), ptSVG(nB, B, ctr, 1, 'none')],
    steps: [
      STEP.arc(A, r, aE - e, aE + e, `Prends un écartement de compas <b>plus grand que la moitié</b> de ${nA}${nB} (ici ${cm(r)}). Pique en ${nA} : trace un arc au-dessus…`),
      STEP.arc(A, r, aF - e, aF + e, `… et un arc en dessous du segment.`),
      STEP.arc(B, r, bE - e, bE + e, `Garde le <b>même écartement</b> et pique en ${nB} : un arc au-dessus…`),
      STEP.arc(B, r, bF - e, bF + e, '… et un arc en dessous.'),
      STEP.point(nE, E, ctr, `Les arcs se coupent en deux points : ${nE}…`),
      STEP.point(nF, Fp, ctr, `… et ${nF}.`),
      STEP.xline(E, Fp, `Trace la droite (${nE}${nF}) : c'est la médiatrice de [${nA}${nB}].`, G.mul(u, -1)),
      STEP.marks(F2.right(ctr, u, n) + F2.ticks(A, ctr) + F2.ticks(ctr, B), `Elle est perpendiculaire à [${nA}${nB}] et passe par son milieu.`),
    ],
  };
}
function genMedTrace() {
  const set = pick(PAIRS);
  const L = (rand(20, 40) * 2) / 10, phi = rand(-30, 30);
  const u = dirDeg(phi), C = { x: 8, y: 5.5 };
  const A = G.sub(C, G.mul(u, L / 2)), B = G.add(C, G.mul(u, L / 2));
  const [nA, nB] = set;
  const names = ['E', 'F', 'G', 'H'].filter((n) => !set.includes(n)).slice(0, 2);
  const M = G.mid(A, B);
  const good = (Lx) => distToLine(Lx, M) <= 0.15 && isPerp(Lx.d, u);
  return {
    hints: [
      `Relis la méthode « Tracer la médiatrice au compas » dans ${ficheLink('cercle')}. Quel écartement de compas faut-il prendre ?`,
      'Outil : tous les points de la médiatrice sont à égale distance des deux extrémités du segment. Le compas trace justement des points à une même distance d\'un point.',
      'Clique sur « 🎬 Voir un exemple » pour voir la méthode sur un autre segment.',
    ],
    anim: () => sceneMediatrice6([nA, nB], A, B, names),
    example: () => { const v = dirDeg(rand(-30, 30)), l = rand(4, 7); return sceneMediatrice6(['R', 'S'], G.mul(v, -l / 2), G.mul(v, l / 2), ['E', 'F']); },
    remediate(r) {
      const b = r._board, lins = b.linears(), circs = b.circles();
      const cA = circs.filter((c) => G.dist(c.c, A) < 0.05), cB = circs.filter((c) => G.dist(c.c, B) < 0.05);
      if (!lins.length && cA.length && cB.length) {
        if (cA.concat(cB).some((c) => c.r <= L / 2 + 0.05)) return `Ton écartement de compas est trop petit : il doit être <b>plus grand que la moitié</b> de ${nA}${nB} (${cm(L / 2)}), sinon les arcs ne se coupent pas.`;
        if (!cA.some((c) => cB.some((d) => Math.abs(c.r - d.r) < 0.05))) return `Garde le <b>même écartement</b> de compas pour l'arc de centre ${nA} et pour l'arc de centre ${nB}.`;
        return null;
      }
      if (!lins.length || lins.some(good)) return null;
      if (lins.some((Lx) => distToLine(Lx, M) <= 0.15)) return `Ta droite passe bien par le milieu de [${nA}${nB}], mais elle n'est pas perpendiculaire à [${nA}${nB}].`;
      if (lins.some((Lx) => isPerp(Lx.d, u))) return `Ta droite est bien perpendiculaire à [${nA}${nB}], mais passe-t-elle par son milieu ?`;
      return null;
    },
    _t: { A, B },
    q: `<p class="statement">Trace la <b>médiatrice</b> du segment [${nA}${nB}] (${nA}${nB} = ${cm(L)}) au compas.</p><div class="board"></div>`,
    mount(r) { r._board = createBoard(r.querySelector('.board'), { names, tool: 'circle', given: { points: [{ name: nA, ...A }, { name: nB, ...B }], segs: [[nA, nB]] } }); },
    check(r) {
      const b = r._board, lins = b.linears();
      if (!lins.length) return b.drawnCount() ? { retry: true, msg: 'Il manque la médiatrice : place les deux points d\'intersection des arcs, puis trace la droite qui passe par eux (outil Droite).' } : null;
      const ok = lins.some(good);
      const R = round1(L * 0.75);
      return { ok, msg: ok ? `Ta droite est bien perpendiculaire à [${nA}${nB}] et passe par son milieu.`
        : `La médiatrice doit être <b>perpendiculaire</b> à [${nA}${nB}] et passer par son <b>milieu</b>.<b> Méthode :</b><ol class="method"><li>Compas : cercle de centre ${nA}, de rayon plus grand que la moitié de ${nA}${nB} (par exemple ${cm(R)}).</li><li>Même rayon, cercle de centre ${nB}.</li><li>Place les deux points d'intersection.</li><li>Outil Droite : trace la droite qui passe par ces deux points.</li></ol>${figure({ [nA]: A, [nB]: B }, [F2.circle(A, R, 'f-thin'), F2.circle(B, R, 'f-thin'), F2.seg(A, B), F2.xline(M, G.perp(u), 'f-red', 3), F2.right(M, u, G.perp(u)), F2.ticks(A, M), F2.ticks(M, B)], { extra: [G.add(M, G.mul(G.perp(u), 2.2)), G.sub(M, G.mul(G.perp(u), 2.2))], marks: { [nA]: 'none', [nB]: 'none' } })}` };
    },
  };
}

/* ---------- 7. Vocabulaire du cercle ---------- */
function circleScene() {
  const O = { x: 0, y: 0 }, R = 2.4;
  const at = (deg) => ({ x: R * Math.cos((deg * Math.PI) / 180), y: -R * Math.sin((deg * Math.PI) / 180) });
  // D au moins 28° après C (sinon les lettres C et D se chevauchent), E à plus de 30° de B
  const a1 = rand(150, 200), a2 = rand(100, 130), a3 = a2 - 180 + rand(28, 40), a4 = a3 + rand(75, 105);
  return { O, R, A: at(a1), B: at(a2), C: at(a2 + 180), D: at(a3), E: at(a4) };
}
function circleFig(S, hl, names = true) {
  const { O, R, A, B, C, D, E } = S;
  const cls = (k) => (hl === k ? 'f-hl' : 'f-seg');
  const items = [F2.circle(O, R, hl === 'cercle' ? 'f-hl' : 'f-circ'), F2.seg(O, A, cls('rayon')), F2.seg(B, C, cls('diametre')), F2.seg(D, E, cls('corde')), F2.arcPts(O, R, D, E, hl === 'arc' ? 'f-hlarc' : 'f-none')];
  const pts = names ? { O, A, B, C, D, E } : { O };
  return figure(pts, items, { pad: 0.9, marks: { O: 'x', A: 'none', B: 'none', C: 'none', D: 'none', E: 'none' }, center: O, extra: [{ x: -R, y: -R }, { x: R, y: R }] });
}
function genVocCercle(hard = false) {
  const S = circleScene();
  const terms = ['un rayon', 'un diamètre', 'une corde', 'un arc de cercle'];
  const keys = ['rayon', 'diametre', 'corde', 'arc'];
  const k = rand(0, 3);
  const DEF = ['un segment qui relie le centre O à un point du cercle', 'un segment qui passe par le centre O et relie deux points du cercle', 'un segment qui relie deux points du cercle', 'une portion du cercle comprise entre deux points'];
  const NM = ['[OA]', '[BC]', '[DE]', 'l\'arc DE'];
  const v = hard ? false : Math.random() < 0.5; // ★ : élément donné par son nom, sans couleur
  const prompt = v ? `<p>Comment s'appelle l'élément tracé en <b class="red">rouge</b> ?</p>${circleFig(S, keys[k])}` : `<p>Sur la figure, O est le centre du cercle. Que représente <b>${NM[k]}</b> ?</p>${circleFig(S, null)}`;
  return withRemed(withHints(mcq(prompt, terms, k, `C'est ${terms[k]} : ${DEF[k]}.`, { keepOrder: true }),
    [`Relis « Vocabulaire du cercle » dans ${ficheLink('cercle')}. Est-ce un segment ou une partie du cercle ? Passe-t-il par le centre O ?`,
      'Outil : rayon → du centre au cercle ; diamètre → d\'un point du cercle à un autre en passant par le centre ; corde → d\'un point du cercle à un autre ; arc → un morceau du cercle lui-même.']),
  (i) => {
    if (k === 2 && i === 1) return 'Cette corde passe-t-elle par le centre O ? Un diamètre doit passer par O.';
    if (k === 1 && i === 2) return 'C\'est bien un segment qui relie deux points du cercle… mais il passe par le centre O : il a un nom particulier.';
    if (k === 0) return 'Regarde les extrémités : l\'une d\'elles est le centre O.';
    if (k === 3) return 'Ce n\'est pas un segment (tout droit) : c\'est un morceau du cercle lui-même, courbe.';
    if (i === 3) return 'Un arc est courbe : c\'est un morceau du cercle. Ici, l\'élément est un segment tout droit.';
    return 'Regarde les deux extrémités de l\'élément : le centre ? des points du cercle ?';
  });
}

/* ---------- 8. Rayon et diamètre ---------- */
function genRayonDiam(hard = false) {
  // ★ : du diamètre au rayon, avec un nombre impair de dixièmes (7,3 cm → 3,65 cm)
  const rr = hard ? (2 * rand(10, 60) + 1) / 20 : rand(10, 60) / 10;
  const toD = hard ? false : Math.random() < 0.5;
  const ctx = Math.random() < 0.5;
  const [a, b] = pick([['A', 'B'], ['E', 'F'], ['M', 'N']]);
  const q = toD
    ? (ctx ? `[${a}${b}] est un diamètre du cercle de centre O, et O${a} = ${cm(rr)}. Combien mesure ${a}${b} ?` : `Un cercle a pour rayon ${cm(rr)}. Quelle est la longueur de son diamètre ?`)
    : (ctx ? `[${a}${b}] est un diamètre du cercle de centre O, et ${a}${b} = ${cm(2 * rr)}. Combien mesure O${a} ?` : `Un cercle a pour diamètre ${cm(2 * rr)}. Quelle est la longueur de son rayon ?`);
  const ans = toD ? 2 * rr : rr;
  return {
    hints: [`Relis « Propriétés des longueurs » dans ${ficheLink('cercle')}. Lequel est le plus long : le rayon ou le diamètre ?`,
      toD ? 'Exemple : un cercle de rayon 4 cm a un diamètre de 2 × 4 = 8 cm.' : 'Exemple : un cercle de diamètre 9 cm a un rayon de 9 ÷ 2 = 4,5 cm.',
      'Outil : le centre O est le milieu de chaque diamètre. Un diamètre est donc fait de deux rayons.'],
    remediate(r) {
      const v = val(r); if (!v || eq(v.value, ans)) return null;
      if (eq(v.value, toD ? rr : 2 * rr)) return 'Tu as recopié la longueur de l\'énoncé. Le diamètre et le rayon n\'ont pas la même longueur !';
      if (eq(v.value, toD ? rr / 2 : 4 * rr)) return toD ? 'Le diamètre est <b>plus long</b> que le rayon : faut-il multiplier ou diviser par 2 ?' : 'Le rayon est <b>plus court</b> que le diamètre : faut-il multiplier ou diviser par 2 ?';
      return null;
    },
    q: `<p class="statement">${q}</p><p class="big">${inp('num', 'Longueur')} cm</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      const ok = eq(v.value, ans); markInput(r, 0, ok);
      return { ok, msg: toD ? `Le diamètre est le double du rayon : 2 × ${fmt(rr)} = <b>${cm(2 * rr)}</b>.` : `Le rayon est la moitié du diamètre : ${fmt(2 * rr)} ÷ 2 = <b>${cm(rr)}</b>.` };
    },
  };
}

/* ---------- 9. Cercle ou disque ---------- */
function genDisque() {
  const v = rand(0, 2), r = rand(15, 50) / 10;
  if (v === 0) {
    const c = rand(0, 2); // 0 sur, 1 dedans, 2 dehors
    const d = c === 0 ? r : c === 1 ? round1(r - rand(3, 12) / 10) : round1(r + rand(3, 15) / 10);
    const M = pick(['M', 'P', 'K']);
    const opts = [`${M} est sur le cercle`, `${M} est à l'intérieur du cercle, sans être dessus`, `${M} est à l'extérieur du disque`];
    return withRemed(withHints(mcq(`<p class="statement">On a tracé le cercle de centre O et de rayon ${cm(r)}. Le point ${M} est tel que O${M} = ${cm(d)}. Où est ${M} ?</p>`,
      opts, c, `On compare O${M} = ${cm(d)} au rayon ${cm(r)} : ${c === 0 ? `ils sont égaux, donc ${M} est <b>sur le cercle</b>` : c === 1 ? `O${M} est plus petit, donc ${M} est <b>à l'intérieur</b> (dans le disque)` : `O${M} est plus grand, donc ${M} est <b>à l'extérieur</b>`}.`, { col: true, keepOrder: true }),
    [`Relis la définition du cercle dans ${ficheLink('cercle')} : tous ses points sont à quelle distance du centre ?`, 'Outil : compare la distance au centre et le rayon.']),
    () => (c === 0 ? 'Le cercle est formé de tous les points situés à exactement ' + cm(r) + ' de O.' : 'Compare bien les deux nombres : ' + cm(d) + ' et ' + cm(r) + '.'));
  }
  if (v === 1) {
    const isDisk = Math.random() < 0.5;
    const fig = figure({ O: { x: 0, y: 0 } }, [isDisk ? F2.disk({ x: 0, y: 0 }, 2) : F2.circle({ x: 0, y: 0 }, 2, 'f-circ f-thick')], { extra: [{ x: -2.2, y: -2.2 }, { x: 2.2, y: 2.2 }], pad: 0.4 });
    return withRemed(withHints(mcq(`<p>La figure verte est-elle un cercle ou un disque ?</p>${fig}`, ['Un cercle', 'Un disque'], isDisk ? 1 : 0,
      isDisk ? 'C\'est un <b>disque</b> : la surface intérieure, le « plein ».' : 'C\'est un <b>cercle</b> : le contour, la ligne.', { keepOrder: true }),
    [`Relis « Différence entre cercle et disque » dans ${ficheLink('cercle')}.`, 'Outil : un cercle, c\'est comme un anneau (le contour) ; un disque, c\'est comme une pizza (le plein).']),
    () => (isDisk ? 'Ici, tout l\'intérieur est colorié : ce n\'est pas seulement le contour.' : 'Ici, seule la ligne est tracée : l\'intérieur est vide.'));
  }
  const opts = [`le cercle de centre O et de rayon ${cm(r)}`, `le disque de centre O et de rayon ${cm(r)}`, `le cercle de centre O et de diamètre ${cm(r)}`, `le segment de longueur ${cm(r)}`];
  return withRemed(withHints(mcq(`<p class="statement">Tous les points situés à <b>exactement</b> ${cm(r)} du point O forment…</p>`, opts, 0,
    `Le cercle de centre O est l'ensemble des points situés à la même distance de O : cette distance est son <b>rayon</b>.`, { col: true }),
  [`Relis la définition du cercle dans ${ficheLink('cercle')}.`, 'Outil : avec le compas écarté de ' + cm(r) + ', la mine trace tous les points situés à ' + cm(r) + ' de la pointe.']),
  (i) => (i === 1 ? 'Le disque contient aussi les points situés à moins de ' + cm(r) + ' de O (tout l\'intérieur). Ici, on veut exactement ' + cm(r) + '.' : i === 2 ? 'La distance entre le centre et un point du cercle, c\'est le rayon, pas le diamètre.' : 'Ces points sont tout autour de O, pas alignés.'));
}

/* ---------- 10. Tracer un cercle (planche) ---------- */
function sceneCircle(nO, O, r) {
  const P = { x: O.x + r, y: O.y };
  return {
    pts: [G.add(O, { x: -r, y: -r }), G.add(O, { x: r, y: r })],
    base: [ptSVG(nO, O, G.add(O, { x: 1, y: 1 }))],
    steps: [
      { text: `Écarte le compas de ${cm(r)} sur la règle.`, dur: 1500, draw: (t, final) => (final ? '' : INSTR.ruler(O, P, { x: 0, y: 1 }) + INSTR.compass(O, P)) },
      STEP.fullCircle(O, r, `Pique la pointe sèche sur ${nO} et fais tourner le compas : c'est le cercle de centre ${nO} et de rayon ${cm(r)}.`, 0),
    ],
  };
}
function genTraceCercle() {
  const nO = pick(['O', 'C', 'K']);
  const r = rand(15, 42) / 10, useD = Math.random() < 0.45;
  const O = { x: rand(70, 90) / 10, y: rand(50, 60) / 10 };
  const fit = (c) => G.dist(c.c, O) < 0.08 && Math.abs(c.r - r) <= 0.1;
  return {
    hints: [`Où place-t-on la pointe sèche du compas ? Quel écartement faut-il ?${useD ? ' Attention : l\'énoncé donne le diamètre.' : ''}`,
      useD ? 'Exemple : pour un cercle de diamètre 7 cm, on écarte le compas de 7 ÷ 2 = 3,5 cm (le rayon).' : 'Exemple : pour un cercle de centre P et de rayon 2,5 cm, on pique en P et on écarte le compas de 2,5 cm.',
      'Clique sur « 🎬 Voir un exemple ».'],
    anim: () => sceneCircle(nO, O, r),
    example: () => sceneCircle('P', { x: 0, y: 0 }, 2.5),
    remediate(r2) {
      const cs = r2._board.circles(); if (!cs.length || cs.some(fit)) return null;
      if (cs.some((c) => G.dist(c.c, O) < 0.08 && Math.abs(c.r - 2 * r) <= 0.1)) return useD ? `Tu as pris le diamètre comme écartement. L'écartement du compas, c'est le <b>rayon</b> : la moitié du diamètre.` : 'Ton cercle a pour diamètre ' + cm(2 * r) + ' : c\'est le rayon qui doit mesurer ' + cm(r) + '.';
      if (cs.some((c) => G.dist(c.c, O) < 0.08 && Math.abs(c.r - r / 2) <= 0.1)) return 'Ton écartement est la moitié de ce qu\'il faut : relis l\'énoncé, est-ce le rayon ou le diamètre qui est donné ?';
      if (!cs.some((c) => G.dist(c.c, O) < 0.08)) return `La pointe sèche du compas doit être sur le centre ${nO} : clique d'abord exactement sur ${nO}.`;
      return `Le centre est bon, mais l'écartement n'est pas juste. Utilise les boutons − et + pour l'ajuster au millimètre.`;
    },
    _t: { O, r, useD },
    q: `<p class="statement">Trace le cercle de centre ${nO} et de ${useD ? `<b>diamètre</b> ${cm(2 * r)}` : `<b>rayon</b> ${cm(r)}`}.</p><div class="board"></div>`,
    mount(r2) { r2._board = createBoard(r2.querySelector('.board'), { tool: 'circle', names: [], given: { points: [{ name: nO, ...O }] } }); },
    check(r2) {
      const cs = r2._board.circles(); if (!cs.length) return null;
      const ok = cs.some(fit);
      const c = cs[cs.length - 1];
      return { ok, msg: ok ? `Ton cercle a pour centre ${nO} et pour rayon ${cm(r)}${useD ? ` (diamètre ${cm(2 * r)})` : ''}.` : `${useD ? `Le diamètre est ${cm(2 * r)}, donc le rayon vaut ${fmt(2 * r)} ÷ 2 = ${cm(r)}. ` : ''}On pique la pointe sèche en ${nO} et on écarte le compas de <b>${cm(r)}</b>. (Ton dernier cercle : rayon ${cm(round1(c.r))}.)` };
    },
  };
}

/** Figures de la fiche « Distance et cercle » */
function renderCercleFiche() {
  const box = (id) => document.querySelector(`[data-fig="${id}"]`);
  const set = (id, html) => { if (box(id)) box(id).innerHTML = html; };
  set('n-seg', notationFig('seg', 'A', 'B'));
  set('n-ray', notationFig('ray', 'A', 'B'));
  set('n-rayr', notationFig('rayr', 'A', 'B'));
  set('n-len', notationFig('len', 'A', 'B', '3,5 cm'));
  const A = { x: 1, y: 1 }, I = { x: 5, y: 1 }, B = { x: 9, y: 1 }, u = { x: 1, y: 0 };
  set('milieu', figure({ A, I, B }, [F2.seg(A, B), F2.end(A, u), F2.end(B, u), F2.ticks(A, I), F2.ticks(I, B)], { box: [0, 0, 10, 2], marks: { A: 'none', B: 'none', I: { dash: u } }, center: { x: 5, y: 3 } }));
  if (box('anim-med')) makePlayer(box('anim-med'), sceneMediatrice6(['A', 'B'], { x: 0, y: 0 }, { x: 6, y: 0 }, ['E', 'F']), { atEnd: true });
  const S = { O: { x: 0, y: 0 }, R: 2.4 };
  const at = (deg) => ({ x: 2.4 * Math.cos((deg * Math.PI) / 180), y: -2.4 * Math.sin((deg * Math.PI) / 180) });
  Object.assign(S, { A: at(180), B: at(130), C: at(-50), D: at(80), E: at(-20) });
  set('voc', figure({ O: S.O, A: S.A, B: S.B, C: S.C, D: S.D, E: S.E }, [F2.circle(S.O, 2.4, 'f-circ'), F2.seg(S.O, S.A, 'f-blue'), F2.seg(S.B, S.C, 'f-red'), F2.seg(S.D, S.E, 'f-orange'), F2.arcPts(S.O, 2.4, S.D, S.E, 'f-hlarc'),
    F2.text({ x: -1.25, y: 0.35 }, 'rayon', 'f-len f-blue-t'), F2.text({ x: -0.5, y: -1.05 }, 'diamètre', 'f-len f-red-t'), F2.text({ x: 0.9, y: -0.25 }, 'corde', 'f-len f-orange-t'), F2.text({ x: 3.15, y: -1.7 }, 'arc', 'f-len f-green-t')],
  { marks: { O: 'x', A: 'none', B: 'none', C: 'none', D: 'none', E: 'none' }, center: S.O, extra: [{ x: -2.8, y: -2.8 }, { x: 3.6, y: 2.8 }] }));
  set('cercle', figure({}, [F2.circle({ x: 0, y: 0 }, 2, 'f-circ f-thick')], { labels: false, extra: [{ x: -2.3, y: -2.3 }, { x: 2.3, y: 2.3 }], pad: 0 }));
  set('disque', figure({}, [F2.disk({ x: 0, y: 0 }, 2)], { labels: false, extra: [{ x: -2.3, y: -2.3 }, { x: 2.3, y: 2.3 }], pad: 0 }));
}
/* =========================================================
   CHAPITRE 4 — NOMBRES DÉCIMAUX (PARTIE 2)
   demi-droite graduée, comparer, ranger, intercaler, encadrer, arrondir
   ========================================================= */

/** Demi-droite graduée. Les valeurs sont des entiers en unités de 10^-k :
    graduation i ↔ (a + i·s) / 10^k. Une graduation est étiquetée si sa valeur est un multiple de s·every. */
function drawHalfLine({ a, s = 1, k = 0, n, every = 10, labelAll = false, points = [], clickable = false, small = false, origin = false }) {
  const W = 720, H = 124, m = 36, y = 60, x1 = W - m - 26;
  const sc = (x1 - m) / n, X = (i) => m + i * sc;
  const v = (i) => (a + i * s) / 10 ** k;
  const lab = (i) => labelAll || i === 0 || (a + i * s) % (s * every) === 0;
  let out = `<svg class="nl-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Demi-droite graduée">`;
  out += `<line x1="${X(0) - (origin ? 0 : 14)}" y1="${y}" x2="${W - m + 6}" y2="${y}" class="axis"/>`;
  out += `<path d="M${W - m + 12} ${y} l-11 -6.5 v13 z" class="arrow"/>`;
  for (let i = 0; i <= n; i++) {
    const x = X(i).toFixed(1), major = lab(i) && !labelAll ? true : (a + i * s) % (s * every) === 0;
    out += `<line x1="${x}" y1="${y - (major ? 15 : 9)}" x2="${x}" y2="${y + (major ? 15 : 9)}" class="tk${major ? ' major' : ''}"/>`;
    if (lab(i)) out += `<text x="${x}" y="${y + 42}" class="lbl${small ? ' sm' : ''}">${fmt(v(i))}</text>`;
    if (clickable) {
      out += `<circle cx="${x}" cy="${y}" r="10" class="mark" data-i="${i}"/>`;
      out += `<rect x="${(X(i) - sc / 2).toFixed(1)}" y="${y - 40}" width="${sc.toFixed(1)}" height="80" class="hit" data-i="${i}"/>`;
    }
  }
  if (origin) out += `<text x="${X(0)}" y="${y - 26}" class="pt-lbl muted-lbl">origine</text>`;
  points.forEach((p) => {
    const x = X(p.i).toFixed(1);
    out += `<path d="M${x - 7} ${y - 7} L${+x + 7} ${y + 7} M${x - 7} ${y + 7} L${+x + 7} ${y - 7}" class="pt-x"/><text x="${x}" y="${y - 22}" class="pt-lbl">${p.label}</text>`;
  });
  return out + '</svg>';
}
/** Surligne l'intervalle entre deux étiquettes et numérote ses parts (outil d'indice) */
function intervalOverlay(r, cfg, j0, j1) {
  const svg = r.querySelector('.nl-svg'); if (!svg) return;
  const W = 720, m = 36, y = 60, x1 = W - m - 26, sc = (x1 - m) / cfg.n, X = (i) => m + i * sc;
  let o = `<rect x="${X(j0)}" y="${y - 22}" width="${X(j1) - X(j0)}" height="44" class="u-zone"/>`;
  for (let q = 1; q <= j1 - j0; q++) o += `<text x="${X(j0 + q - 0.5)}" y="${y - 26}" class="u-num">${q}</text>`;
  svg.insertAdjacentHTML('beforeend', o);
}

const HL_CFG = {
  half: () => ({ k: 0, s: 1, every: 1, n: 7, a: rand(10, 60), half: true, stepTxt: '1' }),
  dix: () => ({ k: 1, s: 1, every: 10, n: 16, a: rand(1, 60) * 10 + rand(3, 7), stepTxt: '0,1' }),
  cent: () => ({ k: 2, s: 1, every: 10, n: 16, a: rand(10, 600) * 10 + rand(3, 7), stepTxt: '0,01' }),
  diz: () => ({ k: 0, s: 10, every: 10, n: 16, a: rand(1, 40) * 100 + rand(3, 7) * 10, stepTxt: '10' }),
};
const hlVal = (c, i) => (c.a + i * c.s) / 10 ** c.k;
const hlLab = (c, i) => i === 0 || (c.a + i * c.s) % (c.s * c.every) === 0;
const prevLab = (c, i) => { let j = Math.floor(i); while (j > 0 && !hlLab(c, j)) j--; return j; };
const nextLab = (c, i) => { let j = Math.ceil(i + 1e-9); while (j < c.n && !hlLab(c, j)) j++; return j; };
/** graduation non étiquetée, située ENTRE deux nombres écrits (jamais après le dernier) */
function pickTickHL(c) {
  const opts = [];
  for (let i = 1; i < c.n; i++) if (!hlLab(c, i) && hlLab(c, nextLab(c, i))) opts.push(i);
  return pick(opts);
}

/* ---------- 1. Lire une abscisse ---------- */
function genLireHL(hard = false) {
  // ★ : graduations de 0,01
  const type = hard ? 'cent' : pick(['half', 'dix', 'dix', 'cent', 'diz']);
  const c = HL_CFG[type]();
  const i = c.half ? rand(0, c.n - 1) + 0.5 : pickTickHL(c);
  const x = c.half ? hlVal(c, Math.floor(i)) + 0.5 : hlVal(c, i);
  const j0 = c.half ? Math.floor(i) : prevLab(c, i), j1 = c.half ? Math.ceil(i) : nextLab(c, i);
  const step = c.s / 10 ** c.k, P = pick(['A', 'B', 'M', 'E']);
  const ex = type === 'dix' ? 'Exemple : entre 7 et 8, il y a 10 graduations, donc chacune vaut 0,1. Le point situé 3 graduations après 7 a pour abscisse 7,3.'
    : type === 'cent' ? 'Exemple : entre 2,4 et 2,5, il y a 10 graduations, donc chacune vaut 0,01. Le point situé 6 graduations après 2,4 a pour abscisse 2,46.'
      : type === 'diz' ? 'Exemple : entre 300 et 400, il y a 10 graduations, donc chacune vaut 10. Le point situé 4 graduations après 300 a pour abscisse 340.'
        : 'Exemple (fiche) : B est situé au milieu entre 14 et 15, donc son abscisse est 14,5.';
  return {
    _forme: type,
    hints: [
      `Regarde deux nombres écrits sous la demi-droite. Combien de graduations y a-t-il entre eux ? Combien vaut alors <b>une</b> graduation ? Relis la Méthode 1 dans ${ficheLink('decimaux2')}.`,
      ex,
      { html: 'Outil : sur la demi-droite, l\'intervalle où se trouve le point est colorié et ses parts sont numérotées.', act: (r) => intervalOverlay(r, c, j0, j1) },
    ],
    remediate(r) {
      const v = val(r); if (!v || eq(v.value, x)) return null;
      const vj = hlVal(c, j0), d = i - j0;
      if (c.half && Number.isInteger(v.value)) return 'Le point n\'est pas sur une graduation : il est exactement <b>au milieu</b> entre deux nombres.';
      if (!c.half && step !== 1 && eq(v.value, vj + d)) return `Tu as compté chaque graduation comme 1 unité. Mais ici, entre ${fmt(vj)} et ${fmt(hlVal(c, j1))}, il y a ${j1 - j0} graduations : une graduation vaut ${c.stepTxt}.`;
      if (!c.half && (eq(v.value, vj + d * step * 10) || eq(v.value, vj + d * step / 10))) return `Vérifie la valeur d'<b>une</b> graduation : ici, elle vaut ${c.stepTxt}.`;
      if (!c.half && (eq(v.value, x + step) || eq(v.value, x - step))) return 'Tu es à une graduation près : recompte bien à partir du nombre écrit juste avant le point.';
      if (!c.half && eq(v.value, d * step)) return `La demi-droite ne commence pas à 0 : pars du nombre écrit ${fmt(vj)}.`;
      return null;
    },
    q: `<p>Quelle est l'abscisse du point <b>${P}</b> ?</p><div class="nl">${drawHalfLine({ ...c, points: [{ i, label: P }] })}</div><p class="big">${P}( ${inp('num', 'Abscisse')} )</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      const ok = eq(v.value, x); markInput(r, 0, ok);
      if (c.half) return { ok, msg: `${P} est au milieu entre ${fmt(hlVal(c, j0))} et ${fmt(hlVal(c, j1))}, donc ${P}(<b>${fmt(x)}</b>).` };
      return { ok, msg: `Entre ${fmt(hlVal(c, j0))} et ${fmt(hlVal(c, j1))}, il y a ${j1 - j0} graduations : chacune vaut ${c.stepTxt}. ${P} est à ${i - j0} graduation${i - j0 > 1 ? 's' : ''} après ${fmt(hlVal(c, j0))}, donc ${P}(<b>${fmt(x)}</b>).` };
    },
  };
}

/* ---------- 2. Placer un point ---------- */
function genPlacerHL(hard = false) {
  // ★ : le nombre est donné sous forme de fraction décimale (ou entier + fraction)
  const type = hard ? pick(['dix', 'cent']) : pick(['dix', 'dix', 'cent', 'diz']);
  const c = HL_CFG[type]();
  const i = pickTickHL(c), x = hlVal(c, i), units = c.a + i * c.s;
  let disp = fmt(x);
  const r = hard ? (type === 'dix' ? pick([0.1, 0.4]) : 0.1) : Math.random();
  if (type === 'dix' && r < 0.3) disp = `${fmt(Math.floor(x))} + ${F(units % 10, 10)}`;
  else if (type === 'dix' && r < 0.55) disp = F(units, 10);
  else if (type === 'cent' && r < 0.35) disp = F(units, 100);
  const P = pick(['D', 'E', 'K', 'R']);
  const j0 = prevLab(c, i), j1 = nextLab(c, i);
  const isFr = disp !== fmt(x);
  return {
    _forme: type + (isFr ? '-fraction' : ''),
    hints: [
      `${isFr ? `Écris d'abord ${disp} en écriture décimale. ` : ''}Puis cherche les deux nombres écrits qui l'entourent : combien vaut une graduation ?`,
      type === 'diz' ? 'Exemple : pour placer 360 entre 300 et 400 (10 graduations de 10), on compte 6 graduations après 300.' : `Exemple (fiche) : B(41 + ${F(9, 10)}) : 41 + ${F(9, 10)} = 41,9 ; C(${F(433, 10)}) : ${F(433, 10)} = 43,3.`,
      { html: 'Outil : l\'intervalle utile est colorié sur la demi-droite et ses parts sont numérotées.', act: (r2) => intervalOverlay(r2, c, j0, j1) },
    ],
    remediate(r2) {
      const nl = r2.querySelector('.nl'); if (nl.dataset.sel === undefined) return null;
      const sel = Number(nl.dataset.sel); if (sel === i) return null;
      if (Math.abs(sel - i) === 1) return 'Tu es à une graduation près : recompte à partir du nombre écrit le plus proche.';
      return `Une graduation vaut ${c.stepTxt}. ${fmt(x)} est entre ${fmt(hlVal(c, j0))} et ${fmt(hlVal(c, j1))}.`;
    },
    q: `<p>Place le point <b>${P}(${disp})</b> : clique sur la bonne graduation.</p><div class="nl">${drawHalfLine({ ...c, clickable: true })}</div>`,
    mount(r2) {
      const nl = r2.querySelector('.nl');
      nl.querySelectorAll('.hit').forEach((h) => h.addEventListener('click', () => {
        nl.dataset.sel = h.dataset.i;
        nl.querySelectorAll('.mark').forEach((m) => m.classList.toggle('on', m.dataset.i === h.dataset.i));
      }));
    },
    check(r2) {
      const nl = r2.querySelector('.nl');
      if (nl.dataset.sel === undefined) return null;
      const ok = Number(nl.dataset.sel) === i;
      nl.querySelector(`.mark[data-i="${i}"]`)?.classList.add('good');
      return { ok, msg: `${isFr ? `${disp} = ${fmt(x)}. ` : ''}Une graduation vaut ${c.stepTxt} : ${P} est à ${i - j0} graduation${i - j0 > 1 ? 's' : ''} après ${fmt(hlVal(c, j0))}${ok ? '.' : ' (point vert).'}` };
    },
  };
}

/* ---------- Outils de comparaison ---------- */
/** nombre décimal {I, d} (d : chaîne des décimales) */
const D = (I, d = '') => ({ I, d, v: Number(`${I}.${d || 0}`), s: groupInt(String(I)) + (d ? ',' + d : '') });
/** comparaison « naïve » : parties décimales comparées comme des entiers (erreur classique) */
function naiveCmp(x, y) {
  if (x.I !== y.I) return x.I < y.I ? -1 : 1;
  const a = Number(x.d || 0), b = Number(y.d || 0);
  return a === b ? 0 : a < b ? -1 : 1;
}
const realCmp = (x, y) => (eq(x.v, y.v) ? 0 : x.v < y.v ? -1 : 1);
const SIGN = { '-1': '<', 0: '=', 1: '>' };
const padZeros = (list) => { const L = Math.max(...list.map((x) => (x.d || '').length)); return list.map((x) => groupInt(String(x.I)) + (L ? ',' + (x.d || '').padEnd(L, '0') : '')); };
const nz = () => String(rand(1, 9));

/* ---------- 3. Comparer ---------- */
function genComparer(hard = false) {
  // ★ : seulement des cas « piège » (nombres de décimales différents, zéro après la virgule)
  const t = hard ? pick(['long', 'zero', 'eqz']) : pick(['long', 'long', 'zero', 'eqz', 'int', 'same']);
  const I = rand(1, 60);
  let x, y;
  if (t === 'long') { const a = rand(2, 9); let b; do { b = rand(10, a * 10 - 1); } while (b % 10 === 0 || b <= a); x = D(I, String(b).padStart(2, '0')); y = D(I, String(a)); }
  else if (t === 'zero') { const a = nz(); x = D(I, '0' + a); y = D(I, a); }
  else if (t === 'eqz') { const a = nz(); x = D(I, a); y = D(I, a + '0'.repeat(rand(1, 2))); }
  else if (t === 'int') { x = D(I, nz() + nz() + nz()); y = D(I + 1, nz()); }
  else { const a = rand(11, 98); let b; do { b = rand(11, 98); } while (b === a); x = D(I, String(a)); y = D(I, String(b)); }
  if (Math.random() < 0.5) [x, y] = [y, x];
  const c = realCmp(x, y), nv = naiveCmp(x, y);
  const opts = ['<', '=', '>'], correct = c + 1;
  const [px, py] = padZeros([x, y]);
  const expl = x.I !== y.I ? `Les parties entières sont différentes : ${x.I} ${SIGN[x.I < y.I ? -1 : 1]} ${y.I}, donc <b>${x.s} ${SIGN[c]} ${y.s}</b>.`
    : `Les parties entières sont égales (${x.I}). On écrit les deux nombres avec autant de chiffres après la virgule : ${px} et ${py}. Donc <b>${x.s} ${SIGN[c]} ${y.s}</b>.`;
  const cmpQ = withRemed(withHints(mcq(`<p>Complète avec &lt;, &gt; ou =.</p><p class="big">${x.s} … ${y.s}</p>`, opts, correct, expl, { keepOrder: true, cls: 'signs' }),
    [`Compare d'abord les parties entières. Si elles sont égales, que faut-il faire ? Relis la Méthode 3 dans ${ficheLink('decimaux2')}.`,
      'Exemple (fiche) : 14,52 et 14,6. Parties entières égales. On ajoute un zéro inutile : 14,6 = 14,60. Comme 52 &lt; 60, 14,52 &lt; 14,6.',
      `Outil — les deux nombres avec le même nombre de décimales :<p class="big">${px} … ${py}</p>`]),
  (i) => {
    const ch = i - 1;
    if (ch === nv && nv !== c) {
      if (t === 'eqz') return `${x.s} et ${y.s} : un zéro à la fin de la partie décimale est un zéro <b>inutile</b>. Ces deux nombres sont-ils différents ?`;
      if (t === 'zero') return `Attention : ${x.s} et ${y.s} n'ont pas le même chiffre des dixièmes ! Écris-les avec autant de décimales pour comparer.`;
      return 'Tu as comparé les parties décimales comme des nombres entiers. Mais un nombre avec plus de chiffres n\'est pas forcément plus grand : ajoute des zéros inutiles pour avoir autant de décimales.';
    }
    if (ch === -c && c !== 0) return 'Attention au sens du signe : la pointe est du côté du plus <b>petit</b> nombre (&lt; se lit « est inférieur à »).';
    return 'Compare d\'abord les parties entières, puis les chiffres des dixièmes, des centièmes…';
  });
  cmpQ._forme = t;
  return cmpQ;
}

/* ---------- 4. Ranger ---------- */
function genRanger(hard = false) {
  const I = rand(2, 40);
  const pool = [D(I, nz()), D(I, nz() + nz()), D(I, '0' + nz()), D(I + 1, ''), D(I, nz() + nz() + nz()), D(I - 1, nz() + nz())];
  let list;
  for (let t = 0; t < 50; t++) {
    list = shuffle([...pool]).slice(0, hard ? 6 : rand(4, 5)); // ★ : les 6 nombres
    const vs = list.map((x) => x.v);
    if (new Set(vs.map((v) => v.toFixed(6))).size === vs.length && list.filter((x) => x.I === I).length >= 3) break;
  }
  const up = Math.random() < 0.5;
  const sorted = [...list.keys()].sort((p, q) => (up ? 1 : -1) * (list[p].v - list[q].v));
  const naive = [...list.keys()].sort((p, q) => (up ? 1 : -1) * naiveCmp(list[p], list[q]) || 0);
  const rev = [...sorted].reverse();
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const sym = up ? '&lt;' : '&gt;';
  const res = sorted.map((i) => list[i].s).join(` ${sym} `);
  return {
    hints: [
      `${up ? 'Croissant : du plus petit au plus grand' : 'Décroissant : du plus grand au plus petit'}. Commence par comparer les parties entières. Relis la Méthode 4 dans ${ficheLink('decimaux2')}.`,
      up ? 'Exemple (fiche) : 6 ; 5,42 ; 5,7 ; 4,8 → 4,8 &lt; 5,42 &lt; 5,7 &lt; 6.' : 'Exemple (fiche) : 12,4 ; 11,8 ; 13 ; 11,75 → 13 &gt; 12,4 &gt; 11,8 &gt; 11,75.',
      `Outil — les mêmes nombres, avec autant de décimales :<p class="big">${padZeros(list).join(' ; ')}</p>`,
    ],
    remediate(r) {
      const o = orderPicker(r); if (o.length < list.length || same(o, sorted)) return null;
      if (same(o, rev)) return `Ton rangement est à l'envers : ${up ? '« croissant », c\'est du plus <b>petit</b> au plus grand' : '« décroissant », c\'est du plus <b>grand</b> au plus petit'}.`;
      if (same(o, naive)) return 'Tu as comparé les parties décimales comme des nombres entiers. Ajoute des zéros inutiles pour que tous les nombres aient autant de décimales.';
      return null;
    },
    q: `<p>Range ces nombres dans l'ordre <b>${up ? 'croissant' : 'décroissant'}</b> : clique-les dans l'ordre.</p>
      <div class="ord">${list.map((x, i) => `<button type="button" class="ordbtn" data-i="${i}" data-txt="${x.s}"><span class="rk"></span>${x.s}</button>`).join('')}</div>
      <p class="ord-out big"></p><button type="button" class="mini ord-reset">Effacer mon rangement</button>`,
    mount(r) { r.dataset.sym = up ? '<' : '>'; r.dataset.order = ''; mountOrder(r); },
    check(r) {
      const o = orderPicker(r); if (o.length < list.length) return null;
      const ok = same(o, sorted);
      return { ok, msg: `Ordre ${up ? 'croissant' : 'décroissant'} : <b>${res}</b>.` };
    },
  };
}

/* ---------- 5. Intercaler ---------- */
function genIntercaler(hard = false) {
  const t = hard ? pick(['cent', 'mixed', 'border']) : pick(['cent', 'dix', 'int', 'mixed', 'border']);
  const I = rand(1, 40);
  let a, b;
  if (t === 'cent') { const n = rand(10, 98); a = D(I, String(n)); b = D(I, String(n + 1)); if (n % 10 === 9) b = D(I, String(n + 1)); }
  else if (t === 'dix') { const n = rand(1, 8); a = D(I, String(n)); b = D(I, String(n + 1)); }
  else if (t === 'int') { a = D(I); b = D(I + 1); }
  else if (t === 'mixed') { const n = nz(); a = D(I, n); b = D(I, n + '1'); }
  else { a = D(I, '99'); b = D(I + 1); }
  if (b.d && /0$/.test(b.d)) b = D(b.I, b.d.replace(/0+$/, ''));
  const [pa, pb] = padZeros([a, b]);
  return {
    _forme: t,
    hints: [
      `Y a-t-il vraiment un nombre entre ${a.s} et ${b.s} ? Relis la Méthode 5 dans ${ficheLink('decimaux2')}.`,
      'Exemple (fiche) : entre 7,83 et 7,84, on écrit 7,830 et 7,840. On peut choisir 7,835 : 7,83 &lt; 7,835 &lt; 7,84.',
      `Outil — ajoute un zéro inutile à chaque nombre : ${pa}0 et ${pb}0. Quels nombres sont entre les deux ?`,
    ],
    remediate(r) {
      const v = val(r); if (!v || (v.value > a.v + 1e-9 && v.value < b.v - 1e-9)) return null;
      if (eq(v.value, a.v) || eq(v.value, b.v)) return `Ton nombre est égal à l'un des deux. Il doit être <b>strictement</b> entre ${a.s} et ${b.s}.`;
      return `Ton nombre n'est pas entre ${a.s} et ${b.s}. Compare-le à chacun des deux. Astuce : ajoute des zéros inutiles (${pa}0 et ${pb}0).`;
    },
    q: `<p>Écris un nombre décimal compris <b>entre</b> ${a.s} et ${b.s}.</p><p class="big">${a.s} &lt; ${inp('num', 'Nombre intercalé')} &lt; ${b.s}</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      if (v.isFrac) return { retry: true, msg: 'Écris un nombre décimal, avec une virgule.' };
      const ok = v.value > a.v + 1e-9 && v.value < b.v - 1e-9; markInput(r, 0, ok);
      const ex = fmt(Math.round(((a.v + b.v) / 2) * 1e6) / 1e6);
      return { ok, msg: `${ok ? `${a.s} &lt; ${fmt(v.value)} &lt; ${b.s} : c'est juste ! ` : ''}On peut écrire ${pa}0 et ${pb}0 : par exemple <b>${a.s} &lt; ${ex} &lt; ${b.s}</b>. Il existe une infinité de réponses.` };
    },
  };
}

/* ---------- 6. Encadrer ---------- */
function genEncadrer(hard = false) {
  // ★ : encadrement au dixième d'un nombre dont le chiffre des dixièmes est 9 (4,96 → 4,9 < 4,96 < 5)
  const unit = hard ? false : Math.random() < 0.5;
  let m, x, lo, hi, k;
  if (unit) { k = pick([1, 2]); do { m = rand(10, 999) * (k === 1 ? 1 : 1) + rand(0, 9); } while (m % 10 ** k === 0); x = m / 10 ** k; lo = Math.floor(x); hi = lo + 1; }
  else { k = 2; do { m = rand(100, 9999); } while (m % 10 === 0 || (hard && Math.floor(m / 10) % 10 !== 9)); x = m / 100; lo = Math.floor(m / 10) / 10; hi = round1(lo + 0.1); }
  const prec = unit ? 'deux nombres entiers consécutifs' : 'deux nombres qui ont un seul chiffre après la virgule (au dixième)';
  return {
    hints: [
      unit ? `Quelle est la partie entière de ${fmt(x)} ? Quel est l'entier suivant ? Relis la Méthode 6 dans ${ficheLink('decimaux2')}.` : `Garde la partie entière et le chiffre des dixièmes de ${fmt(x)}. Quel est le dixième suivant ? Relis la Méthode 6 dans ${ficheLink('decimaux2')}.`,
      unit ? 'Exemple (fiche) : 56 &lt; 56,7 &lt; 57 (encadrement à l\'unité).' : 'Exemple (fiche) : 56,7 &lt; 56,73 &lt; 56,8 (encadrement au dixième).',
      unit ? '« Consécutifs » veut dire « qui se suivent » : par exemple 56 et 57.' : 'Au dixième, les deux nombres se suivent de 0,1 en 0,1 : par exemple 56,7 et 56,8.',
    ],
    remediate(r) {
      const a = val(r, 0), b = val(r, 1); if (!a || !b) return null;
      if (eq(a.value, lo) && eq(b.value, hi)) return null;
      if (eq(a.value, hi) && eq(b.value, lo)) return 'Le plus petit nombre se met à gauche : « … &lt; nombre &lt; … ».';
      if (!unit && eq(a.value, Math.floor(x)) && eq(b.value, Math.floor(x) + 1)) return 'C\'est un encadrement à l\'unité. On demande un encadrement <b>au dixième</b> : un chiffre après la virgule.';
      if (a.value < x && b.value > x) return `Tes nombres encadrent bien ${fmt(x)}, mais ils ne se suivent pas : il faut ${prec}.`;
      return `Vérifie : ton premier nombre doit être plus petit que ${fmt(x)}, et le second plus grand.`;
    },
    q: `<p>Encadre <b>${fmt(x)}</b> par ${prec}.</p><p class="big">${inp('num', 'Borne inférieure')} &lt; ${fmt(x)} &lt; ${inp('num', 'Borne supérieure')}</p>`,
    check(r) {
      const a = val(r, 0), b = val(r, 1); if (!a || !b) return null;
      const ok1 = eq(a.value, lo), ok2 = eq(b.value, hi);
      markInput(r, 0, ok1); markInput(r, 1, ok2);
      return { ok: ok1 && ok2, msg: `<b>${fmt(lo)} &lt; ${fmt(x)} &lt; ${fmt(hi)}</b> : ce sont ${unit ? 'deux entiers consécutifs' : 'deux dixièmes consécutifs'}.` };
    },
  };
}

/* ---------- 7. Arrondir ---------- */
const PREC = ['à l\'unité', 'au dixième', 'au centième'];
const PRECR = ['unités', 'dixièmes', 'centièmes'];
/** affichage « règle du chiffre suivant » : chiffre du rang encadré, chiffre suivant coloré */
function arrDemo(m, k, p) {
  const s = decStr(m, k, false), comma = s.indexOf(',');
  const idxRank = p === 0 ? comma - 1 : comma + p, idxNext = idxRank === comma - 1 ? comma + 1 : idxRank + 1;
  return `<span class="arr">${[...s].map((ch, i) => (i === idxRank ? `<b class="arr-rk">${ch}</b>` : i === idxNext ? `<b class="arr-nx">${ch}</b>` : ch)).join('')}</span>`;
}
function genArrondir(hard = false) {
  const k = pick([2, 3, 3]), p = rand(0, k - 1);
  // ★ : la retenue se propage (chiffre du rang = 9 et chiffre suivant ≥ 5 : 3,96 → 4,0)
  const carry = (mm) => Math.floor(mm / 10 ** (k - p)) % 10 === 9 && Math.floor(mm / 10 ** (k - p - 1)) % 10 >= 5;
  let m, t = 0; do { m = rand(10 ** (k + 0), 10 ** (k + 2) * 9); t++; } while (m % 10 === 0 || (hard && !carry(m) && t < 2000));
  const x = m / 10 ** k;
  const q = Math.floor(m / 10 ** (k - p)), next = Math.floor(m / 10 ** (k - p - 1)) % 10;
  const res = (q + (next >= 5 ? 1 : 0)) / 10 ** p, trunc = q / 10 ** p, up = (q + 1) / 10 ** p;
  const roundAt = (pp) => { const qq = Math.floor(m / 10 ** (k - pp)), nn = Math.floor(m / 10 ** (k - pp - 1)) % 10; return (qq + (nn >= 5 ? 1 : 0)) / 10 ** pp; };
  const nxRank = p === 0 ? 'dixièmes' : p === 1 ? 'centièmes' : 'millièmes';
  return {
    hints: [
      `Repère le chiffre des ${PRECR[p]}, puis regarde le chiffre juste après (celui des ${nxRank}). Relis « La règle du chiffre suivant » dans ${ficheLink('decimaux2')}.`,
      'Exemple (fiche) : arrondi au centième de 12,848. On regarde le chiffre des millièmes : 8, c\'est 5 ou plus, donc on ajoute 1 au chiffre des centièmes : 12,85.',
      `Outil — le chiffre du rang est encadré, le chiffre suivant est en orange : ${arrDemo(m, k, p)}<br>0, 1, 2, 3, 4 → le chiffre du rang ne change pas ; 5, 6, 7, 8, 9 → on lui ajoute 1.`,
    ],
    remediate(r) {
      const v = val(r); if (!v || eq(v.value, res)) return null;
      if (next >= 5 && eq(v.value, trunc)) return `Tu as simplement coupé le nombre. Mais le chiffre suivant est ${next} : c'est 5 ou plus, donc il faut <b>ajouter 1</b> au chiffre des ${PRECR[p]}.`;
      if (next < 5 && eq(v.value, up)) return `Le chiffre suivant est ${next} : c'est moins que 5, donc le chiffre des ${PRECR[p]} <b>ne change pas</b>.`;
      if ([0, 1, 2].some((pp) => pp !== p && pp < k && eq(v.value, roundAt(pp)))) return `Tu as arrondi au mauvais rang. On demande l'arrondi <b>${PREC[p]}</b>.`;
      return null;
    },
    q: `<p>Donne l'arrondi <b>${PREC[p]}</b> de <b>${fmt(x)}</b>.</p><p class="big">${inp('num', 'Arrondi')}</p>`,
    check(r) {
      const v = val(r); if (!v) return null;
      const ok = eq(v.value, res); markInput(r, 0, ok);
      return { ok, msg: `${arrDemo(m, k, p)} : le chiffre suivant est ${next}, ${next >= 5 ? 'donc on ajoute 1' : 'donc le chiffre ne change pas'}. L'arrondi ${PREC[p]} de ${fmt(x)} est <b>${fmt(res)}</b> (${fmt(trunc)} &lt; ${fmt(x)} &lt; ${fmt(up)}, et ${fmt(res)} est le plus proche).` };
    },
  };
}

/** Figures de la fiche */
function renderDec2Fiche() {
  const box = (id) => document.getElementById(id);
  const set = (id, html) => { if (box(id)) box(id).innerHTML = html; };
  set('hl-intro', drawHalfLine({ a: 0, s: 1, k: 0, n: 7, every: 1, origin: true, points: [{ i: 4, label: 'A' }] }));
  set('hl-pas', drawHalfLine({ a: 70, s: 1, k: 1, n: 13, every: 10 }));
  if (box('hl-pas')) intervalOverlay(box('hl-pas'), { n: 13 }, 0, 10);
  set('hl-lire', drawHalfLine({ a: 70, s: 1, k: 1, n: 20, every: 10, points: [{ i: 3, label: 'A' }, { i: 16, label: 'B' }] }));
  set('hl-unite', drawHalfLine({ a: 12, s: 1, k: 0, n: 5, every: 1, points: [{ i: 2.5, label: 'C' }] }));
  set('hl-cent', drawHalfLine({ a: 230, s: 1, k: 2, n: 13, every: 10, points: [{ i: 4, label: 'D' }] }));
  set('hl-enc1', drawHalfLine({ a: 51, s: 1, k: 0, n: 10, every: 1, points: [{ i: 5.7, label: '56,7' }] }));
  set('hl-enc2', drawHalfLine({ a: 561, s: 1, k: 1, n: 10, every: 10, labelAll: true, small: true, points: [{ i: 6.3, label: '56,73' }] }));
  document.querySelectorAll('[data-arr]').forEach((el) => { const [m, k, p] = el.dataset.arr.split(',').map(Number); el.innerHTML = arrDemo(m, k, p); });
}
/* =========================================================
   LECTURE À VOIX HAUTE
   ========================================================= */
const CAN_SPEAK = false; // lecture à voix haute (🔊 Écouter) désactivée
const FRAC_NAMES = { 2: ['demi', 'demis'], 3: ['tiers', 'tiers'], 4: ['quart', 'quarts'], 10: ['dixième', 'dixièmes'], 100: ['centième', 'centièmes'], 1000: ['millième', 'millièmes'] };
function fracWords(a, b) {
  const A = a.replace(/\s/g, ''), B = b.replace(/\s/g, '');
  if (/^\d+$/.test(A) && /^\d+$/.test(B)) {
    const N = Number(A), Dn = Number(B);
    if (FRAC_NAMES[Dn]) return `${N === 1 ? 'un' : N} ${FRAC_NAMES[Dn][N > 1 ? 1 : 0]}`;
    return `${N} sur ${Dn}`;
  }
  return `${a} sur ${b}`;
}
function mathWords(s) {
  s = s
    .replace(/\[([A-Z])([A-Z])\)/g, ' la demi-droite d\'origine $1 passant par $2 ')
    .replace(/\[([A-Z])([A-Z])\]/g, ' le segment $1 $2 ')
    .replace(/\(d([′']?)(₁|₂|1|2)?\)/g, (m, p, k) => ` la droite d${k ? ' ' + ({ '₁': 1, '₂': 2 }[k] || k) : ''}${p ? ' prime' : ''} `)
    .replace(/\(h\)/g, ' la droite h ')
    .replace(/\(([A-Z])([A-Z])\)/g, ' la droite $1 $2 ')
    .replace(/\b([A-Z])\(\s*([\d,\s]+)\s*\)/g, ' $1 d\'abscisse $2 ')
    .replace(/\b([A-Z])([A-Z])\b/g, '$1 $2')
    .replace(/(\d)[\s  ](?=\d{3}(?!\d))/g, '$1')
    .replace(/(\d)[\s  ](?=\d{3}(?!\d))/g, '$1')
    .replace(/(\d)\s*cm\b/g, '$1 centimètres')
    .replace(/°/g, ' degrés')
    .replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ')
    .replace(/∉/g, ' n\'appartient pas à ').replace(/∈/g, ' appartient à ')
    .replace(/\/\//g, ' est parallèle à ').replace(/⊥/g, ' est perpendiculaire à ')
    .replace(/(\d)\s*\/\s*(\d)/g, '$1 sur $2');
  return s
    .replace(/[()]/g, ' ')
    .replace(/−/g, ' moins ').replace(/\+/g, ' plus ').replace(/=/g, ' égale ')
    .replace(/</g, ' est inférieur à ').replace(/>/g, ' est supérieur à ')
    .replace(/[✔✘←→✨💡🎬🔊▶⏮◀⏸↶✕✋📏◯⟷↗∥●…]/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim();
}
function speechText(node) {
  const c = node.cloneNode(true);
  c.querySelectorAll('svg, .ex-bar, .geo-tools, .geo-names, .geo-status, .geo-wrap, .pl-bar, button:not(.ordbtn):not(.zbtn), .ex-actions, .table-wrap').forEach((e) => e.remove());
  c.querySelectorAll('.frac').forEach((f) => { const [a, b] = f.children; f.replaceWith(` ${fracWords(a.textContent.trim(), b.textContent.trim())} `); });
  c.querySelectorAll('u.ul').forEach((u) => u.replaceWith(` ${u.textContent}, le chiffre souligné, `));
  c.querySelectorAll('input.ans').forEach((i) => i.replaceWith(' combien ? '));
  c.querySelectorAll('input').forEach((i) => i.remove());
  c.querySelectorAll('.choice').forEach((ch, i) => { ch.prepend(` Réponse ${i + 1} : `); ch.append('. '); });
  c.querySelectorAll('p, li, h1, h2, h3, .statement, .rule, .example, .tip, .warnbox, .hint, td, th, .memo > div').forEach((e) => e.append('. '));
  c.querySelectorAll('br').forEach((e) => e.replaceWith('. '));
  return mathWords(c.textContent.replace(/\.\s*\./g, '.'));
}
let speakingBtn = null;
function stopSpeaking() {
  if (!CAN_SPEAK) return;
  window.speechSynthesis.cancel();
  if (speakingBtn) { speakingBtn.classList.remove('on'); speakingBtn = null; }
}
function speak(text, btn) {
  if (!CAN_SPEAK) return;
  const wasSame = speakingBtn === btn;
  stopSpeaking();
  if (wasSame) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR'; u.rate = 0.92;
  const v = window.speechSynthesis.getVoices().find((x) => x.lang && x.lang.toLowerCase().startsWith('fr'));
  if (v) u.voice = v;
  u.onend = u.onerror = () => { if (speakingBtn === btn) { btn.classList.remove('on'); speakingBtn = null; } };
  speakingBtn = btn; btn.classList.add('on');
  window.speechSynthesis.speak(u);
}

/* =========================================================
   Registre des exercices
   ========================================================= */
const GENS = {
  // Chapitre 1 — Droites
  'd-codage': { ch: 'droites', f: genCodage, label: 'Coder un point' },
  'd-appartient': { ch: 'droites', f: genAppartient, label: 'Appartenance et alignement', hard: true },
  'd-noms': { ch: 'droites', f: genNoms, label: 'Nommer une droite' },
  'd-position': { ch: 'droites', f: genPosition, label: 'Position de deux droites', hard: true },
  'd-prop': { ch: 'droites', f: genPropPar, label: 'Deux perpendiculaires à une même droite', hard: true },
  'd-perp': { ch: 'droites', f: genTracePerp, label: 'Tracer une perpendiculaire', slow: true },
  'd-par': { ch: 'droites', f: genTracePar, label: 'Tracer une parallèle', slow: true },
  // Chapitre 2 — Nombres décimaux (partie 1)
  'n-rang': { ch: 'decimaux1', f: genRang, label: 'Rang d\'un chiffre', hard: true },
  'n-combien': { ch: 'decimaux1', f: genCombien, label: 'Nombre de dizaines, de dixièmes…', hard: true },
  'n-tranches': { ch: 'decimaux1', f: genTranches, label: 'Tranches de trois chiffres', hard: true },
  'n-decomp': { ch: 'decimaux1', f: genDecomp, label: 'Décomposer un nombre', hard: true },
  'n-zeros': { ch: 'decimaux1', f: genZeros, label: 'Zéros inutiles', hard: true },
  'n-fracdec': { ch: 'decimaux1', f: genFracDec, label: 'Fractions décimales' },
  'n-lettres': { ch: 'decimaux1', f: genLettres, label: 'Des lettres aux chiffres', hard: true },
  'n-formes': { ch: 'decimaux1', f: genFormes, label: 'Différentes écritures', hard: true },
  // Chapitre 3 — Distance et cercle
  'c-notation': { ch: 'cercle', f: genNotation, label: 'Segment, demi-droite, droite' },
  'c-ecrire': { ch: 'cercle', f: genEcrire, label: 'Bien écrire les notations' },
  'c-milieu': { ch: 'cercle', f: genMilieu, label: 'Milieu d\'un segment', hard: true },
  'c-tracer': { ch: 'cercle', f: genTracer, label: 'Tracer une demi-droite, un milieu', slow: true },
  'c-med-prop': { ch: 'cercle', f: genMedProp, label: 'Propriété de la médiatrice', hard: true },
  'c-med-trace': { ch: 'cercle', f: genMedTrace, label: 'Tracer une médiatrice', slow: true },
  'c-voc': { ch: 'cercle', f: genVocCercle, label: 'Vocabulaire du cercle', hard: true },
  'c-rd': { ch: 'cercle', f: genRayonDiam, label: 'Rayon et diamètre', hard: true },
  'c-disque': { ch: 'cercle', f: genDisque, label: 'Cercle et disque' },
  'c-trace-cercle': { ch: 'cercle', f: genTraceCercle, label: 'Tracer un cercle', slow: true },
  // Chapitre 4 — Nombres décimaux (partie 2)
  'e-lire': { ch: 'decimaux2', f: genLireHL, label: 'Lire une abscisse', hard: true },
  'e-placer': { ch: 'decimaux2', f: genPlacerHL, label: 'Placer un point', hard: true },
  'e-comparer': { ch: 'decimaux2', f: genComparer, label: 'Comparer deux nombres', hard: true },
  'e-ranger': { ch: 'decimaux2', f: genRanger, label: 'Ranger des nombres', hard: true },
  'e-intercaler': { ch: 'decimaux2', f: genIntercaler, label: 'Intercaler un nombre', hard: true },
  'e-encadrer': { ch: 'decimaux2', f: genEncadrer, label: 'Encadrer un nombre', hard: true },
  'e-arrondir': { ch: 'decimaux2', f: genArrondir, label: 'Arrondir un nombre', hard: true },
};

const CHAPTERS = [
  { id: 'droites', num: 1, title: 'Droites', symbol: '⊥', desc: 'Codage des points, appartenance, droites parallèles et perpendiculaires, tracés à l\'équerre.' },
  { id: 'decimaux1', num: 2, title: 'Nombres décimaux (partie 1)', symbol: '0,1', desc: 'Rangs des chiffres, décomposition, zéros inutiles, fractions décimales.' },
  { id: 'cercle', num: 3, title: 'Distance et cercle', symbol: '◯', desc: 'Segment, demi-droite, milieu, médiatrice, vocabulaire du cercle.' },
  { id: 'decimaux2', num: 4, title: 'Nombres décimaux (partie 2)', symbol: '≈', desc: 'Demi-droite graduée, comparer, ranger, intercaler, encadrer, arrondir.' },
];

/* =========================================================
   Progression et points faibles (enregistrés dans le navigateur)
   ========================================================= */
const STORE = 'revisions6e-v1';
let stats = {};
try { stats = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { stats = {}; }
function persist() { try { localStorage.setItem(STORE, JSON.stringify(stats)); } catch (e) { /* stockage indisponible */ } }
function saveStat(key, good, helped) {
  const s = stats[key] || (stats[key] = { ok: 0, total: 0, hint: 0 });
  s.total++; s.last = Date.now();
  if (good) { s.ok++; if (helped) s.hint = (s.hint || 0) + 1; }
  persist();
}
const NEED = 2;
function updateWeak(key, good, helped) {
  const w = stats._weak || (stats._weak = {});
  (stats._wt || (stats._wt = {}))[key] = Date.now();   // heure : sert à fusionner « Mes erreurs » entre appareils (suivi.js)
  let out = null;
  if (!good) { out = key in w ? 'still' : 'added'; w[key] = 0; }
  else if (key in w) {
    if (helped) out = 'helped';
    else { w[key]++; if (w[key] >= NEED) { delete w[key]; out = 'fixed'; } else out = 'progress'; }
  }
  persist();
  return out;
}
const weakKeys = (ch) => Object.keys(stats._weak || {}).filter((k) => GENS[k] && GENS[k].ch === ch);
function weakListHTML(ch) {
  const ks = weakKeys(ch);
  if (!ks.length) return '';
  return `<ul class="weak-list">${ks.map((k) => `<li>${GENS[k].label}${stats._weak[k] ? ` <span class="small muted">(${stats._weak[k]}/${NEED})</span>` : ''}</li>`).join('')}</ul>`;
}
function refreshWeakBadge(ch) {
  const a = document.querySelector(`#nav a[href="#/${ch}/erreurs"]`);
  const n = weakKeys(ch).length;
  if (a) a.innerHTML = 'Mes erreurs' + (n ? ` <span class="count">${n}</span>` : '');
  const sum = document.querySelector(`.page[data-ch="${ch}"][data-p="erreurs"] .weak-summary`);
  if (sum) sum.innerHTML = n ? `<p><b>Tes points faibles :</b></p>${weakListHTML(ch)}` : '';
}
const weakNote = {
  added: (l) => `<p class="weak-note">📌 « ${l} » est ajouté à <b>Mes erreurs</b> pour le retravailler.</p>`,
  still: (l) => `<p class="weak-note">📌 « ${l} » reste dans <b>Mes erreurs</b>.</p>`,
  helped: () => '<p class="weak-note">Réussi avec de l\'aide : réessaie sans indice pour corriger ce point faible.</p>',
  progress: () => `<p class="weak-note">Encore ${NEED - 1} réussite sans indice pour corriger ce point faible.</p>`,
  fixed: (l) => `<p class="weak-note fixed">✨ Point faible corrigé : « ${l} » sort de <b>Mes erreurs</b> !</p>`,
};

/* =========================================================
   Moteur d'exercice
   opts : key, limit (nombre de questions), exam (contrôle blanc : sans aide),
          devoir (série donnée par le professeur), makeGen, ch
   ========================================================= */
function makeExercise(root, gen, opts = {}) {
  const limit = opts.limit || 0, noHelp = !!opts.exam;
  let cur = null, answered = false, count = 0, good = 0, history = [], used = 0, animSeen = false, tries = 0, helpedCount = 0;
  let t0 = 0, rep1 = null, remed = null;   // pour le suivi : début de la question, 1re réponse et erreur classique reconnue
  if (opts.makeGen) gen = opts.makeGen();
  const src = opts.src || (opts.exam ? 'blanc' : opts.weakCh ? 'remed' : 'exo');
  function suivi(k, ok, rep, msg) {
    if (!window.Suivi || !Suivi.connecte()) return;
    try {
      Suivi.log({ src, ch: (GENS[k] && GENS[k].ch) || opts.ch || null, comp: k || null, ok, essai: tries + 1, aide: used + (animSeen ? 1 : 0),
        ms: t0 ? Date.now() - t0 : null, rep: rep1 || rep, att: ok ? null : Suivi.texte(msg), err: remed,
        extra: { q: (Suivi.texte(cur && cur.q) || '').slice(0, 300), rep2: rep1 ? rep : undefined, hard: cur && cur.hard ? 1 : undefined } });
    } catch (e) { /* le suivi ne doit jamais gêner l'exercice */ }
  }

  root.innerHTML = `
    <div class="ex-bar"><span class="ex-count"></span>${CAN_SPEAK ? '<button type="button" class="mini ex-say" title="Écouter l\'énoncé">🔊 Écouter</button>' : ''}<span class="ex-score"></span></div>
    <div class="ex-q"></div>
    <div class="ex-hints" aria-live="polite"></div>
    <div class="ex-anim"></div>
    <div class="ex-fb" aria-live="polite"></div>
    <div class="ex-actions">
      <button type="button" class="btn primary ex-check">Vérifier</button>
      <button type="button" class="btn ex-hint">💡 Un indice</button>
      <button type="button" class="btn ex-video" hidden title="Une courte vidéo qui explique cette compétence">▶ Vidéo</button>
      <button type="button" class="btn ex-film">🎬 Voir la construction</button>
      <button type="button" class="btn ex-next">Question suivante →</button>
    </div>`;
  const $ = (s) => root.querySelector(s);
  const qEl = $('.ex-q'), fb = $('.ex-fb'), hEl = $('.ex-hints'), aEl = $('.ex-anim');
  const bCheck = $('.ex-check'), bNext = $('.ex-next'), bHint = $('.ex-hint'), bFilm = $('.ex-film'), bSay = $('.ex-say');
  const bVid = $('.ex-video'), vidKey = () => cur && (cur.key || opts.key);
  bVid.addEventListener('click', () => { const k = vidKey(); if (window.Videos) Videos.ouvrir(k, GENS[k] && GENS[k].label); });
  const cEl = $('.ex-count'), sEl = $('.ex-score');
  let restart = null, lastIaMsg = '';
  /* Aide de l'IA (ia.js) : « 💬 Une question ? » et, après une erreur, « 🤖 Comprendre mon erreur » */
  const ia = window.IA ? IA.exercice({ actions: $('.ex-actions'), fb, etat: () => {
    const k = cur && (cur.key || opts.key);
    return { ch: (GENS[k] && GENS[k].ch) || opts.ch || null, comp: k || null, q: cur && cur.q, qEl,
      corr: answered ? lastIaMsg : null, interdit: noHelp, vide: !cur || !!cur.empty };
  } }) : null;
  const label = () => cur.label || GENS[cur.key || opts.key]?.label || '';
  const helped = () => used > 0 || animSeen || tries > 0;

  function bar() {
    sEl.textContent = count && !opts.weakCh ? `Score : ${good} / ${count}` : count ? `Réussies : ${good} / ${count}` : '';
    cEl.textContent = limit ? `Question ${Math.min(answered ? count : count + 1, limit)} / ${limit}` : '';
  }
  function hintButton() {
    const n = cur.hints ? cur.hints.length : 0;
    bHint.hidden = noHelp || !n || answered || !!cur.empty;
    bHint.disabled = used >= n;
    bHint.textContent = used === 0 ? `💡 Un indice (${n})` : used < n ? `💡 Indice suivant (${used + 1}/${n})` : '💡 Plus d\'indice';
    bVid.hidden = noHelp || !!cur.empty || !(window.Videos && Videos.a(vidKey()));
  }
  function filmButton() {
    const can = answered ? !!cur.anim : !!cur.example && !noHelp;
    bFilm.hidden = !can;
    bFilm.textContent = answered ? (cur.animLabel || '🎬 Voir la construction') : '🎬 Voir un exemple';
  }

  function render(focus) {
    stopSpeaking();
    cur = gen();
    answered = false; used = 0; animSeen = false; tries = 0;
    t0 = Date.now(); rep1 = null; remed = null;
    root.classList.remove('done');
    delete qEl.dataset.sel; delete qEl.dataset.order;
    qEl.innerHTML = cur.q;
    hEl.innerHTML = ''; aEl.innerHTML = '';
    fb.className = 'ex-fb'; fb.innerHTML = '';
    bCheck.hidden = !!cur.empty; bCheck.disabled = false;
    filmButton();
    bNext.textContent = cur.empty ? 'Actualiser' : limit ? 'Passer cette question →' : 'Question suivante →';
    bNext.disabled = false;
    if (bSay) bSay.hidden = !!cur.empty;
    if (ia) ia.nouvelle();
    hintButton();
    if (cur.mount) cur.mount(qEl);
    bar();
    if (focus) qEl.querySelector('input.ans')?.focus({ preventScroll: true });
  }
  function showHint() {
    if (!cur.hints || used >= cur.hints.length) return;
    const h = cur.hints[used];
    const html = typeof h === 'string' ? h : h.html;
    hEl.insertAdjacentHTML('beforeend', `<div class="hint-box"><b>Indice ${used + 1} :</b> ${html}</div>`);
    if (h && h.act) h.act(h.target === 'hint' ? hEl : qEl);
    used++;
    hintButton();
  }
  function showFilm() {
    if (!(answered ? cur.anim : cur.example)) return;
    if (!answered) animSeen = true;
    const sc = answered ? cur.anim() : cur.example();
    const p = makePlayer(aEl, sc);
    if (!answered) aEl.insertAdjacentHTML('afterbegin', '<p class="small muted">Exemple avec d\'autres données : à toi ensuite de faire la même chose avec les tiennes.</p>');
    p.play();
    aEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function check() {
    if (answered || cur.empty) return;
    const cm = noHelp ? null : commaProbe(cur, qEl);
    if (!noHelp && tries === 0 && (cur.remediate || cm)) {
      const m0 = cur.remediate ? cur.remediate(qEl) : null;
      const m = m0 && /virgule/i.test(m0) ? m0 : cm || m0;
      if (m) {
        tries = 1;
        if (window.Suivi) { rep1 = Suivi.reponse(qEl); remed = (Suivi.texte(m) || '').slice(0, 60); }
        fb.className = 'ex-fb remed';
        fb.innerHTML = `<strong>🤔 Regarde bien…</strong> ${m}<p class="small">Corrige ta réponse, puis clique à nouveau sur « Vérifier ». C'est ton deuxième essai.</p>`;
        return;
      }
    }
    const res = cur.check(qEl);
    if (!res) { fb.className = 'ex-fb warn'; fb.innerHTML = 'Complète ta réponse avant de vérifier.'; return; }
    if (res.retry) { fb.className = 'ex-fb warn'; fb.innerHTML = res.msg; return; }
    answered = true; count++;
    if (res.ok) good++;
    const k = cur.key || opts.key;
    const h = helped();
    if (res.ok && h) helpedCount++;
    if (k && !noHelp) saveStat(k, res.ok, h);
    const w = k ? updateWeak(k, res.ok, h) : null;
    if (w && GENS[k]) refreshWeakBadge(GENS[k].ch);
    suivi(k, res.ok, window.Suivi ? Suivi.reponse(qEl) : null, res.msg);
    if (limit) history.push({ label: label(), ok: res.ok, helped: res.ok && h });
    if (opts.onResult) opts.onResult(k, res.ok, w, label());
    root.classList.add('done');
    qEl.querySelectorAll('input').forEach((i) => { i.disabled = true; });
    fb.className = 'ex-fb ' + (res.ok ? 'ok' : 'ko');
    const head = res.ok ? (h ? '<strong>✔ Bravo, avec un peu d\'aide !</strong> ' : '<strong>✔ Bravo !</strong> ') : '<strong>✘ Pas tout à fait.</strong> ';
    const cmNote = !res.ok && cm && !/virgule/i.test(res.msg || '') ? '<p class="small">💡 Tes chiffres étaient les bons : c\'est <b>la virgule</b> qui n\'allait pas.</p>' : '';
    fb.innerHTML = head + res.msg + cmNote + (w && !noHelp ? weakNote[w](label()) : '');
    lastIaMsg = res.msg;
    if (ia) ia.verifie(res.ok);
    bCheck.disabled = true;
    filmButton();
    hintButton();
    bNext.disabled = false;
    bNext.textContent = limit && count >= limit ? (opts.exam ? 'Voir ma note' : 'Voir mon résultat') : 'Question suivante →';
    bar();
    bNext.focus({ preventScroll: true });
  }

  function summary() {
    const weak = history.filter((x) => !x.ok).length;
    let head;
    if (opts.summary) {
      head = opts.summary({ good, limit, helpedCount, history });    } else {
      const note = Math.round((good / limit) * 20 * 2) / 2;
      const k = opts.examKey;
      stats[k] = { last: note, best: Math.max(note, stats[k]?.best ?? 0), n: (stats[k]?.n ?? 0) + 1 };
      persist();
      const advice = note >= 16 ? 'Excellent, tu es prêt(e) pour le devoir !' : note >= 12 ? 'Bon travail ! Revois les points en rouge.' : 'Reprends la fiche puis entraîne-toi sur les points en rouge.';
      head = `<p class="note">${fmt(note)} / 20</p><p>${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} sur ${limit}. ${advice}</p>`;
    }
    const chs = [...new Set(history.map(() => opts.ch).filter(Boolean))];
    const list = `<ul class="res-list">${history.map((x) => `<li class="${x.ok ? 'ok' : 'ko'}">${x.label}${x.helped ? ' <span class="small muted">(avec aide)</span>' : ''}</li>`).join('')}</ul>`;
    qEl.innerHTML = opts.summary ? head.replace('{{LIST}}', list) : `<div class="result">${head}${list}
      ${weak && chs.length ? `<p><a class="btn primary" href="#/${chs[0]}/erreurs">Retravailler mes erreurs →</a></p>` : ''}</div>`;
    fb.className = 'ex-fb'; fb.innerHTML = ''; hEl.innerHTML = ''; aEl.innerHTML = '';
    bCheck.hidden = true; bHint.hidden = true; bFilm.hidden = true; if (ia) ia.cacher();
    bNext.textContent = opts.restartLabel || 'Recommencer un contrôle';
    sEl.textContent = ''; cEl.textContent = '';
    restart = () => {
      restart = null; count = 0; good = 0; history = []; helpedCount = 0;
      if (opts.onRestart) opts.onRestart();
      if (opts.makeGen) gen = opts.makeGen();
      render(true);
    };
  }

  function next() {
    if (restart) { restart(); return; }
    if (limit && !answered && !cur.empty) {
      count++; history.push({ label: label() + ' (passée)', ok: false });
      const k = cur.key || opts.key; if (k) { updateWeak(k, false, false); if (GENS[k]) refreshWeakBadge(GENS[k].ch); }
      suivi(k, false, '(passée)', null);
    }
    if (limit && count >= limit) { summary(); return; }
    render(true);
  }

  bCheck.addEventListener('click', check);
  bNext.addEventListener('click', next);
  bHint.addEventListener('click', showHint);
  qEl.addEventListener('input', (e) => { if (e.target.classList) e.target.classList.remove('wrong', 'right'); });
  bFilm.addEventListener('click', showFilm);
  if (bSay) bSay.addEventListener('click', () => {
    const parts = [qEl, hEl, fb].filter((x) => x.textContent.trim());
    speak(parts.map((x) => speechText(x)).join('. '), bSay);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !answered) { e.preventDefault(); check(); }
  });
  render(false);
  return { renew: () => { restart = null; render(false); }, _test: { get cur() { return cur; }, check, next, showHint, qEl, fb } };
}

/* =========================================================
   Accueil général et accueils de chapitre
   ========================================================= */
function chapterStats(ch) {
  let ok = 0, total = 0;
  Object.entries(GENS).forEach(([k, g]) => { if (g.ch === ch) { ok += stats[k]?.ok || 0; total += stats[k]?.total || 0; } });
  return { ok, total, exam: stats[ch + ':controle'], weak: weakKeys(ch).length };
}
function renderChapters() {
  document.getElementById('chapters').innerHTML = CHAPTERS.map((c) => {
    if (c.locked) return `<div class="chapter-card locked" data-ch="${c.id}" aria-disabled="true">
      <span class="symbol">🔒</span><span class="num">Chapitre ${c.num}</span><h2>${c.title}</h2>
      <span class="stat">Bientôt : on le verra d'abord en classe.</span></div>`;
    const s = chapterStats(c.id);
    const pct = s.total ? Math.round((s.ok / s.total) * 100) : 0;
    const parts = [];
    if (s.total) parts.push(`${s.ok} / ${s.total} exercices réussis`);
    if (s.exam) parts.push(`contrôle : ${fmt(s.exam.best)}/20`);
    if (s.weak) parts.push(`📌 ${s.weak} point${s.weak > 1 ? 's' : ''} à retravailler`);
    return `<a class="chapter-card" data-ch="${c.id}" href="#/${c.id}">
      <span class="symbol">${c.symbol}</span>
      <span class="num">Chapitre ${c.num}</span>
      <h2>${c.title}</h2>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <span class="stat">${parts.length ? parts.join(' · ') : 'Pas encore commencé'}</span>${c.hiddenNote ? `<span class="hidden-note">${c.hiddenNote}</span>` : ''}</a>`;
  }).join('');
}
/** Salle de jeux (#/jeux) : une carte par jeu (miniature, nom, description), pour les chapitres ouverts aux élèves,
    plus les jeux hors chapitre (data-ch="_", adresse #/jeux/<data-p>) */
function renderGamesHub() {
  const pages = [...document.querySelectorAll('.page[data-game][data-game-name]')]
    .map((p) => ({ p, c: CHAPTERS.find((x) => x.id === p.dataset.ch) })).filter((x) => x.p.dataset.ch === '_' || (x.c && !x.c.locked));
  document.getElementById('games-hub').innerHTML = gamesByChapter(pages, gameCard) || '<p class="muted">Aucun jeu n’est ouvert pour l’instant.</p>';
}
/** Jeux rangés par chapitre (dans l'ordre des chapitres, un titre par chapitre), puis les jeux hors chapitre */
function gamesByChapter(pages, card) {
  const groups = CHAPTERS.map((c) => ({ c, l: pages.filter((x) => x.c === c) })).filter((g) => g.l.length);
  const autres = pages.filter((x) => !x.c);
  return groups.map((g) => `<h2 class="games-ch"><span class="muted">Chapitre ${g.c.num}</span> · ${g.c.title}</h2>${g.l.map(card).join('')}`).join('')
    + (autres.length ? `<h2 class="games-ch">${groups.length ? 'Autres jeux' : ''}</h2>${autres.map(card).join('')}` : '');
}
/** Carte d'un jeu : miniature, nom, chapitre lié (pas de description) */
function gameCard({ p, c }) {
  return `<a class="game-card" href="${c ? `#/${c.id}/${p.dataset.p}` : `#/jeux/${p.dataset.p}`}">
      <div class="game-thumb">${p.dataset.gameImg ? `<img src="${p.dataset.gameImg}" alt="" loading="lazy">` : '🎮'}</div>
      <div class="game-body"><h2>${p.dataset.gameName}</h2>
      <span class="stat">Jouer →</span></div></a>`;
}
/** Page « 🎮 Jeux » d'un chapitre qui a plusieurs jeux : une carte par jeu */
function renderChapterGames(ch, page) {
  const c = CHAPTERS.find((x) => x.id === ch);
  page.querySelector('.games-list').innerHTML = [...document.querySelectorAll(`.page[data-ch="${ch}"][data-game]`)].map((p) => gameCard({ p, c })).join('');
}
function renderChapterHome(ch) {
  const host = document.querySelector(`.page[data-ch="${ch}"][data-p="accueil"] .ch-cards`);
  const hasList = !!document.querySelector(`.page[data-ch="${ch}"][data-game-list]`);
  const pages = [...document.querySelectorAll(`.page[data-ch="${ch}"]`)].filter((p) => p.dataset.p !== 'accueil' && !(hasList && p.dataset.game));
  const short = (p) => {
    const d = p.querySelector('.lead')?.textContent.trim().split('. ')[0] || '';
    return d ? `<p>${d.length > 90 ? d.slice(0, 88) + '…' : d}${/[.!?…]$/.test(d) ? '' : '.'}</p>` : '';
  };
  const href = (p) => `#/${ch}/${p.dataset.p}`;
  const skills = [], bilan = [], plus = [];
  pages.forEach((p) => {
    const keys = [...p.querySelectorAll('.exercise[data-gen]')].map((e) => e.dataset.gen);
    if (p.dataset.p === 'erreurs') {
      const n = weakKeys(ch).length;
      bilan.push(`<a class="tile${n ? ' tile-weak' : ''}" href="${href(p)}"><h3>${p.dataset.title}</h3>${n ? `<div class="stat"><b>${n} point${n > 1 ? 's' : ''} à retravailler</b></div>${weakListHTML(ch)}` : '<div class="stat">Aucun point faible pour l\'instant 🎉</div>'}</a>`);
    } else if ('exam' in p.dataset) {
      const c = stats[ch + ':controle'];
      bilan.push(`<a class="tile" href="${href(p)}"><h3>${p.dataset.title}</h3><p>Une note sur 20, comme le jour du contrôle.</p><div class="bar"><span style="width:${c ? Math.round((c.best / 20) * 100) : 0}%"></span></div><div class="stat">${c ? `Meilleure note : ${fmt(c.best)} / 20` : 'Pas encore fait'}</div></a>`);
    } else if (keys.length && !p.dataset.game) {
      let ok = 0, total = 0, hint = 0;
      keys.forEach((k) => { ok += stats[k]?.ok || 0; total += stats[k]?.total || 0; hint += stats[k]?.hint || 0; });
      const pct = total ? Math.round((ok / total) * 100) : 0;
      skills.push(`<a class="tile tile-skill" href="${href(p)}"><span class="tile-num">${skills.length + 1}</span><h3>${p.dataset.title}</h3>${short(p)}<div class="bar"><span style="width:${pct}%"></span></div><div class="stat">${total ? `${ok} / ${total} réussies${hint ? ` (dont ${hint} avec indice)` : ''}` : 'Pas encore commencé'}</div></a>`);
    } else {
      const fiche = p.dataset.p === 'fiche';
      const t = fiche ? '📖 Fiche de cours' : p.dataset.title;
      const s = fiche ? 'à relire avant chaque séance' : (p.dataset.game || 'gameList' in p.dataset) ? 'pour t’entraîner en t’amusant' : '';
      plus.push(`<a class="ch-link" href="${href(p)}"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</a>`);
    }
  });
  host.classList.remove('cards');
  host.innerHTML = `<h3 class="ch-sub">Les compétences du chapitre</h3><div class="cards">${skills.join('')}</div>`
    + (bilan.length ? `<h3 class="ch-sub">Faire le point</h3><div class="cards">${bilan.join('')}</div>` : '')
    + (plus.length ? `<h2 class="section-title">Pour réviser autrement</h2><div class="ch-links">${plus.join('')}</div>` : '');
}

/* =========================================================
   Devoirs : liens directs vers une ou plusieurs notions
   #/devoir/clé1,clé2/nombre
   ========================================================= */
const siteURL = () => location.href.split('#')[0];
const devoirHash = (keys, n, extra = '') => `#/devoir/${keys.join(',')}/${n}${extra}`;
/** Nom du devoir tel qu'il arrive dans la colonne « Devoir » (le même pour les résultats et pour « devoir donné ») */
const devoirLabel = (keys, rem = false) => (rem ? 'Remédiation — ' : '') + (keys.length === 1 ? GENS[keys[0]].label : `Révisions ciblées : ${keys.map((k) => GENS[k].label).join(', ')}`);

/* ---------- Envoi automatique des résultats dans un formulaire Google ----------
   Le professeur colle le « lien prérempli » de son formulaire (6 questions, dans l'ordre :
   Prénom, Code, Classe, Devoir, Score, Détail). Le lien du devoir transporte l'identifiant
   du formulaire : /f=<id>~<entrée1>~…~<entrée6>. */
const FORM_FIELDS = ['Prénom', 'Code', 'Classe', 'Devoir', 'Score', 'Détail'];
function parsePrefill(url) {
  const m = String(url).match(/forms\/d\/e\/([\w-]+)\/(?:viewform|formResponse)/);
  if (!m) return null;
  const entries = [...String(url).matchAll(/entry\.(\d+)=/g)].map((x) => x[1]);
  return { id: m[1], entries };
}
const formToSeg = (f) => `/f=${f.id}~${f.entries.join('~')}`;
function segToForm(seg) { const p = seg.split('~'); return p.length === 7 && /^[\w-]{20,}$/.test(p[0]) && p.slice(1).every((x) => /^\d+$/.test(x)) ? { id: p[0], entries: p.slice(1) } : null; }
function sendToForm(form, values) {
  const body = new URLSearchParams();
  form.entries.forEach((e, i) => body.append('entry.' + e, values[i] ?? ''));
  return fetch(`https://docs.google.com/forms/d/e/${form.id}/formResponse`, { method: 'POST', mode: 'no-cors', body });
}
/* ---------- Grist (grist.numerique.gouv.fr) ----------
   Lien d'un formulaire publié : https://…/o/docs/forms/<clé>/<n° de vue>
   Un formulaire publié accepte l'ajout de lignes sans clé secrète (pas de lecture possible). */
function parseGristUrl(url) {
  const m = String(url).trim().match(/^(https:\/\/[^\s?#]+?)\/forms\/([A-Za-z0-9]+)\/(\d+)/);
  return m ? { a: m[1], k: m[2], v: m[3] } : null;
}
const gristFormUrl = (g) => `${g.a}/forms/${g.k}/${g.v}`;
const b64e = (str) => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = (str) => decodeURIComponent(escape(atob(str.replace(/-/g, '+').replace(/_/g, '/'))));
/* Formulaire Grist du professeur, enregistré dans le site : les liens l'appellent par « /g=1 »
   au lieu de transporter toute sa configuration (liens bien plus courts). Les anciens liens « /g=… » restent valables. */
const GRIST_SITE = { a: 'https://grist.numerique.gouv.fr/o/docs', k: '1CSVewczBDMwLGG3cFYgyA', v: '5', t: 'Table1', c: ['Prenom', 'Code', 'Classe', 'Devoir', 'Score', 'Detail'] };
const estGristSite = (g) => !!g && g.a === GRIST_SITE.a && g.k === GRIST_SITE.k && String(g.v) === GRIST_SITE.v && g.t === GRIST_SITE.t && JSON.stringify(g.c) === JSON.stringify(GRIST_SITE.c);
const gristToSeg = (g) => (estGristSite(g) ? '/g=1' : '/g=' + b64e(JSON.stringify(g)));
function segToGrist(seg) {
  if (seg === '1') return { ...GRIST_SITE };
  try { const g = JSON.parse(b64d(seg)); return g && /^https:\/\//.test(g.a) && /^[A-Za-z0-9]+$/.test(g.k) ? g : null; } catch (e) { return null; }
}
const GRIST_WANT = ['prenom', 'code', 'classe', 'devoir', 'score', 'detail'];
async function gristStructure(g) {
  const r = await fetch(`${g.a}/api/s/${g.k}/forms/${g.v}`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const j = await r.json();
  const fields = Object.values(j.formFieldsById || {});
  const cols = GRIST_WANT.map((w) => (fields.find((f) => normName(f.question || '') === w) || fields.find((f) => normName(f.colId || '') === w) || {}).colId || null);
  return { t: j.formTableId, cols };
}
async function gristSend(g, values) {
  const fields = {};
  g.c.forEach((c, i) => { if (c) fields[c] = values[i] ?? ''; });
  const r = await fetch(`${g.a}/api/s/${g.k}/tables/${encodeURIComponent(g.t)}/records`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ records: [{ fields }] }),
  });
  if (!r.ok) { let t = ''; try { t = (await r.text()).slice(0, 160); } catch (e) { /* rien */ } throw new Error(`refus de Grist (${r.status}) ${t}`); }
  return r;
}
const nowStr = (d = new Date()) => `le ${d.toLocaleDateString('fr-FR')} à ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Code de résultat (vérifiable par le professeur) ----------
   14 caractères = score, nombre de questions, réussites avec aide, numéro d'essai,
   date et heure (à la minute), empreinte du devoir, empreinte du prénom, clé de contrôle. */
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const EPOCH = Date.UTC(2026, 0, 1);
function h8(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) ^ (h >>> 8) ^ (h >>> 16) ^ (h >>> 24)) & 255; }
const normName = (s) => String(s).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
function makeCode({ good, n, helped, attempt, time, spec, name }) {
  const mins = clamp(Math.floor((time - EPOCH) / 60000), 0, 2 ** 21 - 1);
  let v = 0n;
  const push = (x, b) => { v = (v << BigInt(b)) | BigInt(x & (2 ** b - 1)); };
  push(good, 6); push(n, 6); push(helped, 6); push(Math.min(attempt, 31), 5); push(mins, 21); push(h8(spec), 8); push(h8(normName(name)), 8);
  push(h8('v6e:' + v.toString(36)), 8);
  let s = '';
  for (let i = 0; i < 14; i++) { s = B32[Number(v & 31n)] + s; v >>= 5n; }
  return `${s.slice(0, 4)}-${s.slice(4, 9)}-${s.slice(9)}`;
}
function readCode(str) {
  const s = String(str).toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V').replace(/[^0-9A-Z]/g, '');
  if (s.length !== 14) return null;
  let v = 0n;
  for (const c of s) { const i = B32.indexOf(c); if (i < 0) return null; v = (v << 5n) | BigInt(i); }
  const take = (b) => { const x = Number(v & ((1n << BigInt(b)) - 1n)); v >>= BigInt(b); return x; };
  const chk = take(8);
  if (h8('v6e:' + v.toString(36)) !== chk) return { invalid: true };
  const name = take(8), spec = take(8), mins = take(21), attempt = take(5), helped = take(6), n = take(6), good = take(6);
  if (v !== 0n || good > n || helped > good || n === 0) return { invalid: true };
  return { good, n, helped, attempt, time: EPOCH + mins * 60000, spec, name };
}

/* ---------- Devoir : prénom, série, carte de résultat ---------- */
let devoirSpec = null;
function routeDevoir(spec) {
  const [ks, nS, ...more] = spec.split('/');
  const keys = (ks || '').split(',').filter((k) => GENS[k]);
  const n = clamp(parseInt(nS, 10) || 10, 1, 40);
  let classe = '', form = null;
  const once = more.includes('u'), rem = more.includes('r'); // r : remédiation proposée après un contrôle (étiquette QR)
  more.forEach((seg) => {
    if (seg.startsWith('c=')) { try { classe = decodeURIComponent(seg.slice(2)).slice(0, 80); } catch (e) { classe = ''; } }
    if (seg.startsWith('f=')) { const f = segToForm(seg.slice(2)); if (f) form = { kind: 'google', ...f }; }
    if (seg.startsWith('g=')) { const g = segToGrist(seg.slice(2)); if (g && g.t) form = { kind: 'grist', ...g }; }
  });
  // plusieurs classes séparées par des virgules : l'élève choisit la sienne
  const classes = [...new Set(classe.split(',').map((x) => x.trim()).filter(Boolean))];
  classe = classes.length === 1 ? classes[0] : '';
  const page = document.querySelector('.page[data-p="devoir"]');
  const head = page.querySelector('.devoir-head'), ex = page.querySelector('.devoir-ex'), start = page.querySelector('.devoir-start');
  if (!keys.length) {
    head.innerHTML = '<h1>Devoir introuvable</h1><p class="lead">Ce lien ne correspond à aucun exercice. Vérifie que tu as copié le lien en entier, ou demande-le à nouveau à ton professeur.</p><p><a class="btn" href="#/">Retour à l\'accueil</a></p>';
    ex.hidden = true; start.hidden = true; devoirSpec = null;
    return { ch: '' };
  }
  const chs = [...new Set(keys.map((k) => GENS[k].ch))];
  const canon = `${keys.join(',')}/${n}`;
  if (spec === devoirSpec) return { ch: chs[0] };
  devoirSpec = spec;
  const title = keys.length === 1 ? GENS[keys[0]].label : 'Révisions ciblées', dLabel = devoirLabel(keys, rem);
  head.innerHTML = `<p class="kicker">Devoir</p><h1>${title}</h1>
    <p class="lead">${n} question${n > 1 ? 's' : ''} sur : ${keys.map((k) => `<b>${GENS[k].label}</b>`).join(', ')}. Tu as droit aux indices et à un deuxième essai.${once ? ' <b>Seul ton premier essai compte</b> : tu pourras ensuite refaire le devoir pour t\'entraîner.' : ''} ${form ? 'À la fin, ton résultat sera <b>envoyé automatiquement</b> à ton professeur.' :'À la fin, tu obtiendras ton résultat et un code pour ton professeur.'}</p>${classe ? `<p class="small">Classe : <b>${esc(classe)}</b></p>` : ''}
    <p class="small">Besoin de revoir le cours ? ${chs.map((c) => `<a href="#/${c}/fiche">Fiche « ${CHAPTERS.find((x) => x.id === c).title} »</a>`).join(' · ')}</p>`;
  ex.hidden = true; ex.innerHTML = '';
  start.hidden = false;
  start.innerHTML = `<label for="dv-name"><b>Écris ton prénom${classes.length > 1 ? ' et choisis ta classe' : ''} pour commencer :</b></label>
    <div class="prof-row"><input type="text" id="dv-name" autocomplete="given-name" maxlength="30" value="${esc(stats._name || '')}" aria-label="Ton prénom">
    ${classes.length > 1 ? `<select id="dv-classe" aria-label="Ta classe"><option value="">Ta classe…</option>${classes.map((c) => `<option${c === stats._classe ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>` : ''}
    <button type="button" class="btn primary" id="dv-go">Commencer le devoir →</button></div>
    <p><button type="button" class="linkbtn" id="dv-paper">📝 Je préfère faire ce devoir sur papier</button></p>
    <p class="small muted">${form ? 'Ton prénom et ton résultat seront transmis à ton professeur, et à personne d\'autre.' : 'Ton prénom reste sur cet appareil : il s\'affiche seulement sur ta carte de résultat.'}</p>`;
  const go = () => {
    const name = start.querySelector('#dv-name').value.trim();
    if (!normName(name)) { start.querySelector('#dv-name').classList.add('wrong'); start.querySelector('#dv-name').focus(); return; }
    if (classes.length > 1) {
      const sel = start.querySelector('#dv-classe');
      if (!sel.value) { sel.classList.add('wrong'); sel.focus(); return; }
      classe = sel.value; stats._classe = classe;
    }
    stats._name = name; persist();
    const rec = stats['devoir:' + canon] || (stats['devoir:' + canon] = { tries: 0 });
    rec.tries = (rec.tries || 0) + 1; persist();
    start.hidden = true; ex.hidden = false;
    makeExercise(ex, null, {
      limit: n, ch: chs[0], src: 'devoir',
      restartLabel: 'Recommencer le devoir',
      onRestart() { rec.tries++; persist(); },
      summary({ good, limit, helpedCount }) {
        const d = new Date();
        const code = makeCode({ good, n: limit, helped: helpedCount, attempt: rec.tries, time: d.getTime(), spec: canon, name });
        rec.best = Math.max(rec.best || 0, good); rec.last = good; rec.at = d.getTime(); persist();
        const training = once && rec.tries > 1;
        if (form && !training) {
          const values = [name, code, classe, dLabel, `${good}/${limit}`,
            `${helpedCount} avec aide · essai ${rec.tries} · terminé ${nowStr(d)}`];
          const doSend = () => {
            const el = document.getElementById('rc-send'); if (!el) return;
            el.className = 'rc-send'; el.textContent = '📨 Envoi du résultat à ton professeur…';
            (form.kind === 'grist' ? gristSend(form, values) : sendToForm(form, values))
              .then(() => { el.className = 'rc-send ok'; el.textContent = '✔ Résultat envoyé à ton professeur.'; })
              .catch((e) => {
                el.className = 'rc-send ko'; el.innerHTML = `⚠ Envoi impossible <span class="small muted">(${esc(e instanceof TypeError ? 'pas de connexion ou réponse de Grist illisible' : e.message)})</span>. <button type="button" class="mini">Réessayer</button> Si ça ne marche toujours pas, préviens ton professeur.`; el.querySelector('button').addEventListener('click', doSend);
              });
          };
          setTimeout(doSend, 0);
        }
        return `<div class="result-card" id="result-card">
          <p class="rc-kicker">Révisions 6<sup>e</sup> · ${training ? 'Entraînement' : 'Devoir'}</p>
          <p class="rc-name">${esc(name)}${classe ? ` <span class="rc-cl">${esc(classe)}</span>` : ''}</p>
          <p class="rc-title">${title}</p>
          <p class="note">${good} / ${limit}</p>
          <p>${good} réussite${good > 1 ? 's' : ''} sur ${limit} question${limit > 1 ? 's' : ''}${helpedCount ? `, dont ${helpedCount} avec de l'aide` : ', sans aide'}.</p>
          <p class="rc-meta">Terminé ${nowStr(d)} · essai n° ${rec.tries}</p>
          ${form ? '' : `<p class="rc-code">Code : <b>${code}</b></p>`}
          ${training ? '<p class="rc-send todo">🏋️ Essai d\'entraînement : seul ton premier essai compte, il a déjà été transmis.</p>' : form ? '<p class="rc-send" id="rc-send"></p>' : ''}
          {{LIST}}
        </div>
        ${form ? '' : '<p class="small center">📸 Fais une <b>capture d\'écran</b> de ce cadre, ou recopie le <b>code</b> pour ton professeur.</p>'}`;
      },
      makeGen() {
        let bag = [], last = null;
        return () => {
          if (!bag.length) bag = shuffle([...keys]);
          let k = bag.shift();
          if (k === last && keys.length > 1 && bag.length) { bag.push(k); k = bag.shift(); }
          last = k;
          return wrapGen(k, keys.length > 1);
        };
      },
    });
    ex.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  start.querySelector('#dv-go').addEventListener('click', go);
  // ---------- Version papier : feuille à imprimer + ligne « sur papier, à vérifier » pour le professeur ----------
  start.querySelector('#dv-paper').addEventListener('click', () => {
    const name = start.querySelector('#dv-name').value.trim();
    if (!normName(name)) { start.querySelector('#dv-name').classList.add('wrong'); start.querySelector('#dv-name').focus(); return; }
    if (classes.length > 1) {
      const sel = start.querySelector('#dv-classe');
      if (!sel.value) { sel.classList.add('wrong'); sel.focus(); return; }
      classe = sel.value; stats._classe = classe;
    }
    stats._name = name; persist();
    let bag = [];
    const qs = [];
    CTL_GEN = 7; CTL_PAPER = true; // versions faites pour le papier
    try { for (let i = 0; i < n; i++) { if (!bag.length) bag = shuffle([...keys]); const k = bag.shift(); qs.push({ k, o: paperColors(wrapGen(k, false)) }); } } finally { CTL_GEN = -1; CTL_PAPER = false; }
    const paperize = (html) => {
      const d = document.createElement('div'); d.innerHTML = html;
      d.querySelectorAll('input.ans').forEach((i) => { const sp = document.createElement('span'); sp.className = 'blank'; sp.textContent = ' '; i.replaceWith(sp); });
      d.querySelectorAll('input[type=radio], input[type=checkbox]').forEach((i) => { const sp = document.createElement('span'); sp.className = 'box'; sp.textContent = '☐'; i.replaceWith(sp); });

      d.querySelectorAll('button').forEach((b) => { const sp = document.createElement('span'); sp.className = b.className + ' as-text'; sp.textContent = b.textContent; b.replaceWith(sp); });
      d.querySelectorAll('.ord-out, .ord-reset').forEach((e) => e.remove());
      return d.innerHTML
        .replace(/Clique sur les nombres dans l'ordre\./g, '')
        .replace(/ : clique-les dans l'ordre\./g, '. Écris-les dans l\'ordre : <span class="blank long"></span>')
        .replace(/Clique sur les <b>zéros inutiles<\/b> pour les barrer\./g, 'Barre les <b>zéros inutiles</b>.')
        .replace(/Clique entre les chiffres pour placer les espaces, afin que le nombre soit facile à lire\./g, 'Recopie ce nombre en plaçant les espaces, pour qu\'il soit facile à lire : <span class="blank long"></span>')
        .replace(/ : clique sur la bonne graduation\./g, ' sur la demi-droite graduée.')
        .replace(/Clique sur l'opération/g, 'Entoure l\'opération');
    };
    const d = new Date();
    start.hidden = true; ex.hidden = false; ex.classList.remove('done');
    ex.innerHTML = `<div class="no-print paper-bar">
        <p class="paper-st" id="paper-st"></p>
        <p><button type="button" class="btn primary" id="paper-print">🖨️ Imprimer la feuille</button> <button type="button" class="btn" id="paper-back">Finalement, je le fais en ligne</button></p>
        <p class="small muted">Pas d'imprimante ? Recopie les questions sur ta feuille. Quand une question dit « clique », entoure ou écris ta réponse sur la feuille.</p>
      </div>
      <div class="paper-sheet">
        <div class="paper-head"><b>${esc(name)}</b>${classe ? ` — ${esc(classe)}` : ''}<span>Devoir : ${esc(title)} · ${n} questions · ${d.toLocaleDateString('fr-FR')}</span></div>
        ${qs.map((x, i) => `<section class="pq" data-i="${i}"><h3>Question ${i + 1}${keys.length > 1 ? ` <span class="small muted">— ${GENS[x.k].label}</span>` : ''}</h3>${x.o.q.includes('class="board"') ? '<div class="pq-body"></div>' : paperize(x.o.q)}</section>`).join('')}
      </div>`;
    // Constructions : on dessine la figure de départ (en vraie grandeur), sans les instruments
    ex.querySelectorAll('.pq').forEach((sec) => {
      const x = qs[Number(sec.dataset.i)], body = sec.querySelector('.pq-body'); if (!body) return;
      body.innerHTML = x.o.q;
      try { x.o.mount(body); } catch (e) { /* rien */ }
      const svg = body.querySelector('.geo-svg');
      const fig = svg ? svg.cloneNode(true) : null;
      if (fig) { fig.querySelector('.g-prev')?.remove(); fig.classList.add('paper-geo'); fig.removeAttribute('style'); }
      body.querySelector('.board').innerHTML = '';
      if (fig) body.querySelector('.board').appendChild(fig);
      body.querySelector('.board').insertAdjacentHTML('beforeend', '<p class="small muted">Figure en vraie grandeur (carreaux de 1 cm) : fais la construction dessus, ou reproduis-la sur ta feuille.</p>');
      body.innerHTML = paperize(body.innerHTML);
    });
    const st = ex.querySelector('#paper-st');
    if (form) {
      const values = [name, `PAPIER-${n}`, classe, dLabel, 'sur papier', `déclaré ${nowStr(d)} · à vérifier sur la feuille`];
      st.className = 'paper-st'; st.textContent = '📨 J\'informe ton professeur que tu fais ce devoir sur papier…';
      (form.kind === 'grist' ? gristSend(form, values) : sendToForm(form, values))
        .then(() => { st.className = 'paper-st ok-t'; st.textContent = '✔ Ton professeur sait que tu fais ce devoir sur papier. N\'oublie pas de lui rendre ta feuille !'; })
        .catch((e) => { st.className = 'paper-st warn-t'; st.innerHTML = `⚠ Je n'ai pas pu prévenir ton professeur. Dis-lui toi-même que tu as fait ce devoir sur papier.<br><span class="small muted">Détail : ${esc(e instanceof TypeError ? 'réponse de Grist illisible ou pas de connexion' : e.message)}</span>`; });
    } else st.textContent = '📝 Fais ce devoir sur ta feuille et rends-la à ton professeur.';
    ex.querySelector('#paper-print').addEventListener('click', () => window.print());
    ex.querySelector('#paper-back').addEventListener('click', () => { ex.innerHTML = ''; go(); });
    ex.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  start.querySelector('#dv-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  start.querySelector('#dv-name').addEventListener('input', (e) => e.target.classList.remove('wrong'));
  start.querySelector('#dv-classe')?.addEventListener('change', (e) => e.target.classList.remove('wrong'));
  return { ch: chs[0] };
}

/* ---------- Espace professeur ---------- */
const PROF_KEY = 'revisions6e-prof';
const profOpen = () => { try { return localStorage.getItem(PROF_KEY) === normName(CODE_PROF) + ':ok'; } catch (e) { return false; } };
function renderProfLock() {
  const lock = document.getElementById('prof-lock'), content = document.getElementById('prof-content');
  const open = profOpen();
  lock.hidden = open; content.hidden = !open;
  if (open) {
    const first = !document.getElementById('prof-list').dataset.ready;
    try { renderProf(); if (!first && window._bilanAuto) window._bilanAuto(); profSyncStart(); }
    catch (e) { content.insertAdjacentHTML('afterbegin', `<p class="ex-fb ko">⚠ Problème dans l'Espace professeur : ${esc(e.message)}. Recharge la page avec <kbd>Ctrl</kbd>+<kbd>F5</kbd> ; si le message reste, envoie-le à la personne qui gère le site.</p>`); }
    return;
  }
  if (lock.dataset.ready) return;
  lock.dataset.ready = '1';
  const inpC = lock.querySelector('#prof-code'), msg = lock.querySelector('.lock-msg');
  const tryCode = async () => {
    if (normName(inpC.value) && inpC.value.trim().toLowerCase() === CODE_PROF.trim().toLowerCase()) {
      try { localStorage.setItem(PROF_KEY, normName(CODE_PROF) + ':ok'); } catch (e) { /* rien */ }
      inpC.value = ''; msg.textContent = ''; renderProfLock();
      return;
    }
    // Code d'accès (partout) : configure aussi la synchronisation et le classeur sur cet appareil
    msg.textContent = 'Vérification…';
    if (inpC.value.trim().length >= 12 && await accesOuvrir(inpC.value)) {
      try { localStorage.setItem(PROF_KEY, normName(CODE_PROF) + ':ok'); } catch (e) { /* rien */ }
      inpC.value = ''; msg.textContent = ''; renderProfLock();
      psStatus('Accès configuré sur cet appareil : Espace professeur et classeur synchronisés.');
    } else { msg.textContent = 'Code incorrect.'; inpC.classList.add('wrong'); inpC.select(); }
  };
  lock.querySelector('#prof-unlock').addEventListener('click', tryCode);
  inpC.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryCode(); });
  inpC.addEventListener('input', () => inpC.classList.remove('wrong'));
}
/* ---------- Sauvegarde en ligne de l'Espace professeur ----------
   Réutilise la synchronisation du classeur (même dépôt GitHub PRIVÉ, même jeton, même clé tirée du code de
   synchronisation) : fichier prof.json chiffré (AES-GCM), à côté de classeur.json. Il contient les données de
   l'Espace professeur (contrôles, listes d'élèves, plans de classe, aménagements, devoirs donnés, réglages Grist)
   et, pour chaque contrôle, le fichier pour la correction assistée (sans aucun nom).
   Rien à régler ici : si le classeur est synchronisé sur cet appareil, l'Espace professeur l'est aussi. */
const PSYNC_FILE = 'prof.json', PSYNC_STATE = 'revisions6e-prof-sync';
const PSYNC_FIXED = ['revisions6e-classes', 'revisions6e-classe-choisie', 'revisions6e-plans-classe', 'revisions6e-amenages', 'revisions6e-controles', 'revisions6e-ctl-sans', 'revisions6e-ctl-suppr',
  'revisions6e-ctl-classe', 'revisions6e-donnes', 'revisions6e-form', 'revisions6e-grist', 'revisions6e-grist-doc', 'revisions6e-grist-key',
  'revisions6e-bilan-link', 'revisions6e-projo-t'];
const psSynced = (k) => PSYNC_FIXED.includes(k) || k.startsWith('revisions6e-liste-');
let psBusy = false, psTimer = null;
function psCfg() {
  try { const s = JSON.parse(localStorage.getItem('revisions6e-classeur-sync') || 'null'); return s && s.repo && s.token && s.key ? s : null; } catch (e) { return null; }
}
const psState = () => { try { return JSON.parse(localStorage.getItem(PSYNC_STATE) || '{}'); } catch (e) { return {}; } };
const psSetState = (s) => { try { localStorage.setItem(PSYNC_STATE, JSON.stringify(s)); } catch (e) { /* rien */ } };
const psB64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
const psU8 = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
function psSnapshot() {
  const keys = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (psSynced(k)) keys[k] = localStorage.getItem(k); }
  return keys;
}
async function psHash(obj) {
  const keys = Object.keys(obj).sort(), txt = JSON.stringify(keys.map((k) => [k, obj[k]]));
  return psB64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt))));
}
function psAiFiles() {
  const out = {};
  ctlAll().forEach((c) => { try { if (ctlValid(c)) out[c.id] = aiText(c); } catch (e) { /* contrôle illisible : ignoré */ } });
  return out;
}
async function psFetch(cfg, path, opt = {}) {
  return fetch('https://api.github.com/repos/' + cfg.repo + path, { method: opt.method || 'GET', body: opt.body, cache: 'no-store',
    headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', ...(opt.headers || {}) } });
}
async function psGet(cfg) {
  const r = await psFetch(cfg, '/contents/' + PSYNC_FILE);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('GitHub ' + r.status);
  const j = await r.json(); let b64 = j.content;
  if (!b64 || j.encoding !== 'base64') { const r2 = await psFetch(cfg, '/git/blobs/' + j.sha); if (!r2.ok) throw new Error('GitHub ' + r2.status); b64 = (await r2.json()).content; }
  return { sha: j.sha, file: JSON.parse(decodeURIComponent(escape(atob(String(b64).replace(/\s/g, ''))))) };
}
/* Accès partout avec un code : acces.json (public) contient, chiffrés avec une clé tirée du CODE D'ACCÈS
   (PBKDF2, 600 000 itérations), le dépôt privé, le jeton GitHub, la clé de synchronisation et la clé des
   documents du classeur. Taper ce code sur un nouvel appareil ouvre l'Espace professeur et configure la
   synchronisation (classeur + Espace professeur). Une synchronisation déjà réglée n'est pas modifiée. */
async function accesOuvrir(code) {
  let r; try { r = await fetch('acces.json', { cache: 'no-store' }); } catch (e) { return false; }
  if (!r.ok) return false;
  try {
    const a = await r.json();
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code.trim()), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: psU8(a.salt), iterations: a.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const u = psU8(a.data);
    const d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, k, u.slice(12))));
    const cur = psCfg();
    if (!cur || cur.repo !== d.repo || cur.key !== d.key) localStorage.setItem('revisions6e-classeur-sync', JSON.stringify({ repo: d.repo, token: d.token, salt: d.salt, key: d.key, sha: null, dirty: false, last: 0 }));
    if (d.docKey) localStorage.setItem('revisions6e-classeur-cle', d.docKey);
    return true;
  } catch (e) { return false; }
}
function psStatus(t) { const el = document.getElementById('prof-sync'); if (el) el.textContent = t; }
/** Fusion de deux versions de l'Espace professeur, sans jamais rien perdre.
    - une donnée présente d'un seul côté est gardée ;
    - plans de classe, aménagements : classe par classe (celui qui n'est pas vide, sauf « Vider le plan » fait après ; sinon le plus récent) ;
    - contrôles : réunis par code (les contrôles supprimés sont notés dans « revisions6e-ctl-suppr ») ;
    - listes d'élèves : celle qui n'est pas vide ;
    - le reste : la version de cet appareil s'il a été modifié depuis la dernière synchronisation (mine), sinon celle en ligne. */
function psMerge(local, remote, mine) {
  const J = (v, d) => { try { return JSON.parse(v); } catch (e) { return d; } };
  const out = {};
  new Set([...Object.keys(local), ...Object.keys(remote)]).forEach((k) => {
    if (!psSynced(k)) return;
    const a = local[k], b = remote[k];
    if (a === undefined || b === undefined || a === b) { out[k] = a ?? b; return; }
    const pref = mine ? a : b, other = mine ? b : a;
    if (k === 'revisions6e-plans-classe' || k === 'revisions6e-amenages') {
      const A = J(a, {}), B = J(b, {}), m = { ...B };
      const full = (x) => (Array.isArray(x) ? x.length > 0 : !!x && Object.keys(x.seats || {}).length > 0);
      Object.entries(A).forEach(([cl, x]) => {
        const y = B[cl];
        const tx = x?.t || 0, ty = y?.t || 0;
        if (y === undefined) m[cl] = x;
        else if (full(x) !== full(y)) { const [f, e] = full(x) ? [x, y] : [y, x]; m[cl] = e?.cleared && (e.t || 0) > (f.t || 0) ? e : f; } // un plan vide ne gagne que s'il a été vidé exprès, après
        else if (tx !== ty) m[cl] = tx > ty ? x : y;
        else m[cl] = mine ? x : y;
      });
      out[k] = JSON.stringify(m);
    } else if (k === 'revisions6e-controles') {
      const A = J(a, []), B = J(b, []), seen = new Set(), m = [];
      const at = (c) => c?.r?.at || 0;
      [...A, ...B].forEach((c) => {
        if (!c || seen.has(c.id)) return; seen.add(c.id);
        const x = A.find((z) => z.id === c.id), y = B.find((z) => z.id === c.id);
        m.push(!x ? y : !y ? x : at(x) !== at(y) ? (at(x) > at(y) ? x : y) : (mine ? x : y));
      });
      const gone = new Set([...J(local['revisions6e-ctl-suppr'] || '[]', []), ...J(remote['revisions6e-ctl-suppr'] || '[]', [])]);
      out[k] = JSON.stringify(m.filter((c) => !gone.has(c.id)).sort((x, y) => (y.d || 0) - (x.d || 0)).slice(0, 40));
    } else if (k === 'revisions6e-ctl-suppr') {
      out[k] = JSON.stringify([...new Set([...J(a, []), ...J(b, [])])]);
    } else if (k.startsWith('revisions6e-liste-')) {
      out[k] = String(pref).trim() ? pref : other;
    } else out[k] = pref;
  });
  return out;
}
/** Synchronise l'Espace professeur ; renvoie true si des données en ligne ont été appliquées (il faut recharger). */
async function profSync() {
  const cfg = psCfg();
  if (!cfg) { psStatus('Sauvegarde en ligne : active la synchronisation dans le classeur (même code), l\'Espace professeur suivra.'); return false; }
  if (psBusy) return false; psBusy = true;
  try {
    const key = await crypto.subtle.importKey('raw', psU8(cfg.key), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    const st = psState(), local = psSnapshot(), hLocal = await psHash(local);
    const remote = await psGet(cfg);
    const localChanged = hLocal !== st.hash, remoteChanged = !!remote && remote.sha !== st.sha;
    // Version en ligne plus récente : on la FUSIONNE avec celle de cet appareil (on ne remplace jamais tout :
    // le 20/11/2026, un appareil presque vide avait ainsi effacé les plans de classe, les listes et les contrôles).
    let keys = local, applied = false;
    if (remoteChanged) {
      const u = psU8(remote.file.data);
      const d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, key, u.slice(12))));
      keys = psMerge(local, d.keys || {}, localChanged && !!st.sha);
      Object.entries(keys).forEach(([k, v]) => { if (psSynced(k) && localStorage.getItem(k) !== v) { localStorage.setItem(k, v); applied = true; } });
      if (await psHash(keys) === await psHash(Object.fromEntries(Object.entries(d.keys || {}).filter(([k]) => psSynced(k))))) {
        psSetState({ sha: remote.sha, hash: await psHash(psSnapshot()), last: Date.now() });
        psStatus('Sauvegarde en ligne : version la plus récente récupérée (' + new Date(remote.file.date).toLocaleString('fr-FR') + ').');
        return applied;
      }
    }
    if (localChanged || remoteChanged || !remote) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ keys, ai: psAiFiles() }))));
      const u = new Uint8Array(12 + ct.length); u.set(iv); u.set(ct, 12);
      const file = { type: 'prof-6e-sync', v: 1, salt: cfg.salt, date: new Date().toISOString(), data: psB64(u) };
      const body = { message: 'Espace professeur : enregistrement du ' + new Date().toLocaleString('fr-FR'), content: btoa(unescape(encodeURIComponent(JSON.stringify(file)))) };
      if (remote) body.sha = remote.sha;
      const r = await psFetch(cfg, '/contents/' + PSYNC_FILE, { method: 'PUT', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
      if (!r.ok) throw new Error(r.status === 409 || r.status === 422 ? 'conflit, nouvel essai bientôt' : 'GitHub ' + r.status);
      psSetState({ sha: (await r.json()).content.sha, hash: await psHash(psSnapshot()), last: Date.now() });
      if (applied) { psStatus('Sauvegarde en ligne : modifications des autres appareils ajoutées.'); return true; }
    }
    psStatus('Sauvegardé en ligne (dépôt privé, chiffré) · ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    return false;
  } catch (e) {
    psStatus('Sauvegarde en ligne impossible pour l\'instant (' + e.message + '). Nouvel essai automatique.');
    return false;
  } finally { psBusy = false; }
}
/** À l'ouverture de l'Espace professeur, puis toutes les 30 s tant qu'il est affiché, et quand on quitte la page */
function profSyncStart() {
  if (psTimer) return;
  const tick = async () => { if (location.hash.startsWith('#/prof') && profOpen() && await profSync()) location.reload(); };
  tick();
  psTimer = setInterval(() => { if (document.visibilityState === 'visible') tick(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && profOpen()) profSync(); });
}
function renderProf() {
  const host = document.getElementById('prof-list');
  if (host.dataset.ready) return;
  host.dataset.ready = '1';
  let folded = {};
  try { folded = JSON.parse(localStorage.getItem('revisions6e-prof-plie') || 'null') || {}; } catch (e) { folded = {}; }
  host.innerHTML = CHAPTERS.slice().reverse().map((c) => {
    const keys = Object.keys(GENS).filter((k) => GENS[k].ch === c.id && !GENS[k].hidden);
    const shut = c.id in folded ? folded[c.id] : c.num <= 4;
    return `<fieldset class="prof-ch${shut ? ' folded' : ''}" data-ch="${c.id}"><legend><button type="button" class="prof-fold" aria-expanded="${!shut}">Chapitre ${c.num} · ${c.title} <span class="prof-nb"></span></button>
      <button type="button" class="mini prof-all">tout cocher</button></legend>
      ${keys.map((k) => `<label class="prof-k"><input type="checkbox" value="${k}"> <span>${GENS[k].label}${GENS[k].slow ? ' <span class="small muted">(tracé)</span>' : ''}</span>
        <button type="button" class="mini prof-one" data-k="${k}" title="Copier le lien de cette seule notion">🔗 lien seul</button></label>`).join('')}
      <p class="small">Fiche de cours : <code class="prof-url">${siteURL()}#/${c.id}/fiche</code> <button type="button" class="mini prof-copy" data-url="${siteURL()}#/${c.id}/fiche">Copier</button></p>
    </fieldset>`;
  }).join('');
  const out = document.getElementById('prof-link'), nSel = document.getElementById('prof-n'), open = document.getElementById('prof-open'), projo = document.getElementById('prof-projo');
  const sel = () => [...host.querySelectorAll('input[type=checkbox]:checked')].map((i) => i.value);
  const update = () => {
    const ks = sel();
    host.querySelectorAll('.prof-ch').forEach((fs) => { const n = fs.querySelectorAll('input[type=checkbox]:checked').length; fs.querySelector('.prof-nb').textContent = n ? `(${n} cochée${n > 1 ? 's' : ''})` : ''; });
    if (!ks.length) { out.value = ''; out.placeholder = 'Coche au moins une notion ci-dessous.'; open.hidden = true; projo.hidden = true; return; }
    out.value = siteURL() + devoirHash(ks, nSel.value, profExtra());
    open.href = devoirHash(ks, nSel.value, profExtra()); open.hidden = false;
    projo.href = `#/projo/${ks.join(',')}`; projo.hidden = false;
  };
  host.addEventListener('change', update);
  nSel.addEventListener('change', update);
  // Classe et formulaire (Grist ou Google)
  const clInp = document.getElementById('prof-classe'), fInp = document.getElementById('prof-form'), fUse = document.getElementById('prof-form-use'), fSt = document.getElementById('prof-form-status'), fTest = document.getElementById('prof-form-test');
  const FKEY = 'revisions6e-form', GKEY = 'revisions6e-grist';
  const loadG = () => { try { return JSON.parse(localStorage.getItem(GKEY) || 'null'); } catch (e) { return null; } };
  const saveG = (g) => { try { if (g) localStorage.setItem(GKEY, JSON.stringify(g)); else localStorage.removeItem(GKEY); } catch (e) { /* rien */ } };
  /** destination actuellement reliée : segment à ajouter aux liens, ou null */
  const destSeg = () => {
    const pf = parsePrefill(fInp.value);
    if (pf && pf.entries.length === 6) return formToSeg(pf);
    const pg = parseGristUrl(fInp.value), g = loadG();
    if (pg && g && g.k === pg.k && g.v === pg.v) return gristToSeg(g);
    return null;
  };
  const say = (cls, html) => { fSt.className = 'small ' + cls; fSt.innerHTML = html; };
  const showForm = () => {
    const v = fInp.value.trim(), pf = parsePrefill(v), pg = parseGristUrl(v), g = loadG();
    fTest.hidden = !pg;
    fUse.disabled = !destSeg();
    if (!v) say('muted', 'Aucun formulaire relié : les élèves te donneront leur code ou une capture d\'écran.');
    else if (pf) say(pf.entries.length === 6 ? 'ok-t' : 'ko-t', pf.entries.length === 6 ? '✔ Formulaire Google relié : 6 questions détectées.' : `Il faut exactement 6 questions remplies dans le lien prérempli (j'en trouve ${pf.entries.length}).`);
    else if (pg && g && g.k === pg.k && g.v === pg.v) say(g.t ? 'ok-t' : 'warn-t', g.t ? '✔ Formulaire Grist relié : les résultats arriveront automatiquement dans ta table.' : 'Lien Grist reconnu, mais pas encore testé avec succès. Clique sur « Relier et tester ».');
    else if (pg) say('muted', 'Lien Grist reconnu. Clique sur « Relier et tester ».');
    else say('ko-t', 'Je ne reconnais pas ce lien : colle le lien du formulaire Grist publié (…/forms/…/…) ou le lien prérempli d\'un formulaire Google.');
  };
  fTest.addEventListener('click', async () => {
    const pg = parseGristUrl(fInp.value); if (!pg) return;
    fTest.disabled = true; say('muted', '⏳ Lecture du formulaire Grist…');
    let st;
    try { st = await gristStructure(pg); }
    catch (e) {
      saveG(null); fTest.disabled = false; showForm(); update();
      say('ko-t', `⚠ Grist ne laisse pas ce site lire le formulaire (${esc(e.message)}). Vérifie que le formulaire est bien publié, puis reteste. Si tu déplaces le site (sur la Forge par exemple), clique à nouveau sur « Relier et tester » depuis la nouvelle adresse.`);
      return;
    }
    const missing = GRIST_WANT.filter((w, i) => !st.cols[i]);
    if (!st.t || missing.length) { fTest.disabled = false; say('ko-t', `Il manque des champs dans ton formulaire : ${missing.map((w) => FORM_FIELDS[GRIST_WANT.indexOf(w)]).join(', ')}. Ajoute-les (avec ces noms exacts), publie à nouveau, puis reteste.`); return; }
    const g = { ...pg, t: st.t, c: st.cols };
    say('muted', '⏳ Envoi d\'une ligne d\'essai…');
    try { await gristSend(g, ['TEST', '—', '', 'Test de liaison du site', '', 'envoyé ' + nowStr()]); saveG(g); say('ok-t', '✔ Ça marche ! Une ligne « TEST » vient d\'arriver dans ta table Grist (tu peux la supprimer). Les liens de devoir enverront désormais les résultats automatiquement.'); }
    catch (e) { saveG(null); fTest.disabled = false; showForm(); update(); say('ko-t', `⚠ Grist a refusé la ligne d'essai (${esc(e.message)}). Les liens de devoir n'enverront rien tant que le test ne réussit pas : vérifie le formulaire, puis reteste.`); return; }
    fTest.disabled = false; fUse.disabled = false; fUse.checked = true; update();
    if (!fSt.className.includes('ok-t') && !fSt.className.includes('warn-t')) showForm();
  });
  window.profExtra = () => {
    let x = '';
    const c = (clInp.value || '').trim().replace(/\//g, '-').replace(/,/g, ' ');
    if (c) x += '/c=' + encodeURIComponent(c);
    if (document.getElementById('prof-once').checked) x += '/u';
    const d = destSeg();
    if (d && fUse.checked) x += d;
    return x;
  };
  try { fInp.value = localStorage.getItem(FKEY) || ''; } catch (e) { /* rien */ }
  fUse.checked = !!destSeg();
  fInp.addEventListener('input', () => { try { localStorage.setItem(FKEY, fInp.value.trim()); } catch (e) { /* rien */ } fUse.checked = !!destSeg(); showForm(); update(); });
  // Liste des classes du professeur (menu déroulant)
  const CKEY = 'revisions6e-classes', CLAST = 'revisions6e-classe-choisie';
  const clBox = document.getElementById('prof-classes-box'), clList = document.getElementById('prof-classes-list');
  const getClasses = () => { try { return (localStorage.getItem(CKEY) || '').split('\n').map((x) => x.trim()).filter(Boolean); } catch (e) { return []; } };
  const fillClasses = () => {
    const cl = getClasses(); let last = ''; try { last = localStorage.getItem(CLAST) || ''; } catch (e) { /* rien */ }
    clInp.innerHTML = `<option value="">${cl.length ? '— sans classe —' : '— ajoute tes classes avec ✏️ —'}</option>` + cl.map((c) => `<option${c === last ? ' selected' : ''}>${esc(c)}</option>`).join('');
  };
  fillClasses();
  if (!getClasses().length) clBox.hidden = false;
  document.getElementById('prof-classes-edit').addEventListener('click', () => { clList.value = getClasses().join('\n'); clBox.hidden = !clBox.hidden; if (!clBox.hidden) clList.focus(); });
  document.getElementById('prof-classes-save').addEventListener('click', () => {
    const cl = [...new Set(clList.value.split('\n').map((x) => x.trim()).filter(Boolean))];
    try { localStorage.setItem(CKEY, cl.join('\n')); } catch (e) { /* rien */ }
    clBox.hidden = true; fillClasses(); update();
  });
  clInp.addEventListener('change', () => { try { localStorage.setItem(CLAST, clInp.value); } catch (e) { /* rien */ } update(); });
  document.getElementById('prof-once').addEventListener('change', update);
  fUse.addEventListener('change', update);
  showForm();
  const copy = async (txt, btn) => {
    try { await navigator.clipboard.writeText(txt); } catch (e) { out.value = txt; out.select(); try { document.execCommand('copy'); } catch (_) { /* rien */ } }
    const old = btn.textContent; btn.textContent = '✔ Copié'; setTimeout(() => { btn.textContent = old; }, 1500);
  };
  host.addEventListener('click', (e) => {
    const fold = e.target.closest('.prof-fold');
    if (fold) {
      const fs = fold.closest('fieldset'); fs.classList.toggle('folded'); fold.setAttribute('aria-expanded', String(!fs.classList.contains('folded')));
      try { const f = JSON.parse(localStorage.getItem('revisions6e-prof-plie') || 'null') || {}; f[fs.dataset.ch] = fs.classList.contains('folded'); localStorage.setItem('revisions6e-prof-plie', JSON.stringify(f)); } catch (_) { /* rien */ }
      return;
    }
    const all = e.target.closest('.prof-all');
    if (all) { const fs = all.closest('fieldset'), cbs = [...fs.querySelectorAll('input')], on = !cbs.every((c) => c.checked); cbs.forEach((c) => { c.checked = on; }); update(); return; }
    const one = e.target.closest('.prof-one');
    if (one) { e.preventDefault(); copy(siteURL() + devoirHash([one.dataset.k], nSel.value, profExtra()), one); noteGiven([one.dataset.k], nSel.value); return; }
    const cp = e.target.closest('.prof-copy');
    if (cp) copy(cp.dataset.url, cp);
  });
  /* Devoir donné : quand le lien est copié pour une classe, une ligne DONNE-n part dans Grist (formulaire en mode automatique).
     Le widget « Mes devoirs » sait ainsi ce qui a été donné à chaque classe, et qui ne l'a pas encore fait, dès le premier jour. */
  const givenSt = document.getElementById('prof-given');
  const noteGiven = (keys, n) => {
    const dest = typeof profDest === 'function' ? profDest() : null, raw = (clInp.value || '').trim();
    if (!dest?.send || !fUse.checked || !raw || !keys.length) return;
    let sent = {}; try { sent = JSON.parse(localStorage.getItem('revisions6e-donnes') || '{}'); } catch (e) { sent = {}; }
    const d = new Date(), label = devoirLabel(keys), done = [];
    raw.split(',').map((x) => x.trim()).filter(Boolean).forEach((c) => {
      const k = `${normName(c)}|${label}|${n}`;
      if (sent[k] && d.getTime() - sent[k] < 3 * 864e5) { done.push(c); return; } // déjà noté ces 3 derniers jours
      sent[k] = d.getTime();
      dest.send(['(devoir donné)', `DONNE-${n}`, c, label, '', `donné ${nowStr(d)} · t=${d.getTime()}`])
        .then(() => { if (givenSt) { givenSt.className = 'small ok-t'; givenSt.textContent = `📌 Noté dans Grist : devoir donné à ${raw}.`; } })
        .catch(() => { delete sent[k]; try { localStorage.setItem('revisions6e-donnes', JSON.stringify(sent)); } catch (e) { /* rien */ } });
    });
    try { localStorage.setItem('revisions6e-donnes', JSON.stringify(sent)); } catch (e) { /* rien */ }
    if (givenSt && done.length) { givenSt.className = 'small muted'; givenSt.textContent = `📌 Déjà noté dans Grist pour ${done.join(', ')}.`; }
  };
  document.getElementById('prof-copy-link').addEventListener('click', (e) => { if (out.value) { copy(out.value, e.currentTarget); noteGiven(sel(), nSel.value); } });
  document.getElementById('prof-relock').addEventListener('click', () => { try { localStorage.removeItem(PROF_KEY); localStorage.removeItem('revisions6e-grist-key'); } catch (e) { /* rien */ } document.getElementById('gr-key').value = ''; document.getElementById('bilan-in').value = ''; document.getElementById('bilan-out').innerHTML = ''; renderProfLock(); });
  // Bilan des résultats (lignes copiées depuis Grist ou Google Sheets)
  setupBilan();
  const wUrl = siteURL().replace(/index\.html$/, '').replace(/\/?$/, '/') + 'bilan.html';
  document.getElementById('widget-url').textContent = wUrl;
  document.getElementById('widget-copy').addEventListener('click', (e) => copy(wUrl, e.currentTarget));
  // Bouton « Voir le bilan » : lien de la page Grist qui contient le widget
  const bl = document.getElementById('bilan-link'), bRow = document.getElementById('bilan-open-row'), bBtn = document.getElementById('bilan-open');
  const showBL = () => { const u = bl.value.trim(); const ok = /^https:\/\/\S+$/.test(u); bRow.hidden = !ok; if (ok) bBtn.href = u; };
  try { bl.value = localStorage.getItem('revisions6e-bilan-link') || ''; } catch (e) { /* rien */ }
  bl.addEventListener('input', () => { try { localStorage.setItem('revisions6e-bilan-link', bl.value.trim()); } catch (e) { /* rien */ } showBL(); });
  showBL();
  setupControles();
  update();
}

/* ---------- Bilan : une ligne par élève, à partir des lignes copiées ---------- */
const CODE_CELL = /^[0-9A-Za-z]{4}-?[0-9A-Za-z]{5}-?[0-9A-Za-z]{5}$/;
/** devoir déclaré « fait sur papier » : la colonne Code contient PAPIER-<nombre de questions> */
const PAPER_CELL = /^PAPIER-(\d+)$/;
/** Lit des lignes copiées (Grist : Prénom, Code, Classe, Devoir, Score, Détail ; Google Sheets : horodatage en plus ; ou « Prénom CODE ») */
function parseResultRows(text) {
  const rows = [];
  for (const line of String(text).split(/\r?\n/)) {
    if (!line.trim()) continue;
    const cells = line.split('\t').map((x) => x.trim());
    const pi = cells.findIndex((x) => PAPER_CELL.test(x));
    if (pi > 0) { rows.push({ name: cells[pi - 1] || '', classe: cells[pi + 1] || '', devoir: cells[pi + 2] || '', paper: Number(cells[pi].match(PAPER_CELL)[1]), valid: false, nameOk: false }); continue; }
    const ci = cells.findIndex((x) => CODE_CELL.test(x));
    let codeStr, name, classe = '', devoir = '';
    if (ci >= 0) { codeStr = cells[ci]; name = cells[ci - 1] || ''; classe = cells[ci + 1] || ''; devoir = cells[ci + 2] || ''; }
    else {
      const m = line.match(/([0-9A-Za-z]{4})[\s-]*([0-9A-Za-z]{5})[\s-]*([0-9A-Za-z]{5})\s*$/);
      if (!m) continue;
      codeStr = m[1] + m[2] + m[3]; name = line.slice(0, m.index).replace(/[:;,\-–\t]+\s*$/, '').trim();
    }
    const r = readCode(codeStr);
    const valid = !!r && !r.invalid;
    rows.push({ name, classe, devoir, code: codeStr, r: valid ? r : null, valid, nameOk: valid && !!normName(name) && h8(normName(name)) === r.name });
  }
  return rows;
}
/** Regroupe par devoir puis par élève (les devoirs « sur papier » sont gardés à part, à vérifier) */
function buildBilan(rows) {
  const ok = rows.filter((x) => (x.valid && x.nameOk) || x.paper);
  const devoirs = {};
  for (const x of ok) {
    const n = x.paper || x.r.n;
    const dk = `${x.devoir || 'Devoir'} — ${n} questions`;
    const D = devoirs[dk] || (devoirs[dk] = { label: dk, n, students: {}, last: 0 });
    if (!x.paper) D.last = Math.max(D.last, x.r.time);
    const sk = `${normName(x.classe)}|${normName(x.name)}`;
    const S = D.students[sk] || (D.students[sk] = { name: x.name, classe: x.classe, tries: [], paper: false });
    if (x.paper) S.paper = true; else S.tries.push(x.r);
  }
  for (const D of Object.values(devoirs)) {
    for (const S of Object.values(D.students)) {
      if (!S.tries.length) continue;
      S.tries.sort((p, q) => p.time - q.time);
      S.first = S.tries[0]; S.lastT = S.tries[S.tries.length - 1];
      S.best = S.tries.reduce((m, t) => (t.good > m.good || (t.good === m.good && t.helped < m.helped) ? t : m), S.tries[0]);
    }
  }
  return { devoirs: Object.values(devoirs).sort((p, q) => q.last - p.last), suspects: rows.filter((x) => !x.paper && (!x.valid || !x.nameOk)) };
}
/** Le prénom de la liste correspond-il au nom tapé par l'élève ? « Léa M. » = « Léa Martin » = « léa » (même prénom, initiale compatible) */
function sameStudent(listName, typed) {
  const tok = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[-']/g, '').replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
  const a = tok(listName), b = tok(typed);
  if (!a.length || !b.length) return false;
  if (a.join('') === b.join('')) return true;
  if (a[0] !== b[0]) return false;
  const ra = a.slice(1).join(''), rb = b.slice(1).join('');
  return !ra || !rb || ra.startsWith(rb) || rb.startsWith(ra);
}
const ROSTER_KEY = (c) => 'revisions6e-liste-' + normName(c || 'sans');
function setupBilan() {
  const ta = document.getElementById('bilan-in'), out = document.getElementById('bilan-out');
  let data = null, fDevoir = '', fClasse = '', crit = 'best';
  const scoreCls = (g, n) => { const r = g / n; return r >= 0.8 ? 'sc-ok' : r >= 0.5 ? 'sc-mid' : 'sc-ko'; };
  const pick2 = (S) => (crit === 'first' ? S.first : crit === 'last' ? S.lastT : S.best);
  function render() {
    if (!data) { out.innerHTML = ''; return; }
    const { devoirs, suspects } = data;
    if (!devoirs.length && !suspects.length) { out.innerHTML = '<p class="small ko-t">Je ne trouve aucun code dans ce que tu as collé. Copie bien les lignes de ta table (avec la colonne Code).</p>'; return; }
    let mine = []; try { mine = (localStorage.getItem('revisions6e-classes') || '').split('\n').map((x) => x.trim()); } catch (e) { /* rien */ }
    const classes = [...new Set([...devoirs.flatMap((D) => Object.values(D.students).map((S) => S.classe)), ...mine].filter(Boolean))].sort((p, q) => p.localeCompare(q, 'fr'));
    if (fDevoir && !devoirs.some((D) => D.label === fDevoir)) fDevoir = '';
    const D = devoirs.find((x) => x.label === fDevoir) || devoirs[0];
    if (D) fDevoir = D.label;
    let html = `<div class="bilan-filters">
      <label>Devoir : <select id="bf-dev">${devoirs.map((x) => `<option${x.label === fDevoir ? ' selected' : ''}>${esc(x.label)}</option>`).join('')}</select></label>
      <label>Classe : <select id="bf-cl"><option value="">Toutes</option>${classes.map((c) => `<option${c === fClasse ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
      <label>Score retenu : <select id="bf-crit"><option value="best"${crit === 'best' ? ' selected' : ''}>le meilleur essai</option><option value="first"${crit === 'first' ? ' selected' : ''}>le premier essai</option><option value="last"${crit === 'last' ? ' selected' : ''}>le dernier essai</option></select></label>
    </div>`;
    if (D) {
      const studs = Object.values(D.students).filter((S) => !fClasse || S.classe === fClasse).sort((p, q) => p.name.localeCompare(q.name, 'fr'));
      const online = studs.filter((S) => S.tries.length), paperOnly = studs.filter((S) => !S.tries.length);
      const sc = online.map((S) => pick2(S));
      const avg = sc.length ? sc.reduce((m, t) => m + t.good, 0) / sc.length : 0;
      const low = online.filter((S) => pick2(S).good / D.n < 0.5);
      html += `<p class="bilan-sum"><b>${online.length}</b> élève${online.length > 1 ? 's ont' : ' a'} fait ce devoir en ligne${fClasse ? ` en ${esc(fClasse)}` : ''}${online.length ? ` · moyenne <b>${fmt(Math.round(avg * 10) / 10)} / ${D.n}</b>` : ''}${low.length ? ` · <span class="ko-t">${low.length} sous la moitié</span>` : ''}${paperOnly.length ? ` · <span class="warn-t">📝 ${paperOnly.length} sur papier, à vérifier</span>` : ''}</p>`;
      html += `<div class="table-wrap"><table class="voc res-tab bilan"><thead><tr><th>Élève</th><th>Classe</th><th>Score retenu</th><th>Aide</th><th>Essais</th><th>Meilleur</th><th>Dernier envoi</th></tr></thead><tbody>${studs.map((S) => {
        const t = pick2(S);
        if (!S.tries.length) return `<tr class="paper-row"><td><b>${esc(S.name)}</b></td><td>${esc(S.classe || '—')}</td><td colspan="5"><span class="sc sc-paper">📝 Sur papier — à vérifier</span></td></tr>`;
        return `<tr><td><b>${esc(S.name)}</b></td><td>${esc(S.classe || '—')}</td><td><span class="sc ${scoreCls(t.good, D.n)}">${t.good} / ${D.n}</span>${S.paper ? ' <span class="small muted">+ papier</span>' : ''}</td><td>${t.helped ? `${t.helped} avec aide` : 'sans aide'}</td><td>${S.tries.length}</td><td>${S.best.good} / ${D.n}</td><td>${nowStr(new Date(S.lastT.time)).replace(/^le /, '')}</td></tr>`;
      }).join('')}</tbody></table></div>`;
      // Liste de classe : qui n'a pas fait le devoir ?
      if (fClasse) {
        let roster = ''; try { roster = localStorage.getItem(ROSTER_KEY(fClasse)) || ''; } catch (e) { /* rien */ }
        const names = roster.split(/\n+/).map((x) => x.trim()).filter(Boolean);
        const missing = names.filter((x) => !studs.some((S) => sameStudent(x, S.name)));
        html += `<div class="bilan-roster"><p>${names.length ? (missing.length ? `<b class="ko-t">Pas encore fait (${missing.length}) :</b> ${missing.map(esc).join(', ')}` : '<b class="ok-t">✔ Toute la classe a fait le devoir.</b>') : `Colle la liste des prénoms de la ${esc(fClasse)} pour voir qui n'a pas encore fait le devoir :`}</p>
          <details${names.length ? '' : ' open'}><summary class="small">Liste des élèves de ${esc(fClasse)} (un prénom par ligne, à coller une seule fois : elle sert pour tous les devoirs, sur cet appareil)</summary><textarea id="bf-roster" rows="5">${esc(roster)}</textarea></details></div>`;
      } else html += '<p class="small muted">Choisis une classe pour voir aussi qui n\'a pas encore fait le devoir.</p>';
      html += `<p><button type="button" class="btn" id="bf-copy">Copier ce bilan</button> <span class="small muted">(à coller dans un tableur ou pour Pronote)</span></p>`;
    }
    if (suspects.length) html += `<div class="bilan-sus"><p><b class="warn-t">⚠ ${suspects.length} ligne${suspects.length > 1 ? 's' : ''} à vérifier</b> <span class="small muted">(non comptée${suspects.length > 1 ? 's' : ''} dans le bilan)</span></p><ul class="small">${suspects.map((x) => `<li><b>${esc(x.name || '—')}</b> ${x.classe ? `(${esc(x.classe)})` : ''} : ${!x.valid ? `code « ${esc(x.code)} » non valide (erreur de recopie ou code inventé)` : 'ce code a été obtenu avec un autre prénom'}</li>`).join('')}</ul></div>`;
    out.innerHTML = html;
    out.querySelector('#bf-dev')?.addEventListener('change', (e) => { fDevoir = e.target.value; render(); });
    out.querySelector('#bf-cl')?.addEventListener('change', (e) => { fClasse = e.target.value; render(); });
    out.querySelector('#bf-crit')?.addEventListener('change', (e) => { crit = e.target.value; render(); });
    out.querySelector('#bf-roster')?.addEventListener('change', (e) => { try { localStorage.setItem(ROSTER_KEY(fClasse), e.target.value); } catch (_) { /* rien */ } render(); });
    out.querySelector('#bf-copy')?.addEventListener('click', async (e) => {
      const studs = Object.values(D.students).filter((S) => !fClasse || S.classe === fClasse).sort((p, q) => p.name.localeCompare(q.name, 'fr'));
      const tsv = ['Élève\tClasse\tScore\tSur\tAide\tEssais', ...studs.map((S) => { const t = pick2(S); return t ? `${S.name}\t${S.classe}\t${t.good}\t${D.n}\t${t.helped}\t${S.tries.length}` : `${S.name}\t${S.classe}\tpapier (à vérifier)\t${D.n}\t\t0`; })].join('\n');
      try { await navigator.clipboard.writeText(tsv); e.target.textContent = '✔ Copié'; } catch (_) { e.target.textContent = 'Copie impossible'; }
    });
  }
  const run = () => { data = ta.value.trim() ? buildBilan(parseResultRows(ta.value)) : null; render(); };
  ta.addEventListener('input', run);
  // Chargement automatique depuis Grist (clé API du professeur, gardée sur cet appareil)
  const DKEY = 'revisions6e-grist-doc', AKEY = 'revisions6e-grist-key', GKEY2 = 'revisions6e-grist';
  const dIn = document.getElementById('gr-doc'), kIn = document.getElementById('gr-key'), gSt = document.getElementById('gr-status'), gGo = document.getElementById('gr-load'), gForget = document.getElementById('gr-forget');
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { return ''; } return ''; };
  const parseDoc = (u) => { const m = String(u).trim().match(/^(https:\/\/[^\s?#]+?)\/(?:o\/[^/]+\/)?([A-Za-z0-9]{10,})(?:\/|$|\?|#)/); if (!m) return null; const base = String(u).trim().match(/^(https:\/\/[^/]+(?:\/o\/[^/]+)?)/)[1]; return { a: base, d: m[2] }; };
  const gsay = (cls, h) => { gSt.className = 'gr-status ' + cls; gSt.innerHTML = h; };
  async function loadGrist() {
    const doc = parseDoc(dIn.value), key = kIn.value.trim();
    if (!doc) { gsay('ko-t', 'Colle le lien de ton <b>document</b> Grist (l\'adresse affichée quand la table est ouverte).'); return; }
    if (!key) { gsay('ko-t', 'Colle ta clé API Grist.'); return; }
    let g = null; try { g = JSON.parse(ls(GKEY2) || 'null'); } catch (e) { g = null; }
    const table = (g && g.t) || 'Resultats';
    const cols = (g && g.c && g.c.every(Boolean)) ? g.c : ['Prenom', 'Code', 'Classe', 'Devoir', 'Score', 'Detail'];
    gGo.disabled = true; gsay('muted', '⏳ Chargement des résultats depuis Grist…');
    try {
      const r = await fetch(`${doc.a}/api/docs/${doc.d}/tables/${encodeURIComponent(table)}/records`, { headers: { Authorization: 'Bearer ' + key } });
      if (r.status === 401 || r.status === 403) throw new Error('clé refusée');
      if (r.status === 404) throw new Error(`table « ${table} » introuvable dans ce document`);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const recs = j.records || [];
      ls(DKEY, dIn.value.trim()); ls(AKEY, key);
      ta.value = recs.map((x) => cols.map((c) => String(x.fields?.[c] ?? '').replace(/[\t\n]/g, ' ')).join('\t')).join('\n');
      run();
      gsay('ok-t', `✔ ${recs.length} ligne${recs.length > 1 ? 's' : ''} chargée${recs.length > 1 ? 's' : ''} depuis Grist ${nowStr()}. Le bilan se mettra à jour tout seul à chaque ouverture de cet espace.`);
      gForget.hidden = false;
    } catch (e) {
      const cors = e instanceof TypeError;
      if (cors) {
        // la clé ne peut pas servir depuis ce site : on ne la garde pas
        ls(AKEY, null); kIn.value = ''; gForget.hidden = true;
        const det = ta.closest('details'); if (det) det.open = true;
      }
      gsay('warn-t', cors ? '⚠ Grist ne laisse pas ce site lire tes données (réglage de sécurité du serveur). J\'ai effacé ta clé de cet appareil ; tu peux aussi la supprimer dans Grist (Paramètres du profil → Clé API). Utilise le copier-coller juste en dessous : <kbd>Ctrl</kbd>+<kbd>A</kbd> et <kbd>Ctrl</kbd>+<kbd>C</kbd> dans ta table Grist, puis <kbd>Ctrl</kbd>+<kbd>V</kbd> dans la zone.'
        : `⚠ Chargement impossible : ${esc(e.message)}. Vérifie le lien du document et la clé, ou utilise le copier-coller ci-dessous.`);
    }
    gGo.disabled = false;
  }
  dIn.value = ls(DKEY); kIn.value = ls(AKEY);
  gForget.hidden = !kIn.value;
  gGo.addEventListener('click', loadGrist);
  gForget.addEventListener('click', () => { ls(AKEY, null); kIn.value = ''; gForget.hidden = true; gsay('muted', 'Clé oubliée sur cet appareil.'); });
  window._bilanAuto = () => { if (dIn.value && kIn.value) loadGrist(); };
  window._bilanAuto();
  document.getElementById('bilan-clear').addEventListener('click', () => { ta.value = ''; run(); });
  window._bilanTest = { parseResultRows, buildBilan };
}

/* =========================================================
   Mode vidéoprojecteur : #/projo/clé1,clé2
   ========================================================= */
/** Affiche la correction d'une question sans réponse de l'élève */
function revealAnswer(cur, q) {
  if (cur.reveal) return cur.reveal(q); // opérations posées pour de vrai (poser.js)
  if (q.querySelector('.board')) return { anim: !!cur.anim, msg: cur.anim ? '' : 'Construction à faire au tableau.' };
  if (cur._correct !== undefined) {
    q.querySelector(`.rb[data-o="${cur._correct}"]`).checked = true;
    return cur.check(q);
  }
  if (cur._items) {
    q.querySelectorAll('.cb').forEach((c, j) => { c.checked = cur._items[j].ok; });
    return cur.check(q);
  }
  if (cur._rb !== undefined) { const rb = q.querySelector(`.rb[data-o="${cur._rb}"]`); if (rb) rb.checked = true; }
  q.querySelectorAll('.ans').forEach((i) => { if (!i.value) i.value = i.classList.contains('frac') ? '1/10' : '0'; });
  const z = q.querySelector('.zbtn:not(.on), .gap:not(.on)'); if (z) z.click();
  q.querySelectorAll('.ordbtn').forEach((b) => b.click());
  const nl = q.querySelector('.nl'); if (nl && q.querySelector('.hit') && nl.dataset.sel === undefined) nl.dataset.sel = '-1';
  const res = cur.check(q) || { msg: '' };
  q.querySelectorAll('.ans').forEach((i) => { i.value = ''; i.classList.remove('wrong', 'right'); i.placeholder = '?'; });
  q.querySelectorAll('.bad, .on, .sel').forEach((e) => { if (!e.classList.contains('good')) e.classList.remove('bad', 'on', 'sel'); });
  q.querySelectorAll('.rk').forEach((e) => { e.textContent = ''; });
  const out = q.querySelector('.ord-out'); if (out) out.innerHTML = '';
  return res;
}
/** Réponse courte et bien visible pour le vidéoprojecteur ; remplit aussi les cases avec la bonne réponse si on peut la vérifier */
function projoShortAnswer(cur, q, res) {
  try {
    if (cur._correct !== undefined) { const t = document.createElement('div'); t.innerHTML = cur._opts[cur._correct]; return t.querySelector('svg, .p2-pose') ? '' : t.innerHTML; }
    if (cur._items) { const ok = cur._items.filter((it) => it.ok); return ok.every((it) => !/<svg/.test(it.html)) ? ok.map((it) => it.html).join(' &nbsp;·&nbsp; ') : ''; }
    const ins = [...q.querySelectorAll('.ans')];
    if (!ins.length || !res || !res.msg) return '';
    let vals = [];
    if (ins.length === 1) {
      const nums = [...res.msg.matchAll(/<b>([^<]*)<\/b>/g)].map((m) => { const x = m[1].replace(/[\s\u202f\u00a0]/g, '').match(/-?\d+(,\d+)?(\/\d+)?/); return x && x[0]; }).filter(Boolean);
      vals = nums.length ? [nums[nums.length - 1]] : [];
    } else vals = [...res.msg.matchAll(/<li>[^<]*=\s*([\d\s\u202f,]+)/g)].map((m) => m[1].replace(/[\s\u202f]/g, ''));
    if (vals.length !== ins.length) return '';
    // on vérifie sur une copie que ces valeurs sont bien acceptées
    const box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-9999px;top:0;width:800px';
    document.body.appendChild(box); box.innerHTML = cur.q; if (cur.mount) cur.mount(box);
    [...box.querySelectorAll('.ans')].forEach((i, j) => { i.value = vals[j]; });
    const chk = cur.check(box); box.remove();
    if (!chk || !chk.ok) return '';
    ins.forEach((i, j) => { i.value = vals[j]; i.classList.add('right'); });
    const last = ins[ins.length - 1], after = (last.nextSibling && last.nextSibling.nodeType === 3 ? last.nextSibling.textContent : '').trim().split(/\s/)[0];
    const unit = /^(°|cm|m|€|mm|km)$/.test(after) ? (after === '°' ? '°' : ' ' + after) : '';
    return vals[vals.length - 1] + unit;
  } catch (e) { return ''; }
}
let projo = null;
function routeProjo(spec) {
  const keys = (spec || '').split(',').filter((k) => GENS[k]);
  const page = document.querySelector('.page[data-p="projo"]');
  if (projo && projo.spec === spec) return keys.length ? GENS[keys[0]].ch : '';
  if (projo) projo.stop();
  const stage = page.querySelector('.projo-stage');
  if (!keys.length) { stage.innerHTML = '<p class="lead">Aucune notion choisie. Passe par l\'<a href="#/prof">Espace professeur</a>.</p>'; projo = null; return ''; }
  stage.innerHTML = `<div class="pj-bar">
      <span class="pj-tag"></span><span class="pj-count"></span><span class="pj-timer" aria-live="polite"></span>
      <span class="sep"></span>
      <select class="pj-time" aria-label="Minuteur"><option value="0">Sans minuteur</option><option value="30">30 s</option><option value="60">1 min</option><option value="90">1 min 30</option><option value="120">2 min</option></select>
      <button type="button" class="btn pj-full" title="Plein écran (F)">⛶ Plein écran</button>
      <a class="btn" href="#/prof" title="Quitter">✕</a>
    </div>
    <div class="pj-layout">
      <div class="pj-main"><div class="ex-q pj-q"></div></div>
      <aside class="pj-side">
        <div class="pj-answer" aria-live="polite"></div>
        <div class="ex-fb pj-fb"></div>
        <div class="ex-anim pj-anim"></div>
        <div class="ex-actions pj-actions">
          <button type="button" class="btn primary pj-reveal">👁 Afficher la réponse <kbd>R</kbd></button>
          <button type="button" class="btn pj-next">Question suivante <kbd>→</kbd></button>
        </div>
      </aside>
    </div>`;
  const $ = (s) => stage.querySelector(s);
  let cur = null, n = 0, last = null, t0 = 0, tick = null, revealed = false;
  const timeSel = $('.pj-time');
  try { timeSel.value = localStorage.getItem('revisions6e-projo-t') || '0'; } catch (e) { /* rien */ }
  function timer() {
    clearInterval(tick); const T = Number(timeSel.value); const el = $('.pj-timer');
    if (!T) { el.textContent = ''; el.className = 'pj-timer'; return; }
    t0 = Date.now();
    const upd = () => { const r = Math.max(0, T - Math.floor((Date.now() - t0) / 1000)); el.textContent = r ? `⏱ ${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}` : '⏰ Temps écoulé'; el.className = 'pj-timer' + (r <= 10 ? ' hot' : ''); if (!r) clearInterval(tick); };
    upd(); tick = setInterval(upd, 250);
  }
  function next() {
    const choices = keys.length > 1 ? keys.filter((k) => k !== last) : keys;
    last = pick(choices); n++;
    cur = wrapGen(last, false);
    revealed = false;
    $('.pj-tag').textContent = GENS[last].label; $('.pj-count').textContent = `Question ${n}`;
    $('.pj-q').innerHTML = cur.q; if (cur.mount) cur.mount($('.pj-q'));
    $('.pj-fb').className = 'ex-fb pj-fb'; $('.pj-fb').innerHTML = ''; $('.pj-anim').innerHTML = '';
    $('.pj-answer').className = 'pj-answer wait'; $('.pj-answer').innerHTML = '<p class="pj-wait">À vous de chercher…</p>';
    $('.pj-reveal').disabled = false; $('.pj-reveal').hidden = false;
    timer();
  }
  function reveal() {
    if (revealed) return; revealed = true;
    clearInterval(tick);
    const res = revealAnswer(cur, $('.pj-q'));
    const short = projoShortAnswer(cur, $('.pj-q'), res);
    $('.pj-q').querySelectorAll('input').forEach((i) => { i.disabled = true; });
    $('.pj-q').closest('.page').classList.add('done');
    $('.pj-answer').className = 'pj-answer';
    $('.pj-answer').innerHTML = short ? `<p class="pj-kicker">Réponse</p><p class="pj-big">${short}</p>` : res.anim ? '<p class="pj-kicker">Correction</p><p class="pj-mid">Regardez la construction :</p>' : (cur._correct !== undefined || cur._items) ? '<p class="pj-kicker">Réponse</p><p class="pj-mid">La bonne réponse est entourée en vert.</p>' : '';
    if (res.msg) { $('.pj-fb').className = 'ex-fb pj-fb pj-expl'; $('.pj-fb').innerHTML = res.msg; }
    if (res.anim) makePlayer($('.pj-anim'), cur.anim()).play();
    $('.pj-reveal').hidden = true;
  }
  const nextQ = () => { $('.pj-q').closest('.page').classList.remove('done'); next(); };
  $('.pj-reveal').addEventListener('click', reveal);
  $('.pj-next').addEventListener('click', nextQ);
  timeSel.addEventListener('change', () => { try { localStorage.setItem('revisions6e-projo-t', timeSel.value); } catch (e) { /* rien */ } if (!revealed) timer(); });
  const full = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.(); };
  $('.pj-full').addEventListener('click', full);
  const onKey = (e) => {
    if (!page.classList.contains('active') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'r' || e.key === 'R') { e.preventDefault(); reveal(); }
    else if (e.key === 'ArrowRight' || e.key === 'n' || e.key === 'N') { e.preventDefault(); nextQ(); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); full(); }
  };
  document.addEventListener('keydown', onKey);
  projo = { spec, stop() { clearInterval(tick); document.removeEventListener('keydown', onKey); } };
  next();
  return GENS[keys[0]].ch;
}

/* =========================================================
   Automatismes du jour : en priorité les points faibles,
   puis les notions déjà travaillées les moins réussies ou les plus anciennes
   ========================================================= */
const AUTO_N = 5, AUTO_WEAK = 3;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const dayDiff = (a, b) => Math.round((new Date(b.replace(/-/g, '/')) - new Date(a.replace(/-/g, '/'))) / 86400000);
function autoPlan() {
  const quick = Object.keys(GENS).filter((k) => !GENS[k].slow && !GENS[k].locked && !GENS[k].hidden);
  const weak = shuffle(Object.keys(stats._weak || {}).filter((k) => quick.includes(k))).slice(0, AUTO_WEAK);
  const now = Date.now();
  const practiced = quick.filter((k) => stats[k]?.total && !weak.includes(k));
  const score = (k) => { const s = stats[k]; const rate = s.ok / s.total; const age = Math.min(14, (now - (s.last || 0)) / 86400000); return (1 - rate) * 2 + age / 7 + Math.random() * 0.6; };
  const rev = practiced.sort((a, b) => score(b) - score(a)).slice(0, AUTO_N - weak.length);
  const plan = [...weak.map((k) => ({ k, why: 'weak' })), ...rev.map((k) => ({ k, why: 'rev' }))];
  if (plan.length < AUTO_N) {
    const seenCh = new Set(Object.keys(stats).filter((k) => GENS[k] && stats[k].total).map((k) => GENS[k].ch));
    if (!seenCh.size) seenCh.add(CHAPTERS[0].id);
    const pool = shuffle(quick.filter((k) => seenCh.has(GENS[k].ch) && !plan.some((p) => p.k === k)));
    while (plan.length < AUTO_N && pool.length) plan.push({ k: pool.shift(), why: 'new' });
  }
  return shuffle(plan);
}
function autoStatus() {
  const a = stats._auto || {};
  const t = today();
  const done = a.last === t;
  const alive = a.last && dayDiff(a.last, t) <= 1;
  return { done, streak: alive ? a.streak || 0 : 0 };
}
function renderAutoCard() {
  const el = document.getElementById('auto-card'); if (!el) return;
  const { done, streak } = autoStatus();
  const nWeak = Object.keys(stats._weak || {}).filter((k) => GENS[k] && !GENS[k].slow).length;
  el.innerHTML = `<a class="auto-card${done ? ' done' : ''}" href="#/auto">
    <span class="auto-ico">⚡</span>
    <span class="auto-txt"><b>Automatismes du jour</b><br><span class="small">${AUTO_N} questions rapides pour ne rien oublier${nWeak ? ` — en priorité tes ${nWeak} point${nWeak > 1 ? 's' : ''} faible${nWeak > 1 ? 's' : ''}` : ''}.</span></span>
    <span class="auto-st">${done ? '✔ Fait aujourd\'hui' : 'À faire'}${streak ? `<br><span class="small">🔥 ${streak} jour${streak > 1 ? 's' : ''} de suite</span>` : ''}</span></a>`;
}
let autoCtl = null;
function routeAuto() {
  const page = document.querySelector('.page[data-p="auto"]');
  const info = page.querySelector('.auto-info'), ex = page.querySelector('.auto-ex');
  let plan = autoPlan(), fixed = [];
  const describe = () => {
    const w = plan.filter((p) => p.why === 'weak').length, r = plan.length - w;
    info.innerHTML = `${w ? `<b>${w}</b> question${w > 1 ? 's' : ''} sur tes points faibles` : 'Aucun point faible en ce moment 🎉'}${r ? `, et <b>${r}</b> pour réviser des notions déjà travaillées` : ''}.
      ${plan.length ? '' : ''}<span class="small muted"> Les tracés (règle, compas…) restent dans « Mes erreurs » de chaque chapitre.</span>`;
  };
  describe();
  autoCtl = makeExercise(ex, null, {
    limit: plan.length, src: 'auto',
    restartLabel: 'Encore 5 questions',
    onResult(k, ok, w, lab) { if (w === 'fixed') fixed.push(lab); },
    onRestart() { plan = autoPlan(); fixed = []; describe(); },
    summary({ good, limit, helpedCount }) {
      const a = stats._auto || (stats._auto = {});
      const t = today();
      if (a.last !== t) { a.streak = a.last && dayDiff(a.last, t) === 1 ? (a.streak || 0) + 1 : 1; a.last = t; }
      a.best = Math.max(a.best || 0, a.streak); persist();
      const left = Object.keys(stats._weak || {}).filter((k) => GENS[k]).length;
      return `<div class="result">
        <p class="note">${good} / ${limit}</p>
        <p>${good === limit ? 'Parfait !' : good >= limit - 1 ? 'Très bien !' : 'Continue, c\'est en répétant qu\'on retient.'}${helpedCount ? ` (${helpedCount} avec de l'aide)` : ''}</p>
        <p>🔥 Série : <b>${a.streak} jour${a.streak > 1 ? 's' : ''}</b> d'automatismes${a.best > a.streak ? ` (record : ${a.best})` : ''}.</p>
        ${fixed.length ? `<p class="weak-note fixed">✨ Point${fixed.length > 1 ? 's' : ''} faible${fixed.length > 1 ? 's' : ''} corrigé${fixed.length > 1 ? 's' : ''} : ${fixed.join(', ')}</p>` : ''}
        {{LIST}}
        ${left ? `<p class="small">Il te reste ${left} point${left > 1 ? 's' : ''} faible${left > 1 ? 's' : ''} : ils reviendront demain.</p>` : ''}
        <p><a class="btn" href="#/">Retour à l'accueil</a></p></div>`;
    },
    makeGen() { let i = 0; return () => { const p = plan[i++] || plan[plan.length - 1]; return wrapGen(p.k); }; },
  });
}

/* =========================================================
   Navigation : #/chapitre/page, #/devoir/…, #/prof, #/projo/…, #/auto
   ========================================================= */
const WEAK_CTL = {};
function setChrome(ch, page, { pill = null, nav = '' } = {}) {
  document.querySelectorAll('.page').forEach((x) => x.classList.toggle('active', x === page));
  document.body.dataset.ch = ch || '';
  document.body.classList.toggle('projo-mode', page.dataset.p === 'projo');
  const chap = CHAPTERS.find((c) => c.id === ch);
  const elPill = document.getElementById('chap-pill');
  document.getElementById('logo-mark').innerHTML = chap ? chap.symbol : '<span>6<sup>e</sup></span>';
  elPill.hidden = !pill; if (pill) elPill.textContent = pill;
  document.getElementById('nav').innerHTML = nav;
}
function route() {
  stopSpeaking();
  let h = location.hash.replace(/^#\/?/, '');
  const special = (p, ch, title) => { setChrome(ch, document.querySelector(`.page[data-p="${p}"]`), { pill: 'Accueil' }); document.title = `${title} — Révisions 6e`; window.scrollTo(0, 0); };
  if (!h.startsWith('projo') && projo) { projo.stop(); projo = null; }
  if (h.startsWith('devoir/')) { const { ch } = routeDevoir(h.slice(7)); special('devoir', ch, 'Devoir'); return; }
  if (h === 'prof') { renderProfLock(); special('prof', '', 'Espace professeur'); return; }
  if (h.startsWith('projo')) { const ch = routeProjo(h.split('/')[1] || ''); special('projo', ch, 'Vidéoprojecteur'); return; }
  if (h === 'auto') { routeAuto(); special('auto', '', 'Automatismes du jour'); return; }
  if (h === 'jeux') { renderGamesHub(); special('salle-jeux', '', 'Jeux'); return; }
  const hors = h.startsWith('jeux/') && document.querySelector(`.page[data-ch="_"][data-game][data-p="${CSS.escape(h.slice(5))}"]`);
  if (hors) { special(hors.dataset.p, '', hors.dataset.gameName); return; }
  if (h === 'competences') { window.Competences?.page(); special('competences', '', 'Mes compétences'); return; }
  // « Mon contrôle » : l'élève doit être connecté au suivi (sinon son retravail ne compte pas)
  if ((h.startsWith('r/') || h === 'm' || h.startsWith('m/')) && window.Competences?.bloqueMonControle()) { retourSpec = null; special('retour', '', 'Mon contrôle'); return; }
  if (h.startsWith('r/')) { const ch = routeRetour(h.slice(2)); special('retour', ch, 'Mon contrôle'); return; }
  if (h === 'm' || h.startsWith('m/')) { routeMonCtl(decodeURIComponent(h.slice(2))); special('retour', '', 'Mon contrôle'); return; }
  if (h === 'accueil') h = '';
  let [ch, p] = h.split('/');
  if (!CHAPTERS.some((c) => c.id === ch && !c.locked)) { ch = ''; p = ''; }
  p = p || 'accueil';
  let page = document.querySelector(`.page[data-ch="${ch}"][data-p="${p}"]`);
  if (!page) { p = 'accueil'; page = document.querySelector(`.page[data-ch="${ch}"][data-p="accueil"]`); }
  const chap = CHAPTERS.find((c) => c.id === ch);
  if (chap) {
    const nWeak = weakKeys(ch).length;
    let all = [...document.querySelectorAll(`.page[data-ch="${ch}"]`)];
    const list = all.find((x) => x.dataset.gameList); // plusieurs jeux : un seul onglet « 🎮 Jeux »
    if (list) all = all.filter((x) => !x.dataset.game);
    const isGame = (x) => x.dataset.game || x.dataset.gameList;
    const nav = [...all.filter(isGame), ...all.filter((x) => !isGame(x))].map((x) =>
      `<a href="#/${ch}/${x.dataset.p}"${x === page || (x === list && page.dataset.game) ? ' aria-current="page"' : ''}${x.dataset.exam ? ' class="nav-exam"' : isGame(x) ? ' class="nav-game"' : ''}>${x.dataset.title}${x.dataset.p === 'erreurs' && nWeak ? ` <span class="count">${nWeak}</span>` : ''}</a>`).join('');
    setChrome(ch, page, { pill: `Chapitre ${chap.num} · ${chap.title}`, nav });
    document.querySelector('#nav [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    document.title = `${chap.title} — Révisions 6e`;
  } else {
    setChrome('', page);
    document.title = 'Révisions 6e — Mathématiques';
  }
  if (!ch) { renderChapters(); renderAutoCard(); window.Competences?.carteAccueil(); }
  else if (p === 'accueil') renderChapterHome(ch);
  else if (page.dataset.gameList) renderChapterGames(ch, page);
  else if (p === 'erreurs') WEAK_CTL[ch]?.renew();
  else if (page.dataset.exam) examGate(ch, page);
  window.scrollTo(0, 0);
}

/** Contrôle blanc : avertit si des types d'exercices du chapitre n'ont jamais été faits */
function examGate(ch, page) {
  const ex = page.querySelector('.exercise[data-exam]');
  page.querySelector('.exam-gate')?.remove();
  ex.hidden = false;
  const todo = Object.keys(GENS).filter((k) => GENS[k].ch === ch && !GENS[k].hidden && !GENS[k].locked && !(stats[k]?.total))
    .map((k) => ({ k, p: document.querySelector(`.page[data-ch="${ch}"] .exercise[data-gen="${k}"]`)?.closest('.page') }))
    .filter((x) => x.p);
  if (!todo.length) return;
  ex.hidden = true;
  const n = todo.length;
  ex.insertAdjacentHTML('beforebegin', `<div class="warnbox exam-gate" role="alert">
    <p><b>⚠️ Attention : tu n'as pas encore fait ${n > 1 ? `${n} types d'exercices` : 'un type d’exercice'} de ce chapitre.</b></p>
    <p>Le contrôle blanc pose des questions sur <b>tous</b> les types d'exercices. Entraîne-toi d'abord sur :</p>
    <ul>${todo.map((x) => `<li><a href="#/${ch}/${x.p.dataset.p}">${GENS[x.k].label}</a></li>`).join('')}</ul>
    <p><button type="button" class="btn">Faire quand même le contrôle</button></p></div>`);
  page.querySelector('.exam-gate button').addEventListener('click', () => { page.querySelector('.exam-gate').remove(); ex.hidden = false; });
}

/* =========================================================
   Démarrage
   ========================================================= */
/** Prépare une question « mélangée » (contrôle blanc, mes erreurs, devoir) */
function wrapGen(k, tag = true, hard = false, prog = true) {
  const useHard = !!(hard && (prog ? ctlHard(k, 2) : GENS[k].hard));
  const o = prog ? progDraw(k, useHard) : GENS[k].f(useHard);
  o.key = k;
  o.label = GENS[k].label;
  if (tag) o.q = `<p class="tag">${useHard ? '★ ' : ''}${GENS[k].label}</p>` + o.q;
  return o;
}

/** Ce qui n'est pas dans la fiche du chapitre ne sort plus, nulle part sur le site.
    Seule exception : les contrôles papier créés avant cette règle (sans « g »), dont les sujets et les pages QR doivent rester identiques.
    - hardOut : aucune question ★ pour ce type
    - out : questions écartées, repérées dans leur texte
    ⚠ Les contrôles papier « g: 2 » sont recalculés avec ces règles : ne plus les modifier une fois ces contrôles distribués.
    Pour changer la liste, créer PROG_RULES3 et une génération « g: 3 » (les anciens contrôles garderaient celle-ci). */
const PROG_RULES = {
  'd-noms': { hardOut: true }, // les segments ne sont vus qu'au chapitre 3
  'o-voc': { hardOut: true }, // « l'opération faite en dernier » : programme de 5e
  'o-par2': { out: /× \(\d+ \+ \(\d+ ×/ },
  'a-nature': { out: /le double|bissectrice|supplémentaire|complémentaire/ },
  'a-mesure': { out: /aucun côté/ },
  'a-calcul': { out: /supplémentaire de son complémentaire|bissectrice/ },
  't-3cotes': { out: /Peut-on construire/ }, // l'inégalité triangulaire : programme de 5e
  't-voc': { out: /Combien de triangles|quel angle est opposé/ },
  't-nature': { out: /rectangle isocèle|= 60°/ },
  't-180': { out: /prolonge|bissectrice/ },
  't-natang': { out: /prolonge|rectangle isocèle/ },
};
/** Ce type peut-il avoir une question ★ ? g : génération de règles (absente pour un ancien contrôle papier) */
const ctlHard = (k, g) => !!GENS[k]?.hard && !(g && PROG_RULES[k]?.hardOut);
/** Tire une question en écartant ce qui n'est pas dans la fiche (sans autre hasard que Math.random : fonctionne aussi avec une graine) */
function progDraw(k, hard) {
  const out = PROG_RULES[k]?.out;
  if (!out) return GENS[k].f(hard);
  for (let i = 0; i < 300; i++) { const o = GENS[k].f(hard); if (!out.test(plain(o.q))) return o; }
  return GENS[k].f(false);
}

/** Entraînement : une série finie et progressive (d'abord les bases, puis les ★), au lieu d'un compteur sans fin.
    La série doit faire voir tous les mots et toutes les subtilités du programme, sans en sortir (voir PROG_RULES).
    Les règles ci-dessous ne concernent que l'entraînement. Les fonctions d'exercice ne changent pas (sujets papier recalculés à partir d'une graine).
    - noHard : pas de ★ dans la série (les questions de base couvrent déjà tout)
    - qcm : nombre de questions à choix permises dans une série de tracés (1 par défaut)
    - key : ce qui distingue deux questions, quand le texte seul ne suffit pas (sinon le texte, et _forme si la fonction en donne une) */
const TRAIN_EASY = 4, TRAIN_HARD = 2, TRAIN_SLOW = 3, TRAIN_TRIES = 120;
const TRAIN_RULES = {
  't-cercle': { qcm: 2 }, // tous les mots de la définition, et un tracé
  // les questions de base contiennent déjà tous les cas ; les ★ n'en reprennent qu'une partie, et en feraient manquer dans la série
  'n-zeros': { noHard: true }, 'e-placer': { noHard: true }, 'e-comparer': { noHard: true }, 'e-intercaler': { noHard: true },
  'n-lettres': { key: (t) => (t.match(/unités? et|dixièmes?|centièmes?|millièmes?/g) || []).join(' ') },
};
const TRAIN_NAMES = /^(?:[A-Z]{1,3}|Léa|Tom|Inès|Noah|Jade|Yanis|Emma|Lucas|Noa|Sacha|Camille|Alix)$/;
const trainNorm = (s) => s.replace(/\d+(?:[,. ]\d+)*/g, '#').replace(/\p{L}+/gu, (w) => (TRAIN_NAMES.test(w) ? 'X' : w)).toLowerCase();
/** Ce qui distingue deux questions d'un même type : [forme de l'énoncé, bonne réponse d'un QCM ('' sinon)] */
function qSig(k, o) {
  const R = TRAIN_RULES[k] || {}, text = plain(o.q), stem = plain(o.q.replace(/<div class="choices[\s\S]*$/, ''));
  return [`s:${R.key ? R.key(text) : trainNorm(stem)}|${o._forme || ''}`, o._opts && o._correct !== undefined ? `a:${trainNorm(plain(o._opts[o._correct]))}` : ''];
}
/** Note d'une question face à celles déjà vues : bonne réponse nouvelle +2, forme nouvelle +1 (et le maximum possible) */
const qSigScore = (sig, seen) => [(sig[1] && !seen.has(sig[1]) ? 2 : 0) + (seen.has(sig[0]) ? 0 : 1), sig[1] ? 3 : 1];
const trainLen = (k) => (GENS[k].slow ? TRAIN_SLOW : TRAIN_EASY + (GENS[k].hard ? TRAIN_HARD : 0));
/** Tire les questions d'une série : à chaque fois, celle qui apporte une bonne réponse ou une forme de question pas encore vue */
function trainDraw(k) {
  const G0 = GENS[k], R = { ...PROG_RULES[k], ...TRAIN_RULES[k] }, seen = new Set();
  let n = 0, qcm = 0;
  return () => {
    n++;
    let hard = ctlHard(k, 2) && !R.noHard && n > TRAIN_EASY, best = null, bestScore = -1, bestKeys = [];
    for (let i = 0; i < TRAIN_TRIES && bestScore < 3; i++) {
      const o = G0.f(hard), text = plain(o.q);
      if (R.out?.test(text)) continue;
      // série de tracés : l'élève doit surtout tracer ; une seule question à choix, sauf règle contraire
      if (G0.slow && !o.q.includes('class="board"') && !o.inCol && qcm >= (R.qcm ?? 1)) continue;
      const [shape, answer] = qSig(k, o), [score] = qSigScore([shape, answer], seen);
      if (score > bestScore) { best = o; bestScore = score; bestKeys = [shape, answer]; }
      if (!seen.size) break; // première question : pas de choix à faire (le site en prépare une par exercice à l'ouverture)
    }
    if (!best) { hard = false; best = G0.f(false); }
    if (G0.slow && !best.q.includes('class="board"')) qcm++;
    bestKeys.filter(Boolean).forEach((x) => seen.add(x));
    return { hard, o: best };
  };
}
function trainGen(k) {
  const draw = trainDraw(k);
  return () => {
    const { hard, o } = draw();
    if (hard) o.q = '<p class="tag">★ Question plus difficile</p>' + o.q;
    return o;
  };
}
function trainSummary(k, { good, limit, helpedCount }) {
  const ch = GENS[k].ch, missed = limit - good;
  const msg = !missed ? `Tu as tout vu sur ce point${helpedCount ? '' : ', et sans aide'} : pas besoin d'aller plus loin. Passe à la suite !`
    : `Il reste ${missed} question${missed > 1 ? 's' : ''} à retravailler : ${missed > 1 ? 'elles t\'attendent' : 'elle t\'attend'} dans « Mes erreurs ».`;
  return `<div class="result"><p class="note">${good} / ${limit}</p><p><b>Série terminée.</b> ${msg}</p>{{LIST}}
    <p>${missed ? `<a class="btn primary" href="#/${ch}/erreurs">Retravailler mes erreurs →</a> ` : ''}<a class="btn${missed ? '' : ' primary'}" href="#/${ch}/controle">Faire le contrôle blanc →</a></p></div>`;
}

/** Contrôle blanc : chaque compétence une fois, les autres questions dans les compétences rapides en ★, et au moins 40 % de ★ */
const EXAM_N = 15, EXAM_HARD = 0.4;
function examPlan(keys) {
  const canHard = (k) => ctlHard(k, 2);
  const plan = shuffle([...keys]).slice(0, EXAM_N).map((k) => ({ k, hard: false }));
  const fast = keys.filter((k) => !GENS[k].slow), hardFast = fast.filter(canHard);
  let bag = shuffle([...(hardFast.length ? hardFast : fast.length ? fast : keys)]);
  while (plan.length < EXAM_N) {
    if (!bag.length) bag = shuffle([...(fast.length ? fast : keys)]);
    const k = bag.shift();
    plan.push({ k, hard: canHard(k) });
  }
  const missing = Math.ceil(EXAM_N * EXAM_HARD) - plan.filter((x) => x.hard).length;
  if (missing > 0) shuffle(plan.filter((x) => !x.hard && canHard(x.k))).slice(0, missing).forEach((x) => { x.hard = true; });
  return shuffle(plan);
}

document.addEventListener('DOMContentLoaded', () => {
  // Fichiers d'âges différents (cache du navigateur) : on prévient au lieu de laisser des boutons muets
  const vHtml = document.querySelector('meta[name="site-version"]')?.content;
  document.getElementById('site-version').textContent = 'version ' + SITE_VERSION;
  if (vHtml !== SITE_VERSION) {
    document.body.insertAdjacentHTML('afterbegin', `<div class="update-banner">🔄 Le site vient d'être mis à jour, mais ton navigateur garde une partie de l'ancienne version. Appuie sur <kbd>Ctrl</kbd>+<kbd>F5</kbd> (ou <kbd>Cmd</kbd>+<kbd>Maj</kbd>+<kbd>R</kbd> sur Mac). Si ce message revient, attends quelques minutes : GitHub met parfois un peu de temps à publier.</div>`);
  }
  // [[a|b]] -> fractions
  document.querySelectorAll('.page').forEach((el) => {
    if (el.innerHTML.includes('[[')) el.innerHTML = el.innerHTML.replace(/\[\[(.+?)\|(.+?)\]\]/g, (m, a, b) => F(a, b));
  });

  renderDroitesFiche();
  renderDec1Fiche();
  renderCercleFiche();
  renderDec2Fiche();

  // Lecture à voix haute des fiches
  if (CAN_SPEAK) {
    document.querySelectorAll('.page[data-p="fiche"] .card').forEach((card) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'mini say'; b.textContent = '🔊 Écouter';
      b.title = 'Écouter cette partie de la fiche';
      card.querySelector('h2').appendChild(b);
      b.addEventListener('click', () => speak(speechText(card), b));
    });
  }

  // Exercices d'entraînement
  document.querySelectorAll('.exercise[data-gen]').forEach((el) => {
    const id = el.dataset.gen;
    makeExercise(el, null, {
      key: id, limit: trainLen(id),
      makeGen: () => trainGen(id),
      summary: (r) => trainSummary(id, r),
      restartLabel: 'Refaire une autre série',
    });
    el.querySelector('.ex-score').insertAdjacentHTML('beforebegin', '<button type="button" class="mini ex-paper" title="Obtenir ces exercices sur une feuille à imprimer ou en PDF">📄 PDF</button>');
    el.querySelector('.ex-paper').addEventListener('click', () => printTraining(id));
  });

  // Contrôles blancs : voir examPlan
  document.querySelectorAll('.exercise[data-exam]').forEach((el) => {
    const ch = el.dataset.exam;
    makeExercise(el, null, {
      limit: EXAM_N, exam: true, ch,
      examKey: ch + ':controle',
      makeGen() {
        let keys = Object.keys(GENS).filter((k) => GENS[k].ch === ch && !GENS[k].locked && !GENS[k].hidden);
        if (!keys.length) keys = Object.keys(GENS).filter((k) => GENS[k].ch === ch && !GENS[k].hidden);
        const queue = examPlan(keys);
        return () => { const x = queue.shift(); return x ? wrapGen(x.k, true, x.hard) : wrapGen(pick(keys)); };
      },
    });
    el.querySelector('.ex-score')?.insertAdjacentHTML('beforebegin', '<button type="button" class="mini ex-paper" title="Obtenir un contrôle blanc sur une feuille à imprimer ou en PDF, avec son corrigé">📄 PDF</button>');
    el.querySelector('.ex-paper')?.addEventListener('click', () => printExam(ch));
  });

  // Mes erreurs : uniquement les types de questions ratés
  document.querySelectorAll('.exercise[data-weak]').forEach((el) => {
    const ch = el.dataset.weak;
    let last = null;
    WEAK_CTL[ch] = makeExercise(el, () => {
      const ks = weakKeys(ch);
      const sum = document.querySelector(`.page[data-ch="${ch}"][data-p="erreurs"] .weak-summary`);
      if (sum) sum.innerHTML = ks.length ? `<p><b>Tes points faibles :</b></p>${weakListHTML(ch)}` : '';
      if (!ks.length) {
        return { empty: true, q: `<div class="empty-state"><p class="big-emoji">🎉</p><p><b>Aucun point faible pour l'instant.</b></p><p>Quand tu rates une question, son type arrive ici. Il disparaît après ${NEED} réussites d'affilée sans indice.</p><p><a class="btn" href="#/${ch}/controle">Faire le contrôle blanc</a></p></div>` };
      }
      const choices = ks.length > 1 ? ks.filter((k) => k !== last) : ks;
      last = pick(choices);
      return wrapGen(last);
    }, { weakCh: ch });
  });

  document.getElementById('reset').addEventListener('click', () => {
    if (confirm('Effacer toute ta progression, dans tous les chapitres ?')) { stats = {}; persist(); route(); }
  });

  window.addEventListener('hashchange', route);
  route();
});

/* =========================================================
   Contrôles sur papier, évalués par compétences
   - le professeur coche des compétences (= types d'exercices du site) et colle sa liste d'élèves ;
   - le site imprime une feuille par élève (bande prénom à détacher + code anonyme), un corrigé,
     et un fichier texte pour la correction assistée par l'IA ;
   - après correction, il colle les niveaux (TB, MS, MF, MI) et imprime des étiquettes QR ;
   - le QR ouvre la page « Mon contrôle » (#/r/…) : corrigé de SON sujet, bilan, exercices de remédiation.
   Rien n'est stocké sur un serveur : le sujet est recréé à partir d'une « graine ».
   ========================================================= */
/** true pendant le tirage des questions d'un contrôle papier récent (lu par les générateurs) */
let CTL_PAPER = false;
/** Génération du contrôle papier en cours de calcul (-1 hors contrôle papier) : g 4 = sans « estimer un angle » */
let CTL_GEN = -1;
const CTL_STORE = 'revisions6e-controles', CTL_AMEN = 'revisions6e-amenages';
const LEVELS = ['TB', 'MS', 'MF', 'MI'];
const LEVEL_TXT = { TB: 'Très bonne maîtrise', MS: 'Maîtrise satisfaisante', MF: 'Maîtrise fragile', MI: 'Maîtrise insuffisante' };
const LV1 = { TB: 'T', MS: 'S', MF: 'F', MI: 'I' }, LV1R = { T: 'TB', S: 'MS', F: 'MF', I: 'MI' };

/* ---------- Hasard reproductible ---------- */
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash32(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function withSeed(seed, fn) { const orig = Math.random; Math.random = mulberry32(seed); try { return fn(); } finally { Math.random = orig; } }

/* ---------- Durée : temps estimé par question (minutes, version standard ; une question ★ compte 1,5 fois) ----------
   Estimations pour des 6e sur papier, à ajuster après quelques contrôles. Un nouveau type d'exercice peut
   donner son temps dans GENS (t: 2) ; sinon : 6 min pour un tracé, 2 min pour le reste. */
const CTL_T = {
  'd-codage': 1.5, 'd-appartient': 2, 'd-noms': 2.5, 'd-position': 1.5, 'd-prop': 2, 'd-perp': 6, 'd-par': 7,
  'n-rang': 1.5, 'n-combien': 2, 'n-tranches': 2, 'n-decomp': 2.5, 'n-zeros': 1.5, 'n-fracdec': 2, 'n-lettres': 2, 'n-formes': 2.5,
  'c-notation': 1.5, 'c-ecrire': 1.5, 'c-milieu': 2, 'c-tracer': 4, 'c-med-prop': 1.5, 'c-med-trace': 7, 'c-voc': 1.5, 'c-rd': 1.5, 'c-disque': 1, 'c-trace-cercle': 4,
  'e-lire': 2, 'e-placer': 2, 'e-comparer': 1.5, 'e-ranger': 3, 'e-intercaler': 2, 'e-encadrer': 2, 'e-arrondir': 2,
  'o-voc': 1.5, 'o-gauche': 1.5, 'o-par': 1.5, 'o-par2': 2, 'o-add': 3, 'o-mul': 4, 'o-pb': 4, 'o-pa': 3, 'o-ps': 3, 'o-pm': 4,
  'a-nom': 1.5, 'a-nature': 1, 'a-mesure': 2, 'a-construire': 4, 'a-calcul': 2.5, 'a-reco': 1.5, 'a-biss': 5,
  't-voc': 1.5, 't-nature': 1.5, 't-3cotes': 6, 't-angles': 6, 't-iso': 6, 't-rect': 6, 't-180': 2, 't-natang': 2, 't-cercle': 7, 't-droites': 1.5, 't-hauteur': 4, 't-mediane': 5,
};
const ctlT = (k) => GENS[k]?.t ?? CTL_T[k] ?? (GENS[k]?.slow ? 6 : 2);
const HARD_X = 1.5;

/* ---------- Compétences d'un contrôle ----------
   Les types d'exercices cochés sont regroupés par compétence (3 ou 4 par chapitre). Une compétence du contrôle est
   une clé de GENS (un seul type) ou plusieurs clés reliées par « ~ » (ex. « o-voc~o-gauche~o-par »).
   Chaque type d'une compétence a au moins une question ; les questions en plus vont aux types qui ne sont pas des tracés. */
const CTL_COMPS = [
  ['Points, droites : codage et notations', ['d-codage', 'd-noms', 'd-appartient']],
  ['Droites parallèles et perpendiculaires', ['d-position', 'd-prop']],
  ['Tracer une perpendiculaire, une parallèle', ['d-perp', 'd-par']],
  ['Lire et écrire les nombres', ['n-tranches', 'n-lettres', 'n-zeros']],
  ['Valeur des chiffres', ['n-rang', 'n-combien', 'n-decomp']],
  ['Fractions décimales et écritures', ['n-fracdec', 'n-formes']],
  ['Notations : segment, demi-droite, droite', ['c-notation', 'c-ecrire']],
  ['Milieu et médiatrice', ['c-milieu', 'c-med-prop']],
  ['Le cercle : vocabulaire, rayon, diamètre', ['c-voc', 'c-rd', 'c-disque']],
  ['Tracer : milieu, médiatrice, cercle', ['c-tracer', 'c-med-trace', 'c-trace-cercle']],
  ['Demi-droite graduée', ['e-lire', 'e-placer']],
  ['Comparer et ranger', ['e-comparer', 'e-ranger']],
  ['Intercaler, encadrer, arrondir', ['e-intercaler', 'e-encadrer', 'e-arrondir']],
  ['Vocabulaire et priorités de calcul', ['o-voc', 'o-prio', 'o-gauche', 'o-par', 'o-par2']],
  ['Calculs posés', ['o-add', 'o-mul', 'o-pa', 'o-ps', 'o-pm']],
  ['Résoudre un problème', ['o-pb']],
  ['Nommer et reconnaître des angles', ['a-nom', 'a-nature', 'a-reco']],
  ['Mesurer et calculer des angles', ['a-mesure', 'a-calcul']],
  ['Construire un angle, une bissectrice', ['a-construire', 'a-biss']],
  ['Vocabulaire et triangles particuliers', ['t-voc', 't-nature']],
  ['Les angles d\'un triangle', ['t-180', 't-natang']],
  ['Construire un triangle', ['t-3cotes', 't-angles', 't-iso', 't-rect', 't-cercle']],
  ['Hauteur, médiane, médiatrice', ['t-droites', 't-hauteur', 't-mediane']],
];
const CTL_MAXN = 9; // questions par compétence (un seul chiffre dans le lien du QR code)
const ctlSubs = (k) => String(k || '').split('~').filter((s) => GENS[s]);
const ctlCompOf = (k) => CTL_COMPS.find((g) => g[1].includes(k));
/** Nom d'une compétence du contrôle */
const ctlLabel = (k) => {
  const s = ctlSubs(k);
  if (!s.length) return String(k);
  if (s.length === 1) return GENS[s[0]].label;
  const g = ctlCompOf(s[0]);
  return g && s.every((x) => g[1].includes(x)) ? g[0] : s.map((x) => GENS[x].label).join(', ');
};
/** Types d'une compétence, pour l'afficher (vide pour un seul type) */
const ctlSubLabels = (k) => { const s = ctlSubs(k); return s.length > 1 ? s.map((x) => GENS[x].label).join(' · ') : ''; };
const ctlSlowK = (k) => { const s = ctlSubs(k); return s.length > 0 && s.every((x) => GENS[x].slow); }; // que des tracés : nombre de questions fixe
const ctlMinN = (k) => Math.max(1, ctlSubs(k).length);
/** Type de la question m d'une compétence : d'abord un de chaque, puis les types rapides à tour de rôle */
function ctlSubAt(k, m) {
  const s = ctlSubs(k), L = s.length;
  if (m < L) return s[m];
  const f = s.filter((x) => !GENS[x].slow);
  return f.length ? f[(m - L) % f.length] : s[m % L];
}
/** Numéros des questions ★ d'une compétence (les h dernières parmi celles qui peuvent l'être) */
function ctlHardIdx(k, n, h, can = (x) => !!GENS[x]?.hard) {
  if (ctlSubs(k).length <= 1) return new Set(h > 0 && can(ctlSubs(k)[0] || k) ? [...Array(n).keys()].slice(Math.max(0, n - h)) : []);
  const ix = [...Array(n).keys()].filter((m) => can(ctlSubAt(k, m)));
  return new Set(h > 0 ? ix.slice(Math.max(0, ix.length - h)) : []);
}
const ctlHardMax = (k, n) => ctlHardIdx(k, n, CTL_MAXN).size;
/** Exercices réunis en un seul sur le papier : ces types deviennent une seule question */
const CTL_MERGE = { 'o-prio': ['o-gauche', 'o-par', 'o-par2'] };
function ctlMerge(keys) {
  let out = keys.filter((k) => GENS[k] && !GENS[k].hidden);
  Object.entries(CTL_MERGE).forEach(([m, parts]) => {
    const at = out.findIndex((k) => parts.includes(k)); if (at < 0 || !GENS[m]) return;
    out = out.filter((k, i) => i === at || !parts.includes(k)); out[at] = m;
  });
  return out;
}
/** Tous les types d'exercices d'un chapitre, pour un contrôle */
const ctlChapterKeys = (ch) => Object.keys(GENS).filter((k) => GENS[k].ch === ch && !GENS[k].hidden);
/** Regroupe les types cochés par compétence (dans l'ordre de la liste) */
function ctlGroup(keys) {
  const out = [], at = new Map();
  keys.filter((k) => GENS[k]).forEach((k) => {
    const id = ctlCompOf(k)?.[0] || k;
    if (!at.has(id)) { at.set(id, out.length); out.push([]); }
    out[at.get(id)].push(k);
  });
  return out.map((s) => s.join('~'));
}

/** Plan d'un contrôle (version standard) : n = questions par compétence, h = combien sont ★ (plus difficiles) */
function ctlPlan(c) {
  if (Array.isArray(c.n)) return { n: c.n.map(Number), h: (c.h || c.n.map(() => 0)).map(Number), a: Array.isArray(c.a) ? c.a.map(Number) : null };
  return { n: c.k.map((k) => (ctlSlowK(k) ? ctlMinN(k) : Math.max(ctlMinN(k), Number(c.q) || 3))), h: c.k.map(() => 0) }; // anciens contrôles : q questions partout
}
/** Plan d'une copie : la version aménagée a une question de moins par compétence (sauf les tracés), parfois moins
    pour tenir sur la page (plan.a), et pas de ★ */
function ctlVer(plan, keys, ver) {
  return {
    // la version aménagée garde au moins une question de chaque type
    n: plan.n.map((x, i) => (!x || ver !== 'a' || ctlSlowK(keys[i]) ? x : Math.max(ctlMinN(keys[i]), plan.a ? plan.a[i] : x - 1))),
    h: plan.h.map((x, i) => (ver === 'a' || !ctlSubs(keys[i]).some((s) => GENS[s].hard) ? 0 : Math.min(x, plan.n[i]))),
  };
}
const ctlMinutes = (keys, p) => keys.reduce((s, k, i) => {
  const hs = ctlHardIdx(k, p.n[i], p.h[i]);
  for (let m = 0; m < p.n[i]; m++) s += ctlT(ctlSubAt(k, m)) * (hs.has(m) ? HARD_X : 1);
  return s;
}, 0);
/** Plan d'une copie. Feuille de rattrapage (c.rt) : chaque élève n'a que ses compétences (c.rt.m[n] = leurs numéros),
    les autres ont 0 question ; les numéros C1, C2… restent ceux du contrôle. */
function ctlPlanFor(c, n) {
  const p = ctlPlan(c), on = c.rt?.m?.[n];
  if (!on) return p;
  const z = (arr) => arr.map((x, i) => (on.includes(i) ? x : 0));
  return { ...p, n: z(p.n), h: z(p.h), a: p.a ? z(p.a) : null };
}
/** La compétence ci est-elle sur la copie n ? */
const ctlHas = (c, n, ci) => !c.rt?.m?.[n] || c.rt.m[n].includes(ci);
const planStr = (p) => p.n.map((x, i) => x + (p.h[i] ? 'h' + p.h[i] : '') + (p.a ? 'a' + p.a[i] : '')).join('-');
const planParse = (str) => {
  const parts = String(str || '').split('-').map((t) => t.match(/^(\d)(?:h(\d))?(?:a(\d))?$/));
  if (!parts.every(Boolean)) return null;
  return { n: parts.map((m) => Number(m[1])), h: parts.map((m) => Number(m[2] || 0)), a: parts.every((m) => m[3]) ? parts.map((m) => Number(m[3])) : null };
};

const CTL_TRIES = 40; // génération 8 : essais pour qu'une question ne ressemble pas à une autre du même type
const ctlWide = (x) => !!GENS[x.k].slow && !x.o?.inCol; // les demi-droites graduées restent dans les colonnes (place)
/** Les questions d'une copie : toujours les mêmes pour le même contrôle et le même numéro d'élève.
    Dans chaque compétence, les questions ★ sont les dernières. salt : autre tirage pour une copie qui ne tenait pas sur la page. */
/** Copies imprimées en noir et blanc : pas de consigne qui repose sur une couleur (contrôles depuis la génération 5).
    Un seul arc : « l'angle marqué par un arc » ; arc bleu à côté d'un arc rouge : l'arc bleu devient en pointillés. */
function paperColors(o, g = 99) {
  if (!(g >= 5) || !o?.q) return o;
  let q = o.q;
  q = q.replace(/tracé en <b class="red">rouge<\/b>/g, 'tracé en <b>gras</b>'); // cercle : l'élément demandé est tracé plus épais
  q = q.replace(/La figure verte est-elle/g, 'Cette figure est-elle');
  q = q.replace(/Les angles rouge et bleu sont/g, "Les deux angles marqués d'un arc sont"); // angles adjacents, opposés… : les deux arcs suffisent
  if (/f-arc-blue/.test(q) && /marqué en (<b>)?bleu/.test(q)) q = q.replace(/f-arc-blue/g, 'f-arc-blue f-arc-dash').replace(/marqué en (<b>)?bleu(<\/b>)?/g, "marqué par l'arc <b>en pointillés</b>");
  if (!/f-arc-blue/.test(q)) q = q.replace(/marqué en rouge/g, 'marqué par un arc');
  q = q.replace(/ \?<\/p>/g, '&nbsp;?</p>'); // le « ? » ne passe jamais seul à la ligne
  o.q = q; return o;
}
/* Ordre des questions d'une copie (contrôles depuis la génération 7) : pour mieux remplir les deux colonnes, les
   questions d'une même compétence peuvent changer d'ordre sur une copie. Le « tirage » d'une copie (salt) porte alors
   deux nombres : salt % 100 = autre tirage des nombres, Math.floor(salt / 100) = numéro de l'ordre (0 = ordre normal).
   Les groupes = suites de questions consécutives de la même compétence dans les colonnes ; numéro p ≥ 1 : p − 1 écrit
   en base mixte (factorielles des tailles des groupes), un code de Lehmer par groupe. */
const ctlFact = (k) => (k <= 1 ? 1 : k * ctlFact(k - 1));
function ctlColGroups(qs) {
  const gs = []; let cur = null;
  qs.forEach((x, j) => { if (ctlWide(x)) { cur = null; return; } if (cur && qs[j - 1].ci === x.ci && !ctlWide(qs[j - 1])) cur.push(j); else gs.push(cur = [j]); });
  return gs;
}
function ctlPermApply(qs, pm) {
  if (!pm) return qs;
  const out = [...qs]; let r = pm - 1;
  for (const gi of ctlColGroups(qs)) {
    const L = gi.length, f = ctlFact(L), d = r % f; r = Math.floor(r / f);
    const pool = [...gi]; let x = d; const ord = [];
    for (let k = L; k >= 1; k--) { const fk = ctlFact(k - 1), q = Math.floor(x / fk); x %= fk; ord.push(pool.splice(q, 1)[0]); }
    gi.forEach((pos, t) => { out[pos] = qs[ord[t]]; });
  }
  return out;
}
function ctlQuestions(id, n, ver, keys, plan, salt = 0, g = 0) {
  const p = ctlVer(plan, keys, ver);
  const pm = g >= 7 ? Math.floor(salt / 100) : 0; if (g >= 7) salt %= 100;
  // une graine par question : ajouter une question ou en rendre une ★ ne change pas les autres
  // x.k : le type d'exercice de la question ; x.ci : sa compétence
  CTL_GEN = g || 0; CTL_PAPER = g >= 3; // contrôles récents : questions faites pour le papier (pas de QCM « bien posée », pas de case de retenue)
  // génération 8 : deux questions du même type sur une copie ne se ressemblent pas (autre forme d'énoncé, autre bonne réponse) ;
  // la question est retirée avec des graines dérivées (#v1, #v2…), donc toujours la même pour la même copie
  const seen = {};
  let all;
  try { all = keys.flatMap((kc, ci) => {
    if (!ctlSubs(kc).length) return [];
    const hs = ctlHardIdx(kc, p.n[ci], p.h[ci], ctlSubs(kc).length > 1 ? (x) => !!GENS[x].hard : () => true);
    return Array.from({ length: p.n[ci] }, (_, m) => {
      const k = ctlSubAt(kc, m), hard = hs.has(m) && (!g || ctlHard(k, g));
      const draw = (v) => paperColors(withSeed(hash32(`${id}#${n}#${ci}#${m}${salt ? '#' + salt : ''}${v ? '#v' + v : ''}`), () => wrapGen(k, false, hard, !!g)), g);
      let o = draw(0);
      if (g >= 8) {
        const sn = seen[k] || (seen[k] = new Set());
        if (sn.size) {
          let [best, top] = qSigScore(qSig(k, o), sn);
          for (let v = 1; v <= CTL_TRIES && best < top; v++) { const o2 = draw(v), [sc] = qSigScore(qSig(k, o2), sn); if (sc > best) { o = o2; best = sc; } }
        }
        qSig(k, o).filter(Boolean).forEach((x) => sn.add(x));
      }
      return { k, ci, m, hard, o };
    });
  }); } finally { CTL_PAPER = false; CTL_GEN = -1; }
  // en pleine largeur à la fin de la feuille : placer un point sur une demi-droite graduée, puis les tracés (grande figure) ; le reste sur deux colonnes au-dessus
  const rank = (x) => (GENS[x.k].slow ? 2 : ctlWide(x) ? 1 : 0);
  const qs = ctlPermApply([0, 1, 2].flatMap((r) => all.filter((x) => rank(x) === r)), pm);
  // génération 7 : les chiffres juste/faux d'une compétence suivent l'ordre de la copie
  if (g >= 7) { const seen = {}; qs.forEach((x) => { x.m = seen[x.ci] = (seen[x.ci] ?? -1) + 1; }); }
  return qs;
}
/** Toutes les copies : meilleur ordre des questions s'il raccourcit la copie (c.r est modifié) */
function ctlBalanceAll(c) {
  const box = document.createElement('div'); box.className = CTL_MODE; box.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
  document.body.appendChild(box);
  const height = (i) => { box.innerHTML = sheetHTML(c, i); balanceSheet(box.firstElementChild); return box.querySelector('.ctl-in').getBoundingClientRect().height; };
  c.r = c.r || {};
  c.s.forEach((_, i) => {
    const n = i + 1, keep = c.r[n], h0 = height(i), pm = ctlBestPerm(c, i, box);
    const cur = Math.floor((Number(keep) || 0) / 100);
    if (!pm || pm === cur) return;
    c.r[n] = (Number(keep) || 0) % 100 + 100 * pm;
    if (height(i) > h0 - 1) { if (keep === undefined) delete c.r[n]; else c.r[n] = keep; } // pas mieux : on garde l'ordre d'avant
  });
  box.remove();
}
/** Meilleur ordre des questions de la copie i (génération 7) : celui qui équilibre le mieux les deux colonnes.
    Calcul fait à partir des hauteurs mesurées une fois (titre « C1 · … » compté sur la 1re question de chaque compétence). */
function ctlBestPerm(c, i, box) {
  const n = i + 1, base = ctlSalt(c, n) % 100, cc = { ...c, r: { ...(c.r || {}), [n]: base } };
  box.innerHTML = sheetHTML(cc, i);
  const qs = ctlQuestions(c.id, n, c.s[i][1], c.k, ctlPlanFor(c, n), base, c.g), secs = [...box.querySelectorAll('.ctl-q')];
  if (secs.length !== qs.length) return 0;
  const hd = (sec) => { const h = sec.querySelector('.ctl-ch'); if (!h) return 0; const cs = getComputedStyle(h); return h.getBoundingClientRect().height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
  const H = Math.max(0, ...secs.map(hd)), body = secs.map((sec) => sec.getBoundingClientRect().height - hd(sec));
  const gs = ctlColGroups(qs), cols = gs.flat(), total = gs.reduce((a, gi) => a * ctlFact(gi.length), 1);
  if (total <= 1 || total > 5000) return 0;
  let best = 0, bestV = Infinity;
  for (let p = 1; p <= total; p++) {
    const ord = ctlPermApply(qs, p), seq = cols.map((pos, t) => body[qs.indexOf(ord[pos])] + (t === 0 || ord[cols[t - 1]].ci !== ord[pos].ci ? H : 0));
    const tot = seq.reduce((a, b) => a + b, 0); let acc = 0, v = tot;
    for (let k = 1; k < seq.length; k++) { acc += seq[k - 1]; v = Math.min(v, Math.max(acc, tot - acc)); }
    if (v < bestV - 0.5) { bestV = v; best = p; }
  }
  return best === 1 ? 0 : best; // p = 1 : l'ordre normal
}
const ctlSalt = (c, n) => Number(c.r?.[n]) || 0;
const ctlCode = (id, n) => `${id}-${String(n).padStart(2, '0')}`;
const newCtlId = () => { let s = ''; for (let i = 0; i < 3; i++) s += B32[Math.floor(Math.random() * 32)]; return s; };

/** Niveau proposé à partir des réponses justes (1) / fausses (0) */
function levelFromBits(bits) {
  const n = bits.length, g = [...bits].filter((b) => b === '1').length;
  if (!n) return '';
  if (g === n) return 'TB';
  const r = g / n;
  return r >= 2 / 3 - 1e-9 ? 'MS' : r >= 1 / 3 - 1e-9 && g > 0 ? 'MF' : 'MI';
}

/* ---------- Mise en forme « papier » d'une question ---------- */
function paperHTML(html) {
  const d = document.createElement('div'); d.innerHTML = html;
  // ranger : la liste des nombres, puis une ligne de cases séparées par < ou >
  d.querySelectorAll('.ord').forEach((ord) => {
    const items = [...ord.querySelectorAll('.ordbtn')].map((b) => b.dataset.txt || b.textContent.trim());
    const sign = /décroissant/.test(d.textContent) ? ' &gt; ' : ' &lt; ';
    const p = document.createElement('div');
    p.innerHTML = `<p class="ord-list">${items.join(' ; ')}</p><p class="ord-ans">${items.map(() => '<span class="blank sm"></span>').join(sign)}</p>`;
    ord.replaceWith(...p.childNodes);
  });
  // rapporteur à lire : figure plus grande, pour lire les graduations
  if (/rapporteur/i.test(d.textContent)) d.querySelectorAll('svg.fig').forEach((f) => f.classList.add('fig-big'));
  // opération à poser (poser.js) : un cadre quadrillé à la place de la grille
  d.querySelectorAll('.pz-dir').forEach((h) => h.remove());
  d.querySelectorAll('p.small.muted').forEach((pp) => { if (/Case de retenue|ligne du haut est pour la/.test(pp.textContent)) pp.remove(); });
  d.querySelectorAll('.pz-host').forEach((h) => { const w = document.createElement('div'); w.className = 'work tall'; h.replaceWith(w); });
  // « sur ton cahier » : sur la copie, un cadre quadrillé pour poser l'opération ou écrire les étapes
  const cahier = [...d.querySelectorAll('p')].find((x) => /sur ton cahier/.test(x.textContent));
  if (cahier) {
    cahier.innerHTML = cahier.innerHTML.replace(/ sur ton cahier/g, ' dans le cadre');
    const w = document.createElement('div'); w.className = /multiplication|Pose/.test(cahier.textContent) ? 'work tall' : 'work';
    d.appendChild(w);
  } else if (d.querySelector('.form-lines') && !d.querySelector('svg') && /\?/.test(d.querySelector('.statement')?.textContent || '')) {
    // problème : un cadre pour les calculs, sous les réponses
    const w = document.createElement('div'); w.className = 'work'; d.appendChild(w);
  }
  // demi-droites graduées : on retire le blanc au-dessus et au-dessous
  d.querySelectorAll('svg.nl-svg').forEach((sv) => sv.setAttribute('viewBox', sv.querySelector('.pt-lbl') ? '0 10 720 102' : '0 14 720 98'));
  // comparer (<, > ou =) : on écrit le signe dans une case, à la place de « … » ; pas de cases à cocher
  d.querySelectorAll('.choices.signs').forEach((ch) => {
    const big = [...d.querySelectorAll('p.big')].find((x) => x.innerHTML.includes('…'));
    if (!big) return;
    big.innerHTML = big.innerHTML.replace('…', '<span class="blank sign"></span>');
    ch.remove();
  });
  d.querySelectorAll('input.ans').forEach((i) => { const sp = document.createElement('span'); sp.className = 'blank'; sp.textContent = ' '; i.replaceWith(sp); });
  d.querySelectorAll('input[type=radio], input[type=checkbox]').forEach((i) => { const sp = document.createElement('span'); sp.className = 'box'; sp.textContent = '☐'; i.replaceWith(sp); });
  d.querySelectorAll('button').forEach((b) => { const sp = document.createElement('span'); sp.className = b.className + ' as-text'; sp.textContent = b.textContent; b.replaceWith(sp); });
  d.querySelectorAll('.ord-out, .ord-reset').forEach((e) => e.remove());
  d.querySelectorAll('a').forEach((a) => a.replaceWith(document.createTextNode(a.textContent)));
  // choix longs : un par ligne
  d.querySelectorAll('.choices').forEach((ch) => {
    const t = [...ch.querySelectorAll('.choice')].map((c) => c.textContent.trim());
    if (t.some((x) => x.length > 24)) ch.classList.add('long');
    else if (!ch.querySelector('svg') && t.every((x) => x.length <= 8)) ch.classList.add('short'); // (AB), <, Oui… : plusieurs par ligne
  });
  // une ligne qui ne contient qu'une case (et un peu de texte) remonte à la fin de la consigne : gain de place
  d.querySelectorAll('p').forEach((pp) => {
    const prev = pp.previousElementSibling;
    if (!prev || prev.tagName !== 'P' || pp.classList.contains('ord-ans') || !pp.querySelector('.blank') || pp.querySelector('svg, img, table') || pp.textContent.trim().length > 16) return;
    prev.append(' ', ...pp.childNodes); pp.remove();
  });
  return d.innerHTML
    .replace(/Clique sur les nombres dans l'ordre\./g, '')
    .replace(/ : clique-les dans l'ordre\./g, '.')
    .replace(/Clique sur les <b>zéros inutiles<\/b> pour les barrer\./g, 'Barre les <b>zéros inutiles</b>.')
    .replace(/Clique entre les chiffres pour placer les espaces, afin que le nombre soit facile à lire\./g, 'Recopie ce nombre en plaçant les espaces, pour qu\'il soit facile à lire : <span class="blank long"></span>')
    .replace(/ : clique sur la bonne graduation\./g, ' sur la demi-droite graduée.')
    .replace(/Clique sur l'opération/g, 'Entoure l\'opération')
    .replace(/Clique entre deux chiffres du résultat pour placer la virgule\./g, 'Écris la virgule au bon endroit dans le résultat.');
}
/** Texte brut d'un morceau de HTML (fichier pour la correction assistée) ; strip = on retire tableaux et figures */
function plain(html, strip = false) {
  const d = document.createElement('div'); d.innerHTML = String(html || '');
  d.querySelectorAll('.frac').forEach((f) => { const [a, b] = f.children; if (a && b) f.textContent = ` ${a.textContent}/${b.textContent} `; });
  d.querySelectorAll(strip ? 'svg, table, .player, .nl, .p2-grid' : 'svg').forEach((e) => e.remove());
  d.querySelectorAll('u').forEach((u) => { u.textContent = `[${u.textContent}]`; });
  d.querySelectorAll('.ordbtn').forEach((e) => e.append(' ; '));
  d.querySelectorAll('td, th').forEach((e) => e.append(' | '));
  d.querySelectorAll('p, div, li, label, tr, br, h3, h4').forEach((e) => e.after(' '));
  return d.textContent.replace(/\s+/g, ' ').replace(/ ([.,;)])(?=\s|$)/g, '$1').trim();
}
const stripLinks = (html) => String(html || '').replace(/<a\b[^>]*>(.*?)<\/a>/g, '$1');

/** Zone de travail invisible, pour monter les figures avant de les copier */
function ctlWork() {
  let w = document.getElementById('ctl-work');
  if (!w) { w = document.createElement('div'); w.id = 'ctl-work'; w.setAttribute('aria-hidden', 'true'); document.body.appendChild(w); }
  return w;
}
/** HTML papier d'une question (les tracés : figure de départ en vraie grandeur) */
function questionPaper(o) {
  paperColors(o); // imprimé en noir et blanc : jamais de consigne qui repose sur une couleur
  if (!o.q.includes('class="board"')) return paperHTML(o.q);
  const body = ctlWork(); body.innerHTML = o.q;
  try { o.mount(body); } catch (e) { /* rien */ }
  const svg = body.querySelector('.geo-svg'), fig = svg ? svg.cloneNode(true) : null;
  if (fig) {
    // Vraie grandeur (1 unité = 1 cm). On ne garde en hauteur que la bande utile : figure de départ + construction attendue + marge
    let y0 = 0, h = 11;
    try {
      const boxes = [svg.querySelector('.g-objs'), svg.querySelector('.g-pts')].map((g) => g.getBBox()).filter((b) => b.width || b.height);
      let lo = Math.min(...boxes.map((b) => b.y)), hi = Math.max(...boxes.map((b) => b.y + b.height));
      const sc = o.anim?.(), P = sc?.pts || [];
      if (P.length) { lo = Math.min(lo, ...P.map((p) => p.y)); hi = Math.max(hi, ...P.map((p) => p.y)); }
      // tracés de droites (perpendiculaire, parallèle) : la droite traverse la feuille ; la zone utile est le cadre de l'animation
      if (!isFinite(lo - hi) || hi - lo > 10) { if (sc?.box) { lo = sc.box[1]; hi = sc.box[3]; } }
      lo = Math.max(0, lo - 0.9); hi = Math.min(11, hi + 0.9);
      if (isFinite(lo) && isFinite(hi) && hi - lo <= 10) { h = Math.max(6, Math.ceil(hi - lo)); y0 = Math.min(11 - h, Math.max(0, Math.floor((lo + hi) / 2 - h / 2))); }
    } catch (e) { /* figure entière */ }
    fig.querySelector('.g-prev')?.remove(); fig.classList.add('paper-geo'); fig.removeAttribute('style');
    if (h < 11) { fig.setAttribute('viewBox', `0 ${y0} 16 ${h}`); fig.style.height = h + 'cm'; }
  }
  const board = body.querySelector('.board'); board.innerHTML = '';
  if (fig) board.appendChild(fig);
  const html = paperHTML(body.innerHTML); body.innerHTML = '';
  return html;
}
/** Correction d'une question (texte de la correction, et bonne réponse pour les QCM) */
function questionAnswer(o) {
  const body = ctlWork(); body.innerHTML = o.q;
  try { o.mount?.(body); } catch (e) { /* rien */ }
  let msg = '', good = '';
  if (body.querySelector('.board')) msg = 'Construction : vérifier le tracé sur la copie.';
  else if (o.reveal) { try { msg = o.reveal(body, true).msg; } catch (e) { msg = ''; } good = o._good || ''; }
  else {
    try { const r = revealAnswer(o, body); msg = typeof r?.msg === 'string' ? r.msg : ''; } catch (e) { msg = ''; }
    if (o._correct !== undefined) {
      const order = [...o.q.matchAll(/data-o="(\d+)"/g)].map((m) => Number(m[1]));
      good = /choices[^"]*signs/.test(o.q) ? `signe écrit dans la case : ${plain(o._opts[o._correct])}` : `choix n° ${order.indexOf(o._correct) + 1} (dans l'ordre de la copie) : ${plain(o._opts[o._correct])}`;
    }
    if (o._holes) good = `cases à compléter, dans l'ordre de lecture (de haut en bas, de gauche à droite ; la case de retenue est en haut) : ${o._holes.join(' ; ')}`;
    if (o._items) {
      const ok = o._items.map((it, j) => (it.ok ? `n° ${j + 1} (${plain(it.html)})` : '')).filter(Boolean);
      good = ok.length ? 'cases à cocher : ' + ok.join(', ') : 'aucune case à cocher';
    }
  }
  body.innerHTML = '';
  return { msg, good };
}

/* ---------- Stockage des contrôles (sur cet appareil, et une copie dans Grist) ---------- */
const ctlAll = () => { try { return JSON.parse(localStorage.getItem(CTL_STORE) || '[]'); } catch (e) { return []; } };
function ctlSave(c) {
  const all = ctlAll().filter((x) => x.id !== c.id); all.unshift(c);
  try { localStorage.setItem(CTL_STORE, JSON.stringify(all.slice(0, 40))); } catch (e) { /* rien */ }
}
const ctlFind = (id) => ctlAll().find((c) => c.id === id);
function ctlValid(c) { return c && /^[0-9A-Z]{3}$/.test(c.id) && Array.isArray(c.k) && Array.isArray(c.s) && c.k.every((k) => typeof k === 'string'); }
/** Destination des résultats configurée dans l'Espace prof (pour les devoirs de remédiation) */
function profDest() {
  let url = '', g = null;
  try { url = localStorage.getItem('revisions6e-form') || ''; g = JSON.parse(localStorage.getItem('revisions6e-grist') || 'null'); } catch (e) { /* rien */ }
  const pf = parsePrefill(url);
  if (pf && pf.entries.length === 6) return { seg: formToSeg(pf), send: (v) => sendToForm(pf, v) };
  const pg = parseGristUrl(url);
  if (pg && g && g.k === pg.k && g.v === pg.v) return { seg: gristToSeg(g), send: g.t ? (v) => gristSend(g, v) : null };
  return null;
}
const amenGet = (classe) => { try { return (JSON.parse(localStorage.getItem(CTL_AMEN) || '{}'))[normName(classe || 'sans')] || []; } catch (e) { return []; } };
function amenSet(classe, list) {
  try { const all = JSON.parse(localStorage.getItem(CTL_AMEN) || '{}'); all[normName(classe || 'sans')] = list; localStorage.setItem(CTL_AMEN, JSON.stringify(all)); } catch (e) { /* rien */ }
}

/* ---------- Fenêtre d'impression ---------- */
function printWindow(title, bodyHTML, extraCSS = '', after, backHash = '#/prof') {
  const w = window.open('', '_blank');
  if (!w) { alert('Ton navigateur a bloqué la fenêtre d\'impression. Autorise les fenêtres pop-up pour ce site, puis recommence.'); return null; }
  const css = new URL('style.css?v=' + SITE_VERSION, location.href).href;
  w.document.open();
  // bouton « Revenir au site » : ferme cette fenêtre (ouverte par le site) ; sinon, recharge le site à cet endroit
  const back = `<div class="no-print ctl-back"><button type="button" class="btn" onclick="window.close(); setTimeout(function () { location.href = '${siteURL()}${backHash}'; }, 400);">← Revenir au site</button></div>`;
  w.document.write(`<!doctype html><html lang="fr" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap"><link rel="stylesheet" href="${css}"><link rel="stylesheet" href="${css.replace('style.css', 'chapitres-p2.css')}"><style>${extraCSS}</style></head><body class="print-doc">${back}${bodyHTML}</body></html>`);
  w.document.close();
  const go = () => { try { after?.(w); } catch (e) { /* rien */ } };
  if (w.document.readyState === 'complete') setTimeout(go, 300); else w.addEventListener('load', go);
  return w;
}

/* ---------- Sujets ---------- */
function sheetHTML(c, i) {
  const [name, ver] = c.s[i], n = i + 1, code = ctlCode(c.id, n);
  const qs = ctlQuestions(c.id, n, ver, c.k, ctlPlanFor(c, n), ctlSalt(c, n), c.g);
  const date =new Date(c.d).toLocaleDateString('fr-FR');
  return `<div class="ctl-sheet${ver === 'a' ? ' ver-a' + (c.as ? ' ver-a-std' : '') : ''}" data-code="${code}"><div class="ctl-in">
    <div class="ctl-band"><span>Prénom : <b>${esc(name)}</b></span><span>${[c.c, c.t, date].filter(Boolean).map(esc).join(' · ')}</span></div>
    <div class="ctl-cut"></div>
    <div class="ctl-head">
      <div class="ctl-code">${window.qrSVG ? qrSVG(siteURL() + '#/m/' + code, 'L') : ''}<b>${code}</b></div>
      <div class="ctl-title"><b>${esc(c.t)}</b></div>
      <table class="ctl-grid"><tr><th>Compétence</th><th>TB</th><th>MS</th><th>MF</th><th>MI</th></tr>
        ${c.k.map((k, ci) => (ctlHas(c, n, ci) ? `<tr><td>C${ci + 1} · ${esc(ctlLabel(k))}</td><td></td><td></td><td></td><td></td></tr>` : '')).join('')}</table>
    </div>
    <div class="ctl-qs ctl-cols"><div class="ctl-col">${qs.map((x, j) => {
      const first = j === 0 || qs[j - 1].ci !== x.ci;
      return `${ctlWide(x) && (j === 0 || !ctlWide(qs[j - 1])) ? '</div><div class="ctl-col"></div></div><div class="ctl-wide">' : ''}<section class="pq ctl-q" data-k="${x.k}">${first ? `<h3 class="ctl-ch">C${x.ci + 1} · ${esc(ctlLabel(c.k[x.ci]))}</h3>` : ''}<div class="ctl-qb"><span class="ctl-num"><span class="qn">${j + 1}</span>${x.hard ? '<span class="ctl-star" title="Question un peu plus difficile">★</span>' : ''}</span><div class="ctl-qt">${questionPaper(x.o)}</div></div></section>`;
    }).join('')}${qs.some(ctlWide) ? '' : '</div><div class="ctl-col"></div>'}</div>
  </div></div>`;
}
/* Mise en page à l'impression.
   Chrome / Edge : marges de page à 0 (pas d'adresse imprimée), copie = page A4 entière avec marges intérieures.
   Safari, Firefox… (qui imposent parfois leurs propres marges) : copie un peu plus petite, qui tient dans la zone imprimable. */
const CTL_BLINK = typeof navigator !== 'undefined' && !!(navigator.userAgentData || /(Chrome|Chromium|Edg)\//.test(navigator.userAgent)) && !/Firefox|CriOS|FxiOS/.test(navigator.userAgent);
const CTL_MODE = CTL_BLINK ? 'pm-full' : 'pm-safe';
// hauteur utile d'une copie, moins 6 mm de sécurité (à l'impression, les retours à la ligne peuvent changer un peu)
const CTL_LIMIT = CTL_BLINK ? 272 : 256;
const CTL_SLACK = 6;
/** Deux colonnes construites à la main (les colonnes CSS ne s'impriment pas pareil partout) :
    toutes les questions sont d'abord dans la colonne de gauche ; on coupe la liste là où les deux colonnes sont le plus égales. */
function balanceSheet(sheet) {
  sheet.querySelectorAll('.ctl-cols').forEach((cols) => {
    const [L, R] = cols.querySelectorAll(':scope > .ctl-col'); if (!L || !R) return;
    while (R.firstChild) L.appendChild(R.firstChild);
    const qs = [...L.children], h = qs.map((q) => q.getBoundingClientRect().height);
    const tot = h.reduce((a, b) => a + b, 0);
    let best = qs.length, bestMax = tot, acc = 0;
    for (let k = 1; k < qs.length; k++) { acc += h[k - 1]; const m = Math.max(acc, tot - acc); if (m < bestMax - 0.5) { bestMax = m; best = k; } }
    qs.slice(best).forEach((q) => R.appendChild(q));
  });
}
/** Copies mises en page (colonnes équilibrées), rendues hors écran dans cette page */
function renderSheets(c, idx) {
  const box = document.createElement('div'); box.className = CTL_MODE; box.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
  document.body.appendChild(box);
  const out = idx.map((i) => { box.innerHTML = sheetHTML(c, i); balanceSheet(box.firstElementChild); return box.innerHTML; });
  box.remove(); return out;
}
/** Codes des copies qui dépassent une page A4 (mesure hors écran, largeur imprimable 190 mm) */
function ctlOverflow(c, only) {
  const box = document.createElement('div'); box.className = CTL_MODE; box.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
  box.innerHTML = '<div style="height:100mm;width:1px"></div>'; document.body.appendChild(box);
  const mm = box.firstElementChild.getBoundingClientRect().height / 100, over = [];
  // une copie = une page A4 de 296 mm, marges intérieures 9 mm : 278 mm utiles ; on garde 3 mm de sécurité
  const tooBig = (i) => { box.innerHTML = sheetHTML(c, i); balanceSheet(box.firstElementChild); return box.querySelector('.ctl-in').getBoundingClientRect().height > CTL_LIMIT * mm; };
  (only || c.s.map((_, i) => i)).forEach((i) => {
    let big = tooBig(i);
    // génération 7 : une copie qui dépasse essaie d'abord un autre ordre de ses questions (colonnes mieux remplies)
    if (big && c.g >= 7) {
      const n = i + 1, keep = c.r?.[n], pm = ctlBestPerm(c, i, box);
      if (pm) { c.r = c.r || {}; c.r[n] = (Number(keep) || 0) % 100 + 100 * pm; big = tooBig(i); if (big) { if (keep === undefined) delete c.r[n]; else c.r[n] = keep; } }
    }
    if (big) over.push(ctlCode(c.id, i + 1));
  });
  box.remove(); return over;
}
/** Plan automatique : on ajoute des questions (compétences les moins fournies d'abord) tant que la durée visée
    n'est pas atteinte et que la page tient ; si la page est pleine avant, des questions deviennent ★ (plus difficiles).
    La mise en page est testée sur quelques copies (3 standard + 1 aménagée), puis vérifiée sur toutes. */
function ctlAutoPlan(c, target = 30) {
  const K = c.k, am = [], st = [];
  c.s.forEach(([, v], i) => (v === 'a' ? am : st).push(i));
  const idx = st.length ? st.slice(0, 3) : am.slice(0, 1); // échantillon pour aller vite
  const p = { n: K.map((k) => ctlMinN(k)), h: K.map(() => 0), a: null }; // au moins une question de chaque type
  const nMax = (i) => Math.min(CTL_MAXN, Math.max(6, ctlMinN(K[i]) + 3)), tNext = (i) => ctlT(ctlSubAt(K[i], p.n[i]));
  const hardMax = (i) => ctlHardIdx(K[i], p.n[i], CTL_MAXN, (x) => ctlHard(x, c.g)).size;
  const T = () => ctlMinutes(K, p);
  // Une copie qui déborde peut recevoir un autre tirage (d'autres nombres, une autre figure) : salts[numéro] = tirage
  let salts = {};
  const cfg = () => ({ ...c, n: p.n, h: p.h, a: p.a, as: p.as, r: salts });
  const overIdx = (list) => ctlOverflow(cfg(), list).map((code) => parseInt(code.split('-')[1], 10) - 1);
  const fixCopies = (list, tries = 12) => {
    const bad = [];
    for (const i of overIdx(list)) {
      let ok = false;
      const before = salts[i + 1]; // tirage qui faisait tenir cette copie avant l'essai : on le remet si rien ne marche
      for (let sl = 1; sl <= tries && !ok; sl++) { salts[i + 1] = sl; ok = !overIdx([i]).length; }
      if (!ok) { if (before === undefined) delete salts[i + 1]; else salts[i + 1] = before; bad.push(i); }
    }
    return bad;
  };
  const fits = (list) => !fixCopies(list, 8).length; // une copie qui dépasse essaie jusqu'à 8 autres tirages (et un autre ordre des questions)
  const full = new Set(), hfull = new Set();
  const startOk = fits(idx);
  // 1. on ajoute des questions (compétences les moins fournies d'abord) tant que la durée n'est pas atteinte et que la page tient
  for (let g = 0; g < 60 && startOk && T() < target - 1; g++) {
    const cand = K.map((_, i) => i).filter((i) => !ctlSlowK(K[i]) && !full.has(i) && p.n[i] < nMax(i));
    if (!cand.length) break;
    const r = (i) => p.n[i] / ctlMinN(K[i]); // compétences les moins fournies, par type d'exercice
    const i = cand.reduce((a, b) => (r(b) < r(a) || (r(b) === r(a) && tNext(b) < tNext(a)) ? b : a));
    if (T() + tNext(i) > target + 2 && T() >= target - 3) break; // déjà assez près : on ne dépasse pas trop
    const sv = { ...salts }; p.n[i]++;
    if (!fits(idx)) { p.n[i]--; salts = sv; full.add(i); }
  }
  // 2. page pleine avant la durée visée : des questions deviennent ★ (même place, plus de temps)
  const upgrade = (list) => {
    for (let g = 0; g < 60 && T() < target - 1; g++) {
      const cand = K.map((_, i) => i).filter((i) => p.h[i] < hardMax(i) && !hfull.has(i));
      if (!cand.length) break;
      const i = cand.reduce((a, b) => (p.h[b] / p.n[b] < p.h[a] / p.n[a] ? b : a));
      const sv = { ...salts }; p.h[i]++;
      if (!fits(list)) { p.h[i]--; salts = sv; hfull.add(i); }
    }
  };
  if (startOk) upgrade(idx);
  // 3. toutes les copies standard : autres tirages si besoin ; sinon une question de moins pour tout le monde
  for (let g = 0; g < 12 && st.length && fixCopies(st).length; g++) {
    const cand = K.map((_, i) => i).filter((i) => !ctlSlowK(K[i]) && p.n[i] > ctlMinN(K[i]));
    if (!cand.length) break;
    const i = cand.reduce((a, b) => (p.n[b] > p.n[a] ? b : a));
    p.n[i]--; p.h[i] = Math.min(p.h[i], p.n[i]); salts = {};
  }
  hfull.clear(); if (st.length) upgrade(st);
  // 4. version aménagée : une question de moins par compétence ; si sa page déborde (police plus grande), encore une de moins ;
  //    au minimum (une question de chaque type), la police redevient celle des autres copies
  let amOver = false;
  if (am.length) {
    p.a = K.map((k, i) => (ctlSlowK(k) ? p.n[i] : Math.max(ctlMinN(k), p.n[i] - 1)));
    for (let g = 0; g < 21 && fixCopies(am).length; g++) {
      const cand = K.map((_, i) => i).filter((i) => !ctlSlowK(K[i]) && p.a[i] > ctlMinN(K[i]));
      if (!cand.length) {
        if (!p.as) { p.as = 1; am.forEach((i) => delete salts[i + 1]); continue; }
        amOver = true; break;
      }
      p.a[cand.reduce((a, b) => (p.a[b] > p.a[a] ? b : a))]--;
      am.forEach((i) => delete salts[i + 1]);
    }
    if (p.a.every((x, i) => ctlSlowK(K[i]) || x === Math.max(ctlMinN(K[i]), p.n[i] - 1))) p.a = null; // règle habituelle : pas besoin de l'écrire
  }
  // on ne garde que les tirages utiles
  Object.keys(salts).forEach((nn) => { const keep = salts[nn]; delete salts[nn]; if (overIdx([Number(nn) - 1]).length) salts[nn] = keep; });
  // génération 7 : chaque copie prend l'ordre de ses questions qui équilibre le mieux les colonnes (moins de blanc sous une seule colonne)
  if (c.g >= 7) ctlBalanceAll(cfg());
  p.r = salts;
  if (st.length && overIdx(st).length) return { p, tooMany: true };
  const t = T();
  return { p, short: t < target - 3, long: t > target + 5, amOver };
}
/* ---------- Plan de classe : ordre de distribution des copies ----------
   Disposition « 2 4 2 » = dans chaque rangée, une table de 2, une de 4, une de 2, séparées par des allées.
   Chaque place est servie depuis l'allée la plus proche. On passe par les allées de gauche à droite, rangée par rangée
   (du tableau vers le fond ; en boucle, la 2e allée se fait du fond vers le tableau). À chaque arrêt : côté gauche de la
   salle, de la place la plus à gauche vers l'allée ; côté droit, de la place la plus à droite vers l'allée.
   (En 2 4 2 : la table de 2 de gauche, puis les 2 places les plus proches dans la table de 4 ; ensuite l'autre côté.) */
const SEAT_STORE = 'revisions6e-plans-classe';
const seatAll = () => { try { return JSON.parse(localStorage.getItem(SEAT_STORE) || '{}'); } catch (e) { return {}; } };
const seatGet = (classe) => ({ lay: '2 4 2', rows: 5, loop: false, rev: false, seats: {}, ...(seatAll()[normName(classe || 'sans')] || {}) });
function seatSet(classe, p) { const all = seatAll(); p.t = Date.now(); if (Object.keys(p.seats || {}).length) delete p.cleared; all[normName(classe || 'sans')] = p; try { localStorage.setItem(SEAT_STORE, JSON.stringify(all)); } catch (e) { /* rien */ } }
const layBlocks = (lay) => { const b = String(lay || '').split(/[^0-9]+/).map(Number).filter((x) => x > 0 && x <= 8).slice(0, 6); return b.length ? b : [2, 4, 2]; };
/** Places (« rangée-table-place ») dans l'ordre de distribution */
function seatOrder(p) {
  const auto = seatAutoOrder(p);
  if (!Array.isArray(p.order) || !p.order.length) return auto;
  // ordre choisi à la main (places cliquées dans l'ordre de passage), puis les autres places dans l'ordre automatique
  const ok = new Set(auto), mine = [...new Set(p.order.filter((id) => ok.has(id)))], set = new Set(mine);
  return [...mine, ...auto.filter((id) => !set.has(id))];
}
function seatAutoOrder(p) {
  const B = layBlocks(p.lay), R = Math.max(1, Math.min(12, Number(p.rows) || 1)), nb = B.length;
  const x0 = B.map((_, b) => B.slice(0, b).reduce((a, v) => a + v, 0)), tot = B.reduce((a, v) => a + v, 0), mid = (tot - 1) / 2;
  const out = [];
  if (nb < 2) { for (let r = 0; r < R; r++) for (let s = 0; s < B[0]; s++) out.push(`${r}-0-${s}`); return out; }
  const aisle = (b, s) => (b === 0 ? 0 : b === nb - 1 ? nb - 2 : (s + 1 <= B[b] - s ? b - 1 : b));
  for (let j = 0; j < nb - 1; j++) {
    const ltr = x0[j + 1] - 0.5 <= mid; // allée dans la moitié gauche : de gauche à droite ; sinon de droite à gauche
    const here = [];
    B.forEach((m, b) => { for (let s = 0; s < m; s++) if (aisle(b, s) === j) here.push({ b, s, x: x0[b] + s }); });
    here.sort((u, v) => (ltr ? u.x - v.x : v.x - u.x));
    const rows = [...Array(R).keys()]; if (p.loop && j % 2 === 1) rows.reverse();
    rows.forEach((r) => here.forEach((t) => out.push(`${r}-${t.b}-${t.s}`)));
  }
  return out;
}
/** Ordre d'impression des copies d'un contrôle d'après le plan de sa classe (élèves hors plan à la fin) */
function ctlPrintOrder(c) {
  const p = seatGet(c.c), idx = new Map(c.s.map(([n], i) => [n, i])), order = [], seen = new Set();
  for (const id of seatOrder(p)) { const i = idx.get(p.seats[id]); if (i !== undefined && !seen.has(i)) { order.push(i); seen.add(i); } }
  const placed = order.length, rest = c.s.map((_, i) => i).filter((i) => !seen.has(i));
  let all = [...order, ...rest];
  if (p.rev) all = all.reverse();
  return { order: all, placed, rest: rest.map((i) => c.s[i][0]), plan: placed > 0 };
}
// Marges de page à 0 : chaque copie est une boîte A4 qui ne peut pas déborder sur une 2e page,
// et le navigateur n'a plus de place pour imprimer l'adresse du site en bas de page.
const PRINT_CSS = CTL_BLINK ? '@page { size: A4; margin: 0; } body.print-doc { background: #fff; margin: 0; }' : '@page { size: A4; margin: 15mm 17mm; } body.print-doc { background: #fff; margin: 0; }';
/** Dans la fenêtre d'impression : une copie qui dépasserait (police différente…) est resserrée (taille du texte un peu réduite) */
function fitSheets(doc) {
  const bad = [];
  doc.querySelectorAll('.ctl-sheet').forEach((sh) => {
    const inn = sh.querySelector('.ctl-in'); if (!inn) return;
    // la copie entière (texte, cadres, figures) est réduite si besoin, pour garder une marge libre en bas
    const cs = getComputedStyle(sh), mm = sh.getBoundingClientRect().width / (CTL_BLINK ? 210 : 176);
    const room = sh.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    inn.style.zoom = ''; const h = inn.getBoundingClientRect().height, target = room - CTL_SLACK * mm;
    if (h <= target) return;
    const z = Math.max(0.85, Math.floor((target / h) * 1000) / 1000);
    inn.style.zoom = String(z); sh.dataset.fit = String(Math.round(z * 100));
    inn.querySelectorAll('svg.fig-real').forEach((f) => { f.style.zoom = String(1 / z); }); // angle à mesurer : toujours en vraie grandeur
    if (inn.getBoundingClientRect().height > room - 0.5) bad.push(sh.dataset.code);
  });
  return bad;
}
/* ---------- Fichier PDF : chaque .ctl-sheet de la fenêtre d'impression devient une page A4 ----------
   Chaque copie est dessinée par le navigateur lui-même (image SVG « foreignObject », avec les styles et la police
   intégrés) : le rendu est celui de l'impression. html2canvas ne sert qu'en secours (Safari…) : il dessine mal
   certains blocs (le fond blanc de la grille d'une opération passait par-dessus les chiffres). */
const PDF_JS = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const PDF_H2C = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
const toDataURL = (blob) => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(blob); });
/** Styles de la fenêtre (sans le thème sombre), polices web intégrées, variables CSS de la page */
async function pdfStyles(w) {
  const d = w.document, parts = [];
  for (const sh of d.styleSheets) {
    let txt = '';
    try {
      txt = [...sh.cssRules].filter((r) => !(r.conditionText && /prefers-color-scheme:\s*dark/.test(r.conditionText))).map((r) => r.cssText).join('\n');
    } catch (e) { if (sh.href) { try { txt = await (await fetch(sh.href)).text(); } catch (_) { txt = ''; } } }
    parts.push(txt);
  }
  let css = parts.join('\n');
  // seulement les polices de la page (Atkinson Hyperlegible) : en Latin, sans les autres alphabets
  css = css.replace(/\/\*\s*(cyrillic|greek|vietnamese)[^*]*\*\/\s*@font-face\s*\{[^}]*\}/g, '');
  const urls = [...new Set([...css.matchAll(/url\((['"]?)(https:[^'")]+)\1\)/g)].map((m) => m[2]))];
  for (const u of urls) { try { css = css.split(u).join(await toDataURL(await (await fetch(u)).blob())); } catch (e) { /* police système */ } }
  const cs = w.getComputedStyle(d.documentElement), bs = w.getComputedStyle(d.body);
  let vars = '';
  for (let i = 0; i < cs.length; i++) if (cs[i].startsWith('--')) vars += `${cs[i]}:${cs.getPropertyValue(cs[i])};`;
  vars += `font-family:${bs.fontFamily};font-size:${bs.fontSize};line-height:${bs.lineHeight};color:#000;`;
  return { css, vars };
}
/** Une copie en image (canvas), dessinée par le navigateur */
async function sheetCanvas(w, sh, st, scale) {
  const d = w.document, W = sh.offsetWidth, H = sh.offsetHeight;
  const wrap = d.createElement('div');
  wrap.className = CTL_MODE;
  wrap.setAttribute('style', `${st.vars}margin:0;padding:0;background:#fff;width:${W}px;height:${H}px;`);
  const style = d.createElement('style'); style.textContent = st.css; wrap.appendChild(style);
  const cl = sh.cloneNode(true); cl.style.margin = '0'; cl.style.boxShadow = 'none'; cl.style.outline = '0'; wrap.appendChild(cl);
  const xml = new w.XMLSerializer().serializeToString(wrap);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}">${xml}</foreignObject></svg>`;
  const img = new w.Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const cv = d.createElement('canvas'); cv.width = Math.round(W * scale); cv.height = Math.round(H * scale);
  const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.scale(scale, scale); g.drawImage(img, 0, 0, W, H);
  cv.toDataURL('image/jpeg', 0.1); // lève une erreur si le navigateur interdit cette image (Safari) : on passe alors au secours
  return cv;
}
function pdfLoad(w, list = [PDF_JS]) {
  return list.reduce((p, src) => p.then(() => new Promise((ok, ko) => {
    if (w.document.querySelector(`script[src="${src}"]`)) return ok();
    const s = w.document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('chargement'));
    w.document.head.appendChild(s);
  })), Promise.resolve());
}
const pdfName = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 80) + '.pdf';
async function savePdf(w, fileName, btn) {
  const d = w.document, label = btn.textContent, sheets = [...d.querySelectorAll('.ctl-sheet')].filter((s) => s.offsetParent);
  if (!sheets.length) return;
  btn.disabled = true;
  try {
    btn.textContent = '⏳ Préparation…';
    await pdfLoad(w);
    d.body.classList.add('pdf-snap');
    const pdf = new w.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), px = 25.4 / 96;
    let st = null, native = true;
    try { st = await pdfStyles(w); } catch (e) { native = false; }
    for (let i = 0; i < sheets.length; i++) {
      btn.textContent = `⏳ Page ${i + 1} / ${sheets.length}…`;
      const sh = sheets[i], wMM = sh.offsetWidth * px, hMM = sh.offsetHeight * px;
      let cv = null;
      if (native) { try { cv = await sheetCanvas(w, sh, st, 2.5); } catch (e) { native = false; } }
      if (!cv) { await pdfLoad(w, [PDF_H2C]); cv = await w.html2canvas(sh, { scale: 2.5, backgroundColor: '#ffffff', useCORS: true, logging: false }); }
      if (i) pdf.addPage('a4');
      pdf.addImage(cv.toDataURL('image/jpeg', 0.85), 'JPEG', (210 - wMM) / 2, Math.max(0, (297 - hMM) / 2), wMM, hMM, undefined, 'FAST');
      cv.width = cv.height = 0;
    }
    pdf.save(fileName);
    btn.textContent = '✔ PDF téléchargé';
    setTimeout(() => { btn.textContent = label; }, 3000);
  } catch (e) {
    btn.textContent = label;
    w.alert('Le PDF n\'a pas pu être créé (connexion internet nécessaire). Tu peux utiliser « Imprimer », puis choisir « Enregistrer au format PDF » comme imprimante.');
  } finally { d.body.classList.remove('pdf-snap'); btn.disabled = false; }
}
function printSheets(c) {
  const po = ctlPrintOrder(c);
  const ord = po.plan ? `Ordre de distribution : plan de classe${c.c ? ' de la ' + esc(c.c) : ''} (${po.placed} copie${po.placed > 1 ? 's' : ''}${po.rest.length ? ` ; hors plan, à la fin : ${po.rest.map(esc).join(', ')}` : ''})${seatGet(c.c).rev ? ', en ordre inverse' : ''}.` : 'Ordre alphabétique (pas de plan de classe pour cette classe).';
  const bar = `<div class="no-print ctl-bar"><p id="ctl-fit" class="small">Vérification de la mise en page…</p><p class="small">${ord}</p><p><button type="button" class="btn primary" id="ctl-go" onclick="print()">🖨️ Imprimer</button> <button type="button" class="btn" id="ctl-pdf">📄 Télécharger le PDF</button> <span class="small muted">Recto seul, marges : aucune, échelle 100 %. Si l'adresse du site apparaît encore en bas, décoche « En-têtes et pieds de page » dans la fenêtre d'impression.</span></p></div>`;
  const body = bar + `<div class="${CTL_MODE}">` + renderSheets(c, po.order).join('') + '</div>';
  printWindow(`${c.c ? c.c + ' — ' : ''}${c.t} — sujets ${c.id}`, body, PRINT_CSS, async (w) => {
    // Une copie = une page : on attend la police, puis on resserre les rares copies qui dépasseraient
    const btn = w.document.getElementById('ctl-go'); if (btn) btn.disabled = true;
    const pb = w.document.getElementById('ctl-pdf');
    if (pb) { pb.disabled = true; pb.addEventListener('click', () => savePdf(w, pdfName(`${c.c ? c.c + ' ' : ''}${c.t} sujets ${c.id}`), pb)); }
    try { await Promise.race([w.document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]); } catch (e) { /* rien */ }
    const bad = fitSheets(w.document), tight = w.document.querySelectorAll('.ctl-sheet[data-fit]').length;
    const el = w.document.getElementById('ctl-fit');
    el.className = bad.length ? 'ko-t' : 'ok-t';
    el.textContent = bad.length ? `⚠ ${bad.length} copie(s) ne tiennent pas sur une page (${bad.slice(0, 8).join(', ')}${bad.length > 8 ? '…' : ''}) : la fin serait coupée. Reviens au site et enlève une question.`
      : `✔ ${c.s.length} copies, une page chacune${tight ? ` (${tight} copie${tight > 1 ? 's' : ''} un peu resserrée${tight > 1 ? 's' : ''})` : ''}.`;
    if (btn) btn.disabled = false;
    if (pb) pb.disabled = false;
  });
}

/* ---------- Entraînement sur papier : une feuille à imprimer ou à enregistrer en PDF ---------- */
/** Répartit des blocs sur des pages A4 (mêmes boîtes que les contrôles), en deux colonnes ou en pleine largeur */
function paperPages(items, head, cls, oneCol) {
  const box = document.createElement('div'); box.className = CTL_MODE; box.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
  box.innerHTML = '<div style="height:100mm;width:1px"></div>'; document.body.appendChild(box);
  const limit = CTL_LIMIT * box.firstElementChild.getBoundingClientRect().height / 100;
  const place = (parts, h) => {
    box.innerHTML = `<div class="ctl-sheet tr-sheet ${cls}"><div class="ctl-in">${h}${oneCol ? `<div class="ctl-wide">${parts.join('')}</div>` : `<div class="ctl-qs ctl-cols"><div class="ctl-col">${parts.join('')}</div><div class="ctl-col"></div></div>`}</div></div>`;
    if (!oneCol) balanceSheet(box.firstElementChild);
  };
  const pages = []; let cur = [];
  items.forEach((it) => {
    place([...cur, it], pages.length ? '' : head);
    if (cur.length && box.querySelector('.ctl-in').getBoundingClientRect().height > limit) { pages.push(cur); cur = []; }
    cur.push(it);
  });
  pages.push(cur);
  const out = pages.map((p, i) => { place(p, i ? '' : head); return box.innerHTML; });
  box.remove(); return out;
}
/** true si un bloc déborde d'une colonne (grand tableau, figure large) : la feuille passe alors en pleine largeur */
function paperTooWide(items) {
  const box = document.createElement('div'); box.className = CTL_MODE; box.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
  box.innerHTML = `<div class="ctl-sheet tr-sheet"><div class="ctl-in"><div class="ctl-qs ctl-cols"><div class="ctl-col">${items.join('')}</div><div class="ctl-col"></div></div></div></div>`;
  document.body.appendChild(box);
  const wide = [...box.querySelectorAll('.ctl-qt')].some((q) => q.scrollWidth > q.clientWidth + 1);
  box.remove(); return wide;
}
function printTraining(k) {
  const G0 = GENS[k], ch = CHAPTERS.find((x) => x.id === G0.ch);
  const draw = trainDraw(k);
  // versions faites pour le papier (angle en vraie grandeur, demi-droite déjà tracée, pas de rapporteur à manipuler…)
  let qs; CTL_GEN = 7; CTL_PAPER = true; try { qs = Array.from({ length: trainLen(k) }, () => draw()); } finally { CTL_GEN = -1; CTL_PAPER = false; }
  paperDoc({ qs, title: G0.label, sub: `Entraînement · ${ch?.title || ''}`, slow: !!G0.slow, file: `${G0.label} entrainement`, win: `${G0.label} — entraînement`, back: `#/${G0.ch}` });
}
/** Contrôle blanc sur papier : même tirage qu'en ligne (examPlan), feuille + corrigé facultatif */
function printExam(ch) {
  const C = CHAPTERS.find((x) => x.id === ch);
  let keys = Object.keys(GENS).filter((k) => GENS[k].ch === ch && !GENS[k].locked && !GENS[k].hidden);
  if (!keys.length) keys = Object.keys(GENS).filter((k) => GENS[k].ch === ch && !GENS[k].hidden);
  const plan = examPlan(keys);
  let qs; CTL_GEN = 7; CTL_PAPER = true;
  try { qs = plan.map((x) => { const hard = !!(x.hard && ctlHard(x.k, 2)); return { o: wrapGen(x.k, false, hard), hard }; }); } finally { CTL_GEN = -1; CTL_PAPER = false; }
  paperDoc({ qs, title: `Contrôle blanc — ${C?.title || ''}`, sub: `Sans aide · ${qs.length} questions`, slow: plan.some((x) => GENS[x.k].slow), file: `${C?.title || ch} controle blanc`, win: `${C?.title || ch} — contrôle blanc`, back: `#/${ch}/controle` });
}
function paperDoc({ qs, title, sub, slow, file, win, back }) {
  const items = qs.map((x, j) => `<section class="pq ctl-q"><div class="ctl-qb"><span class="ctl-num"><span class="qn">${j + 1}</span>${x.hard ? '<span class="ctl-star">★</span>' : ''}</span><div class="ctl-qt">${questionPaper(x.o)}</div></div></section>`);
  const corr = qs.map((x, j) => {
    const a = questionAnswer(x.o);
    let fig = '', end = '';
    if (x.o.anim) { const h = ctlWork(); try { const sc = x.o.anim(); end = sc?.endText || ''; makePlayer(h, sc, { atEnd: true }); fig = h.querySelector('svg')?.outerHTML || ''; } catch (e) { /* rien */ } h.innerHTML = ''; }
    const msg = fig ? 'Compare ton tracé à cette figure (ici réduite).' : stripLinks(String(a.msg));
    return `<section class="pq ctl-q"><div class="ctl-qb"><span class="ctl-num"><span class="qn">${j + 1}</span></span><div class="ctl-qt">${a.good ? `<p><b>${esc(a.good)}</b></p>` : ''}${msg}${fig ? `<div class="ctl-corr-fig">${fig}</div>` : ''}${end ? `<p>${end}</p>` : ''}</div></div></section>`;
  });
  // tracés et rapporteurs à lire : pleine largeur, pour la vraie grandeur et la lisibilité des graduations
  const oneCol = slow || items.some((h) => h.includes('fig-big')) || paperTooWide(items);
  const head = `<div class="ctl-head tr-head"><div class="ctl-title"><b>${esc(title)}</b><br><span class="small">${esc(sub)}${slow ? ' · Figures en vraie grandeur : fais les tracés dessus, avec tes instruments.' : ''}${qs.some((x) => x.hard) ? ' · ★ : question plus difficile' : ''}</span></div><div class="tr-name">Prénom : <span class="tr-line"></span><br>Date : <span class="tr-line"></span></div></div>`;
  const sujet = paperPages(items, head, '', oneCol);
  const corrige = paperPages(corr, `<div class="ctl-head tr-head"><div class="ctl-title"><b>Corrigé — ${esc(title)}</b></div></div>`, 'tr-corr-sheet', false);
  const bar = `<div class="no-print ctl-bar"><p><button type="button" class="btn primary" id="ctl-go" onclick="print()">🖨️ Imprimer</button> <button type="button" class="btn" id="ctl-pdf">📄 Télécharger le PDF</button> <label class="small"><input type="checkbox" checked onchange="document.body.classList.toggle('no-corr', !this.checked)"> Ajouter le corrigé à la fin</label></p></div>`;
  printWindow(win, `${bar}<div class="${CTL_MODE}"><div class="tr-part">${sujet.join('')}</div><div class="tr-part tr-corr">${corrige.join('')}</div></div>`, PRINT_CSS, async (w) => {
    try { await Promise.race([w.document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]); } catch (e) { /* rien */ }
    fitSheets(w.document);
    const pb = w.document.getElementById('ctl-pdf');
    if (pb) pb.addEventListener('click', () => savePdf(w, pdfName(file), pb));
  }, back);
}

/* ---------- Corrigé du professeur, et fichier pour la correction assistée ---------- */
function printCorrige(c) {
  const parts = c.s.map(([name, ver], i) => {
    const n = i + 1, qs = ctlQuestions(c.id, n, ver, c.k, ctlPlanFor(c, n), ctlSalt(c, n), c.g);
    return `<section class="ctl-corr"><h3>${ctlCode(c.id, n)} — ${esc(name)}${ver === 'a' ? ' <span class="small muted">(aménagé)</span>' : ''}</h3><ol>${qs.map((x) => {
      const a = questionAnswer(x.o);
      let fig = '';
      if (x.o.anim) { const h = ctlWork(); try { makePlayer(h, x.o.anim(), { atEnd: true }); fig = h.querySelector('svg')?.outerHTML || ''; } catch (e) { /* rien */ } h.innerHTML = ''; }
      return `<li><span class="small muted">C${x.ci + 1}${x.hard ? ' ★' : ''}</span> ${a.good ? `<b>${esc(a.good)}</b> — ` : ''}${String(a.msg).replace(/<table[\s\S]*?<\/table>/g, '')}${fig ? `<div class="ctl-corr-fig">${fig}</div>` : ''}</li>`;
    }).join('')}</ol></section>`;
  }).join('');
  printWindow(`${c.c ? c.c + ' — ' : ''}Corrigé ${c.id}`, `<div class="no-print ctl-bar"><p><button type="button" class="btn primary" onclick="print()">🖨️ Imprimer le corrigé</button></p></div><h1>Corrigé — ${esc(c.t)}${c.c ? ` (${esc(c.c)})` : ''}</h1>${parts}`, '@page { size: A4; margin: 10mm; } .ctl-corr { break-inside: avoid; }');
}
function aiText(c) {
  const L = [];
  L.push(`CONTRÔLE ${c.id} — ${c.t} — ${c.c || ''} — ${new Date(c.d).toLocaleDateString('fr-FR')}`);
  L.push('Compétences : ' + c.k.map((k, i) => `C${i + 1} = ${ctlLabel(k)}`).join(' ; '));
  L.push('');
  L.push('CONSIGNES POUR LA CORRECTION');
  L.push('- Chaque copie porte un code (ex. ' + ctlCode(c.id, 1) + '). Les réponses sont écrites dans des cases ; les cases à cocher sont des ☐.');
  L.push('- Les questions marquées ★ sont un peu plus difficiles ; elles comptent comme les autres.');
  L.push('- Pour chaque question : 1 si la réponse est entièrement juste, 0 sinon. Ces chiffres alimentent le corrigé en ligne de l\'élève (QR de l\'étiquette). Les tracés se jugent sur la copie (instrument, précision à 1 mm près, codage). Deux cases cochées = 0.');
  L.push('- On ne compte pas tout faux quand une partie du raisonnement est juste : une question EN PARTIE juste (erreur d\'inattention : retenue, virgule, nombre mal recopié ; une étape fausse puis la suite cohérente ; 2 calculs justes sur 3 ; problème juste mais pas terminé) garde 0 dans les chiffres mais compte 1/2 pour le niveau.');
  L.push('- Niveau par compétence = (questions justes + 1/2 par question en partie juste) / nombre de questions : tout juste = TB ; au moins 2/3 = MS ; au moins 1/3 = MF ; sinon MI.');
  L.push('  (1 seule question, ex. le problème, jugée d\'abord sur le choix des opérations : tout juste = TB ; bonnes opérations à chaque étape, même avec des erreurs de calcul, ou problème presque fini (dernière étape manquante) = MS ; au moins une étape juste (bonne opération ou calcul juste), ou juste avec les nombres de l\'élève = MF ; aucune = MI.) Le niveau écrit dans la ligne l\'emporte sur les chiffres.');
  L.push('');
  L.push('- DOUTE DE LECTURE (chiffre ou virgule peu lisible, rature, deux cases marquées, réponse surlignée mais pas cochée, case presque vide…) : NE JAMAIS CHOISIR SEUL. Relis d\'abord la zone en plus grande résolution. Si le doute reste, POSE LA QUESTION au professeur (copie, prénom, question, ce que tu lis, les deux lectures possibles, avec l\'image de la zone si tu peux) et ATTENDS sa réponse avant de donner la ligne de cette copie.');
  L.push('');
  L.push('RÉPONDRE EN 4 PARTIES, dans cet ordre :');
  L.push('1. À VÉRIFIER : les copies absentes du scan, et le rappel des doutes de lecture que le professeur a tranchés (copie, question, sa réponse). Aucun doute ne doit rester non posé.');
  L.push('2. LIGNES À COLLER : une ligne par copie, dans l\'ordre des codes, sans aucune remarque, exactement sous cette forme :');
  const ps = ctlVer(ctlPlanFor(c, 1), c.k, 's');
  L.push(`   ${ctlCode(c.id, 1)} ${c.k.map((k, i) => (ps.n[i] ? `C${i + 1}=TB(${'1'.repeat(ps.n[i])})` : '')).filter(Boolean).join(' ')}`);
  if (c.rt) L.push("   RATTRAPAGE : chaque copie n'a que les compétences que l'élève repasse (voir les [C…] de chaque copie plus bas). Ne mettre dans sa ligne que ces compétences, avec leurs numéros (C2, C4…), jamais les autres.");
  L.push('   (un chiffre par question, dans l\'ordre des questions de la compétence ; la version aménagée a une question de moins par compétence, sauf pour les tracés, et garde une question de chaque type : vérifier le nombre de questions de chaque copie plus bas)');
  L.push('3. À ÉCRIRE SUR LES COPIES : UNE FICHE PAR ÉLÈVE, dans l\'ordre des pages du scan (pas des codes). Si tu peux afficher une page interactive, montre une fiche à la fois avec des flèches ← → (boutons et clavier) pour passer à l\'élève suivant ; sinon, fais un TABLEAU, une ligne par copie. Chaque fiche : prénom (s\'il est lisible sur la bande, sinon le code), n° de page, code, niveaux C1 C2…, chaque question (Q1, Q2…) avec ✓ (juste), ½ (en partie juste) ou ✗ (faux ou vide), puis la Remarque.');
  L.push('   Question à plusieurs calculs (ex. priorités D, C, E) : marquer CHAQUE calcul dans l\'ordre de la copie (ex. « D✓ C✗ E✓ »), pour que le professeur valide ou barre chacun. Le problème : marquer CHAQUE étape (ex. « Dépense✗ Reçue✓ Finale✓* », ✓* = calcul juste avec les nombres de l\'élève), puis le niveau. Question à cases : préciser la case fausse (ex. « ½ 3e case »). AU MOINS une remarque par copie (si tout est juste : un mot sur le travail).');
  L.push('   Remarque : 1 ou 2 phrases courtes, didactiques, qui réengagent l\'élève : dire ce qui est réussi, donner une piste pour qu\'il trouve son erreur lui-même (question à se poser, ordre de grandeur, vérification), ou le renvoyer au corrigé en ligne (QR de l\'étiquette). Pas de correction toute faite, pas de longs textes.');
  L.push('4. BILAN POUR LA CLASSE (à dire en rendant les copies, sans nommer personne) : ce qui est réussi par la plupart ; 2 ou 3 erreurs fréquentes, chacune avec la question concernée, combien de copies, et une piste à reprendre ensemble (exemple au tableau, question à se poser) ; un mot d\'encouragement.');
  L.push('');
  c.s.forEach(([, ver], i) => {
    const n = i + 1, qs = ctlQuestions(c.id, n, ver, c.k, ctlPlanFor(c, n), ctlSalt(c, n), c.g);
    L.push(`=== ${ctlCode(c.id, n)} (version ${ver === 'a' ? 'aménagée' : 'standard'}) ===`);
    qs.forEach((x, j) => {
      const a = questionAnswer(x.o);
      L.push(`${j + 1}. [C${x.ci + 1}]${x.hard ? ' ★' : ''} Énoncé : ${plain(paperHTML(x.o.q))}${x.o.q.includes('<u') ? ' (chiffre souligné entre crochets)' : ''}`);
      L.push(`   Attendu : ${a.good ? a.good + ' — ' : ''}${plain(a.msg, true)}`);
    });
    L.push('');
  });
  return L.join('\n');
}
function download(name, text, type = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------- Résultats collés et étiquettes ---------- */
/** Lit les lignes « CODE C1=TB(111) C2=MS?(110) … » (renvoyées par l'IA ou tapées à la main) */
/** Ce que « 📊 Envoyer au suivi » envoie pour un contrôle, à partir des résultats enregistrés avec lui (c.r) :
    les copies dont toutes les compétences ont un niveau. Sert au bouton d'un contrôle et à « Envoyer tous les contrôles ». */
function ctlSuiviPayload(c) {
  const res = parseCtlResults(c.r?.txt || '', c), ed = c.r?.ed || {};
  const rows = (c.s || []).map(([name], i) => {
    const n = i + 1, r = res[n] || { lv: [], bits: [] }, e = ed[n] || {};
    return { n, name, lv: c.k.map((_, ci) => (ctlHas(c, n, ci) ? e[ci] || r.lv[ci] || '' : null)), bits: r.bits };
  });
  const done = rows.filter((r) => r.lv.every((l) => l !== ''));
  return {
    niveau: '6', id: c.id, titre: c.t, date: c.d, classe: c.c || '', keys: c.k, chs: c.k.map((k) => (GENS[k] && GENS[k].ch) || null),
    labels: c.k.map((k) => ctlLabel(k)), de: c.rt?.de || '',
    // rattrapage d'une classe : contrôle d'origine de chaque compétence de la copie
    copies: done.map((r) => ({ n: r.n, name: r.name, lv: r.lv, bits: r.bits, lien: retourURL(c, r.n, r.lv, r.bits, profDest()), ...(c.rt?.src?.[r.n] ? { de: c.rt.src[r.n] } : {}) })),
  };
}
function parseCtlResults(text, c) {
  const res = {};
  for (const line of String(text).split(/\r?\n/)) {
    const m = line.toUpperCase().match(/\b([0-9A-Z]{3})\s*-\s*(\d{1,2})\b/);
    if (!m || m[1] !== c.id) continue;
    const n = Number(m[2]); if (n < 1 || n > c.s.length) continue;
    const r = res[n] = res[n] || { lv: [], bits: [], doubt: [], note: '' };
    const body = line.slice(line.toUpperCase().indexOf(m[0]) + m[0].length);
    const [main, note] = body.split('//');
    for (const x of main.toUpperCase().matchAll(/C\s*(\d+)\s*=\s*(TB|MS|MF|MI)?\s*(\?)?\s*(?:\(\s*([01\s]+)\s*\))?/g)) {
      const ci = Number(x[1]) - 1; if (ci < 0 || ci >= c.k.length) continue;
      const bits = (x[4] || '').replace(/\s/g, '');
      r.bits[ci] = bits; r.lv[ci] = x[2] || levelFromBits(bits); r.doubt[ci] = !!x[3];
    }
    if (note) r.note = note.trim();
  }
  return res;
}
/** Lien de la page « Mon contrôle » d'un élève */
function retourURL(c, n, levels, bits, dest) {
  const ver = c.s[n - 1][1];
  const plan = ctlPlanFor(c, n), pv = ctlVer(plan, c.k, ver);
  const allBits = c.k.map((k, i) => { const b = bits[i] || ''; const want = pv.n[i]; return b.length === want ? b : '-'.repeat(want); }).join('');
  const cl = encodeURIComponent(c.c || '').replace(/\./g, '%2E');
  return siteURL() + `#/r/${c.g >= 8 ? 9 : c.g >= 7 ? 8 : c.g >= 6 ? 7 : c.g >= 5 ? 6 : c.g >= 4 ? 5 : c.g >= 3 ? 4 : c.g ? 3 : 2}.${c.id}.${n}.${ver}${ctlSalt(c, n) || ''}.${planStr(plan)}.${c.k.join('+')}.${levels.map((l) => LV1[l] || '-').join('')}.${/[01]/.test(allBits) ? allBits : '-'}.${cl}${dest ? dest.seg : ''}`;
}
/* ---------- Résultats en ligne sous le code anonyme ----------
   resultats/ID.json (dépôt PUBLIC du site, sans aucun prénom) : { v: 1, r: { n: « lien Mon contrôle sans #/r/ » } }.
   Le QR de la copie (#/m/ABC-07) et la page « Mon contrôle » où l'élève tape son code le lisent :
   plus besoin d'étiquettes. */
const SITE_REPO = 'darthialm/sixieme', RES_DIR = 'resultats';
function resFile(c, rows, dest) {
  const r = {};
  rows.forEach((x) => { r[x.n] = retourURL(c, x.n, x.lv, x.bits, dest).split('#/r/')[1]; });
  return { v: 1, id: c.id, at: new Date().toISOString(), r };
}
/** Publie le fichier avec le jeton de la sauvegarde en ligne ; sinon le télécharge (à déposer dans resultats/).
    Renvoie 'ok', ou la cause de l'échec : 'nocfg', 'expired', 'denied', 'net' ou 'GitHub <code>'. */
async function publishResults(c, rows, dest) {
  const file = resFile(c, rows, dest), txt = JSON.stringify(file), path = `${RES_DIR}/${c.id}.json`, cfg = psCfg();
  let why = 'nocfg';
  if (cfg) {
    try {
      const api = (opt = {}) => fetch(`https://api.github.com/repos/${SITE_REPO}/contents/${path}`, { cache: 'no-store', ...opt,
        headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' } });
      const cur = await api();
      const sha = cur.ok ? (await cur.json()).sha : null;
      const r = await api({ method: 'PUT', body: JSON.stringify({ message: `Résultats du contrôle ${c.id} (codes anonymes)`, content: btoa(unescape(encodeURIComponent(txt))), ...(sha ? { sha } : {}) }) });
      if (r.ok) return 'ok';
      why = r.status === 401 ? 'expired' : (r.status === 403 || r.status === 404) ? 'denied' : 'GitHub ' + r.status;
    } catch (e) { why = 'net'; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = `${c.id}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  return why;
}
/** Message affiché quand la publication automatique n'a pas marché : la cause, puis quoi faire. */
function pubFailHTML(c, why) {
  const repo = `<b>${SITE_REPO}</b>`, file = `<b>${c.id}.json</b>`;
  const cause = {
    nocfg: `la sauvegarde en ligne n'est pas réglée sur cet appareil.`,
    expired: `ton jeton GitHub a expiré ou a été supprimé (la sauvegarde en ligne ne marche plus non plus).`,
    denied: `ton jeton GitHub n'a pas le droit d'écrire dans le dépôt du site ${repo}. Il n'a accès qu'au dépôt de données privé.`,
    net: `le site n'a pas pu joindre GitHub (pas de connexion ?).`,
  }[why] || `GitHub a refusé la publication (${esc(String(why))}).`;
  const fix = {
    nocfg: `<p>Pour que ça marche tout seul : entre ton <b>code d'accès</b> à l'entrée de l'Espace professeur sur cet appareil, puis reclique sur « Mettre les résultats en ligne ».</p>`,
    expired: `<p>Pour que ça marche tout seul : sur <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener">github.com → Settings → Developer settings → Fine-grained tokens</a>, ouvre le jeton du site et clique sur <b>Regenerate token</b>, puis règle de nouveau la sauvegarde en ligne avec le nouveau jeton.</p>`,
    denied: `<p><b>Pour que ça marche tout seul (une seule fois)</b> :</p><ol>
      <li>Ouvre <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener">github.com → photo de profil → Settings → Developer settings → Personal access tokens → Fine-grained tokens</a>.</li>
      <li>Clique sur le jeton du site (celui qui a accès au dépôt de données), puis sur <b>Edit</b>.</li>
      <li><b>Repository access</b> : garde le dépôt de données et ajoute <b>sixieme</b> et <b>cinquieme</b>.</li>
      <li><b>Permissions → Repository permissions → Contents</b> : choisis <b>Read and write</b>.</li>
      <li>Clique sur <b>Update</b>, puis reclique ici sur « Mettre les résultats en ligne ».</li></ol>
      <p class="small">Le jeton garde la même valeur : rien à changer sur le site. Si ton jeton est dans « Tokens (classic) », coche la case <b>repo</b>.</p>`,
    net: `<p>Vérifie la connexion, puis reclique sur « Mettre les résultats en ligne ».</p>`,
  }[why] || '';
  return `<p>⚠ <b>Pas de publication automatique</b> : ${cause}</p>${fix}
    <p class="small">En attendant, le fichier ${file} a été téléchargé : tu peux le déposer toi-même dans le dossier <b>${RES_DIR}</b> du dépôt ${repo} sur GitHub (Add file → Upload files, en tapant « ${RES_DIR}/ » devant le nom). Les élèves verront ensuite leur contrôle avec le QR de la copie, ou en tapant leur code sur <b>${esc(siteURL())}#/m</b>.</p>`;
}
/* ---------- Retravail et rattrapage (suivi des élèves) ----------
   Pour un contrôle envoyé au suivi, le serveur donne pour chaque copie et chaque compétence : le niveau au contrôle,
   le retravail fait sur le site depuis (VALIDÉ : 4 justes au 1er essai, sans indice, sur 5 questions qui se suivent),
   « le savait » (réussi sur le site juste avant le contrôle) et le rattrapage déjà passé (niveau final plafonné à MS).
   Le tableau est fait pour une classe (tous ses contrôles). La feuille de rattrapage est un contrôle comme les autres
   (même correction, mêmes lignes à coller) : seulement les élèves dont le retravail est validé, chacun avec seulement ses
   compétences validées (c.rt.m), qui peuvent venir de contrôles différents (c.rt.src). */
const RT_ETAT = {
  a_faire: ['rt-ko', '✗', 'Pas encore retravaillé'],
  commence: ['rt-mid', '◐', 'Retravail commencé'],
  valide: ['rt-ok', '✓', 'Retravail validé : peut passer le rattrapage'],
  rattrape: ['rt-done', '↻', 'Rattrapage passé'],
};
const RT_CACHE = {};
let RT_CL = ''; // dernière classe choisie dans le panneau
/** Contrôles d'une classe qui peuvent avoir un retravail (pas les feuilles de rattrapage), du plus ancien au plus récent */
const rtCtlsOf = (classe) => ctlAll().filter((c) => ctlValid(c) && !c.rt && (c.c || '') === classe).sort((a, b) => a.d - b.d);
/** Panneau d'une classe : tous ses contrôles, une ligne par élève ; la feuille de rattrapage réunit, pour chaque élève,
    ses compétences au retravail validé, même si elles viennent de contrôles différents (c.rt.src[n][ci] = contrôle d'origine). */
async function rattrapagePanel(host, classe, onCreate, fresh) {
  const classes = [...new Set(ctlAll().filter((c) => ctlValid(c) && !c.rt && c.c).map((c) => c.c))].sort((a, b) => a.localeCompare(b, 'fr'));
  if (!classes.includes(classe)) classe = classes[0] || '';
  RT_CL = classe;
  const head = `<h3>🔁 Retravail et rattrapage</h3><p><label>Classe : <select id="rt-cl">${classes.map((x) => `<option${x === classe ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label></p>`;
  const bindCl = () => host.querySelector('#rt-cl')?.addEventListener('change', (e) => rattrapagePanel(host, e.target.value, onCreate));
  if (!classe) { host.innerHTML = `<div class="rt-box">${head}<p class="small warn">Aucun contrôle n'a de classe sur cet appareil.</p></div>`; return; }
  const ctls = rtCtlsOf(classe), byId = new Map(ctls.map((c) => [c.id, c]));
  const ck = ctls.map((c) => c.id).join(',');
  let j = !fresh && RT_CACHE[ck];
  if (!j) {
    host.innerHTML = `<div class="rt-box">${head}<p class="small">⏳ Lecture du suivi…</p></div>`; bindCl();
    try { j = RT_CACHE[ck] = await Suivi.prof(host, 'prof_ds', { niveau: '6', ids: ctls.map((c) => c.id) }); }
    catch (e) { host.innerHTML = `<div class="rt-box">${head}<p class="small warn">⚠ ${esc(e.message)}</p></div>`; bindCl(); return; }
    if (!host.isConnected) host = $('ctl-rt') || host; // le tableau a été redessiné pendant la lecture
  }
  if (!j.rows.length) { host.innerHTML = `<div class="rt-box">${head}<p class="small warn">Aucun contrôle de cette classe n'est encore dans le suivi : choisis chaque contrôle dans « Résultats » et clique sur « 📊 Envoyer au suivi ».</p></div>`; bindCl(); return; }
  const tone = { TB: 'ok', MS: 'ok2', MF: 'mid', MI: 'ko' }, R = j.regle || { fenetre: 5, reussis: 4 };
  // colonnes : les compétences à retravailler par au moins un élève, contrôle par contrôle
  const cols = [];
  ctls.forEach((c) => c.k.forEach((k, ci) => { if (j.rows.some((r) => r.ctls.some((d) => d.id === c.id && d.comps.some((x) => x.ci === ci && x.etat)))) cols.push({ id: c.id, ci, k }); }));
  const compOf = (r, col) => r.ctls.find((d) => d.id === col.id)?.comps.find((x) => x.ci === col.ci);
  const valides = (r) => cols.filter((col) => compOf(r, col)?.etat === 'valide');
  const prets = j.rows.filter((r) => valides(r).length).map((r) => r.sid);
  const pick = new Set(prets);
  let onlyTodo = false;
  const cell = (x) => {
    if (!x) return '<td class="small muted">·</td>';
    const e = RT_ETAT[x.etat], rt = x.retravail;
    const prog = x.etat === 'commence' ? ` ${rt.bons}/${R.fenetre}` : x.etat === 'rattrape' ? ` ${x.ratt}` : '';
    const tip = [LEVEL_TXT[x.lv] || '', e ? e[2] + (rt ? ` (${rt.n} réponse${rt.n > 1 ? 's' : ''} depuis le contrôle)` : '') : '', x.savait ? 'Le savait : réussi sur le site avant le contrôle' : '', x.ratt ? `Niveau final : ${x.final}` : ''].filter(Boolean).join(' · ');
    return `<td title="${esc(tip)}"><span class="lv lv-${tone[x.lv] || 'none'}">${x.lv || '?'}</span>${e ? ` <span class="rt ${e[0]}">${e[1]}${prog}</span>` : ''}${x.savait ? ' <span class="rt-sav" aria-label="le savait">🟡</span>' : ''}</td>`;
  };
  const draw = () => {
    const todo = (r) => cols.some((col) => ['a_faire', 'commence'].includes(compOf(r, col)?.etat));
    const list = j.rows.filter((r) => !onlyTodo || todo(r));
    const all = j.rows.flatMap((r) => cols.map((col) => compOf(r, col)).filter((x) => x?.etat)), cnt = (e) => all.filter((x) => x.etat === e).length;
    const nComp = j.rows.filter((r) => pick.has(r.sid)).reduce((a, r) => a + valides(r).length, 0);
    const groups = ctls.map((c) => ({ c, n: cols.filter((col) => col.id === c.id).length })).filter((g) => g.n);
    host.innerHTML = `<div class="rt-box">${head}
      <p class="small">${ctls.length} contrôle${ctls.length > 1 ? 's' : ''} · ${all.length} compétence${all.length > 1 ? 's' : ''} MF / MI à retravailler : <span class="rt rt-ok">✓ ${cnt('valide')} validée${cnt('valide') > 1 ? 's' : ''}</span> · <span class="rt rt-mid">◐ ${cnt('commence')} commencée${cnt('commence') > 1 ? 's' : ''}</span> · <span class="rt rt-ko">✗ ${cnt('a_faire')} pas commencée${cnt('a_faire') > 1 ? 's' : ''}</span>${cnt('rattrape') ? ` · <span class="rt rt-done">↻ ${cnt('rattrape')} rattrapée${cnt('rattrape') > 1 ? 's' : ''}</span>` : ''}</p>
      <p class="small muted">Validé = ${R.reussis} justes au 1er essai, sans indice, sur ${R.fenetre} questions qui se suivent, sur le site, depuis le contrôle. ◐ 3/5 : justes parmi ses ${R.fenetre} dernières réponses. 🟡 = le savait : réussi sur le site juste avant le contrôle (stress, inattention ?).</p>
      <label class="small"><input type="checkbox" id="rt-todo"${onlyTodo ? ' checked' : ''}> Seulement les élèves qui n'ont pas fini de retravailler</label>
      ${cols.length ? `<div class="table-wrap"><table class="voc res-tab rt-tab"><thead>
        <tr><th rowspan="2">Rattrapage</th><th rowspan="2">Élève</th>${groups.map((g) => `<th colspan="${g.n}" title="${esc(g.c.t)}">${esc(g.c.t)} <span class="small muted">${new Date(g.c.d).toLocaleDateString('fr-FR')}</span></th>`).join('')}</tr>
        <tr>${cols.map((col) => `<th title="${esc(ctlLabel(col.k))}">C${col.ci + 1}</th>`).join('')}</tr></thead><tbody>${list.map((r) => `<tr>
        <td>${prets.includes(r.sid) ? `<input type="checkbox" data-pick="${r.sid}"${pick.has(r.sid) ? ' checked' : ''} aria-label="Rattrapage pour ${esc(r.eleve)}">` : ''}</td>
        <td><b>${esc(r.eleve)}</b></td>${cols.map((col) => cell(compOf(r, col))).join('')}</tr>`).join('')}</tbody></table></div>`
        : '<p class="small ok-t">Personne n\'a de compétence MF ou MI à retravailler dans ces contrôles.</p>'}
      <p><button type="button" class="btn primary" id="rt-make"${pick.size ? '' : ' disabled'}>🖨️ Créer la feuille de rattrapage (${pick.size} élève${pick.size > 1 ? 's' : ''}, ${nComp} compétence${nComp > 1 ? 's' : ''})</button> <button type="button" class="btn" id="rt-reload">Actualiser</button></p>
      <p class="small muted">Seuls les élèves qui ont validé leur retravail ont une case à cocher. Chacun ne repasse que ses compétences validées, de tous les contrôles de la classe ; le niveau du rattrapage compte au mieux MS, et le meilleur des deux niveaux est gardé.</p>
      <p class="small">Graphique des élèves (« Mes compétences ») : dernier jour du 1<sup>er</sup> trimestre <input type="date" id="rt-t1" value="${esc(j.trimestres?.[0] || '')}">, du 2<sup>e</sup> <input type="date" id="rt-t2" value="${esc(j.trimestres?.[1] || '')}"> <button type="button" class="mini" id="rt-tsave">Enregistrer</button> <span id="rt-tst"></span></p></div>`;
    bindCl();
    host.querySelector('#rt-todo').addEventListener('change', (e) => { onlyTodo = e.target.checked; draw(); });
    host.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('change', () => { const n = Number(b.dataset.pick); if (b.checked) pick.add(n); else pick.delete(n); draw(); }));
    host.querySelector('#rt-reload').addEventListener('click', () => rattrapagePanel(host, classe, onCreate, true));
    host.querySelector('#rt-tsave').addEventListener('click', async () => {
      const st = host.querySelector('#rt-tst'), t = [host.querySelector('#rt-t1').value, host.querySelector('#rt-t2').value];
      try { j.trimestres = (await Suivi.prof(st, 'prof_trimestres', { set: t })).trimestres; st.className = 'ok-t'; st.textContent = '✔ Enregistré'; }
      catch (e) { st.className = 'ko-t'; st.textContent = e.message; }
    });
    host.querySelector('#rt-make').addEventListener('click', () => onCreate(rtSheet(classe, j.rows.filter((r) => pick.has(r.sid)), valides, byId)));
  };
  draw();
}
/** Feuille de rattrapage d'une classe. Compétences de la feuille : celles d'au moins un élève choisi, dans l'ordre des
    contrôles ; une même compétence vue dans deux contrôles n'est posée qu'une fois (son contrôle le plus récent).
    Chaque copie n'a que ses compétences (c.rt.m) ; c.rt.src[n][ci] : le contrôle d'origine, pour le suivi. */
function rtSheet(classe, rows, valides, byId) {
  const keys = [], plan = { n: [], h: [], a: [] }, at = new Map();
  rows.flatMap(valides).sort((x, y) => byId.get(x.id).d - byId.get(y.id).d || x.ci - y.ci).forEach((col) => {
    if (at.has(col.k)) return;
    const p = ctlPlan(byId.get(col.id));
    at.set(col.k, keys.length); keys.push(col.k);
    plan.n.push(p.n[col.ci]); plan.h.push(p.h[col.ci] || 0); plan.a.push(p.a ? p.a[col.ci] : null);
  });
  const s = [], m = {}, src = {};
  rows.forEach((r) => {
    const last = r.ctls.map((d) => ({ d, c: byId.get(d.id) })).filter((x) => x.c).sort((a, b) => b.c.d - a.c.d)[0];
    const copy = last?.c.s[last.d.copie - 1] || [r.eleve, 's'];
    s.push([copy[0], copy[1]]);
    const n = s.length, own = {};
    valides(r).forEach((col) => { const ci = at.get(col.k); if (!own[ci] || byId.get(col.id).d > byId.get(own[ci]).d) own[ci] = col.id; });
    m[n] = Object.keys(own).map(Number).sort((a, b) => a - b);
    src[n] = keys.map((_, ci) => own[ci] || '');
  });
  let id; do id = newCtlId(); while (ctlFind(id));
  const c2 = { id, g: 8, t: 'Rattrapage — ' + classe, c: classe, d: Date.now(), k: keys, n: plan.n, h: plan.h, ...(plan.a.every((x) => x !== null) ? { a: plan.a } : {}), s, r: {}, rt: { de: '', m, src } };
  // une copie qui dépasse la page essaie d'autres tirages (d'autres nombres)
  for (const code of ctlOverflow(c2)) {
    const n = parseInt(code.split('-')[1], 10);
    for (let sl = 1; sl <= 8; sl++) { c2.r[n] = sl; if (!ctlOverflow(c2, [n - 1]).length) break; if (sl === 8) delete c2.r[n]; }
  }
  return c2;
}
/* ---------- « Mon contrôle » par code : #/m (l'élève tape son code) ou #/m/ABC-07 (QR imprimé sur la copie) ---------- */
function routeMonCtl(code) {
  const host = document.querySelector('.page[data-p="retour"] .retour');
  retourSpec = null;
  const form = (msg, cls) => {
    host.innerHTML = `<div class="hero"><p class="kicker">Mon contrôle</p><h1>Ton corrigé et tes exercices</h1>
      <p class="lead">Tape le code écrit en haut à gauche de ta copie, sous le QR code (par exemple <b>ABC-07</b>).</p></div>
      <div class="card"><form id="mc-form" class="prof-opts"><label for="mc-code"><b>Mon code :</b></label>
      <input type="text" id="mc-code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC-07" value="${esc(code || '')}">
      <button type="submit" class="btn primary">Voir mon contrôle</button></form>${msg ? `<p class="small ${cls}">${msg}</p>` : ''}</div>`;
    host.querySelector('#mc-form').addEventListener('submit', (e) => { e.preventDefault(); location.hash = '#/m/' + host.querySelector('#mc-code').value.trim(); });
  };
  // les codes n'ont ni O, ni I, ni L : un élève qui les tape veut dire 0 ou 1
  const m = String(code || '').toUpperCase().replace(/[\s.]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').match(/^([0-9A-Z]{3})-?(\d{1,3})$/);
  if (!code) { form(); return; }
  if (!m) { form('Je ne reconnais pas ce code : il ressemble à ABC-07 (3 caractères, un tiret, un nombre).', 'ko-t'); return; }
  host.innerHTML = '<p class="lead">⏳ Je cherche ton contrôle…</p>';
  fetch(`${RES_DIR}/${m[1]}.json`, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((j) => {
    const spec = j && j.r && j.r[parseInt(m[2], 10)];
    if (spec) { location.replace('#/r/' + spec); return; }
    form(j ? 'Il n\'y a pas encore de résultat pour cette copie. Demande à ton professeur.' : 'Les résultats de ce contrôle ne sont pas encore en ligne. Reviens un peu plus tard.', 'warn-t');
  });
}
function printLabels(c, rows, skip, dest) {
  const W = 63.5, H = 38.1, TOP = 15.15, LEFT = 7.21, GAP = 2.54, PER = 21;
  const cells = [...Array(skip).fill(null), ...rows];
  const pages = [];
  for (let p = 0; p * PER < cells.length; p++) pages.push(cells.slice(p * PER, (p + 1) * PER));
  const body = `<div class="no-print ctl-bar"><p><button type="button" class="btn primary" onclick="print()">🖨️ Imprimer les étiquettes</button></p>
    <p class="small">Planche A4 de 21 étiquettes (3 × 7, 63,5 × 38,1 mm, type L7160). Dans la fenêtre d'impression : <b>marges : aucune</b>, <b>échelle : 100 %</b>. Fais d'abord un essai sur une feuille blanche, posée sur la planche, à contre-jour.</p></div>`
    + pages.map((pg) => `<div class="lbl-page">${pg.map((r, i) => {
      const x = LEFT + (i % 3) * (W + GAP), y = TOP + Math.floor(i / 3) * H;
      if (!r) return '';
      const url = retourURL(c, r.n, r.lv, r.bits, dest);
      return `<div class="lbl" style="left:${x}mm;top:${y}mm;width:${W}mm;height:${H}mm">${qrSVG(url, 'L')}<div class="lbl-txt"><b>${esc(r.name)}</b><span class="lbl-lv">${r.lv.map((l, ci) => (l === null ? '' : `C${ci + 1} ${l}`)).filter(Boolean).join(' · ')}</span><span class="lbl-hint">📱 Scanne-moi : ton corrigé et tes exercices</span></div></div>`;
    }).join('')}</div>`).join('');
  printWindow(`Étiquettes ${c.id}`, body, `@page { size: A4; margin: 0; } body.print-doc { margin: 0; background: #fff; }`);
}

/* ---------- Espace professeur : la carte « Contrôle sur papier » ---------- */
function setupControles() {
  const after = document.getElementById('prof-list');
  if (!after || document.getElementById('ctl-card')) return;
  after.insertAdjacentHTML('afterend', `<div class="card" id="ctl-card">
    <h2>📝 Contrôle sur papier, par compétences</h2>
    <p class="small"><b>Choisis le chapitre</b> : le contrôle reprend tout ce qu'il faut savoir, regroupé en 3 ou 4 compétences, avec au moins une question de chaque type d'exercice. <span class="muted">(Sans chapitre choisi, il reprend les types cochés dans la liste ci-dessus.)</span> Chaque élève reçoit son propre sujet (mêmes exercices que sur le site, nombres différents), avec son prénom sur une bande à détacher et un <b>code anonyme</b>.</p>
    <div class="ctl-chs"><b>Chapitre :</b> ${CHAPTERS.map((c) => `<label><input type="checkbox" class="ctl-ch-box" value="${c.id}"> ${c.num} · ${esc(c.title)}</label>`).join(' ')}</div>
    <p id="ctl-sel" class="small"></p>
    <div id="ctl-types" class="ctl-chs small"></div>
    <div class="prof-opts">
      <span><label for="ctl-title"><b>Titre :</b></label> <input type="text" id="ctl-title" maxlength="60" placeholder="Contrôle — décimaux"></span>
      <span><label for="ctl-classe"><b>Classe :</b></label> <select id="ctl-classe" class="cl-select"></select></span>
      <span><label for="ctl-date"><b>Date du contrôle :</b></label> <input type="date" id="ctl-date"></span>
      <span><label for="ctl-q"><b>Durée :</b></label> <select id="ctl-q"><option value="a30" selected>≈ 30 min (automatique)</option><option value="a20">≈ 20 min (automatique)</option><option value="1">1 question par type d'exercice</option><option value="2">2 questions par type</option><option value="3">3 questions par type</option></select></span>
    </div>
    <p class="small muted">Automatique : le site choisit le nombre de questions par compétence pour arriver à la durée voulue, sur une seule page. Si la page est pleine avant, certaines questions deviennent <b>★ un peu plus difficiles</b> (même compétence). Un tracé compte pour 1 question. Version aménagée : une question de moins par compétence (mais toujours une de chaque type), pas de ★, police un peu plus grande. Pas d'aide écrite.</p>
    <label for="ctl-names"><b>Élèves</b> (un prénom par ligne ; tu peux coller ta liste depuis Grist) :</label>
    <textarea id="ctl-names" rows="5" placeholder="Léa M.&#10;Tom B.&#10;…"></textarea>
    <div id="ctl-students"></div>
    <details class="seat-box" id="seat-box"><summary><b>🪑 Plan de classe</b> <span class="small muted">— les copies sortent de l'imprimante dans l'ordre où tu les distribues</span></summary><div id="seat-ui"></div></details>
    <div class="prof-row">
      <button type="button" class="btn primary" id="ctl-make">🧮 Préparer le contrôle</button>
    </div>
    <p id="ctl-status" class="small"></p>
    <div id="ctl-plan"></div>
    <h3>📁 Mes contrôles</h3>
    <div id="ctl-list"></div>
    <details class="howto small"><summary>Comment corriger avec l'IA</summary><ol class="steps-form">
      <li>Avant de scanner, détache (ou replie) les bandes avec les prénoms : les copies ne portent plus que leur code.</li>
      <li>Scanne la pile (un seul PDF) et donne-le à Claude Code ouvert sur le dossier du site : il récupère seul le <b>fichier pour la correction assistée</b> (sauvegarde en ligne). Avec une autre IA, joins ce fichier au PDF.</li>
      <li>Claude répond en 4 parties : <b>à vérifier</b> (ses doutes), <b>lignes à coller</b> (<code>${'ABC'}-07 C1=TB(111) C2=MS(110)…</code>), <b>à écrire sur les copies</b> (questions à valider ou barrer, remarque), dans l'ordre du scan, et <b>bilan pour la classe</b>.</li>
      <li>Vérifie ses doutes sur les copies, colle les lignes plus bas, puis mets les résultats en ligne (ou imprime les étiquettes).</li>
    </ol><p>Les copies scannées sont anonymes. Fais valider cet usage par ton établissement.</p></details>
    <h3>Après la correction : étiquettes QR</h3>
    <div class="prof-opts">
      <span><label for="ctl-pick"><b>Contrôle :</b></label> <select id="ctl-pick"></select></span>
      <span><label for="ctl-skip"><b>Commencer à l'étiquette n°</b></label> <select id="ctl-skip">${Array.from({ length: 21 }, (_, i) => `<option value="${i}">${i + 1}</option>`).join('')}</select></span>
    </div>
    <label for="ctl-res"><b>Résultats</b> (colle la réponse de Claude, ou tape : <code>CODE C1=TB C2=MF…</code>) :</label>
    <textarea id="ctl-res" rows="4"></textarea>
    <div id="ctl-table"></div>
    ${window.Suivi ? `<div class="ctl-suivi-all"><p><button type="button" class="btn" id="ctl-suivi-all-go" title="Range sur le compte de chaque élève tous les contrôles corrigés de cet appareil, même ceux jamais envoyés (renvoyer un contrôle remplace ses lignes)">📊 Envoyer tous les contrôles au suivi</button>
      <span class="small muted">Les élèves retrouvent leurs contrôles dans « 📊 Mes compétences ».</span></p><div id="ctl-suivi-all-st"></div></div>` : ''}
    <details class="howto small"><summary>Ce contrôle a été créé sur un autre appareil</summary>
      <p>Dans ta table Grist, retrouve la ligne dont le code est <b>CTRL-…</b>, copie la cellule « Détail » et colle-la ici :</p>
      <textarea id="ctl-import" rows="2"></textarea> <button type="button" class="mini" id="ctl-import-go">Importer</button> <span id="ctl-import-st" class="small"></span>
    </details>
  </div>`);
  const $ = (id) => document.getElementById(id);
  const card = $('ctl-card');
  const sel = () => [...document.querySelectorAll('#prof-list input[type=checkbox]:checked')].map((i) => i.value);
  // classes : même liste que pour les devoirs
  const fillClasses = () => {
    let cl = []; try { cl = (localStorage.getItem('revisions6e-classes') || '').split('\n').map((x) => x.trim()).filter(Boolean); } catch (e) { /* rien */ }
    let mem = ''; try { mem = localStorage.getItem('revisions6e-ctl-classe') || ''; } catch (e) { /* rien */ }
    const cur = $('ctl-classe').value || mem || $('prof-classe')?.value || '';
    $('ctl-classe').innerHTML = '<option value="">— classe —</option>' + cl.map((c) => `<option${c === cur ? ' selected' : ''}>${esc(c)}</option>`).join('');
  };
  fillClasses();
  $('prof-classes-save')?.addEventListener('click', () => setTimeout(fillClasses, 0));
  /* Liste des élèves : mémorisée par classe (sur cet appareil). Si elle manque, on la reprend du plan de classe. */
  const loadNames = () => {
    const cl = $('ctl-classe').value;
    let r = ''; try { r = localStorage.getItem(ROSTER_KEY(cl)) || ''; } catch (e) { /* rien */ }
    if (!r.trim()) r = [...new Set(Object.values(seatGet(cl).seats || {}))].sort((a, b) => a.localeCompare(b, 'fr')).join('\n');
    if (r.trim() && !$('ctl-names').value.trim()) $('ctl-names').value = r;
    drawStudents();
  };
  const saveNames = () => { const cl = $('ctl-classe').value; if (!cl) return; try { localStorage.setItem(ROSTER_KEY(cl), $('ctl-names').value.trim()); } catch (e) { /* rien */ } };
  $('ctl-classe').addEventListener('change', () => { try { localStorage.setItem('revisions6e-ctl-classe', $('ctl-classe').value); } catch (e) { /* rien */ } $('ctl-names').value = ''; loadNames(); });
  $('ctl-names').addEventListener('change', saveNames);
  const names = () => [...new Set($('ctl-names').value.split(/\n+/).map((x) => x.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
  function drawStudents() {
    const ns = names(), am = new Set(amenGet($('ctl-classe').value));
    $('ctl-students').innerHTML = ns.length ? `<p class="small"><b>${ns.length} élève${ns.length > 1 ? 's' : ''}</b> — coche la version aménagée pour ceux qui en ont besoin (mémorisé pour cette classe) :</p><div class="ctl-studs">${ns.map((n) => `<label><input type="checkbox" data-n="${esc(n)}"${am.has(normName(n)) ? ' checked' : ''}> ${esc(n)}</label>`).join('')}</div>` : '';
  }
  $('ctl-names').addEventListener('change', drawStudents);
  $('ctl-students').addEventListener('change', () => amenSet($('ctl-classe').value, [...$('ctl-students').querySelectorAll('input:checked')].map((i) => normName(i.dataset.n))));
  // compétences du contrôle : tout le(s) chapitre(s) choisi(s) ; sinon les types cochés dans la liste
  const chosen = () => [...card.querySelectorAll('.ctl-ch-box:checked')].map((i) => i.value);
  // types d'exercices pas encore faits en classe : décochés une fois, retenus (la bissectrice au départ)
  const SANS_KEY = 'revisions6e-ctl-sans';
  const sansGet = () => { try { const v = localStorage.getItem(SANS_KEY); return new Set(v === null ? ['a-biss'] : JSON.parse(v)); } catch (e) { return new Set(); } };
  const sansSet = (s) => { try { localStorage.setItem(SANS_KEY, JSON.stringify([...s])); } catch (e) { /* rien */ } };
  const ctlKeys = () => { const sans = sansGet(); return ctlGroup(ctlMerge(chosen().length ? chosen().flatMap(ctlChapterKeys).filter((k) => !sans.has(k)) : sel())); };
  const drawTypes = () => {
    const sans = sansGet(), ks = chosen().flatMap(ctlChapterKeys);
    $('ctl-types').innerHTML = ks.length ? `<b>Exercices :</b> <span class="muted">décoche ce qui n'a pas été fait en classe</span><br>${ks.map((k) => `<label><input type="checkbox" class="ctl-type" value="${k}"${sans.has(k) ? '' : ' checked'}> ${esc(GENS[k].label)}</label>`).join(' ')}` : '';
  };
  $('ctl-types').addEventListener('change', (e) => {
    const b = e.target.closest('.ctl-type'); if (!b) return;
    const sans = sansGet(); if (b.checked) sans.delete(b.value); else sans.add(b.value); sansSet(sans); showSel(); invalidate();
  });
  const showSel = () => { const ks = ctlKeys(); $('ctl-sel').innerHTML = ks.length ? `Compétences : ${ks.map((k, i) => `<b>C${i + 1}</b> ${esc(ctlLabel(k))}${ctlSubs(k).length > 1 ? ` <span class="muted">(${ctlSubs(k).length} types)</span>` : ''}`).join(' · ')}` : '<span class="warn-t">Choisis un chapitre.</span>'; };
  document.getElementById('prof-list').addEventListener('change', showSel);
  card.querySelectorAll('.ctl-ch-box').forEach((b) => b.addEventListener('change', () => { drawTypes(); showSel(); })); drawTypes(); showSel();
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dateOf = (v) => { const m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? new Date(+m[1], +m[2] - 1, +m[3], 12).getTime() : Date.now(); };
  const ymd = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  $('ctl-date').value = today();
  // ---- plan de classe ----
  // Placer : clic sur un prénom puis sur une place (ou glisser-déposer) ; clic sur une place occupée puis sur une autre : échange.
  // Ordre : on clique les places dans l'ordre où on distribue les copies.
  const sui = { mode: 'place', pick: null }; // pick : { n: prénom } ou { id: place }
  function drawSeats() {
    const cl = $('ctl-classe').value, p = seatGet(cl), ns = names(), B = layBlocks(p.lay), R = Math.max(1, Math.min(12, Number(p.rows) || 1));
    const ord = seatOrder(p), num = new Map(ord.filter((id) => ns.includes(p.seats[id])).map((id, i) => [id, i + 1]));
    const custom = Array.isArray(p.order) ? p.order : null, inCustom = new Set(custom || []);
    const placed = new Set(Object.values(p.seats).filter((n) => ns.includes(n))), out = ns.filter((n) => !placed.has(n));
    const who = (id) => (ns.includes(p.seats[id]) ? p.seats[id] : '');
    const seat = (r, b, s2) => {
      const id = `${r}-${b}-${s2}`, v = who(id);
      const cls = ['seat', v ? 'on' : '', sui.pick && sui.pick.id === id ? 'pick' : '', sui.mode === 'order' && custom && v && !inCustom.has(id) ? 'later' : ''].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-id="${id}"${sui.mode === 'place' && v ? ' draggable="true"' : ''} aria-label="Rangée ${r + 1}, table ${b + 1}, place ${s2 + 1} : ${v ? esc(v) : 'vide'}"><span class="seat-n">${num.get(id) || ''}</span><span class="seat-name">${v ? esc(v) : '<span class="muted">—</span>'}</span></button>`;
    };
    const room = `<div class="seat-wrap"><div class="seat-room"><div class="seat-board">Tableau</div>
        ${[...Array(R).keys()].map((r) => `<div class="seat-row">${B.map((m, b) => `<div class="seat-table">${[...Array(m).keys()].map((s2) => seat(r, b, s2)).join('')}</div>`).join('<div class="seat-aisle"></div>')}</div>`).join('')}
      </div></div>`;
    const tab = (m, t) => `<button type="button" role="tab" class="mini${sui.mode === m ? ' on' : ''}" data-mode="${m}" aria-selected="${sui.mode === m}">${t}</button>`;
    const nCustom = [...inCustom].filter((id) => who(id)).length;
    const placeUI = `<p class="small">Clique sur un prénom, puis sur sa place (ou fais-le glisser). Clique sur une place occupée, puis sur une autre place : les deux élèves <b>échangent</b> (ou l'élève se <b>déplace</b> si la place est vide).</p>
      <div class="seat-pool" data-pool="1">${out.length ? out.map((n) => `<button type="button" class="seat-chip${sui.pick && sui.pick.n === n ? ' pick' : ''}" data-n="${esc(n)}" draggable="true">${esc(n)}</button>`).join('') : `<span class="small muted">${ns.length ? 'Tout le monde est placé.' : 'Colle d\'abord la liste des élèves.'}</span>`}${sui.pick && sui.pick.id ? ' <button type="button" class="mini" id="seat-unplace">↩ Retirer de sa place</button>' : ''}</div>
      ${room}
      <p><button type="button" class="mini" id="seat-fill">Placer les non placés dans les places vides</button> <button type="button" class="mini" id="seat-clear">Vider le plan</button></p>`;
    const orderUI = `<p class="small">${custom ? `<b>Ordre choisi à la main.</b> Clique les places dans l'ordre où tu passes avec les copies (${nCustom ? `${nCustom} place${nCustom > 1 ? 's' : ''} choisie${nCustom > 1 ? 's' : ''} ; les places grisées suivront dans l'ordre automatique` : 'commence par la première copie'}). Clique sur une place déjà choisie pour l'enlever.` : '<b>Ordre automatique</b> : allée par allée, de gauche à droite, rangée par rangée. Tu peux aussi le choisir toi-même.'}</p>
      ${custom ? '' : `<p class="small"><label><input type="checkbox" id="seat-loop"${p.loop ? ' checked' : ''}> allée suivante faite du fond vers le tableau</label></p>`}
      ${room}
      <p>${custom ? '<button type="button" class="mini" id="seat-ord-restart">Recommencer l\'ordre</button> <button type="button" class="mini" id="seat-ord-auto">Revenir à l\'ordre automatique</button>' : '<button type="button" class="mini" id="seat-ord-hand">✋ Choisir l\'ordre moi-même</button>'}
        <label class="small"><input type="checkbox" id="seat-rev"${p.rev ? ' checked' : ''}> imprimer en ordre inverse (si ton imprimante empile les pages à l'envers)</label></p>`;
    $('seat-ui').innerHTML = `<div class="prof-opts small">
        <span><label for="seat-lay"><b>Tables par rangée</b> (places, de gauche à droite) :</label> <input id="seat-lay" size="9" value="${esc(p.lay)}" placeholder="2 4 2"></span>
        <span><label for="seat-rows"><b>Rangées :</b></label> <input id="seat-rows" type="number" min="1" max="12" value="${R}" style="width:4em"></span></div>
      <div class="seat-tabs" role="tablist">${tab('place', '👥 Placer les élèves')}${tab('order', '🔢 Ordre de distribution')}</div>
      ${sui.mode === 'place' ? placeUI : orderUI}
      <p class="small">Le petit numéro = ordre de distribution des copies. ${ns.length ? `<b>${placed.size}</b> élève${placed.size > 1 ? 's' : ''} placé${placed.size > 1 ? 's' : ''}${out.length ? ` · pas encore placé${out.length > 1 ? 's' : ''} (imprimé${out.length > 1 ? 's' : ''} à la fin) : ${out.map(esc).join(', ')}` : ''}.` : ''} <span class="muted">Plan gardé pour ${cl ? esc(cl) : 'cette classe'}, et sauvegardé en ligne si la synchronisation est active.</span></p>`;
    const save = () => { seatSet(cl, p); drawSeats(); };
    const ui = $('seat-ui');
    $('seat-lay').addEventListener('change', (e) => { p.lay = layBlocks(e.target.value).join(' '); save(); });
    $('seat-rows').addEventListener('change', (e) => { p.rows = Math.max(1, Math.min(12, parseInt(e.target.value, 10) || 1)); save(); });
    $('seat-loop')?.addEventListener('change', (e) => { p.loop = e.target.checked; save(); });
    $('seat-rev')?.addEventListener('change', (e) => { p.rev = e.target.checked; save(); });
    ui.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { sui.mode = b.dataset.mode; sui.pick = null; drawSeats(); }));
    // assoit l'élève n sur la place id : l'élève déjà assis là prend l'ancienne place de n (échange), ou retourne dans la liste
    const putOn = (n, id) => {
      const from = Object.keys(p.seats).find((k) => p.seats[k] === n), there = who(id);
      if (from === id) return;
      if (from) { if (there) p.seats[from] = there; else delete p.seats[from]; }
      p.seats[id] = n;
    };
    const click = (id) => {
      if (sui.mode === 'order') {
        if (!who(id)) return;
        if (!Array.isArray(p.order)) p.order = [];
        p.order = p.order.includes(id) ? p.order.filter((x) => x !== id) : [...p.order, id];
        save(); return;
      }
      const pk = sui.pick; sui.pick = null;
      if (pk && pk.n) { putOn(pk.n, id); save(); return; }
      if (pk && pk.id) { if (pk.id !== id && who(pk.id)) putOn(who(pk.id), id); save(); return; }
      if (who(id)) { sui.pick = { id }; drawSeats(); return; }
      if (out.length) { putOn(out[0], id); save(); } // place vide, rien de choisi : le premier élève pas encore placé
    };
    const dropData = (e) => { try { return JSON.parse(e.dataTransfer.getData('text/plain')); } catch (err) { return null; } };
    ui.querySelectorAll('.seat[data-id]').forEach((b) => {
      b.addEventListener('click', () => click(b.dataset.id));
      if (sui.mode !== 'place') return;
      b.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', JSON.stringify({ id: b.dataset.id })));
      b.addEventListener('dragover', (e) => { e.preventDefault(); b.classList.add('drop'); });
      b.addEventListener('dragleave', () => b.classList.remove('drop'));
      b.addEventListener('drop', (e) => { e.preventDefault(); const d = dropData(e), n = d && (d.n || who(d.id)); if (n) { sui.pick = null; putOn(n, b.dataset.id); save(); } });
    });
    ui.querySelectorAll('.seat-chip').forEach((c) => {
      c.addEventListener('click', () => { sui.pick = sui.pick && sui.pick.n === c.dataset.n ? null : { n: c.dataset.n }; drawSeats(); });
      c.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', JSON.stringify({ n: c.dataset.n })));
    });
    const pool = ui.querySelector('[data-pool]');
    pool?.addEventListener('dragover', (e) => e.preventDefault());
    pool?.addEventListener('drop', (e) => { e.preventDefault(); const d = dropData(e); if (d && d.id) { delete p.seats[d.id]; sui.pick = null; save(); } });
    $('seat-unplace')?.addEventListener('click', () => { delete p.seats[sui.pick.id]; sui.pick = null; save(); });
    $('seat-fill')?.addEventListener('click', () => {
      // places vides dans l'ordre des rangées (devant d'abord), de gauche à droite
      const free = [];
      for (let r = 0; r < R; r++) B.forEach((m, b) => { for (let s2 = 0; s2 < m; s2++) { const id = `${r}-${b}-${s2}`; if (!who(id)) free.push(id); } });
      out.forEach((n, i) => { if (free[i]) p.seats[free[i]] = n; });
      save();
    });
    $('seat-clear')?.addEventListener('click', () => { if (confirm('Vider le plan de classe ?')) { p.seats = {}; p.cleared = 1; delete p.order; sui.pick = null; save(); } });
    $('seat-ord-hand')?.addEventListener('click', () => { p.order = []; save(); });
    $('seat-ord-restart')?.addEventListener('click', () => { p.order = []; save(); });
    $('seat-ord-auto')?.addEventListener('click', () => { delete p.order; save(); });
  }
  $('ctl-names').addEventListener('change', drawSeats);
  $('ctl-classe').addEventListener('change', () => setTimeout(drawSeats, 0));
  // ---- liste des contrôles enregistrés : réimprimer, corrigé, fichier IA, date, suppression ----
  function drawList(hl) {
    const all = ctlAll();
    $('ctl-list').innerHTML = all.length ? `<div class="table-wrap"><table class="voc ctl-ltab"><thead><tr><th>Date</th><th>Contrôle</th><th>Copies</th><th></th></tr></thead><tbody>${all.map((c) => `<tr${c.id === hl ? ' class="hl"' : ''}><td><input type="date" data-date="${c.id}" value="${ymd(c.d)}" aria-label="Date du contrôle ${c.id}"></td>
        <td><b>${esc(c.t)}</b><br><span class="small muted">${esc(c.c || 'sans classe')} · ${c.id} · ${c.k.length} compétence${c.k.length > 1 ? 's' : ''}</span></td><td>${c.s.length}</td>
        <td class="ctl-acts"><button type="button" class="mini" data-act="print" data-id="${c.id}">🖨️ Sujets</button> <button type="button" class="mini" data-act="corr" data-id="${c.id}">📄 Corrigé</button> <button type="button" class="mini" data-act="ai" data-id="${c.id}">🤖 Fichier IA</button> <button type="button" class="mini" data-act="del" data-id="${c.id}" title="Supprimer ce contrôle">🗑</button></td></tr>`).join('')}</tbody></table></div>
      <p class="small muted">Changer la date ne change pas les questions : réimprime les sujets pour l'avoir à jour.</p>` : '<p class="small muted">Aucun contrôle enregistré sur cet appareil.</p>';
  }
  $('ctl-list').addEventListener('change', (e) => {
    const id = e.target.dataset.date; if (!id) return;
    const c = ctlFind(id); if (!c) return;
    c.d = dateOf(e.target.value); ctlSave(c); fillPick($('ctl-pick').value || id);
    status('ok-t', `✔ Date du contrôle ${c.id} : ${new Date(c.d).toLocaleDateString('fr-FR')}.`);
  });
  $('ctl-list').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const c = ctlFind(b.dataset.id); if (!c) return;
    if (b.dataset.act === 'print') printSheets(c);
    else if (b.dataset.act === 'corr') printCorrige(c);
    else if (b.dataset.act === 'ai') download(`controle-${c.id}-correction.txt`, aiText(c));
    else if (b.dataset.act === 'del') {
      if (!confirm(`Supprimer le contrôle « ${c.t} » (${c.id}, ${c.s.length} copies) ?\nTu ne pourras plus imprimer ses corrigés ni ses étiquettes depuis cet appareil.`)) return;
      try {
        localStorage.setItem(CTL_STORE, JSON.stringify(ctlAll().filter((x) => x.id !== c.id)));
        const gone = JSON.parse(localStorage.getItem('revisions6e-ctl-suppr') || '[]'); gone.push(c.id); localStorage.setItem('revisions6e-ctl-suppr', JSON.stringify([...new Set(gone)]));
      } catch (err) { /* rien */ }
      if (last?.id === c.id) last = null;
      fillPick(ctlAll()[0]?.id);
      status('ok-t', `🗑 Contrôle ${c.id} supprimé de cet appareil.${profDest()?.send ? ` Sa ligne CTRL-${c.id} reste dans Grist : supprime-la là-bas si tu veux.` : ''}`);
    }
  });
  loadNames();
  drawSeats();
  let last = null;
  const status = (cls, html) => { $('ctl-status').className = 'small ' + cls; $('ctl-status').innerHTML = html; };
  function create(c) {
    ctlSave(c); last = c;
    printSheets(c);
    status('ok-t', `✔ Contrôle <b>${c.id}</b> créé (${c.s.length} copies, codes ${ctlCode(c.id, 1)} à ${ctlCode(c.id, c.s.length)}). Il est enregistré sur cet appareil.`);
    const dest = profDest();
    if (dest?.send) {
      dest.send([`(contrôle ${c.id})`, 'CTRL-' + c.id, c.c, c.t, '', JSON.stringify(c)])
        .then(() => status('ok-t', `✔ Contrôle <b>${c.id}</b> créé (${c.s.length} copies) et sauvegardé dans Grist (ligne CTRL-${c.id}).`))
        .catch(() => { /* reste enregistré sur cet appareil */ });
    }
    fillPick(c.id);
  }
  // ---- préparation : plan (questions par compétence, ★), durée estimée, puis impression ----
  let prep = null; // { c, p } : contrôle préparé (id, élèves, compétences) et son plan
  const planBox = $('ctl-plan');
  const invalidate = () => { if (prep) { prep = null; planBox.innerHTML = ''; status('', 'Liste ou compétences modifiées : clique à nouveau sur « Préparer le contrôle ».'); } };
  ['ctl-names', 'ctl-students', 'ctl-classe', 'ctl-q', 'ctl-title'].forEach((id) => $(id).addEventListener('change', invalidate));
  document.getElementById('prof-list').addEventListener('change', invalidate);
  card.querySelectorAll('.ctl-ch-box').forEach((b) => b.addEventListener('change', invalidate));
  function drawPlan(msg = '') {
    const { c, p } = prep, K = c.k;
    const T = ctlMinutes(K, p), pa = ctlVer(p, K, 'a'), hasA = c.s.some(([, v]) => v === 'a');
    const nq = (pp) => pp.n.reduce((a, b) => a + b, 0);
    planBox.innerHTML = `<div class="ctl-plan"><table class="voc"><thead><tr><th>Compétence</th><th>Questions</th><th>dont ★ plus difficiles</th><th>≈ min</th>${hasA ? '<th>Version aménagée</th>' : ''}</tr></thead><tbody>${K.map((k, i) => {
      const slow = ctlSlowK(k), hMax = ctlHardIdx(k, p.n[i], CTL_MAXN, (x) => ctlHard(x, c.g)).size, hard = hMax > 0, sub = ctlSubLabels(k);
      return `<tr><td><b>C${i + 1}</b> ${esc(ctlLabel(k))}${sub ? `<br><span class="small muted">${esc(sub)}</span>` : ''}</td>
        <td>${slow ? `${p.n[i]} (tracé${p.n[i] > 1 ? 's' : ''})` : `<button type="button" class="mini" data-a="n" data-d="-1" data-i="${i}" aria-label="Une question de moins">−</button> <b>${p.n[i]}</b> <button type="button" class="mini" data-a="n" data-d="1" data-i="${i}" aria-label="Une question de plus">+</button>`}</td>
        <td>${hard ? `<button type="button" class="mini" data-a="h" data-d="-1" data-i="${i}" aria-label="Une question ★ de moins">−</button> <b>${p.h[i]}</b> <button type="button" class="mini" data-a="h" data-d="1" data-i="${i}" aria-label="Une question ★ de plus">+</button>` : '<span class="small muted">—</span>'}</td>
        <td>${fmt(Math.round(ctlMinutes([k], { n: [p.n[i]], h: [p.h[i]] }) * 2) / 2)}</td>${hasA ? `<td>${pa.n[i]}</td>` : ''}</tr>`;
    }).join('')}</tbody></table>
      <p><b>Durée estimée : ≈ ${Math.round(T)} min</b> (${nq(p)} questions)${hasA ? ` · version aménagée : ${nq(pa)} questions, sans ★` : ''}. <span class="small muted">Temps estimés : à ajuster après un premier contrôle.</span></p>
      ${msg ? `<p class="small">${msg}</p>` : ''}
      <p><button type="button" class="btn primary" id="ctl-print">🖨️ Imprimer les sujets</button> <span class="small muted">${c.s.length} copies · contrôle ${c.id}</span></p></div>`;
    planBox.querySelectorAll('button[data-a]').forEach((bt) => bt.addEventListener('click', () => {
      const i = Number(bt.dataset.i), d = Number(bt.dataset.d);
      const k = c.k[i], hm = (n) => ctlHardIdx(k, n, CTL_MAXN, (x) => ctlHard(x, c.g)).size;
      if (bt.dataset.a === 'n') { p.n[i] = Math.min(CTL_MAXN, Math.max(ctlMinN(k), p.n[i] + d)); p.h[i] = Math.min(p.h[i], hm(p.n[i])); p.a = null; }
      else p.h[i] = Math.min(hm(p.n[i]), Math.max(0, p.h[i] + d));
      drawPlan();
    }));
    $('ctl-print').addEventListener('click', () => {
      const cc = { ...c, d: dateOf($('ctl-date').value), n: [...p.n], h: [...p.h], a: p.a ? [...p.a] : null, r: { ...(p.r || {}) } };
      if (p.as) cc.as = 1;
      const over = ctlOverflow(cc);
      if (!over.length) { create(cc); return; }
      // jamais de copie coupée en bas de page : on n'imprime pas tant qu'une copie dépasse
      // (mesure faite dans cette page : à l'impression, les copies un peu trop longues sont resserrées, jusqu'à 85 %)
      drawPlan(`<span class="warn-t">⚠ ${over.length} copie${over.length > 1 ? 's' : ''} sur ${cc.s.length} dépasse${over.length > 1 ? 'nt' : ''} un peu une page (${over.slice(0, 6).join(', ')}${over.length > 6 ? '…' : ''}).</span> Enlève une question (−), ou <button type="button" class="mini" id="ctl-print-force">🖨️ Imprimer quand même</button> <span class="small muted">(ces copies seront un peu resserrées pour tenir sur la page ; l'angle à mesurer reste en vraie grandeur)</span>`);
      $('ctl-print-force')?.addEventListener('click', () => create(cc));
    });
  }
  $('ctl-make').addEventListener('click', () => {
    const ks = ctlKeys(), ns = names();
    if (!ks.length) { status('ko-t', 'Choisis un chapitre.'); return; }
    if (!ns.length) { status('ko-t', 'Colle la liste des élèves.'); $('ctl-names').focus(); return; }
    const am = new Set(amenGet($('ctl-classe').value));
    const c = { id: newCtlId(), g: 8, t: $('ctl-title').value.trim() || 'Contrôle', c: $('ctl-classe').value, d: dateOf($('ctl-date').value), k: ks, s: ns.map((n) => [n, am.has(normName(n)) ? 'a' : 's']) };
    const mode = $('ctl-q').value;
    status('', '🧮 Calcul du contrôle (mise en page de chaque copie)…'); planBox.innerHTML = '';
    setTimeout(() => {
      let p, msg = '';
      if (mode.startsWith('a')) {
        const r = ctlAutoPlan(c, Number(mode.slice(1)));
        p = r.p;
        if (r.tooMany) msg = '<span class="warn-t">⚠ Même avec une seule question de chaque type, la page déborde : décoche un type d\'exercice (les tracés prennent beaucoup de place).</span>';
        else if (r.short) msg = `<span class="warn-t">La page est pleine à ≈ ${Math.round(ctlMinutes(c.k, p))} min</span> (une page, avec une question de chaque type).`;
        else if (r.long) msg = '<span class="warn-t">Ces compétences demandent déjà plus de temps que prévu, même avec une seule question chacune.</span>';
        if (r.amOver) msg += ' <span class="warn-t">La version aménagée dépasse une page même avec une question de chaque type : décoche un type d\'exercice, ou imprime-la en recto-verso.</span>';
      } else p = { n: ks.map((k) => Math.min(CTL_MAXN, ctlSubs(k).reduce((a, s) => a + (GENS[s].slow ? 1 : Number(mode)), 0))), h: ks.map(() => 0) };
      prep = { c, p };
      status('ok-t', `Contrôle ${c.id} préparé. Vérifie la durée, ajuste si besoin avec − et +, puis imprime.`);
      drawPlan(msg);
    }, 30);
  });
  // ---- étiquettes ----
  function fillPick(id) {
    const all = ctlAll();
    $('ctl-pick').innerHTML = all.length ? all.map((c) => `<option value="${c.id}"${c.id === id ? ' selected' : ''}>${c.id} · ${esc(c.t)} · ${esc(c.c || '')} · ${new Date(c.d).toLocaleDateString('fr-FR')}</option>`).join('') : '<option value="">(aucun contrôle sur cet appareil)</option>';
    drawList(id);
    loadRes(ctlFind($('ctl-pick').value));
    drawTable();
  }
  let edits = {}, rtOpen = ''; // rtOpen : classe dont le panneau « Retravail et rattrapage » est ouvert
  /** Remet les résultats déjà collés et corrigés pour ce contrôle (enregistrés avec lui) */
  function loadRes(c) {
    $('ctl-res').value = c?.r?.txt || '';
    edits = {};
    if (c?.r?.ed) for (const [n, v] of Object.entries(c.r.ed)) edits[c.id + n] = { ...v };
  }
  function drawTable() {
    const c = ctlFind($('ctl-pick').value); const host = $('ctl-table');
    if (!c) { host.innerHTML = ''; return; }
    const res = parseCtlResults($('ctl-res').value, c);
    const rows = c.s.map(([name, ver], i) => {
      const n = i + 1, r = res[n] || { lv: [], bits: [], doubt: [] }, e = edits[c.id + n] || {};
      // null : compétence absente de cette copie (feuille de rattrapage)
      return { n, name, ver, lv: c.k.map((_, ci) => (ctlHas(c, n, ci) ? e[ci] || r.lv[ci] || '' : null)), bits: r.bits, doubt: r.doubt, note: r.note };
    });
    const done = rows.filter((r) => r.lv.every((l) => l !== ''));
    // Résultats enregistrés avec le contrôle (synchronisés avec l'Espace professeur, lus par l'API pour saisir les notes)
    const ed = {}; Object.keys(edits).filter((k) => k.startsWith(c.id)).forEach((k) => { ed[k.slice(c.id.length)] = edits[k]; });
    const txt = $('ctl-res').value;
    if (JSON.stringify([txt, ed]) !== JSON.stringify([c.r?.txt || '', c.r?.ed || {}]) || (!c.r && rows.some((r) => r.lv.some(Boolean)))) {
      c.r = { txt, ed, lv: rows.map((r) => r.lv), notes: rows.map((r) => r.note || ''), at: Date.now() };
      ctlSave(c);
    }
    host.innerHTML = `<div class="table-wrap"><table class="voc res-tab ctl-res"><thead><tr><th>Élève</th><th>Code</th>${c.k.map((k, i) => `<th title="${esc(ctlLabel(k))}">C${i + 1}</th>`).join('')}<th>Remarque</th></tr></thead><tbody>${rows.map((r) => `<tr><td><b>${esc(r.name)}</b>${r.ver === 'a' ? ' <span class="small muted">(am.)</span>' : ''}</td><td>${ctlCode(c.id, r.n)}</td>${r.lv.map((l, ci) => l === null ? '<td class="small muted" title="Pas sur cette copie">·</td>' : `<td class="${r.doubt[ci] ? 'doubt' : ''}"><select data-n="${r.n}" data-ci="${ci}" class="lv-${l}"><option value="">—</option>${LEVELS.map((x) => `<option${x === l ? ' selected' : ''}>${x}</option>`).join('')}</select>${r.bits[ci] ? `<span class="small muted"> ${r.bits[ci]}</span>` : ''}</td>`).join('')}<td class="small">${esc(r.note || '')}</td></tr>`).join('')}</tbody></table></div>
      <p class="small muted">Cases orangées : Claude a un doute, vérifie la copie. Tu peux changer chaque niveau.</p>
      <p><button type="button" class="btn primary" id="ctl-publish"${done.length ? '' : ' disabled'}>🌐 Mettre ${done.length} résultat${done.length > 1 ? 's' : ''} en ligne</button> <button type="button" class="btn" id="ctl-print-lbl"${done.length ? '' : ' disabled'}>🏷️ Imprimer ${done.length} étiquette${done.length > 1 ? 's' : ''}</button> <button type="button" class="btn" id="ctl-copy">Copier le tableau</button>${window.Suivi ? ` <button type="button" class="btn" id="ctl-suivi"${done.length ? '' : ' disabled'} title="Range les résultats question par question sur le compte de chaque élève (suivi des élèves)">📊 Envoyer au suivi</button>` : ''}</p>
      <p id="ctl-suivi-st"></p>
      ${window.Suivi ? '<div id="ctl-rt"><p><button type="button" class="btn" id="ctl-rt-go" title="Pour une classe : qui a retravaillé ses compétences sur le site, qui le savait avant, et la feuille de rattrapage (compétences de tous ses contrôles)">🔁 Retravail et rattrapage de la classe</button></p></div>' : ''}
      <p class="small muted" id="ctl-publish-st">En ligne : l'élève scanne le QR de sa copie, ou tape son code sur <b>${esc(siteURL())}#/m</b> (sans prénom : seulement le code, les niveaux et le détail ✓/✗). Plus besoin d'étiquettes. Seuls les élèves dont toutes les compétences ont un niveau sont publiés.</p>`;
    $('ctl-publish')?.addEventListener('click', async (ev) => {
      const b = ev.currentTarget, st = $('ctl-publish-st'); b.disabled = true; st.className = 'small'; st.textContent = '⏳ Publication…';
      const how = await publishResults(c, done, profDest());
      b.disabled = false;
      st.className = how === 'ok' ? 'small ok-t' : 'small warn';
      st.innerHTML = how === 'ok' ? `✔ En ligne (dans 1 à 2 minutes) : QR des copies, ou code tapé sur <b>${esc(siteURL())}#/m</b>. Recommence si tu changes un niveau.`
        : pubFailHTML(c, how);
    });
    host.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => { const k = c.id + s.dataset.n; edits[k] = edits[k] || {}; edits[k][s.dataset.ci] = s.value; drawTable(); }));
    $('ctl-print-lbl')?.addEventListener('click', () => printLabels(c, done, Number($('ctl-skip').value), profDest()));
    const rtDone = (c2) => { rtOpen = ''; create(c2); status('ok-t', `✔ Feuille de rattrapage <b>${c2.id}</b> créée (${c2.s.length} élève${c2.s.length > 1 ? 's' : ''}). Corrige-la comme un contrôle : choisis-la dans « Résultats », colle les lignes, puis « 📊 Envoyer au suivi ».`); };
    if (rtOpen && $('ctl-rt')) rattrapagePanel($('ctl-rt'), RT_CL || rtOpen, rtDone); // le panneau reste ouvert quand le tableau se redessine
    $('ctl-rt-go')?.addEventListener('click', () => { rtOpen = c.c || ' '; rattrapagePanel($('ctl-rt'), rtOpen, rtDone, true); });
    // suivi des élèves : chaque question, juste ou fausse, sur le compte de l'élève (les prénoms restent sur le serveur du suivi)
    $('ctl-suivi')?.addEventListener('click', () => Suivi.envoyerControle($('ctl-suivi-st'), ctlSuiviPayload(c)));
    $('ctl-copy').addEventListener('click', async (ev) => {
      const tsv = [['Élève', 'Code', ...c.k.map((k, i) => `C${i + 1} ${ctlLabel(k)}`)].join('\t'), ...rows.map((r) => [r.name, ctlCode(c.id, r.n), ...r.lv].join('\t'))].join('\n');
      try { await navigator.clipboard.writeText(tsv); ev.target.textContent = '✔ Copié'; } catch (_) { ev.target.textContent = 'Copie impossible'; }
    });
  }
  $('ctl-pick').addEventListener('change', () => { loadRes(ctlFind($('ctl-pick').value)); drawTable(); });
  // Tous les contrôles corrigés de cet appareil, du plus ancien au plus récent, l'un après l'autre
  $('ctl-suivi-all-go')?.addEventListener('click', async (ev) => {
    const b = ev.currentTarget, box = $('ctl-suivi-all-st');
    const list = ctlAll().map((c) => ({ c, p: ctlSuiviPayload(c) })).filter((x) => x.p.copies.length).sort((a, z) => (a.c.d || 0) - (z.c.d || 0));
    if (!list.length) { box.innerHTML = '<p class="small warn">Aucun contrôle corrigé sur cet appareil (il faut des résultats collés dans « Résultats »).</p>'; return; }
    b.disabled = true;
    try {
      box.innerHTML = '<p class="small">⏳ Connexion au suivi…</p>';
      await Suivi.prof(box, 'prof_trimestres', {});            // demande le code prof du suivi une seule fois
      box.innerHTML = list.map((x, i) => `<p class="small"><b>${esc(x.c.id)} · ${esc(x.c.t || '')}</b> <span class="muted">${esc(x.c.c || '')}</span> — <span id="ctl-sa-${i}">en attente</span></p>`).join('');
      let ok = 0;
      for (let i = 0; i < list.length; i++) { const j = await Suivi.envoyerControle($('ctl-sa-' + i), list[i].p); if (j) ok++; }
      box.insertAdjacentHTML('beforeend', `<p class="small ok-t">✔ ${ok} contrôle${ok > 1 ? 's' : ''} sur ${list.length} envoyé${ok > 1 ? 's' : ''}. S'il reste des copies à rattacher, choisis l'élève juste au-dessus.</p>`);
    } catch (e) { box.insertAdjacentHTML('beforeend', `<p class="small warn">⚠ ${esc(e.message)}</p>`); }
    b.disabled = false;
  });
  $('ctl-res').addEventListener('input', drawTable);
  $('ctl-import-go').addEventListener('click', () => {
    let c = null; try { c = JSON.parse($('ctl-import').value.trim()); } catch (e) { c = null; }
    if (!ctlValid(c)) { $('ctl-import-st').className = 'small ko-t'; $('ctl-import-st').textContent = 'Je ne reconnais pas ce contenu : copie bien toute la cellule « Détail » de la ligne CTRL-….'; return; }
    ctlSave(c); fillPick(c.id); $('ctl-import-st').className = 'small ok-t'; $('ctl-import-st').textContent = `✔ Contrôle ${c.id} importé.`;
  });
  fillPick(ctlAll()[0]?.id);
}

/** Plusieurs cases (priorités, « sans reposer »…) : la correction met chaque résultat en gras, dans l'ordre des cases.
    On écrit ces résultats dans les cases, en vert, seulement si l'exercice les accepte tous. */
function retFill(o, ins, msg) {
  try {
    const vals = [...String(msg).matchAll(/<b>([^<]*)<\/b>/g)].map((m) => (m[1].replace(/[\s  ]/g, '').match(/^-?\d+(,\d+)?(\/\d+)?$/) || [])[0]).filter(Boolean);
    if (vals.length !== ins.length) return;
    const box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-9999px;top:0;width:800px';
    document.body.appendChild(box); box.innerHTML = o.q; o.mount?.(box);
    [...box.querySelectorAll('.ans')].forEach((i, j) => { i.value = vals[j]; });
    const chk = o.check(box); box.remove();
    if (chk && chk.ok) ins.forEach((i, j) => { i.value = vals[j]; i.classList.add('right'); });
  } catch (e) { /* on laisse les cases vides : la correction reste à côté */ }
}
/* ---------- Page « Mon contrôle » : #/r/2.ID.n.ver.plan.clés.niveaux.réponses.classe[/g=…] (v1 : q au lieu du plan) ---------- */
let retourSpec = null;
function routeRetour(spec) {
  const page = document.querySelector('.page[data-p="retour"]'), host = page.querySelector('.retour');
  if (spec === retourSpec) return '';
  retourSpec = spec;
  const [main, ...segs] = spec.split('/');
  const [v, id, nS, verS, qS, ksS, lvS, bitsS, clS] = main.split('.');
  const ver = (verS || 's')[0], salt = parseInt((verS || '').slice(1), 10) || 0;
  const keys = (ksS || '').split('+'), n = parseInt(nS, 10);
  // lien v1 : q questions par compétence ; lien v2 : plan détaillé (ex. 3-4h1-1) ; lien v3 : pareil, contrôle créé avec PROG_RULES
  const plan = v === '1' ? ctlPlan({ k: keys, q: parseInt(qS, 10) }) : v === '2' || v === '3' || v === '4' || v === '5' || v === '6' || v === '7' || v === '8' || v === '9' ? planParse(qS) : null;
  if (!plan || plan.n.length !== keys.length || !/^[0-9A-Z]{3}$/.test(id || '') || !n || !keys.length) {
    host.innerHTML = '<h1>Lien illisible</h1><p class="lead">Ce QR code n\'a pas pu être lu en entier. Réessaie de le scanner, bien à plat et bien éclairé.</p><p><a class="btn" href="#/">Accueil du site</a></p>';
    return '';
  }
  let classe = ''; try { classe = decodeURIComponent(clS || ''); } catch (e) { classe = ''; }
  const extra = (classe ? '/c=' + encodeURIComponent(classe) : '') + segs.filter((s) => /^[fg]=/.test(s)).map((s) => '/' + s).join('');
  const levels = keys.map((_, i) => LV1R[(lvS || '')[i]] || '');
  const qs = ctlQuestions(id, n, ver === 'a' ? 'a' : 's', keys, plan, salt, v === '9' ? 8 : v === '8' ? 7 : v === '7' ? 6 : v === '6' ? 5 : v === '5' ? 4 : v === '4' ? 3 : v === '3' ? 2 : 0);
  // réponses : une suite de 0/1 rangée par compétence (dans l'ordre des compétences)
  const counts = ctlVer(plan, keys, ver === 'a' ? 'a' : 's').n, starts = counts.map((_, i) => counts.slice(0, i).reduce((a, b) => a + b, 0));
  const bitOf = (x) => ((bitsS || '').length === qs.length ? bitsS[starts[x.ci] + x.m] || '-' : '-');
  const tone = { TB: 'ok', MS: 'ok2', MF: 'mid', MI: 'ko' };
  host.innerHTML = `<div class="hero"><p class="kicker">Mon contrôle · ${ctlCode(id, n)}</p><h1>Ton corrigé et tes exercices</h1>
    <p class="lead">Regarde d'abord ton bilan, puis refais les exercices proposés : c'est comme ça qu'une compétence fragile devient acquise.</p></div>
    <div class="card"><h2>Ton bilan</h2><ul class="ctl-bilan">${keys.map((k, i) => {
      if (!counts[i]) return ''; // feuille de rattrapage : compétence pas repassée
      const l = levels[i], subs = ctlSubs(k), lab = subs.length ? ctlLabel(k) : 'Notion inconnue';
      // compétence à plusieurs types : on refait ceux qui étaient faux (tous si les réponses ne sont pas connues)
      const wrong = [...new Set(qs.filter((x) => x.ci === i && bitOf(x) === '0').map((x) => x.k))];
      const link = subs.length ? `#/devoir/${[...new Set((wrong.length ? wrong : subs).flatMap((x) => CTL_MERGE[x] || x))].join(',')}/5/r${extra}` : ''; // r : remédiation (rangée à part dans le bilan Grist)
      const act = !subs.length || !l ? '' : l === 'TB' ? '<span class="ok-t">✔ Bravo !</span>' : `<a class="btn${l === 'MS' ? '' : ' primary'}" href="${link}">${l === 'MS' ? '💪 Je m\'entraîne encore' : '🔁 Je refais ces exercices'}</a>`;
      return `<li><span class="lv lv-${tone[l] || 'none'}">${l || '?'}</span> <b>${esc(lab)}</b> <span class="small muted">${l ? LEVEL_TXT[l] : ''}</span> ${act}</li>`;
    }).join('')}</ul>
    <p class="small muted">Les exercices s'ouvrent comme un devoir : écris ton prénom au début, ton professeur verra que tu les as faits.</p></div>
    <div class="card"><h2>Le corrigé de ton sujet</h2><div class="rq-sum"></div><div class="ctl-ret"></div></div>`;
  const list = host.querySelector('.ctl-ret');
  qs.forEach((x, j) => {
    const sec = document.createElement('section'); sec.className = 'ctl-rq';
    const b = bitOf(x);
    // juste / faux visible d'un coup d'œil : carte bordée de vert ou de rouge
    if (b === '1' || b === '0') sec.classList.add(b === '1' ? 'rq-ok' : 'rq-ko');
    sec.id = 'rq-' + (j + 1);
    // énoncé à gauche (bonnes réponses écrites en vert dans les cases), correction à droite ; l'une sous l'autre sur téléphone
    sec.innerHTML = `<h3><span class="qn">${j + 1}</span> <span class="small muted">${esc(GENS[x.k].label)}${x.hard ? ' · ★ plus difficile' : ''}</span> ${b === '1' ? '<span class="rq-badge rq-badge-ok">✔ Juste</span>' : b === '0' ? '<span class="rq-badge rq-badge-ko">✘ Faux : regarde la correction</span>' : ''}</h3>
      <div class="rq-grid"><div class="rq-q"><p class="rq-tag">L'énoncé et la bonne réponse</p><div class="ex-q"></div></div>
      <div class="rq-a"><p class="rq-tag">✔ La correction</p><p class="rq-good" hidden></p><div class="rq-why"></div><div class="ex-anim"></div></div></div>`;
    list.appendChild(sec);
    const qd = sec.querySelector('.ex-q'), fb = sec.querySelector('.rq-why'), good = sec.querySelector('.rq-good');
    qd.innerHTML = x.o.q;
    try { x.o.mount?.(qd); } catch (e) { /* rien */ }
    let res = { msg: '' };
    try { res = revealAnswer(x.o, qd) || res; } catch (e) { /* rien */ }
    let short = '';
    if (!qd.querySelector('.board')) {
      const ins = [...qd.querySelectorAll('.ans')];
      if (x.o._holes && ins.length === x.o._holes.length) ins.forEach((i, k) => { i.value = x.o._holes[k]; i.classList.add('right'); });
      else short = projoShortAnswer(x.o, qd, res);
      if (!short && ins.length > 1 && !ins[0].value) retFill(x.o, ins, res.msg);
      if (!short && x.o.reveal) short = (String(res.msg).match(/=\s*<b>([^<]+)<\/b>/) || [])[1] || '';
    }
    if (short) { good.innerHTML = 'Réponse : <b>' + short + '</b>'; good.hidden = false; }
    qd.querySelectorAll('input, button').forEach((i) => { i.disabled = true; });
    if (qd.querySelector('.board')) {
      fb.innerHTML = x.o.anim ? '<button type="button" class="btn">▶ Voir la construction</button>' : 'Compare ton tracé avec celui de ton professeur.';
      fb.querySelector('button')?.addEventListener('click', () => { fb.innerHTML = ''; makePlayer(sec.querySelector('.ex-anim'), x.o.anim()).play(); });
    } else fb.innerHTML = res.msg || '';
  });
  // en haut du corrigé : une pastille par question (verte juste, rouge faux), qui mène à la question
  const sumBox = host.querySelector('.rq-sum'), marks = qs.map((x) => bitOf(x));
  if (marks.some((m) => m === '0' || m === '1')) {
    const nOk = marks.filter((m) => m === '1').length;
    sumBox.innerHTML = `<p class="small muted">${nOk} question${nOk > 1 ? 's' : ''} juste${nOk > 1 ? 's' : ''} sur ${marks.length}. Touche une pastille pour aller à la question.</p><div class="rq-pills">${marks.map((m, j) => `<a href="#" data-q="${j + 1}" class="rq-pill ${m === '1' ? 'rq-pill-ok' : m === '0' ? 'rq-pill-ko' : ''}">${j + 1} ${m === '1' ? '✔' : m === '0' ? '✘' : ''}</a>`).join('')}</div>`;
    sumBox.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById('rq-' + a.dataset.q)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  } else sumBox.remove();
  return GENS[ctlSubs(keys.find((k) => ctlSubs(k).length))[0]]?.ch || '';
}

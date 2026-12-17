'use strict';
/* =========================================================
   PLANCHE DE TRACÉ (règle, demi-droite, droite, compas, point, équerre, parallèle, rapporteur)
   Partagée par le site de 6e (chargée avant script.js) et par le jeu Calque (6e et 5e).
   Ce fichier est IDENTIQUE dans « site 6eme » et « site 5eme » : toute modification se recopie dans l'autre site.
   (Le site de 5e a encore sa propre planche dans son script.js ; il ne charge pas ce fichier.)
   ========================================================= */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const round1 = (v) => Math.round(v * 10) / 10;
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
/** codages d'une figure (jeu Calque) : ['dr', s, a, b] angle droit en s ; ['eg', a, b, n] segment marqué de n traits ; P : points par numéro */
function codSVG(cod, P) {
  const u = (a, b) => { const x = b.x - a.x, y = b.y - a.y, l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
  const f = (x, y) => `${x.toFixed(3)} ${y.toFixed(3)}`;
  return (cod || []).map((c) => {
    if (c[0] === 'dr') {
      const S = P[c[1]], A = P[c[2]], B = P[c[3]]; if (!S || !A || !B) return '';
      const a = u(S, A), b = u(S, B), k = 0.36;
      return `<path d="M${f(S.x + a.x * k, S.y + a.y * k)} L${f(S.x + (a.x + b.x) * k, S.y + (a.y + b.y) * k)} L${f(S.x + b.x * k, S.y + b.y * k)}" class="g-cod"/>`;
    }
    const A = P[c[1]], B = P[c[2]]; if (!A || !B) return '';
    const a = u(A, B), m = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; let s = '';
    for (let i = 0; i < c[3]; i++) {
      const t = (i - (c[3] - 1) / 2) * 0.15, x = m.x + a.x * t, y = m.y + a.y * t, dx = -a.y * 0.17 + a.x * 0.05, dy = a.x * 0.17 + a.y * 0.05;
      s += `<path d="M${f(x - dx, y - dy)} L${f(x + dx, y + dy)}" class="g-cod"/>`;
    }
    return s;
  }).join('');
}
/* opts.measure (jeu Calque, manche d'écriture) : on mesure à la règle et au rapporteur, mais rien ne se dessine sur la feuille */
const HELP_MESURE = {
  seg: ['Clique sur un point.', 'Va jusqu\'à un autre point : la longueur s\'affiche. Clique pour la garder.'],
  prot: 'Vise <b>le long du bord</b>, en face de l\'autre côté de l\'angle : la mesure s\'affiche. Touche pour la garder.',
};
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
      ${opts.measure ? '' : `<span class="sep"></span>
      <button type="button" class="tool" data-a="undo">↶<span>Annuler</span></button>
      <button type="button" class="tool" data-a="clear">✕<span>Effacer</span></button>`}
    </div>
    <div class="geo-names"></div>
    <div class="geo-help"><b class="geo-ht"></b><ol class="geo-steps"></ol></div>
    <div class="geo-status"><span class="geo-msg"></span><span class="geo-read"></span><span class="geo-adj" hidden><button type="button" data-d="-1" aria-label="Diminuer">−</button><button type="button" data-d="1" aria-label="Augmenter">+</button><button type="button" class="geo-full" data-full="1" hidden>⭘ Tour complet</button></span><button type="button" class="geo-note" hidden>📌 Noter</button></div>
    <div class="geo-notes"><span class="gn-t">📝 Mes mesures :</span><span class="gn-list"></span><input class="gn-in" type="text" inputmode="decimal" autocomplete="off" placeholder="Note une mesure ou un calcul, puis Entrée" aria-label="Mes mesures : note une mesure ou un calcul"></div>
    <div class="geo-wrap"><svg class="geo-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Feuille de construction">
      <g class="g-grid"></g><g class="g-objs"></g><g class="g-prev"></g><g class="g-pts"></g><g class="g-prot no-print"></g></svg></div>
    <p class="geo-2d">✌️ Deux doigts sur la feuille pour faire défiler la page</p>
  </div>`;
  const svg = host.querySelector('.geo-svg');
  const gProt = svg.querySelector('.g-prot'), elSteps = host.querySelector('.geo-steps'), elHt = host.querySelector('.geo-ht');
  const gObjs = svg.querySelector('.g-objs'), gPts = svg.querySelector('.g-pts'), gPrev = svg.querySelector('.g-prev');
  const elMsg = host.querySelector('.geo-msg'), elRead = host.querySelector('.geo-read'), elAdj = host.querySelector('.geo-adj');
  const elFull = host.querySelector('.geo-full');
  const elNames = host.querySelector('.geo-names');
  const elNote = host.querySelector('.geo-note'), elNList = host.querySelector('.gn-list'), elNIn = host.querySelector('.gn-in');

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
  // aimant : 16 px à la souris, plus large au doigt (le doigt cache le point qu'il vise)
  let touch = false;
  const th = () => { const m = svg.getScreenCTM(); return (touch ? 26 : 16) / (m && m.a ? m.a : 40); };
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
    const aMesurer = opts.measure && (prot ? (now >= 3 ? HELP_MESURE.prot : null) : (HELP_MESURE[st.tool] || [])[now]);
    elSteps.innerHTML = `<li class="now">${aMesurer || h.s[Math.min(now, h.s.length - 1)]}</li>`;
    if (st.warn) { msg(st.warn, true); st.warn = null; }
  }
  function commit(ids) {
    // opts.maxObjs (jeu Calque, figure de départ) : au-delà, le dernier tracé est refusé
    if (opts.maxObjs && st.objs.filter((o) => !o.locked).length > opts.maxObjs) {
      const s = new Set(ids);
      st.objs = st.objs.filter((o) => !s.has(o.id)); st.points = st.points.filter((p) => !s.has(p.id));
      st.warn = `Pas plus de ${opts.maxObjs} tracés dans ta figure : annule un tracé pour en faire un autre.`; st.adj = null; return;
    }
    st.hist.push(ids); st.adj = null;
  }
  function cancel() {
    if (st.step > 0 && st.tmp.created) {
      const ids = new Set(st.tmp.created);
      st.points = st.points.filter((p) => !ids.has(p.id));
    }
    st.step = 0; st.tmp = {};
  }
  function setTool(t) {
    cancel(); st.tool = t; st.adj = null; st.meas = null;
    host.querySelectorAll('.tool[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === t));
    svg.classList.toggle('panning', t === 'pan');
    help(); render();
  }
  function startPoint(s) {
    if (s.pid) return s.pid;
    return addPoint(s.x, s.y, st.tmp.created, false, null, !!opts.measure).id;   // mesure : point de départ invisible, retiré ensuite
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
    if (opts.measure) { // on mesure : pas d'aimant sur les multiples de 5 (44° se lirait 45°), mais sur le côté de l'angle
      const c = P.on ? dirsAt(P.on).map((d) => prAngleOf(P, G.add(P.c, G.mul(d, P.R)))).find((x) => x !== null && Math.abs(x - k) <= 2.5) : null;
      return Math.round(c ?? k);
    }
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
    if (opts.measure) { st.meas = `angle ${prRead(P, kk)}°`; help(); msg('Touche 📌 Noter pour t\'en souvenir.'); render(); return; }
    const q = { id: st.uid++, x: m.x, y: m.y, name: '', tick: true };
    st.points.push(q); commit([q.id]);
    st.adj = { kind: 'ang', q, k: kk, P: { ...P, c: { ...P.c } } };
    help(); msg(`Marque faite à ${prRead(P, kk)}°.`);
    render();
  }

  function handle(p) {
    const t = st.tool; st.meas = null;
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
      if (opts.measure) {
        const A = pt(st.tmp.a), B = e.pid ? pt(e.pid) : null, nom = B && !A.hidden && A.name && B.name ? `${A.name}${B.name} = ` : '';
        st.meas = nom + cm(round1(G.dist(A, e))); cancel(); help(); msg('Touche 📌 Noter pour t\'en souvenir.'); render(); return;
      }
      if (t === 'seg' && e.pid && st.objs.some((o) => o.kind === 'seg' && ((o.a === st.tmp.a && o.b === e.pid) || (o.b === st.tmp.a && o.a === e.pid)))) {
        const A = pt(st.tmp.a), B = pt(e.pid), L = round1(G.dist(A, B));
        cancel(); st.meas = `${A.name}${B.name} = ${cm(L)}`;
        help(); msg(`Tu as mesuré [${A.name}${B.name}] : ${cm(L)}. Touche 📌 Noter pour t'en souvenir.`); render(); return;
      }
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
    st.meas = null;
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
  /** ce que « 📌 Noter » écrit dans « Mes mesures » : la dernière mesure prise (règle, compas, rapporteur) */
  function noteText() {
    if (st.adj && st.adj.o && !st.objs.includes(st.adj.o)) st.adj = null;
    if (st.step > 0) return null;
    if (st.meas) return st.meas;
    const a = st.adj; if (!a) return null;
    if (a.kind === 'len' && st.objs.includes(a.o)) { const A = pt(a.o.a), B = pt(a.o.b); return `${A.name}${B.name} = ${cm(round1(G.dist(A, B)))}`; }
    if (a.kind === 'rad' && st.objs.includes(a.o)) return `écartement ${cm(a.o.r)}`;
    if (a.kind === 'ang') return `angle ${prRead(a.P, a.k)}°`;
    return null;
  }
  function readout() {
    const nt = noteText(); elNote.hidden = !nt || notes.includes(nt);
    if (st.meas && st.step === 0) { elAdj.hidden = true; elRead.textContent = st.meas; return; }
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
    gObjs.innerHTML = st.objs.map((o) => objSVG(o)).join('') + (figIds ? codSVG(opts.fig.cod, Object.fromEntries(Object.entries(figIds).map(([k, v]) => [k, pt(v)]))) : '') + lab;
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
    if (opts.onChange) opts.onChange();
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
        s += `<text x="${lp.x}" y="${lp.y}" class="pv-txt">${cm(opts.measure ? round1(e.L) : e.L)}</text>`;
        elRead.textContent = `Longueur : ${cm(opts.measure ? round1(e.L) : e.L)}`;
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
  let down = null, figIds = null;
  /* Au doigt : un appui ne trace qu'au premier vrai mouvement (ou après un court instant), pour qu'un deuxième doigt
     posé aussitôt serve à FAIRE DÉFILER la page (deux doigts = défiler, jamais tracer). */
  const touches = new Map(); let scroll2 = null;
  const milieu = () => { let x = 0, y = 0; touches.forEach((q) => { x += q.x; y += q.y; }); return { x: x / touches.size, y: y / touches.size }; };
  function partir(e) { // pose le point en attente
    if (!down || !down.lazy) return;
    down.lazy = false; keepPlace(() => handle(down.p));
  }
  /** garde la feuille sous le doigt : si un message apparaît au-dessus et la pousse, on fait défiler d'autant */
  function keepPlace(fn) {
    const t0 = svg.getBoundingClientRect().top; fn();
    const d = svg.getBoundingClientRect().top - t0; if (Math.abs(d) > 0.5) window.scrollBy(0, d);
  }
  svg.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    e.preventDefault(); touch = e.pointerType !== 'mouse'; if (document.activeElement === elNIn) elNIn.blur();
    try { svg.setPointerCapture(e.pointerId); } catch (_) { /* rien */ }
    if (e.pointerType === 'touch') {
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.size >= 2) { // deuxième doigt : on défile, et ce que le premier doigt venait de commencer est oublié
        if (down && !down.lazy && down.started && st.step > 0) cancel();
        if (down) { down = null; svg.classList.remove('grabbing'); help(); render(); }
        scroll2 = milieu(); return;
      }
    }
    if (scroll2) return;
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
    down = { p, started: st.step === 0, lazy: st.step === 0 && e.pointerType === 'touch', t: performance.now() };
    if (st.step === 0 && !down.lazy) keepPlace(() => handle(p));
  });
  svg.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') touch = false;
    if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (scroll2) {
      if (touches.size < 2) return;
      const m = milieu(); window.scrollBy(scroll2.x - m.x, scroll2.y - m.y); scroll2 = milieu(); return;
    }
    st.cur = toCm(e);
    if (down && down.lazy && (performance.now() - down.t > 140 || G.dist(st.cur, down.p) > 0.3)) partir();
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
    keepPlace(preview);
    if (st.tool === 'prot') renderProt();
  });
  const lever = (e) => {
    touches.delete(e.pointerId);
    if (scroll2) { if (!touches.size) scroll2 = null; return true; }
    return false;
  };
  svg.addEventListener('pointercancel', (e) => { if (lever(e)) return; if (down && down.lazy) down = null; });
  svg.addEventListener('pointerup', (e) => {
    if (lever(e) || !down) return;
    partir();
    if (down.pan) { down = null; svg.classList.remove('grabbing'); return; }
    if (down.aim) { down = null; protTap(toCm(e)); return; }
    if (down.prot) { svg.classList.remove('grabbing'); const tap = !down.moved && G.dist(toCm(e), down.p) < 0.15; down = null; if (tap) protTap(toCm(e)); return; }
    const p = toCm(e); st.cur = p;
    const moved = G.dist(p, down.p) > 0.35;
    if (!down.started) keepPlace(() => handle(p));
    else if (moved && st.step > 0) keepPlace(() => handle(p));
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
  /* ----- « Mes mesures » : l'élève note une longueur (bouton 📌 Noter ou au clavier), puis calcule lui-même ----- */
  const notes = [];
  const esc = (x) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function renderNotes() {
    elNList.innerHTML = notes.map((n, i) => `<span class="gn-chip">${esc(n)}<button type="button" data-i="${i}" aria-label="Effacer cette note">×</button></span>`).join('');
    readout();
  }
  function addNote(t) { t = t.trim().slice(0, 40); if (t && !notes.includes(t)) { notes.push(t); if (notes.length > 6) notes.shift(); } renderNotes(); }
  elNote.addEventListener('click', () => { const t = noteText(); if (t) { addNote(t); msg(`Noté : ${t}.`); } });
  elNList.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) { notes.splice(Number(b.dataset.i), 1); renderNotes(); } });
  elNIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addNote(elNIn.value); elNIn.value = ''; } });
  elNIn.addEventListener('blur', () => { if (elNIn.value.trim()) { addNote(elNIn.value); elNIn.value = ''; } });
  /* ----- clavier (ordinateur) : Échap abandonne le tracé en cours, Ctrl+Z annule ----- */
  document.addEventListener('keydown', (e) => {
    if (!host.isConnected || !host.offsetParent || (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]'))) return;
    if (e.key === 'Escape' && st.step > 0) { e.preventDefault(); cancel(); help(); render(); }
    else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); help(); }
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
  /* figure complète reçue (jeu Calque) : tout est imposé (verrouillé), mais on peut la mesurer avec les instruments */
  if (opts.fig) {
    const map = {};
    (opts.fig.pts || []).forEach((g) => {
      const q = addPoint(g.x, g.y, null, true, g.t ? '' : g.n, false);
      if (g.t) q.tick = true;
      map[g.id] = q.id;
    });
    figIds = map;
    const R = (id) => map[id];
    (opts.fig.objs || []).forEach((o) => {
      const b = { id: st.uid++, kind: o.k, locked: true };
      if (o.k === 'circle') Object.assign(b, { c: R(o.c), r: o.r, a0: o.a0, sw: o.sw });
      else if (o.k === 'perp' || o.k === 'par') Object.assign(b, { p: R(o.p), d: o.d });
      else Object.assign(b, { a: R(o.a), b: R(o.b) });
      const refs = o.k === 'circle' ? [b.c] : o.k === 'perp' || o.k === 'par' ? [b.p] : [b.a, b.b];
      if (refs.some((v) => v == null) || !['seg', 'line', 'hray', 'circle', 'perp', 'par'].includes(o.k)) return;
      st.objs.push(b);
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
    /** nombre de tracés de l'élève (hors figure imposée) */
    objCount: () => st.objs.filter((o) => !o.locked).length,
    /** figure en données simples (jeu Calque) : points { id, n, x, y, t (marque du rapporteur) } et tracés */
    exportFig() {
      const r3 = (v) => Math.round(v * 1000) / 1000;
      const used = new Set();
      const objs = st.objs.map((o) => {
        const b = { k: o.kind };
        if (o.kind === 'circle') Object.assign(b, { c: o.c, r: r3(o.r), a0: r3(isFull(o) ? 0 : o.a0), sw: r3(isFull(o) ? TAU : o.sw) });
        else if (o.kind === 'perp' || o.kind === 'par') Object.assign(b, { p: o.p, d: { x: r3(o.d.x), y: r3(o.d.y) } });
        else Object.assign(b, { a: o.a, b: o.b });
        [b.a, b.b, b.c, b.p].forEach((v) => { if (v != null) used.add(v); });
        return b;
      });
      const pts = st.points.filter((p) => !p.hidden && (!p.tick || used.has(p.id)))
        .map((p) => ({ id: p.id, n: p.tick ? '' : p.name, x: r3(p.x), y: r3(p.y), ...(p.tick ? { t: 1 } : {}) }));
      return { pts, objs };
    },
    picked: () => st.picked || null,
  };
}

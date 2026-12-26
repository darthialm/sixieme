/* L'Atlas perdu — outils communs aux régions 11 à 18 (Atlas.O) : textes, fractions, réglages, manches, démonstrations. */
(function () {
  'use strict';
  const { h, svg: S } = Atlas;
  const O = (Atlas.O = {});
  O.VW = 800;
  O.pgcd = (a, b) => (b ? O.pgcd(b, a % b) : Math.abs(a));
  O.ppcm = (a, b) => (a * b) / O.pgcd(a, b);
  O.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  O.plur = (n, a, b) => (Math.abs(n) >= 2 ? b : a);
  O.s = (n) => (Math.abs(n) >= 2 ? 's' : '');
  O.txt = (p, x, y, t, o = {}) => S.el('text', Object.assign({ x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 24, 'font-weight': 800, fill: '#2b1d0e', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', text: t }, o), p);
  O.line = (p, a, b, o) => S.el('line', Object.assign({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, 'stroke-linecap': 'round' }, o), p);
  O.rect = (p, x, y, width, height, o) => S.el('rect', Object.assign({ x, y, width, height }, o), p);
  O.poly = (p, pts, o) => S.el('polygon', Object.assign({ points: pts.map((q) => `${q.x},${q.y}`).join(' '), 'stroke-linejoin': 'round' }, o), p);
  O.boutons = (...b) => h('div', { class: 'puz-tools' }, b);
  O.btn = (t, f, go) => h('button', { class: 'btn' + (go ? ' btn-go' : ''), onclick: f }, t);

  /* Fraction avec un vrai trait : F dans du HTML, fr dans un SVG (centrée en x, y) */
  O.F = (n, d) => `<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .14em"><span style="display:block;padding:0 .18em;border-bottom:.09em solid currentColor">${n}</span><span style="display:block;padding:0 .18em">${d}</span></span>`;
  O.fr = (p, x, y, n, d, size = 26, o = {}) => {
    const g = S.el('g', {}, p), col = o.fill || '#2b1d0e';
    const w = Math.max(String(n).length, String(d).length) * size * 0.62 + size * 0.35;
    [[y - size * 0.62, n], [y + size * 0.62, d]].forEach(([yy, t]) => S.el('text', { x, y: yy, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': size, 'font-weight': 800, fill: col, stroke: o.halo || '#fff', 'stroke-width': size * 0.2, 'paint-order': 'stroke', text: String(t) }, g));
    O.line(g, { x: x - w / 2, y }, { x: x + w / 2, y }, { stroke: col, 'stroke-width': Math.max(2, size * 0.1) });
    return g;
  };

  /* Petit carré d'angle droit en P : u et v = deux directions (elles doivent être vraiment perpendiculaires) */
  O.droit = (p, P, u, v, k = 16, o = {}) => {
    const n = (w) => { const l = Math.hypot(w.x, w.y); return { x: (w.x / l) * k, y: (w.y / l) * k }; }, a = n(u), b = n(v);
    return S.el('path', Object.assign({ d: `M${P.x + a.x},${P.y + a.y} L${P.x + a.x + b.x},${P.y + a.y + b.y} L${P.x + b.x},${P.y + b.y}`, fill: 'none', stroke: '#c92a2a', 'stroke-width': 3 }, o), p);
  };
  /* Codage d'égalité : n traits au milieu de [AB], perpendiculaires au segment */
  O.code = (p, A, B, n = 2, k = 10, o = {}) => {
    const l = Math.hypot(B.x - A.x, B.y - A.y), u = { x: (B.x - A.x) / l, y: (B.y - A.y) / l }, m = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    for (let i = 0; i < n; i++) { const e = (i - (n - 1) / 2) * 7, c = { x: m.x + u.x * e, y: m.y + u.y * e }; O.line(p, { x: c.x - u.y * k, y: c.y + u.x * k }, { x: c.x + u.y * k, y: c.y - u.x * k }, Object.assign({ stroke: '#c92a2a', 'stroke-width': 3 }, o)); }
  };

  /* Réglage à boutons : − − valeur + + */
  O.reglage = (label, { min = 0, max = 99, val = 0, pas = [1], fmt = String, onChange, large = 96 }) => {
    let v = val, bloque = false;
    const out = h('b', { style: `align-self:center;min-width:${large}px;text-align:center;font-size:22px` });
    const set = (x) => { v = O.clamp(Math.round(x * 1000) / 1000, min, max); out.innerHTML = fmt(v); if (onChange) onChange(v); };
    const mk = (d) => h('button', { class: 'btn', style: 'min-width:46px;padding:6px 9px', onclick: () => { if (!bloque) set(v + d); } }, (d < 0 ? '−' : '+') + (pas.length > 1 ? Atlas.fmt(Math.abs(d)) : ''));
    const gr = pas.slice().sort((a, b) => b - a), pe = pas.slice().sort((a, b) => a - b);
    const lab = h('span', { style: 'align-self:center;font-weight:800;min-width:96px;text-align:right' }); lab.innerHTML = label;
    const el = h('div', { class: 'puz-tools' }, lab, ...gr.map((d) => mk(-d)), out, ...pe.map(mk));
    set(val);
    return { el, pas: gr, get: () => v, set, bloque: (b) => { bloque = b; } };
  };
  /* Geste rapide du doigt : passe par tous les points entre le précédent et le nouveau (rien n'est sauté) */
  O.trace = (f, pas = 10) => { let d = null; return { debut: (p) => { d = p; f(p); }, suite: (p) => { const n = Math.max(1, Math.ceil(Math.hypot(p.x - d.x, p.y - d.y) / pas)), a = d; for (let i = 1; i <= n; i++) f({ x: a.x + ((p.x - a.x) * i) / n, y: a.y + ((p.y - a.y) * i) / n }); d = p; } }; };
  /* Démonstration : amène un réglage sur une cible, un appui à la fois */
  O.vise = (st, cible, plus, fin, ms = 170) => {
    const va = () => {
      const e = Math.round((cible - st.get()) * 1000) / 1000;
      if (!e) return plus(fin, 350);
      const d = st.pas.find((p) => p <= Math.abs(e) + 1e-9) || Math.abs(e);
      st.set(st.get() + Math.sign(e) * d); plus(va, ms);
    };
    va();
  };
  /* Animation de 0 à 1 (minuteries : marche aussi quand l'onglet est masqué) */
  O.anime = (plus, ms, pas, fin) => { const n = Math.max(1, Math.round(ms / 33)); let i = 0; const t = () => { i++; pas(i / n); if (i < n) plus(t, 33); else if (fin) fin(); }; t(); };

  /* Enchaîne les manches ; pendant « Pi te montre », la fin d'une manche rend la main au moteur.
     O.banc = true (banc d'essai) : la démonstration enchaîne sur la manche suivante. */
  O.manches = (ctx, host, rounds, lead, onSolved, jouer) => {
    if (O.une) rounds = rounds.slice(-1); // la Porte aux six serrures ne prend qu'une manche, la plus riche
    let k = 0, demo = null, vivant = true;
    ctx.onCleanup(() => { vivant = false; });
    const plus = (f, ms) => setTimeout(() => { if (vivant) f(); }, ms);
    const suite = () => {
      if (k >= rounds.length) return onSolved();
      host.innerHTML = '';
      jouer({
        kind: rounds[k], plus, lead: (lead || '') + (rounds.length > 1 ? `Question ${k + 1} sur ${rounds.length} — ` : ''),
        gagne(ms = 1500) { if (demo) { const d = demo; demo = null; if (!O.banc) return plus(d, ms); } k++; plus(suite, ms); },
        demo(f) { ctx.setDemo((d) => { demo = d; f(); }); },
      });
    };
    suite();
  };
  /* Gardien en deux étapes */
  O.etapes = (ctx, un, deux) => un('<b>Étape 1 / 2</b> — ', () => {
    Atlas.UI.toast('Étape 1 réussie !', 'good');
    let vivant = true; ctx.onCleanup(() => { vivant = false; });
    setTimeout(() => { if (vivant) deux('<b>Étape 2 / 2</b> — '); }, 900);
  });
})();

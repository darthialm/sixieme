/* =========================================================
   Région 12 — LE JARDIN AUX DALLES · chapitre 12 « Quadrilatères (rappels) » + premières suites d'instructions
   Attendus : reconnaître et coder carré, rectangle, losange (côtés égaux, angles droits), trapèze ;
   un carré est à la fois un rectangle et un losange, même sur la pointe ; suites d'instructions (avancer, tourner, répéter).
   Énigmes :
     dalle     3 sommets sur un quadrillage : l'élève fait glisser le 4e pour obtenir un rectangle, un losange, un carré
               (figures penchées comprises). TOUTES les positions justes sont acceptées (calcul exact sur le quadrillage).
               La dalle s'emboîte, ou laisse un jour : on voit alors le trou, le codage et les mesures de SA dalle.
     tri       6 dalles à poser dans deux cercles qui se croisent : « 4 côtés égaux » / « 4 angles droits » / dehors.
     automate  écrire une suite de cartes (avancer, tourner, répéter n fois) : l'automate exécute exactement ce qui est écrit,
               carte surlignée ; nombre de cartes limité pour que « répéter » serve vraiment.
   Gardien : le Labyrinthe (2 dalles difficiles, puis la sortie d'un labyrinthe à programmer).
   Figures toujours exactes : tout est calculé sur des coordonnées entières du quadrillage ; les traits et les petits carrés
   sont déduits du calcul, jamais écrits « à la main ».
   ========================================================= */
(function () {
  'use strict';
  const { h, svg: S } = Atlas;
  const VW = 800;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const txt = (p, x, y, t, o = {}) => S.el('text', Object.assign({ x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 22, 'font-weight': 800, fill: '#2b1d0e', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', text: t }, o), p);
  const boutons = (...b) => h('div', { class: 'puz-tools' }, b);

  /* Enchaîne les manches ; pendant « Pi te montre », la fin d'une manche rend la main au moteur. */
  function manches(ctx, host, rounds, onSolved, jouer) {
    let k = 0, demo = null, vivant = true;
    ctx.onCleanup(() => { vivant = false; });
    const plus = (f, ms) => setTimeout(() => { if (vivant) f(); }, ms);
    const suite = () => {
      if (k >= rounds.length) return onSolved();
      host.innerHTML = '';
      const num = rounds.length > 1 ? `${k + 1}/${rounds.length} — ` : '';
      jouer({
        kind: rounds[k], num, plus,
        gagne(ms = 1500) { if (demo) { const d = demo; demo = null; return plus(d, ms); } k++; plus(suite, ms); },
        demo(f) { ctx.setDemo((d) => { demo = d; f(); }); },
      });
    };
    suite();
  }

  /* ---------------------------------------------------------------- Géométrie exacte (coordonnées entières) */
  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
  const dot = (u, v) => u.x * v.x + u.y * v.y;
  const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const d2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  /* enveloppe convexe stricte (les points alignés disparaissent) ; renvoie les mêmes objets, dans l'ordre du contour */
  function hull(pts) {
    const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    lo.pop(); up.pop();
    return lo.concat(up);
  }
  /* quadrilatère q : 4 points dans l'ordre du contour */
  function analyse(q) {
    const side = [], right = [], ang = [];
    for (let i = 0; i < 4; i++) {
      const v = q[i], p = q[(i + 3) % 4], n = q[(i + 1) % 4];
      side.push(d2(v, n));
      const u = sub(p, v), w = sub(n, v);
      right.push(dot(u, w) === 0);
      ang.push((Math.acos(dot(u, w) / (Math.hypot(u.x, u.y) * Math.hypot(w.x, w.y))) * 180) / Math.PI);
    }
    const equal = side.every((s) => s === side[0]), droits = right.every(Boolean);
    return { side, right, ang, equal, droits, kind: equal && droits ? 'carre' : droits ? 'rect' : equal ? 'losange' : 'autre' };
  }
  const colle = (t, an) => (t === 'rect' ? an.droits : t === 'carre' ? an.droits && an.equal : an.equal);
  const NOM = { rect: 'rectangle', carre: 'carré', losange: 'losange' };

  /* Codage déduit du calcul : mêmes traits sur les côtés égaux, petit carré sur les angles droits, mesure des autres angles */
  function codage(q, tr, o = {}) {
    const P = q.map(tr), A = analyse(q), col = o.col || '#c92a2a', k = o.k || 14;
    let s = '';
    const groupes = [];
    A.side.forEach((l, i) => { let g = groupes.find((x) => x.l === l); if (!g) { g = { l, ids: [] }; groupes.push(g); } g.ids.push(i); });
    let n = 0;
    groupes.forEach((g) => {
      if (g.ids.length < 2) return;
      n++;
      g.ids.forEach((i) => {
        const a = P[i], b = P[(i + 1) % 4], L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
        for (let t = 0; t < n; t++) {
          const off = (t - (n - 1) / 2) * (k * 0.55), cx = (a.x + b.x) / 2 + ux * off, cy = (a.y + b.y) / 2 + uy * off;
          s += `<line x1="${cx + uy * k / 2}" y1="${cy - ux * k / 2}" x2="${cx - uy * k / 2}" y2="${cy + ux * k / 2}" stroke="${col}" stroke-width="${o.sw || 3.5}" stroke-linecap="round"/>`;
        }
      });
    });
    for (let i = 0; i < 4; i++) {
      const v = P[i], a = P[(i + 3) % 4], b = P[(i + 1) % 4];
      const la = Math.hypot(a.x - v.x, a.y - v.y), lb = Math.hypot(b.x - v.x, b.y - v.y);
      const u = { x: (a.x - v.x) / la, y: (a.y - v.y) / la }, w = { x: (b.x - v.x) / lb, y: (b.y - v.y) / lb };
      if (A.right[i]) {
        s += `<path d="M${v.x + u.x * k},${v.y + u.y * k} L${v.x + (u.x + w.x) * k},${v.y + (u.y + w.y) * k} L${v.x + w.x * k},${v.y + w.y * k}" fill="none" stroke="${col}" stroke-width="${o.sw || 3.5}" stroke-linejoin="round"/>`;
      } else if (o.ang) {
        let bx = u.x + w.x, by = u.y + w.y; const bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl;
        const dd = Math.min(Math.max(k * 2.6, (k * 1.5) / Math.sin((A.ang[i] * Math.PI) / 360)), k * 6);
        s += `<text x="${v.x + bx * dd}" y="${v.y + by * dd}" text-anchor="middle" dominant-baseline="central" font-size="${o.fs || 17}" font-weight="800" fill="#1864ab" stroke="#fff" stroke-width="4" paint-order="stroke">${Math.round(A.ang[i])}°</text>`;
      }
    }
    return s;
  }
  const polyStr = (P, fill, stroke, sw, extra = '') => `<polygon points="${P.map((p) => p.x + ',' + p.y).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;

  /* ---------------------------------------------------------------- Figures de dalles (quadrillage 19 × 11 points) */
  const GP = [[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3], [2, 2]];
  const RP = [[[3, 1], [1, 3]], [[2, 1], [1, 2]], [[4, 2], [2, 4]], [[3, 2], [2, 3]], [[5, 0], [3, 4]], [[5, 0], [4, 3]], [[4, 3], [3, 4]]];
  const bbox = (P) => { const xs = P.map((p) => p.x), ys = P.map((p) => p.y); const x0 = Math.min(...xs), y0 = Math.min(...ys); return { x0, y0, w: Math.max(...xs) - x0, h: Math.max(...ys) - y0 }; };
  /* retournements / transposition : la figure reste exacte, seule son orientation change */
  function oriente(r, P, fitH) {
    if (r.chance(0.5)) P = P.map((p) => ({ x: -p.x, y: p.y }));
    if (r.chance(0.5)) P = P.map((p) => ({ x: p.x, y: -p.y }));
    let b = bbox(P);
    if (b.w <= fitH && r.chance(0.4)) { P = P.map((p) => ({ x: p.y, y: p.x })); b = bbox(P); }
    return P.map((p) => ({ x: p.x - b.x0, y: p.y - b.y0 }));
  }
  function figure(r, t, penche) {
    let P;
    const par = (u, v) => [{ x: 0, y: 0 }, u, { x: u.x + v.x, y: u.y + v.y }, v];
    if (t === 'rect') {
      if (!penche) { let w = r.int(3, 7); const hh = r.int(2, 5); if (w === hh) w++; P = par({ x: w, y: 0 }, { x: 0, y: hh }); }
      else {
        const [a, b] = r.pick(GP), s = r.pick([[1, 2], [2, 1]]);
        P = par({ x: a * s[0], y: b * s[0] }, { x: -b * s[1], y: a * s[1] });
      }
    } else if (t === 'carre') {
      if (!penche) { const c = r.int(2, 5); P = par({ x: c, y: 0 }, { x: 0, y: c }); }
      else { const [a, b] = r.pick(GP); P = par({ x: a, y: b }, { x: -b, y: a }); }
    } else if (!penche) {
      let a = r.int(2, 5); const b = r.int(1, 4); if (a === b) a++;
      P = [{ x: a, y: 0 }, { x: 2 * a, y: b }, { x: a, y: 2 * b }, { x: 0, y: b }];
    } else {
      const [u, v] = r.pick(RP);
      P = par({ x: u[0], y: u[1] }, { x: v[0], y: v[1] });
    }
    P = oriente(r, P, 10);
    const b = bbox(P), ox = r.int(0, 18 - b.w), oy = r.int(0, 10 - b.h);
    return P.map((p) => ({ x: p.x + ox, y: p.y + oy }));
  }

  /* ================================================================ La dalle manquante */
  function buildDalle(ctx, host, { rounds, lead = '', onSolved }) {
    const r = ctx.rng, U = 40, OX = 40, OY = 20, VH = 470, names = ['A', 'B', 'C', 'D'];
    const PX = (p) => ({ x: OX + U * p.x, y: OY + U * p.y });
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const t = kind.t;
      const penche = ctx.easy ? 0 : kind.p === 'rnd' ? (r.chance(0.5) ? 1 : 0) : kind.p === 'oui' ? 1 : 0;
      const q = figure(r, t, penche).map((p, i) => Object.assign(p, { n: names[i] }));
      const k = r.int(0, 3), cache = q[k], donnes = q.filter((_, i) => i !== k);
      const valides = [];
      for (let i = 0; i <= 18; i++) for (let j = 0; j <= 10; j++) {
        if (donnes.some((p) => p.x === i && p.y === j)) continue;
        const hl = hull([...donnes, { x: i, y: j }]);
        if (hl.length === 4 && colle(t, analyse(hl))) valides.push({ x: i, y: j });
      }
      Atlas.JardinTest.dalle = { valides, cache, t, penche, q };
      const cen = { x: q.reduce((s, p) => s + p.x, 0) / 4, y: q.reduce((s, p) => s + p.y, 0) / 4 };
      let cur;
      do { cur = { x: r.int(0, 18), y: r.int(0, 10) }; } while (Math.hypot(cur.x - cache.x, cur.y - cache.y) < 4 || donnes.some((p) => p.x === cur.x && p.y === cur.y));
      ctx.consigne.innerHTML = `${lead || num}Place le coin <b>${cache.n}</b> pour réparer l'allée : la dalle doit être un <b>${NOM[t]}</b>.`;
      const svg = S.root(host, VW, VH);
      S.el('rect', { width: VW, height: VH, fill: '#e9e4d0' }, svg);
      for (let i = 0; i <= 18; i++) S.el('line', { x1: OX + U * i, y1: OY, x2: OX + U * i, y2: OY + U * 10, stroke: '#d6cfb2', 'stroke-width': 1.5 }, svg);
      for (let j = 0; j <= 10; j++) S.el('line', { x1: OX, y1: OY + U * j, x2: OX + U * 18, y2: OY + U * j, stroke: '#d6cfb2', 'stroke-width': 1.5 }, svg);
      const gHole = S.el('g', {}, svg), gLive = S.el('g', {}, svg), gSlab = S.el('g', {}, svg), gGiven = S.el('g', {}, svg);
      for (let i = 0; i < 4; i++) {
        const a = q[i], b = q[(i + 1) % 4];
        if (a !== cache && b !== cache) S.el('line', { x1: PX(a).x, y1: PX(a).y, x2: PX(b).x, y2: PX(b).y, stroke: '#7a5c2e', 'stroke-width': 7, 'stroke-linecap': 'round' }, gGiven);
      }
      donnes.forEach((p) => {
        const P = PX(p), dx = p.x - cen.x, dy = p.y - cen.y, l = Math.hypot(dx, dy) || 1;
        S.el('circle', { cx: P.x, cy: P.y, r: 10, fill: '#1c7ed6', stroke: '#fff', 'stroke-width': 3 }, gGiven);
        txt(gGiven, clamp(P.x + (dx / l) * 26, 14, VW - 14), clamp(P.y + (dy / l) * 26, 17, VH - 17), p.n, { 'font-size': 26, fill: '#1864ab' });
      });
      const M = S.el('g', { style: 'cursor:grab' }, svg);
      S.el('circle', { r: 32, fill: 'transparent' }, M);
      S.el('circle', { r: 12, fill: '#f08c00', stroke: '#fff', 'stroke-width': 4 }, M);
      const etq = txt(M, 0, -28, cache.n, { 'font-size': 26, fill: '#d9480f' });
      const place = (x, y) => { const P = PX({ x, y }); M.setAttribute('transform', `translate(${P.x},${P.y})`); etq.setAttribute('y', P.y < 48 ? 30 : -28); };
      let occupe = false;
      const live = () => {
        gLive.innerHTML = '';
        const hl = hull([...donnes, { x: cur.x, y: cur.y }]);
        if (hl.length === 4) gLive.innerHTML = polyStr(hl.map(PX), 'rgba(255,255,255,.4)', '#868e96', 3, 'stroke-dasharray="9 7"');
        else donnes.forEach((p) => { const a = PX(p), b = PX(cur); gLive.innerHTML += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#adb5bd" stroke-width="2.5" stroke-dasharray="6 6"/>`; });
      };
      place(cur.x, cur.y); live();
      S.drag(M, svg, {
        start: () => !occupe,
        move: (p) => {
          if (occupe) return;
          const x = clamp(Math.round((p.x - OX) / U), 0, 18), y = clamp(Math.round((p.y - OY) / U), 0, 10);
          if (donnes.some((g) => g.x === x && g.y === y)) return;
          cur = { x, y }; place(x, y); live();
        },
      });

      const phrase = (an, hl) => {
        const i = an.right.indexOf(false);
        const lg0 = [...new Set(an.side)].sort((a, b) => a - b).map((s) => Atlas.fmt(Math.sqrt(s), 1)), lg = lg0.length > 2 ? [lg0.slice(0, -1).join(', '), lg0[lg0.length - 1]] : lg0;
        const droit = i >= 0 ? `L'angle en <b>${hl[i].n}</b> mesure <b>${Math.round(an.ang[i])}°</b> : ce n'est pas un angle droit.` : '';
        if (t === 'rect') return `${droit} Un rectangle a <b>4 angles droits</b>.${an.equal ? ' Tes 4 côtés sont égaux : c\'est un losange.' : ''}`;
        if (t === 'carre') {
          if (an.droits) return `Les angles sont droits, mais les côtés ne sont pas tous égaux (environ ${lg.join(' et ')} carreaux). C'est un rectangle, pas un carré.`;
          if (an.equal) return `Les 4 côtés sont égaux, mais ${droit.charAt(0).toLowerCase() + droit.slice(1)} C'est un losange, pas un carré.`;
          return `Les côtés ne sont pas égaux et ${droit.charAt(0).toLowerCase() + droit.slice(1)} Un carré a les deux.`;
        }
        if (an.droits) return `Les angles sont droits, mais les côtés ne sont pas tous égaux (environ ${lg.join(' et ')} carreaux) : c'est un rectangle. Un losange a <b>4 côtés égaux</b>.`;
        return `Les côtés n'ont pas tous la même longueur (environ ${lg.join(' et ')} carreaux : regarde les traits). Un losange a <b>4 côtés égaux</b>.`;
      };
      const poser = () => {
        if (occupe) return;
        const P4 = [...donnes, Object.assign({ n: cache.n }, cur)], hl = hull(P4);
        if (hl.length < 4) return ctx.fail('Ces 4 points ne font pas une dalle : un point est <b>dans</b> la figure, ou aligné avec deux autres. Les 4 points doivent être les <b>4 coins</b>.');
        occupe = true;
        const an = analyse(hl), ok = colle(t, an), poly = hl.map(PX);
        gHole.innerHTML = ok ? '' : polyStr(q.map(PX), '#5b4332', '#3b2a1c', 3, 'stroke-dasharray="3 6"');
        gLive.innerHTML = '';
        gSlab.innerHTML = polyStr(poly, ok ? '#d2ccb6' : 'rgba(210,204,182,.82)', ok ? '#6b8f47' : '#a0522d', ok ? 6 : 4) + codage(hl, PX, { ang: true, k: 16 });
        if (ok) {
          gSlab.style.transition = 'none'; gSlab.style.transform = 'translateY(-26px)';
          plus(() => { gSlab.style.transition = 'transform .35s ease-in'; gSlab.style.transform = 'translateY(0)'; }, 30);
          txt(gSlab, 400, 450, '✔ La dalle s\'emboîte !', { fill: '#2b8a3e', 'font-size': 26 });
          const pen = hl.some((p, i) => p.x !== hl[(i + 1) % 4].x && p.y !== hl[(i + 1) % 4].y);
          ctx.pi(t === 'rect' ? (an.kind === 'carre' ? 'Les 4 angles sont droits : un <b>rectangle</b>. Les 4 côtés sont égaux aussi : c\'est même un carré !' : 'Les 4 angles sont droits : c\'est un <b>rectangle</b>. La dalle s\'emboîte !')
            : t === 'carre' ? `Les 4 côtés sont égaux <b>et</b> les 4 angles sont droits : c'est un <b>carré</b>${pen ? ', même penché' : ''} !`
              : 'Les 4 côtés sont égaux : c\'est un <b>losange</b>. La dalle s\'emboîte !', 'good');
          return gagne(2600);
        }
        txt(gSlab, 400, 450, '✘ Il reste un jour dans l\'allée', { fill: '#c92a2a', 'font-size': 26 });
        ctx.fail(phrase(an, hl));
        plus(() => { gSlab.innerHTML = ''; gHole.innerHTML = ''; occupe = false; live(); }, 3600);
      };
      host.append(boutons(h('button', { class: 'btn btn-go', onclick: poser }, '🧱 Poser la dalle')));
      ctx.pi('Fais glisser le point orange. Quand tu crois que c\'est bon, touche « Poser la dalle ».');

      /* indices calculés sur les nombres affichés */
      const L = q.map((p) => p.n), m = (k + 2) % 4, n1 = (k + 1) % 4, n2 = (k + 3) % 4;
      const dx = q[n2].x - q[m].x, dy = q[n2].y - q[m].y;
      const trajet = [dx ? `${Math.abs(dx)} carreau${Math.abs(dx) > 1 ? 'x' : ''} vers la ${dx > 0 ? 'droite' : 'gauche'}` : null, dy ? `${Math.abs(dy)} carreau${Math.abs(dy) > 1 ? 'x' : ''} vers le ${dy > 0 ? 'bas' : 'haut'}` : null].filter(Boolean).join(' et ');
      ctx.setHints([
        t === 'rect' ? 'Un rectangle a <b>4 angles droits</b>. Ses côtés opposés sont égaux.' : t === 'carre' ? 'Un carré a <b>4 côtés égaux</b> et <b>4 angles droits</b>.' : 'Un losange a <b>4 côtés égaux</b>. Ses côtés opposés sont parallèles.',
        t === 'losange' ? `Tes trois points sont déjà deux côtés qui se suivent. Les côtés [${L[m]}${L[n1]}] et [${L[m]}${L[n2]}] doivent être <b>égaux</b> : compte les carreaux.` : `Dans ce dessin, l'angle en <b>${L[m]}</b> est un angle droit : [${L[m]}${L[n1]}] et [${L[m]}${L[n2]}] sont perpendiculaires.`,
        `Pour aller de <b>${L[m]}</b> à <b>${L[n2]}</b> : ${trajet}. Refais le même trajet à partir de <b>${L[n1]}</b> : tu trouves <b>${cache.n}</b>.`,
      ]);
      demo(() => {
        const but = valides[0], x0 = cur.x, y0 = cur.y;
        let i = 0;
        const pas = () => {
          i++;
          if (i < 24) { const f = i / 24; const x = x0 + (but.x - x0) * f, y = y0 + (but.y - y0) * f; place(x, y); return plus(pas, 40); }
          cur = { x: but.x, y: but.y }; place(but.x, but.y); live();
          plus(poser, 800);
        };
        plus(pas, 700);
      });
    });
  }

  /* ================================================================ Le tri du jardinier */
  const TUILES = {
    carre: [{ pts: [[0, 0], [2, 0], [2, 2], [0, 2]] }, { pts: [[1, 0], [2, 1], [1, 2], [0, 1]], pen: 1 }, { pts: [[0, 1], [2, 0], [3, 2], [1, 3]], pen: 1 }],
    rect: [{ pts: [[0, 0], [3, 0], [3, 2], [0, 2]] }, { pts: [[0, 0], [2, 0], [2, 3], [0, 3]] }, { pts: [[1, 0], [3, 2], [2, 3], [0, 1]], pen: 1 }, { pts: [[2, 0], [4, 1], [2, 5], [0, 4]], pen: 1 }],
    losange: [{ pts: [[2, 0], [4, 1], [2, 2], [0, 1]] }, { pts: [[1, 0], [2, 2], [1, 4], [0, 2]] }, { pts: [[0, 0], [3, 1], [4, 4], [1, 3]], pen: 1 }, { pts: [[0, 0], [2, 1], [3, 3], [1, 2]], pen: 1 }],
    autre: [{ pts: [[0, 0], [4, 0], [3, 2], [0, 2]] }, { pts: [[0, 0], [4, 0], [3, 2], [1, 2]] }, { pts: [[0, 0], [3, 0], [4, 2], [1, 2]] }, { pts: [[2, 0], [4, 2], [2, 5], [0, 2]] }, { pts: [[0, 0], [4, 1], [3, 3], [0, 2]] }],
  };
  const CL = { x: 300, y: 215 }, CR = { x: 500, y: 215 }, RR = 165;
  const SLOTS = { L: [[205, 140], [205, 290], [260, 215]], R: [[595, 140], [595, 290], [540, 215]], LR: [[400, 140], [400, 290]], '': [[62, 110], [62, 215], [62, 320], [738, 110], [738, 215], [738, 320]] };
  const regionDe = (p) => (Math.hypot(p.x - CL.x, p.y - CL.y) < RR ? 'L' : '') + (Math.hypot(p.x - CR.x, p.y - CR.y) < RR ? 'R' : '');

  function buildTri(ctx, host, { lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, ['tri'], onSolved, ({ plus, gagne, demo }) => {
      const dispo = (cat) => TUILES[cat].filter((x) => !(ctx.easy && x.pen && cat !== 'autre'));
      let choix = [r.pick(dispo('carre')), r.pick(dispo('rect')), r.pick(dispo('losange'))];
      const autres = r.shuffle(TUILES.autre).slice(0, 3);
      if (r.chance(0.4)) {
        const cat = r.pick(['carre', 'rect', 'losange']), i = ['carre', 'rect', 'losange'].indexOf(cat);
        const o = dispo(cat).filter((x) => x !== choix[i]);
        if (o.length) { autres.pop(); autres.push(r.pick(o)); }
      }
      choix = r.shuffle(choix.concat(autres));
      ctx.consigne.innerHTML = `${lead}Range les 6 dalles : <b>4 côtés égaux</b> à gauche, <b>4 angles droits</b> à droite. Une dalle qui a les deux va <b>au milieu</b>. Sinon : dehors.`;
      const svg = S.root(host, VW, 500);
      S.el('rect', { width: VW, height: 500, fill: '#dfe9c8' }, svg);
      S.el('rect', { x: 14, y: 402, width: 772, height: 88, rx: 14, fill: '#cdbf9b', opacity: 0.7 }, svg);
      const cL = S.el('circle', { cx: CL.x, cy: CL.y, r: RR, fill: 'rgba(28,126,214,.14)', stroke: '#1c7ed6', 'stroke-width': 4 }, svg);
      const cR = S.el('circle', { cx: CR.x, cy: CR.y, r: RR, fill: 'rgba(232,89,12,.14)', stroke: '#e8590c', 'stroke-width': 4 }, svg);
      txt(svg, 190, 27, '4 côtés égaux', { fill: '#1864ab', 'font-size': 25 });
      txt(svg, 610, 27, '4 angles droits', { fill: '#c2410c', 'font-size': 25 });
      const lis = (on) => { cL.setAttribute('stroke-width', on.includes('L') ? 9 : 4); cR.setAttribute('stroke-width', on.includes('R') ? 9 : 4); };
      const tuiles = choix.map((t, i) => {
        const P = t.pts.map(([x, y]) => ({ x, y })), flip = r.chance(0.5), Q = flip ? P.map((p) => ({ x: -p.x, y: p.y })) : P;
        const b = bbox(Q), sc = 64 / Math.max(b.w, b.h), c = { x: b.x0 + b.w / 2, y: b.y0 + b.h / 2 };
        const tr = (p) => ({ x: (p.x - c.x) * sc, y: (p.y - c.y) * sc });
        const an = analyse(Q), g = S.el('g', { style: 'cursor:grab' }, svg);
        g.innerHTML = '<circle r="44" fill="transparent"/>' + polyStr(Q.map(tr), '#e6d6a8', '#7a5c2e', 4) + codage(Q, tr, { k: 11, sw: 3 });
        const home = { x: 90 + 124 * i, y: 446 };
        return { g, an, vrai: (an.equal ? 'L' : '') + (an.droits ? 'R' : ''), pos: { x: home.x, y: home.y }, home, pen: !!t.pen, nom: an.kind };
      });
      const montre = (T) => T.g.setAttribute('transform', `translate(${T.pos.x},${T.pos.y})`);
      tuiles.forEach((T) => {
        montre(T);
        let off = { x: 0, y: 0 };
        S.drag(T.g, svg, {
          start: (p) => { if (occupe) return false; off = { x: T.pos.x - p.x, y: T.pos.y - p.y }; svg.append(T.g); },
          move: (p) => { T.pos = { x: clamp(p.x + off.x, 38, 762), y: clamp(p.y + off.y, 38, 462) }; montre(T); lis(T.pos.y > 400 ? '' : regionDe(T.pos)); },
          end: () => { lis(''); if (T.pos.y > 400) { T.pos = { x: T.home.x, y: T.home.y }; montre(T); } },
        });
      });
      const badges = S.el('g', {}, svg);
      let occupe = false;
      const place = (T) => (T.pos.y > 400 ? null : regionDe(T.pos));
      const ou = (v) => (v === 'LR' ? 'au <b>milieu</b>' : v === 'L' ? 'dans le cercle des <b>côtés égaux</b> seulement' : v === 'R' ? 'dans le cercle des <b>angles droits</b> seulement' : '<b>dehors</b>');
      const verifier = () => {
        if (occupe) return;
        if (tuiles.some((T) => place(T) === null)) return Atlas.UI.toast('Il reste des dalles à ranger.', 'bad');
        const faux = tuiles.filter((T) => place(T) !== T.vrai);
        badges.innerHTML = '';
        tuiles.forEach((T) => txt(badges, T.pos.x + 30, T.pos.y - 32, faux.includes(T) ? '✘' : '✔', { 'font-size': 32, fill: faux.includes(T) ? '#c92a2a' : '#2b8a3e' }));
        if (!faux.length) {
          ctx.pi('Tout est bien rangé ! Le <b>carré</b> est au milieu : il a 4 côtés égaux <b>et</b> 4 angles droits, même sur la pointe.', 'good');
          return gagne(2600);
        }
        occupe = true;
        const T = faux[0], v = T.vrai, p = place(T);
        const pourquoi = v === 'LR' ? `Ce <b>carré</b>${T.pen ? ' (sur la pointe)' : ''} a des traits identiques sur ses 4 côtés <b>et</b> des petits carrés à ses 4 coins : sa place est au <b>milieu</b>. Un carré est aussi un rectangle et un losange.`
          : v === 'R' ? 'Cette dalle a 4 angles droits (petits carrés) mais ses côtés n\'ont pas tous le même trait : c\'est un <b>rectangle</b>. Elle va dans le cercle des angles droits seulement.'
            : v === 'L' ? 'Cette dalle a 4 côtés égaux (même trait partout) mais ses angles ne sont pas droits : c\'est un <b>losange</b>. Elle va dans le cercle des côtés égaux seulement.'
              : 'Cette dalle n\'a ni 4 côtés égaux ni 4 angles droits : elle va <b>dehors</b>.';
        ctx.fail(`Tu as rangé cette dalle ${ou(p)}. ${pourquoi}`);
        plus(() => { badges.innerHTML = ''; faux.forEach((F) => { F.pos = { x: F.home.x, y: F.home.y }; montre(F); }); occupe = false; }, 3600);
      };
      host.append(boutons(h('button', { class: 'btn btn-go', onclick: verifier }, '✅ Vérifier le tri')));
      ctx.pi('Fais glisser chaque dalle. Regarde les <b>traits</b> sur les côtés et les <b>petits carrés</b> aux coins.');
      const nb = (v) => tuiles.filter((T) => T.vrai === v).length;
      ctx.setHints([
        'Les <b>traits identiques</b> disent « côtés égaux ». Les <b>petits carrés</b> disent « angles droits ».',
        'Une dalle va à gauche si <b>tous</b> ses côtés ont le même trait. Elle va à droite si <b>tous</b> ses coins ont un petit carré.',
        `Dans cette pile : ${nb('LR')} dalle${nb('LR') > 1 ? 's' : ''} au milieu, ${nb('L')} à gauche seulement, ${nb('R')} à droite seulement, ${nb('')} dehors.`,
      ]);
      demo(() => {
        const comp = { L: 0, R: 0, LR: 0, '': 0 };
        const buts = tuiles.map((T) => { const s = SLOTS[T.vrai][comp[T.vrai]++]; return { x: s[0], y: s[1] }; });
        let i = 0;
        const suiv = () => {
          if (i >= tuiles.length) return plus(verifier, 700);
          const T = tuiles[i], but = buts[i], x0 = T.pos.x, y0 = T.pos.y; i++;
          svg.append(T.g);
          let s = 0;
          const pas = () => { s++; T.pos = { x: x0 + ((but.x - x0) * s) / 12, y: y0 + ((but.y - y0) * s) / 12 }; montre(T); if (s < 12) plus(pas, 35); else plus(suiv, 260); };
          plus(pas, 300);
        };
        suiv();
      });
    });
  }

  /* ================================================================ L'automate arroseur */
  const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
  const key = (x, y) => x + ',' + y;
  const AFF = { av: '⬆ Avancer', d: '↱ Tourner à droite', g: '↰ Tourner à gauche' };
  const nbCartes = (list) => list.reduce((s, c) => s + 1 + (c.t === 'rep' ? nbCartes(c.body) : 0), 0);
  const avs = (n) => Array.from({ length: n }, () => ({ t: 'av' }));
  const repC = (n, body) => ({ t: 'rep', n, body });
  const nomT = (t) => (t === 'd' ? 'droite' : 'gauche');

  /* Passe le programme sur une grille infinie : liste des cases visitées (sert à dessiner le massif). */
  function trace(prog, start) {
    let { x, y, d } = start; const cells = [{ x, y }];
    const go = (list) => list.forEach((c) => {
      if (c.t === 'rep') { for (let i = 0; i < c.n; i++) go(c.body); }
      else if (c.t === 'av') { x += DX[d]; y += DY[d]; cells.push({ x, y }); }
      else d = (c.t === 'd' ? d + 1 : d + 3) % 4;
    });
    go(prog);
    return cells;
  }

  /* Exécute EXACTEMENT le programme : pas à pas, jusqu'à la première erreur. */
  function simule(sc, prog) {
    let { x, y, d } = sc.start; const steps = [], wet = new Set(); let fatal = null;
    const dedans = (a, b) => a >= 0 && b >= 0 && a < sc.gw && b < sc.gh;
    if (sc.mode === 'arroser') wet.add(key(x, y));
    const go = (list) => {
      for (const c of list) {
        if (fatal || steps.length > 800) return;
        if (c.t === 'rep') {
          for (let i = 0; i < c.n; i++) { if (fatal) return; steps.push({ card: c, tour: i + 1, rep: true }); go(c.body); }
        } else if (c.t === 'av') {
          const nx = x + DX[d], ny = y + DY[d];
          if (!dedans(nx, ny) || (sc.mode === 'sortie' && !sc.open.has(key(nx, ny)))) { fatal = 'haie'; steps.push({ card: c, x, y, d, bump: true, fatal }); }
          else if (sc.mode === 'arroser' && !sc.cells.has(key(nx, ny))) { x = nx; y = ny; fatal = 'fleurs'; steps.push({ card: c, x, y, d, fatal }); }
          else { x = nx; y = ny; const nouv = sc.mode === 'arroser' && !wet.has(key(x, y)); if (sc.mode === 'arroser') wet.add(key(x, y)); steps.push({ card: c, x, y, d, nouv }); }
        } else { d = (c.t === 'd' ? d + 1 : d + 3) % 4; steps.push({ card: c, x, y, d }); }
      }
    };
    go(prog);
    return { steps, fatal, wet, end: { x, y, d } };
  }

  /* Scénarios « arroser tout le massif » : la solution voulue sert à dessiner l'allée ET à fixer le nombre de cartes. */
  function scenario(kind, r, easy) {
    const T = r.pick(['d', 'g']);
    let sol, plat, desc;
    if (kind === 'carre') {
      const s = easy ? 4 : r.pick([4, 5]);
      sol = [repC(4, [...avs(s - 1), { t: T }])]; plat = s + 1;
      desc = `Répète 4 fois : avancer ${s - 1} fois, puis tourner à ${nomT(T)}.`;
    } else if (kind === 'escalier') {
      const n = easy ? 3 : r.pick([4, 5]), A = r.pick([['d', 'g'], ['g', 'd']]);
      sol = [repC(n, [{ t: 'av' }, { t: A[0] }, { t: 'av' }, { t: A[1] }])]; plat = 5;
      desc = `Une marche : avancer, tourner à ${nomT(A[0])}, avancer, tourner à ${nomT(A[1])}. Répète ${n} fois.`;
    } else {
      const w = easy ? 4 : r.pick([5, 6]), hh = easy ? 3 : r.pick([3, 4]);
      sol = [repC(2, [...avs(w - 1), { t: T }, ...avs(hh - 1), { t: T }])]; plat = 1 + (w - 1) + 1 + (hh - 1) + 1;
      desc = `Un grand côté (avancer ${w - 1} fois), un virage à ${nomT(T)}, un petit côté (avancer ${hh - 1} fois), un virage à ${nomT(T)}. Répète 2 fois.`;
    }
    const start0 = { x: 0, y: 0, d: r.int(0, 3) }, cells = trace(sol, start0);
    const x0 = Math.min(...cells.map((c) => c.x)) - 1, y0 = Math.min(...cells.map((c) => c.y)) - 1;
    const gw = Math.max(...cells.map((c) => c.x)) - x0 + 2, gh = Math.max(...cells.map((c) => c.y)) - y0 + 2;
    const set = new Set(cells.map((c) => key(c.x - x0, c.y - y0)));
    return { mode: 'arroser', gw, gh, cells: set, start: { x: -x0, y: -y0, d: start0.d }, sol, limit: plat + (easy ? 1 : 0), desc, moves: cells.length - 1, kind };
  }

  /* Labyrinthe : chemin construit par segments, toujours résoluble avec `limit` cartes (vérifié par la simulation). */
  function labyrinthe(r, easy) {
    const gw = 9, gh = 7;
    for (let essai = 0; essai < 800; essai++) {
      const nseg = r.int(4, 6);
      let x = 0, y = r.int(1, gh - 2), d = 0;
      const start = { x, y, d }, open = new Set([key(x, y)]), cells = [{ x, y }], segs = [];
      let ok = true;
      const libre = (nx, ny, parent) => {
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh || open.has(key(nx, ny))) return false;
        for (let k = 0; k < 4; k++) { const a = nx + DX[k], b = ny + DY[k]; if (open.has(key(a, b)) && key(a, b) !== parent) return false; }
        return true;
      };
      for (let s = 0; s < nseg && ok; s++) {
        const L = r.int(2, 5); let n = 0;
        for (let i = 0; i < L; i++) {
          const nx = x + DX[d], ny = y + DY[d];
          if (!libre(nx, ny, key(x, y))) { ok = false; break; }
          x = nx; y = ny; open.add(key(x, y)); cells.push({ x, y }); n++;
        }
        if (!ok) break;
        segs.push(n);
        if (s < nseg - 1) { const T = r.pick(['d', 'g']); segs.push(T); d = (T === 'd' ? d + 1 : d + 3) % 4; }
      }
      if (!ok) continue;
      const sol = [];
      segs.forEach((e) => { if (typeof e === 'string') sol.push({ t: e }); else if (e >= 3) sol.push(repC(e, [{ t: 'av' }])); else sol.push(...avs(e)); });
      const cout = nbCartes(sol), moves = cells.length - 1, tours = segs.filter((e) => typeof e === 'string').length;
      if (moves + tours - cout < 3 || moves < 10) continue;
      const exit = cells[cells.length - 1];
      // impasses (décor) : jamais collées au chemin
      const enc = cells.map((c) => c);
      for (let b = 0; b < 3; b++) {
        const c = r.pick(enc.slice(1, -1)), k = r.int(0, 3);
        let px = c.x, py = c.y, par = key(c.x, c.y);
        for (let i = 0; i < r.int(1, 2); i++) {
          const nx = px + DX[k], ny = py + DY[k];
          if (!libre(nx, ny, par)) break;
          open.add(key(nx, ny)); par = key(nx, ny); px = nx; py = ny;
        }
      }
      const limit = cout + (easy ? 1 : 0);
      const sc = { mode: 'sortie', gw, gh, open, start, exit, sol, limit, segs, moves, kind: 'laby' };
      const res = simule(sc, sol);
      if (res.fatal || res.end.x !== exit.x || res.end.y !== exit.y || nbCartes(sol) > limit) continue;
      return sc;
    }
    throw new Error('labyrinthe introuvable');
  }
  Atlas.JardinTest = { codage, polyStr, bbox, scenario, labyrinthe, simule, nbCartes, figure, analyse, hull, TUILES };

  function robot(parent, C) {
    const g = S.el('g', {}, parent);
    [[-1, -1], [-1, 1], [0.5, -1], [0.5, 1]].forEach(([a, b]) => S.el('circle', { cx: a * 0.17 * C, cy: b * 0.32 * C, r: 0.085 * C, fill: '#343a40' }, g));
    S.el('rect', { x: -0.34 * C, y: -0.27 * C, width: 0.68 * C, height: 0.54 * C, rx: 0.14 * C, fill: '#339af0', stroke: '#fff', 'stroke-width': 3 }, g);
    S.el('polygon', { points: `${0.3 * C},${-0.14 * C} ${0.5 * C},0 ${0.3 * C},${0.14 * C}`, fill: '#f03e3e', stroke: '#fff', 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
    S.el('circle', { cx: 0.02 * C, cy: 0, r: 0.1 * C, fill: '#fff' }, g);
    S.el('circle', { cx: 0.05 * C, cy: 0, r: 0.05 * C, fill: '#1c3d5a' }, g);
    return g;
  }
  const FLEURS = ['#f783ac', '#ffd43b', '#ffffff'];
  const fleurStr = (cx, cy, c, col) => `<circle cx="${cx}" cy="${cy}" r="${c * 0.085}" fill="${col}" stroke="#2b1d0e33" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${c * 0.03}" fill="#f08c00"/>`;
  const plante = (C, sec) => sec
    ? `<path d="M0,${C * 0.22} Q${C * 0.02},${-C * 0.02} ${C * 0.16},${-C * 0.12}" fill="none" stroke="#8d6e63" stroke-width="3.5" stroke-linecap="round"/><circle cx="${C * 0.19}" cy="${-C * 0.08}" r="${C * 0.09}" fill="#a1887f"/>`
    : `<path d="M0,${C * 0.22} L0,${-C * 0.06}" stroke="#2f9e44" stroke-width="4" stroke-linecap="round"/>` + [0, 1, 2, 3, 4].map((i) => `<circle cx="${Math.cos(i * 1.2566) * C * 0.11}" cy="${-C * 0.1 + Math.sin(i * 1.2566) * C * 0.11}" r="${C * 0.075}" fill="#f783ac"/>`).join('') + `<circle cx="0" cy="${-C * 0.1}" r="${C * 0.055}" fill="#ffd43b"/>`;

  function buildAutomate(ctx, host, { rounds, lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const sc = kind === 'laby' ? labyrinthe(r, ctx.easy) : scenario(kind, r, ctx.easy);
      Atlas.JardinTest.auto = sc;
      const C = Math.floor(Math.min(64, 400 / sc.gh, 740 / sc.gw)), PAD = 14, VH = sc.gh * C + 2 * PAD, OXg = (VW - sc.gw * C) / 2;
      const cx = (x) => OXg + (x + 0.5) * C, cy = (y) => PAD + (y + 0.5) * C;
      ctx.consigne.innerHTML = sc.mode === 'arroser'
        ? `${lead || num}Écris le programme de l'automate : il doit <b>arroser toutes les plantes de l'allée</b> sans écraser les fleurs. Tu as <b>${sc.limit} cartes</b>.`
        : `${lead}Programme l'automate pour qu'il atteigne la <b>sortie</b> du labyrinthe, sans toucher les haies. Tu as <b>${sc.limit} cartes</b>.`;
      const zone = h('div', { style: 'display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;justify-content:center' });
      host.append(zone);
      const gauche = h('div', { style: 'flex:1 1 360px;min-width:300px' });
      const droite = h('div', { style: 'flex:1 1 270px;min-width:250px;display:flex;flex-direction:column;gap:6px' });
      zone.append(gauche, droite);
      const svg = S.root(gauche, VW, VH);
      S.el('rect', { width: VW, height: VH, fill: sc.mode === 'sortie' ? '#2f8f46' : '#cfe9b5' }, svg);
      const plantes = {}, effets = S.el('g', {}, svg);
      for (let y = 0; y < sc.gh; y++) for (let x = 0; x < sc.gw; x++) {
        const k = key(x, y), X = OXg + x * C, Y = PAD + y * C;
        const chemin = sc.mode === 'arroser' ? sc.cells.has(k) : sc.open.has(k);
        if (chemin) {
          S.el('rect', { x: X + 1, y: Y + 1, width: C - 2, height: C - 2, rx: 6, fill: '#e8e1c8', stroke: '#c9bf9a', 'stroke-width': 2 }, svg);
          if (sc.mode === 'arroser') { plantes[k] = S.el('g', { transform: `translate(${cx(x)},${cy(y)})` }, svg); plantes[k].innerHTML = plante(C, true); }
        } else if (sc.mode === 'arroser') {
          S.el('rect', { x: X + 1, y: Y + 1, width: C - 2, height: C - 2, rx: 6, fill: '#9bd47e' }, svg);
          const g = S.el('g', {}, svg);
          g.innerHTML = [[0.28, 0.3], [0.7, 0.4], [0.42, 0.74], [0.75, 0.78]].map((p, i) => fleurStr(X + p[0] * C, Y + p[1] * C, C, FLEURS[(x + y + i) % 3])).join('');
        } else {
          S.el('rect', { x: X + 2, y: Y + 2, width: C - 4, height: C - 4, rx: 10, fill: '#1f6f33', stroke: '#175a29', 'stroke-width': 3 }, svg);
          [[0.3, 0.32], [0.68, 0.3], [0.5, 0.62], [0.28, 0.72], [0.72, 0.74]].forEach((p) => S.el('circle', { cx: X + p[0] * C, cy: Y + p[1] * C, r: C * 0.15, fill: '#2f9e44', opacity: 0.85 }, svg));
        }
      }
      if (sc.mode === 'arroser') S.el('rect', { x: OXg - 3, y: PAD - 3, width: sc.gw * C + 6, height: sc.gh * C + 6, rx: 10, fill: 'none', stroke: '#2f7d3a', 'stroke-width': 8 }, svg);
      if (sc.mode === 'sortie') {
        const e = sc.exit, ex = cx(e.x), ey = cy(e.y);
        S.el('rect', { x: ex - 2, y: ey - C * 0.38, width: 4, height: C * 0.76, fill: '#5c3b1a' }, svg);
        S.el('polygon', { points: `${ex + 2},${ey - C * 0.38} ${ex + C * 0.36},${ey - C * 0.2} ${ex + 2},${ey - C * 0.02}`, fill: '#fcc419', stroke: '#a8842f', 'stroke-width': 2 }, svg);
        txt(svg, ex, ey + C * 0.3, 'SORTIE', { 'font-size': C * 0.2, 'stroke-width': 4 });
      }
      const rob = robot(svg, C);
      let rot = sc.start.d * 90;
      const poseRob = (x, y, anim = true) => {
        rob.style.transition = anim ? 'transform .26s ease-in-out' : 'none';
        rob.style.transform = `translate(${cx(x)}px,${cy(y)}px) rotate(${rot}deg)`;
      };
      let lastD = sc.start.d;
      const reinit = () => {
        rot = sc.start.d * 90; lastD = sc.start.d; poseRob(sc.start.x, sc.start.y, false);
        effets.innerHTML = '';
        Object.keys(plantes).forEach((k) => { plantes[k].innerHTML = plante(C, true); });
        if (sc.mode === 'arroser') plantes[key(sc.start.x, sc.start.y)] && 0;
      };
      reinit();

      /* ---- l'éditeur de cartes ---- */
      const prog = []; let cible = prog, verrou = false, rapide = false, lance = false;
      const couleurs = { av: '#d0ebff', d: '#ffe8cc', g: '#ffe8cc', rep: '#e5dbff' };
      const compte = h('b', { style: 'font-size:17px' });
      const liste = h('div', { style: 'border:2px solid #8a6a3e;border-radius:12px;background:#fffdf6;padding:6px;min-height:150px;max-height:300px;overflow:auto', onclick: () => { if (!verrou) { cible = prog; dessine(); } } });
      const dessine = () => {
        liste.innerHTML = '';
        liste.style.outline = cible === prog ? '3px dashed #f08c00' : 'none';
        const rend = (list, parent) => {
          if (!list.length) parent.append(h('div', { style: 'color:#868e96;font-size:14px;padding:4px' }, list === prog ? 'Touche les boutons pour ajouter des cartes ici.' : '(ajoute des cartes ici)'));
          list.forEach((c, i) => {
            const bg = couleurs[c.t], bord = h('div', { style: `border:2px solid #7a5c2e66;border-radius:10px;background:${bg};margin:4px 0;padding:3px 6px` });
            const tete = h('div', { style: 'display:flex;align-items:center;gap:6px;font-weight:800;font-size:16px;border-radius:8px;padding:2px 4px' });
            c.el = tete; c.bg = 'transparent';
            if (c.t === 'rep') {
              c.lab = h('span', {}, `🔁 Répéter ${c.n} fois`);
              tete.append(c.lab,
                h('button', { class: 'btn', style: 'padding:0 9px;font-size:18px', onclick: (e) => { e.stopPropagation(); if (!verrou && c.n > 2) { c.n--; dessine(); } } }, '−'),
                h('button', { class: 'btn', style: 'padding:0 9px;font-size:18px', onclick: (e) => { e.stopPropagation(); if (!verrou && c.n < 9) { c.n++; dessine(); } } }, '+'));
            } else tete.append(h('span', {}, AFF[c.t]));
            tete.append(h('button', { class: 'btn', style: 'margin-left:auto;padding:0 8px;font-size:16px', title: 'Enlever', onclick: (e) => { e.stopPropagation(); if (verrou) return; list.splice(i, 1); cible = prog; dessine(); } }, '✕'));
            bord.append(tete);
            if (c.t === 'rep') {
              const corps = h('div', { style: `margin:4px 0 2px 12px;padding:4px 6px;border-left:5px solid #9775fa;border-radius:6px;${cible === c.body ? 'outline:3px dashed #f08c00;background:#f8f4ff' : ''}`, onclick: (e) => { e.stopPropagation(); if (!verrou) { cible = c.body; dessine(); } } });
              rend(c.body, corps);
              bord.append(corps);
            }
            parent.append(bord);
          });
        };
        rend(prog, liste);
        const nb = nbCartes(prog);
        compte.textContent = `Cartes : ${nb} / ${sc.limit}`;
        compte.style.color = nb >= sc.limit ? '#c92a2a' : '#2b1d0e';
        sortir.style.display = cible === prog ? 'none' : '';
      };
      const ajoute = (t) => {
        if (verrou) return null;
        if (nbCartes(prog) >= sc.limit) { Atlas.UI.toast(`Plus de cartes ! Tu en as ${sc.limit}. Utilise « répéter ».`, 'bad'); return null; }
        const c = t === 'rep' ? { t, n: 2, body: [] } : { t };
        cible.push(c);
        if (t === 'rep') { c.body.up = cible; cible = c.body; }
        dessine();
        return c;
      };
      const sortirDe = () => { if (cible !== prog) { cible = cible.up || prog; dessine(); } };
      const sortir = h('button', { class: 'btn', onclick: sortirDe }, '⤴ Sortir du répéter');
      const bp = (t, l) => h('button', { class: 'btn', style: 'flex:1 1 130px', onclick: () => ajoute(t) }, l);
      const palette = h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px' }, bp('av', AFF.av), bp('d', AFF.d), bp('g', AFF.g), bp('rep', '🔁 Répéter'));
      const btLancer = h('button', { class: 'btn btn-go', onclick: () => lancer() }, '▶ Lancer l\'automate');
      const btVite = h('button', { class: 'btn', onclick: () => { rapide = !rapide; btVite.textContent = rapide ? '🐢 Lent' : '⏩ Vite'; } }, '⏩ Vite');
      const btEfface = h('button', { class: 'btn', onclick: () => { if (verrou) return; prog.length = 0; cible = prog; dessine(); } }, '🗑 Tout effacer');
      droite.append(compte, palette, sortir, liste, h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px' }, btLancer, btVite, btEfface));
      dessine();

      /* ---- l'exécution, une carte à la fois ---- */
      let surligne = null, run = 0;
      const eteint = () => { if (surligne) { surligne.style.background = 'transparent'; surligne.style.outline = 'none'; surligne = null; } };
      const eau = (x, y) => {
        const c = S.el('circle', { cx: cx(x), cy: cy(y), r: C * 0.1, fill: '#74c0fc', opacity: 0.85 }, effets);
        plus(() => { c.setAttribute('r', C * 0.42); c.setAttribute('opacity', 0.35); }, 40);
        plus(() => c.remove(), 450);
        const p = plantes[key(x, y)]; if (p) p.innerHTML = plante(C, false);
      };
      const montre = (s) => {
        eteint();
        if (s.card.el) { s.card.el.style.background = '#ffe066'; s.card.el.style.outline = '3px solid #f08c00'; surligne = s.card.el; }
        if (s.rep) { if (s.card.lab) s.card.lab.textContent = `🔁 Répéter ${s.card.n} fois — tour ${s.tour} sur ${s.card.n}`; return; }
        if (s.d !== lastD) { const dd = (s.d - lastD + 4) % 4; rot += dd === 1 ? 90 : -90; lastD = s.d; }
        if (s.bump) {
          poseRob(s.x, s.y);
          txt(effets, cx(s.x + DX[s.d] * 0.5), cy(s.y + DY[s.d] * 0.5), '💥', { 'font-size': C * 0.5, stroke: 'none' });
          return;
        }
        poseRob(s.x, s.y);
        if (s.fatal === 'fleurs') {
          const g = S.el('g', {}, effets);
          g.innerHTML = `<rect x="${cx(s.x) - C / 2 + 2}" y="${cy(s.y) - C / 2 + 2}" width="${C - 4}" height="${C - 4}" rx="6" fill="#8d6e63" opacity=".8"/><path d="M${cx(s.x) - C * 0.3},${cy(s.y) - C * 0.3} l${C * 0.6},${C * 0.6} M${cx(s.x) + C * 0.3},${cy(s.y) - C * 0.3} l${-C * 0.6},${C * 0.6}" stroke="#c92a2a" stroke-width="6" stroke-linecap="round"/>`;
        }
        if (s.nouv) plus(() => eau(s.x, s.y), 200);
      };
      const lancer = () => {
        if (lance || verrou) return;
        if (!prog.length) return Atlas.UI.toast('Ajoute des cartes pour écrire ton programme.', 'bad');
        lance = true; verrou = true; reinit(); dessine();
        const id = ++run;
        const res = simule(sc, prog);
        let i = 0;
        plus(() => { if (id === run && sc.mode === 'arroser') eau(sc.start.x, sc.start.y); }, 100);
        const dt = () => (rapide ? 140 : 480);
        const pas = () => {
          if (id !== run) return;
          if (i >= res.steps.length) return plus(() => { if (id === run) fin(res); }, 450);
          const s = res.steps[i++]; montre(s);
          plus(pas, s.rep ? dt() * 0.55 : dt());
        };
        plus(pas, 400);
      };
      const rendre = () => { eteint(); reinit(); lance = false; verrou = false; dessine(); };
      const fin = (res) => {
        eteint();
        let msg = null;
        if (res.fatal === 'fleurs') msg = 'L\'automate a <b>écrasé les fleurs</b> : il a avancé là où il n\'y a pas d\'allée. Il fait <b>exactement</b> ce qui est écrit : il fallait tourner avant (ou avancer moins).';
        else if (res.fatal === 'haie') msg = sc.mode === 'sortie' ? 'L\'automate s\'est <b>cogné dans une haie</b> : il avance tout droit, même devant un mur. Il fallait tourner avant.' : 'L\'automate s\'est <b>cogné dans la haie</b> du jardin : il est sorti du massif.';
        else if (sc.mode === 'arroser') {
          const secs = [...sc.cells].filter((k) => !res.wet.has(k));
          if (secs.length) {
            secs.forEach((k) => { const [a, b] = k.split(',').map(Number); S.el('circle', { cx: cx(a), cy: cy(b), r: C * 0.4, fill: 'none', stroke: '#e03131', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, effets); });
            msg = `Ton programme s'arrête trop tôt : il reste <b>${secs.length} case${secs.length > 1 ? 's' : ''} sèche${secs.length > 1 ? 's' : ''}</b> (les cercles rouges). L'automate a arrosé ${res.wet.size} cases sur ${sc.cells.size}.`;
          }
        } else if (res.end.x !== sc.exit.x || res.end.y !== sc.exit.y) {
          // distance la plus courte jusqu'à la sortie
          const dist = new Map([[key(res.end.x, res.end.y), 0]]); const file = [[res.end.x, res.end.y]];
          for (let f = 0; f < file.length; f++) { const [a, b] = file[f]; for (let k = 0; k < 4; k++) { const n = key(a + DX[k], b + DY[k]); if (sc.open.has(n) && !dist.has(n)) { dist.set(n, dist.get(key(a, b)) + 1); file.push([a + DX[k], b + DY[k]]); } } }
          const dd = dist.get(key(sc.exit.x, sc.exit.y));
          msg = `L'automate s'est arrêté ici, <b>pas à la sortie</b>${dd ? ` : il lui reste ${dd} case${dd > 1 ? 's' : ''} à faire` : ''}.`;
        }
        if (msg) { ctx.fail(msg); return plus(rendre, 3000); }
        ctx.pi(sc.mode === 'arroser' ? 'Toutes les plantes sont arrosées ! L\'automate a fait <b>exactement</b> ce que tu as écrit, une carte à la fois.' : 'L\'automate est à la sortie ! Chaque carte a été lue <b>dans l\'ordre</b>.', 'good');
        gagne(2400);
      };
      ctx.pi(sc.mode === 'arroser' ? 'Touche les cartes pour écrire ton programme, puis « Lancer l\'automate ». Il lit une carte à la fois.' : 'Regarde le chemin, puis écris le programme. « Répéter » coûte 2 cartes en tout.');

      const maxSeg = sc.segs ? Math.max(...sc.segs.filter((e) => typeof e === 'number')) : 0;
      ctx.setHints([
        'L\'automate fait <b>exactement</b> ce qui est écrit, une carte après l\'autre. Il ne devine rien.',
        sc.mode === 'arroser' ? `Il faut avancer ${sc.moves} fois, mais tu n'as que ${sc.limit} cartes. Cherche ce qui <b>se répète</b> dans le chemin.`
          : `Il faut avancer ${sc.moves} fois en tout, avec ${sc.limit} cartes seulement. Quand il faut avancer ${maxSeg} fois de suite : « répéter ${maxSeg} fois » avec « avancer » dedans (2 cartes).`,
        sc.mode === 'arroser' ? sc.desc : 'Chemin : ' + sc.segs.map((e) => (typeof e === 'number' ? `avancer ${e}` : `tourner à ${nomT(e)}`)).join(', ') + '.',
      ]);
      demo(() => {
        const seq = [];
        run++; verrou = false; lance = false; prog.length = 0; cible = prog; eteint(); reinit(); dessine();
        const walk = (list) => list.forEach((c) => {
          if (c.t === 'rep') {
            const hold = {};
            seq.push({ ms: 420, f: () => { hold.c = ajoute('rep'); } });
            for (let n = 2; n < c.n; n++) seq.push({ ms: 170, f: () => { if (hold.c && hold.c.n < 9) { hold.c.n++; dessine(); } } });
            walk(c.body);
            seq.push({ ms: 300, f: sortirDe });
          } else seq.push({ ms: 380, f: () => ajoute(c.t) });
        });
        walk(sc.sol);
        let i = 0;
        const go = () => {
          if (i >= seq.length) { rapide = true; btVite.textContent = '🐢 Lent'; return plus(lancer, 500); }
          const s = seq[i++]; s.f(); plus(go, s.ms);
        };
        plus(go, 600);
      });
    });
  }

  /* ---------------------------------------------------------------- La carte du jardin */
  const W = 26, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T');
    m.rect(0, 8, 8, 9, '#');             // allée ouest (sortie vers l'auberge)
    m.rect(9, 4, 16, 13, '#');           // place de la fontaine
    m.rect(17, 8, 25, 9, '#');           // allée est (arrivée du lac)
    m.rect(12, 1, 13, 3, '#');           // allée nord
    m.rect(12, 14, 13, 16, '#');         // allée sud
    m.rect(2, 11, 6, 14, '*');           // parterre sud-ouest
    m.rect(1, 10, 8, 10, 'H'); m.rect(4, 10, 5, 10, '#'); m.rect(8, 11, 8, 15, 'H'); m.rect(1, 15, 8, 15, 'H');   // petit jardin clos
    m.rect(1, 4, 3, 4, 'H'); m.rect(6, 4, 8, 4, 'H');                  // haie nord-ouest (passage de 2 cases)
    m.rect(18, 2, 24, 2, 'H'); m.rect(24, 3, 24, 6, 'H');              // haie nord-est
    m.rect(17, 15, 24, 15, 'H'); m.rect(20, 15, 21, 15, '.');          // haie sud-est
    m.rect(19, 3, 22, 3, '*');
    m.sprinkle(',', 6, 4);
    m.sprinkle('*', 14, 9);
    m.set(24, 12, 'B');
    m.set(2, 7, 'S'); m.set(18, 7, 'S');
  });

  Atlas.region({
    id: 'jardin', num: 12, name: 'Le Jardin aux Dalles', chapter: 'Quadrilatères',
    map, spawn: { x: 23, y: 9 },
    theme: { sky: '#e3f6c8', grass: ['#b8e6a0', '#aee09a', '#c2ecaa'], path: '#ece6d2', tuft: '#8cc872', outside: '#9ed48a' },
    signs: {
      '18,7': '<b>Le Jardin aux Dalles</b><br>« Une dalle bien posée ne laisse aucun jour. »',
      '2,7': '← <b>L\'Auberge du Banquet</b><br>Proportionnalité',
    },
    exits: [
      { x: 25, y: 8, to: 'lac' }, { x: 25, y: 9, to: 'lac' },
      { x: 0, y: 8, to: 'auberge', lockedText: 'Bats d\'abord le gardien de cette région.' },
      { x: 0, y: 9, to: 'auberge', lockedText: 'Bats d\'abord le gardien de cette région.' },
    ],
    props: [
      { x: 11, y: 7, t: 'mod:fontaine', w: 3, d: 3, e: 1 },
      { x: 11, y: 1, t: 'mod:statue', solid: true }, { x: 14, y: 1, t: 'mod:statue', solid: true }, { x: 12, y: 16, t: 'mod:statue', solid: true },
      { x: 9, y: 4, t: 'mod:topiaire', solid: true }, { x: 16, y: 4, t: 'mod:topiaire', solid: true },
      { x: 9, y: 13, t: 'mod:topiaire', solid: true }, { x: 16, y: 13, t: 'mod:topiaire', solid: true },
      { x: 2, y: 2, t: 'mod:topiaire', solid: true }, { x: 7, y: 2, t: 'mod:topiaire', solid: true },
      { x: 18, y: 4, t: 'mod:topiaire', solid: true }, { x: 23, y: 4, t: 'mod:topiaire', solid: true },
      { x: 3, y: 12, t: 'mod:arroseur', solid: true }, { x: 6, y: 13, t: 'mod:arroseur', solid: true },
      { x: 21, y: 14, t: 'mod:arroseur', solid: true }, { x: 18, y: 10, t: 'mod:arroseur', solid: true },
    ],
    npcs: [
      {
        id: 'perrine', x: 4, y: 6, t: 'dungeon:112', name: 'Perrine, la jardinière en chef',
        look: { top: '#d6336c', bottom: '#6b4f2a', hair: '#5c3b1a', style: 'chignon', dress: true, apron: '#fff9db', hat: 'bandana', hatColor: '#fcc419' },
        talk: (A) => A.done('dalle')
          ? ['Quelle belle allée ! Plus un seul jour entre les dalles.', 'Un losange, un rectangle, un carré : tu les reconnais tous, même penchés.']
          : ['Bonjour ! Je suis Perrine, la jardinière en chef.', 'Une dalle de l\'allée a disparu. Il me faut une dalle qui s\'emboîte pile !', 'La pile de dalles est juste à côté.'],
      },
      {
        id: 'bastien', x: 21, y: 6, t: 'dungeon:85', name: 'Bastien, le tailleur de haies',
        look: { top: '#2f9e44', bottom: '#4a3a28', hair: '#6b4f2a', style: 'court', hat: 'capuche', hatColor: '#2b8a3e', moustache: '#6b4f2a' },
        talk: (A) => A.done('tri')
          ? ['Tout est rangé ! Le carré est au milieu, comme il se doit.', 'Il a 4 côtés égaux ET 4 angles droits. Il est chez lui partout.']
          : ['Chut ! Je taille ma haie. Mes dalles sont toutes mélangées.', 'Les unes ont 4 côtés égaux, les autres 4 angles droits. Certaines ont les deux !', 'Mes deux cercles sont sur l\'établi, à côté.'],
      },
      {
        id: 'melisande', x: 15, y: 11, t: 'dungeon:100', name: 'La comtesse Mélisande',
        look: { top: '#7048e8', bottom: '#5f3dc4', hair: '#adb5bd', style: 'longs', dress: true, shawl: '#ffd43b', scale: 1.04 },
        talk: (A) => A.done('tri')
          ? ['Je me suis trompée ! Un carré a bien 4 angles droits.', 'C\'est un rectangle très spécial : il a aussi 4 côtés égaux. Et c\'est un losange aussi !']
          : ['Un carré, ce n\'est pas un rectangle ! Voyons, c\'est évident.', 'Ah bon ? Bastien dit le contraire… Il range ses dalles dans des cercles.'],
      },
      {
        id: 'gus', x: 18, y: 13, t: 'dungeon:88', name: 'Gus, l\'apprenti',
        look: { top: '#fd7e14', bottom: '#364fc7', hair: '#8a5a2b', style: 'meches', scale: 0.9 },
        talk: (A) => A.done('automate')
          ? ['Super ! Une carte à la fois, et « répéter » pour ne pas tout réécrire.', 'Le gardien dit que son labyrinthe est le plus dur du jardin…']
          : ['Mon automate arrose tout seul ! Mais il fait EXACTEMENT ce qu\'on lui écrit.', 'Si on oublie de tourner, il écrase les fleurs. Aïe !', 'Il est juste à côté de moi.'],
      },
    ],
    objects: [
      { id: 'o-dalle', x: 6, y: 6, t: 'town:106', kind: 'enigme', enigme: 'dalle' },
      { id: 'o-tri', x: 19, y: 5, t: 'town:116', kind: 'enigme', enigme: 'tri' },
      { id: 'o-automate', x: 19, y: 12, t: 'mod:arroseur', kind: 'enigme', enigme: 'automate' },
      {
        id: 'o-gardien', x: 22, y: 11, t: 'dungeon:87', name: 'Maître Buis, gardien du Labyrinthe', kind: 'gardien',
        look: { top: '#2b8a3e', bottom: '#4a3a28', hair: '#adb5bd', style: 'court', beard: '#adb5bd', hat: 'beret', hatColor: '#2b5d34', apron: '#a0825a', scale: 1.05 },
        notReady: 'Je suis Maître Buis, gardien du Labyrinthe. Reviens quand tu auras posé la dalle, rangé le tri et réglé l\'automate.',
        intro: ['Bienvenue devant mon labyrinthe de haies !', 'D\'abord, deux dalles plus difficiles. Ensuite, tu programmes mon automate pour qu\'il trouve la sortie. Prêt ?'],
      },
    ],
    treasure: {
      x: 24, y: 12, needs: 'equerre',
      hint: 'Ce buisson cache quelque chose… Il faudrait une <b>équerre</b> pour vérifier les angles droits. (On la gagne à la Gare du Brouillard.)',
      text: 'Avec l\'équerre, l\'angle est bien droit : on creuse ici ! Une vieille dalle gravée de carrés.',
    },
    lesson: [
      {
        text: 'Un <b>losange</b> a <b>4 côtés égaux</b>. Les traits identiques le disent.',
        svg: (el) => { const sv = S.root(el, 400, 230); sv.innerHTML = fig([[3, 0], [6, 2], [3, 4], [0, 2]], 200, 100, 36) + `<text x="200" y="205" text-anchor="middle" font-size="26" font-weight="800" fill="#1864ab">losange : 4 côtés égaux</text>`; },
      },
      {
        text: 'Un <b>rectangle</b> a <b>4 angles droits</b>. Les petits carrés le disent.',
        svg: (el) => { const sv = S.root(el, 400, 230); sv.innerHTML = fig([[0, 0], [5, 0], [5, 3], [0, 3]], 200, 100, 38) + `<text x="200" y="205" text-anchor="middle" font-size="26" font-weight="800" fill="#c2410c">rectangle : 4 angles droits</text>`; },
      },
      {
        text: 'Un <b>carré</b> a les deux : <b>4 côtés égaux</b> et <b>4 angles droits</b>. Même penché !',
        svg: (el) => { const sv = S.root(el, 400, 230); sv.innerHTML = fig([[0, 0], [3, 0], [3, 3], [0, 3]], 105, 100, 34) + fig([[2, 0], [4, 2], [2, 4], [0, 2]], 295, 100, 30) + `<text x="200" y="205" text-anchor="middle" font-size="26" font-weight="800" fill="#2b8a3e">carré : les deux !</text>`; },
      },
      {
        text: 'L\'automate lit <b>une instruction à la fois</b>. « Répéter 3 fois » évite d\'écrire 3 fois la même carte.',
        svg: (el) => {
          const sv = S.root(el, 480, 240), C = 42, GX = 262, GY = 46;
          S.el('rect', { width: 480, height: 240, fill: '#fffdf6' }, sv);
          const cards = [];
          const carte = (x, y, w, hh, t, bg) => { const g = S.el('rect', { x, y, width: w, height: hh, rx: 10, fill: bg, stroke: '#7a5c2e', 'stroke-width': 2.5 }, sv); S.el('text', { x: x + 12, y: y + 22, 'font-size': 17, 'font-weight': 800, fill: '#2b1d0e', text: t }, sv); return g; };
          cards.push(carte(12, 34, 224, 84, '🔁 Répéter 3 fois', '#e5dbff'));
          S.el('rect', { x: 34, y: 66, width: 190, height: 40, rx: 8, fill: '#d0ebff', stroke: '#7a5c2e', 'stroke-width': 2 }, sv);
          S.el('text', { x: 46, y: 91, 'font-size': 17, 'font-weight': 800, fill: '#2b1d0e', text: '⬆ Avancer' }, sv);
          cards.push(carte(12, 128, 224, 40, '↱ Tourner à droite', '#ffe8cc'));
          cards.push(carte(12, 176, 224, 40, '⬆ Avancer', '#d0ebff'));
          for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) S.el('rect', { x: GX + x * C, y: GY + y * C, width: C - 2, height: C - 2, rx: 5, fill: '#e8e1c8' }, sv);
          const rob = robot(sv, C);
          const cap = S.el('text', { x: 370, y: 205, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#495057' }, sv);
          const t0 = performance.now();
          const iv = setInterval(() => {
            if (!sv.isConnected) return clearInterval(iv);
            const t = ((performance.now() - t0) / 1000) % 9;
            let x = 0, y = 0, rot = 0, on = -1, tx = 'Prêt…';
            if (t >= 1) { on = 0; x = Math.min(3, Math.floor(t - 1) + 1); tx = `Répéter : tour ${Math.min(3, Math.floor(t - 1) + 1)} sur 3`; }
            if (t >= 4) { on = 1; x = 3; rot = 90; tx = 'Tourner à droite'; }
            if (t >= 5) { on = 2; x = 3; y = 1; rot = 90; tx = 'Avancer'; }
            if (t >= 6.5) { on = -1; tx = 'Fini !'; }
            cards.forEach((c, i) => { c.setAttribute('stroke', i === on ? '#f08c00' : '#7a5c2e'); c.setAttribute('stroke-width', i === on ? 7 : 2.5); });
            rob.setAttribute('transform', `translate(${GX + x * C + C / 2 - 1},${GY + y * C + C / 2 - 1}) rotate(${rot})`);
            cap.textContent = tx;
          }, 60);
        },
      },
      {
        text: 'À toi ! Fais glisser <b>D</b> pour fabriquer un <b>carré</b>. Les traits et les petits carrés t\'aident.',
        act: (el, done) => {
          const U = 48, OX = 50, OY = 28, sv = S.root(el, 600, 300), PX = (p) => ({ x: OX + U * p.x, y: OY + U * p.y });
          S.el('rect', { width: 600, height: 300, fill: '#e9e4d0' }, sv);
          for (let i = 0; i <= 10; i++) for (let j = 0; j <= 5; j++) S.el('circle', { cx: OX + U * i, cy: OY + U * j, r: 3, fill: '#b9b190' }, sv);
          const A = { x: 3, y: 0, n: 'A' }, B = { x: 6, y: 1, n: 'B' }, Cc = { x: 5, y: 4, n: 'C' };
          const live = S.el('g', {}, sv), fixe = S.el('g', {}, sv);
          [A, B, Cc].forEach((p) => { const P = PX(p); S.el('circle', { cx: P.x, cy: P.y, r: 9, fill: '#1c7ed6', stroke: '#fff', 'stroke-width': 3 }, fixe); txt(fixe, P.x + (p === A ? -20 : 22), P.y + (p === Cc ? 20 : -2), p.n, { 'font-size': 24, fill: '#1864ab' }); });
          const M = S.el('g', {}, sv);
          S.el('circle', { r: 30, fill: 'transparent' }, M); S.el('circle', { r: 12, fill: '#f08c00', stroke: '#fff', 'stroke-width': 4 }, M); txt(M, 0, -26, 'D', { 'font-size': 24, fill: '#d9480f' });
          let cur = { x: 8, y: 3 }, fini = false;
          const maj = () => {
            const P = PX(cur); M.setAttribute('transform', `translate(${P.x},${P.y})`);
            const hl = hull([A, B, Cc, cur]);
            live.innerHTML = hl.length === 4 ? polyStr(hl.map(PX), 'rgba(255,255,255,.45)', '#868e96', 3) + codage(hl, PX, { ang: true, k: 14 }) : '';
            if (hl.length === 4 && analyse(hl).kind === 'carre' && !fini) { fini = true; live.innerHTML = polyStr(hl.map(PX), '#d2ccb6', '#6b8f47', 5) + codage(hl, PX, { k: 14 }); done(); }
          };
          maj();
          S.drag(M, sv, {
            move: (p) => {
              if (fini) return;
              const x = clamp(Math.round((p.x - OX) / U), 0, 10), y = clamp(Math.round((p.y - OY) / U), 0, 5);
              if ([A, B, Cc].some((g) => g.x === x && g.y === y)) return;
              cur = { x, y }; maj();
            },
          });
        },
      },
    ],
    enigmes: {
      dalle: {
        title: 'La dalle manquante',
        consigne: '',
        build: (ctx) => buildDalle(ctx, ctx.el, {
          rounds: [{ t: 'rect', p: 'rnd' }, { t: 'losange', p: 'rnd' }, { t: 'carre', p: 'oui' }],
          onSolved: () => ctx.win('L\'allée est réparée ! Un <b>losange</b> : 4 côtés égaux. Un <b>rectangle</b> : 4 angles droits. Un <b>carré</b> : les deux, même penché.'),
        }),
      },
      tri: {
        title: 'Le tri du jardinier',
        consigne: '',
        build: (ctx) => buildTri(ctx, ctx.el, {
          onSolved: () => ctx.win('Tout est rangé ! Le <b>carré</b> est dans la partie commune : 4 côtés égaux <b>et</b> 4 angles droits. C\'est un rectangle ET un losange.'),
        }),
      },
      automate: {
        title: 'L\'automate arroseur',
        consigne: '',
        build: (ctx) => buildAutomate(ctx, ctx.el, {
          rounds: ['carre', 'escalier', 'rect'],
          onSolved: () => ctx.win('Tout le massif est arrosé ! L\'automate fait <b>exactement</b> ce qui est écrit, une carte à la fois. « Répéter » évite d\'écrire cent fois la même carte.'),
        }),
      },
    },
    gardien: {
      title: 'Le Labyrinthe',
      consigne: '<b>Étape 1 / 2</b> — Pose deux dalles difficiles.',
      build: (ctx) => {
        const P1 = '<b>Étape 1 / 2</b> — ', P2 = '<b>Étape 2 / 2</b> — ';
        buildDalle(ctx, ctx.el, {
          rounds: [{ t: 'rect', p: 'oui' }, { t: 'losange', p: 'oui' }], lead: P1,
          onSolved: () => {
            Atlas.UI.toast('Étape 1 réussie !', 'good');
            setTimeout(() => {
              buildAutomate(ctx, ctx.el, {
                rounds: ['laby'], lead: P2,
                onSolved: () => ctx.win('Bravo ! L\'automate a trouvé la sortie. Voici la page de l\'Atlas, et ma Boîte à instructions.'),
              });
            }, 900);
          },
        });
      },
    },
    tool: {
      id: 'instructions', name: 'Boîte à instructions',
      icon: '<svg viewBox="0 0 30 30"><rect x="3" y="7" width="24" height="18" rx="3" fill="#ffe066" stroke="#a8842f" stroke-width="2"/><rect x="7" y="11" width="9" height="4" rx="1" fill="#74c0fc" stroke="#1864ab" stroke-width="1"/><rect x="7" y="17" width="9" height="4" rx="1" fill="#ffc9c9" stroke="#c92a2a" stroke-width="1"/><path d="M19,13 L24,13 M22,10.5 L24.5,13 L22,15.5" fill="none" stroke="#2b8a3e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19,21 L24,21" stroke="#2b8a3e" stroke-width="2" stroke-linecap="round"/></svg>',
    },
  });

  /* figure de leçon : quadrilatère centré en (cx, cy), échelle sc, codage déduit du calcul */
  function fig(pts, cx, cy, sc) {
    const Q = pts.map(([x, y]) => ({ x, y })), b = bbox(Q), c = { x: b.x0 + b.w / 2, y: b.y0 + b.h / 2 };
    const tr = (p) => ({ x: cx + (p.x - c.x) * sc, y: cy + (p.y - c.y) * sc });
    return polyStr(Q.map(tr), 'rgba(116,192,252,.35)', '#1864ab', 5) + codage(Q, tr, { k: 16, sw: 4 });
  }
})();

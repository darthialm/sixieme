/* =========================================================
   L'Atlas perdu — épreuves ajoutées pour coller au programme 2025 et au cours du site. Utilisées par les régions :
     Atlas.N.lampes      notations [AB], [AB), (AB) : on écrit l'objet, le courant passe dessus      (gare)
     Atlas.N.mediatrice  placer un relais à égale distance de deux villages                          (tour)
     Atlas.N.croisement  angles opposés par le sommet, supplémentaires, adjacents                    (port)
     Atlas.N.coin        3e angle d'un triangle (somme : 180°)                                       (chantier)
     Atlas.N.arrondi     encadrer puis arrondir : la pépite roule vers la gare la plus proche         (mine)
   Toutes : fn(ctx, host, { rounds, lead, onSolved }). Figures toujours exactes (jamais de dessin qui contredit l'énoncé).
   ========================================================= */
(function () {
  'use strict';
  const { h, svg: S, geo } = Atlas;
  const N = (Atlas.N = {});
  const VW = 800, VH = 500, rad = Math.PI / 180;
  const pol = (o, a, r) => ({ x: o.x + r * Math.cos(a * rad), y: o.y - r * Math.sin(a * rad) });
  const txt = (p, x, y, t, o = {}) => S.el('text', Object.assign({ x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 24, 'font-weight': 800, fill: '#2b1d0e', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', text: t }, o), p);
  const line = (p, a, b, o) => S.el('line', Object.assign({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, 'stroke-linecap': 'round' }, o), p);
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

  /* ================================================================ Notations : [AB], [AB), (AB) */
  N.lampes = function (ctx, host, { rounds = ['seg', 'demi', 'droite'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const noms = r.shuffle(['A', 'B', 'C', 'D', 'E', 'M', 'R', 'S']).slice(0, 4);
      const ang = r.int(-16, 16), L = 230, c = { x: 400, y: 250 + r.int(-30, 30) };
      const at = (t) => pol(c, ang, (t - 0.5) * L);
      const A = Object.assign(at(0), { n: noms[0] }), B = Object.assign(at(1), { n: noms[1] });
      const C = Object.assign(pol(at(0.2), ang + 90, r.int(120, 150)), { n: noms[2] }), D = Object.assign(pol(at(0.85), ang - 90, r.int(120, 150)), { n: noms[3] });
      const pts = [A, B, C, D], versB = r.chance(0.5);
      const or = versB ? A : B, au = versB ? B : A;
      const cibles = [{ t: 0.3 }, { t: 0.68 }, { t: 1.75, b: kind === 'seg' || (kind === 'demi' && !versB) }, { t: -0.75, b: kind === 'seg' || (kind === 'demi' && versB) }];
      cibles.forEach((q) => Object.assign(q, at(q.t)));
      const bon = kind === 'seg' ? `[${A.n}${B.n}]` : kind === 'demi' ? `[${or.n}${au.n})` : `(${A.n}${B.n})`;

      ctx.consigne.innerHTML = lead + num + 'Écris où faire passer le courant : il doit allumer <b>toutes les lampes</b> sans toucher les <b>barils</b>.';
      const svg = S.root(host, VW, VH);
      S.el('rect', { width: VW, height: VH, fill: '#26324a' }, svg);
      const fil = S.el('g', {}, svg), obj = S.el('g', {}, svg), gp = S.el('g', {}, svg);
      const dessine = (etat) => {
        obj.innerHTML = '';
        cibles.forEach((q, i) => {
          const on = etat && etat[i];
          if (q.b) {
            S.el('rect', { x: q.x - 17, y: q.y - 21, width: 34, height: 42, rx: 8, fill: '#7a3b1d', stroke: '#e8b27a', 'stroke-width': 3 }, obj);
            txt(obj, q.x, q.y, on ? '💥' : '🔥', { 'font-size': on ? 34 : 20, stroke: 'none' });
          } else {
            if (on) S.el('circle', { cx: q.x, cy: q.y, r: 34, fill: '#ffe066', opacity: 0.35 }, obj);
            S.el('circle', { cx: q.x, cy: q.y, r: 17, fill: on ? '#ffd43b' : '#5c6784', stroke: '#fff', 'stroke-width': 3 }, obj);
          }
        });
      };
      dessine();
      pts.forEach((p) => {
        line(gp, { x: p.x - 8, y: p.y - 8 }, { x: p.x + 8, y: p.y + 8 }, { stroke: '#fff', 'stroke-width': 4 });
        line(gp, { x: p.x - 8, y: p.y + 8 }, { x: p.x + 8, y: p.y - 8 }, { stroke: '#fff', 'stroke-width': 4 });
        txt(gp, p.x, p.y - 30, p.n, { 'font-size': 28, fill: '#fff', stroke: '#26324a' });
      });

      const choix = [['[', '('], noms, noms, [']', ')']], val = [0, 0, 1, 0];
      const cases = choix.map((l, i) => h('button', { class: 'btn', style: 'min-width:58px;font-size:30px;padding:4px 10px', onclick: () => { val[i] = (val[i] + 1) % l.length; ecrit(); } }));
      const ecrit = () => cases.forEach((b, i) => { b.textContent = choix[i][val[i]]; });
      ecrit();
      let occupe = false;
      const go = h('button', {
        class: 'btn btn-go', onclick: () => {
          if (occupe) return;
          const [o, p1, p2, f] = val.map((v, i) => choix[i][v]);
          if (p1 === p2) return Atlas.UI.toast('Il faut deux points différents.', 'bad');
          if (o === '(' && f === ']') return Atlas.UI.toast(`Une demi-droite s'écrit avec son origine en premier : [${p2}${p1})`, 'bad');
          occupe = true;
          const P = pts.find((p) => p.n === p1), Q = pts.find((p) => p.n === p2), l = Math.hypot(Q.x - P.x, Q.y - P.y), u = { x: (Q.x - P.x) / l, y: (Q.y - P.y) / l };
          const deb = o === '(' ? -1200 : 0, fin = f === ')' ? 1200 : l, pt = (d) => ({ x: P.x + u.x * d, y: P.y + u.y * d });
          fil.innerHTML = '';
          line(fil, pt(deb), pt(fin), { stroke: '#ffd43b', 'stroke-width': 7 });
          line(fil, pt(deb), pt(fin), { stroke: '#fff', 'stroke-width': 2 });
          const etat = cibles.map((q) => { const s = (q.x - P.x) * u.x + (q.y - P.y) * u.y, e = Math.abs((q.x - P.x) * u.y - (q.y - P.y) * u.x); return e < 14 && s > deb && s < fin; });
          dessine(etat);
          const boum = cibles.some((q, i) => q.b && etat[i]), noir = cibles.some((q, i) => !q.b && !etat[i]);
          const ecr = `${o}${p1}${p2}${f}`;
          const sens = o === '[' && f === ']' ? `le <b>segment</b> : il s'arrête en ${p1} et en ${p2}`
            : o === '[' ? `la <b>demi-droite</b> d'origine ${p1} : elle s'arrête en ${p1} et continue du côté de ${p2}` : 'la <b>droite</b> : elle continue des deux côtés';
          if (!boum && !noir) { ctx.pi(`<b>${ecr}</b>, c'est ${sens}. Tout est allumé !`, 'good'); return gagne(2200); }
          ctx.fail(`<b>${ecr}</b>, c'est ${sens}. ${boum ? 'Le courant touche un baril : il va trop loin.' : 'Une lampe reste éteinte : le courant n\'y passe pas.'}`);
          plus(() => { fil.innerHTML = ''; dessine(); occupe = false; }, 2800);
        },
      }, '⚡ Envoyer le courant');
      host.append(boutons(...cases, go));
      ctx.pi('Touche les cases pour les changer. <b>Crochet</b> : le courant s\'arrête au point. <b>Parenthèse</b> : il continue.');
      ctx.setHints([
        '<b>[</b> et <b>]</b> : ça s\'arrête au point. <b>(</b> et <b>)</b> : ça continue après le point.',
        `Les lampes sont alignées avec <b>${A.n}</b> et <b>${B.n}</b> : utilise ces deux points.`,
        kind === 'seg' ? `Il y a un baril de chaque côté : le courant doit s'arrêter en ${A.n} <b>et</b> en ${B.n}. C'est un segment : deux crochets.`
          : kind === 'demi' ? `Le baril est du côté de <b>${or.n}</b> : le courant part de ${or.n} et continue après ${au.n}. C'est la demi-droite <b>${bon}</b>.`
            : `Il y a des lampes des deux côtés et aucun baril : c'est toute la droite <b>${bon}</b>.`,
      ]);
      demo(() => {
        const cible = bon.split('');
        let i = 0;
        const pas = () => { if (i > 3) return plus(() => go.click(), 700); val[i] = choix[i].indexOf(cible[i]); ecrit(); i++; plus(pas, 650); };
        plus(pas, 600);
      });
    });
  };

  /* ================================================================ Médiatrice : à égale distance de deux villages */
  N.mediatrice = function (ctx, host, { rounds = ['a', 'b'], lead = '', onSolved }) {
    const r = ctx.rng, U = 40;
    manches(ctx, host, rounds, onSolved, ({ num, plus, gagne, demo }) => {
      let A, B, I, u, n, r0, ru, X, d, essais = 0;
      do {
        I = { x: 400 + r.int(-70, 70), y: r.int(220, 280) };
        const a = r.pick([-1, 1]) * r.int(12, 38);
        d = r.int(5, 7) * U;
        A = pol(I, a, -d / 2); B = pol(I, a, d / 2);
        u = { x: (B.x - A.x) / d, y: (B.y - A.y) / d }; n = { x: -u.y, y: u.x };
        r0 = { x: 400, y: r.pick([r.int(70, 110), r.int(390, 430)]) };
        ru = pol({ x: 0, y: 0 }, r.int(-5, 5), 1);
        X = geo.inter(I, { x: I.x + n.x, y: I.y + n.y }, r0, { x: r0.x + ru.x, y: r0.y + ru.y });
        essais++;
      } while ((!X || X.x < 90 || X.x > 710 || Math.hypot(X.x - I.x, X.y - I.y) < 90 || [A, B].some((p) => Math.abs((p.x - r0.x) * ru.y - (p.y - r0.y) * ru.x) < 45)) && essais < 400);
      const mini = Math.floor(d / U / 2) + 1;
      ctx.consigne.innerHTML = lead + num + 'Place le relais <b>sur la route</b>, à <b>égale distance</b> des villages A et B.';
      const svg = S.root(host, VW, VH);
      S.el('rect', { width: VW, height: VH, fill: '#c3e28f' }, svg);
      const pr = (t) => ({ x: r0.x + ru.x * t, y: r0.y + ru.y * t });
      line(svg, pr(-600), pr(600), { stroke: '#e3cd96', 'stroke-width': 26 });
      line(svg, pr(-600), pr(600), { stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '14 12' });
      line(svg, A, B, { stroke: '#5c3b1a', 'stroke-width': 3 });
      const tr = S.el('g', {}, svg), fx = S.el('g', {}, svg);
      [['A', A], ['B', B]].forEach(([nm, p]) => {
        txt(svg, p.x, p.y - 22, '🏠', { 'font-size': 28, stroke: 'none' });
        S.el('circle', { cx: p.x, cy: p.y, r: 5, fill: '#e03131', stroke: '#fff', 'stroke-width': 1.5 }, svg);
        txt(svg, p.x + (nm === 'A' ? -26 : 26), p.y + 18, nm, { 'font-size': 28, fill: '#a61e1e' });
      });
      const R = { A: 0, B: 0 };
      let ouv = r.int(1, 2), droite = null, occupe = false, tM = (r.chance(0.5) ? -1 : 1) * r.int(180, 260);
      const M = S.el('g', { style: 'cursor:grab' }, svg);
      S.el('circle', { r: 34, fill: 'transparent' }, M);
      S.el('circle', { r: 15, fill: '#fab005', stroke: '#fff', 'stroke-width': 4 }, M);
      txt(M, 0, -32, 'M', { fill: '#7c4a00' });
      const plM = () => { const p = pr(tM); M.setAttribute('transform', `translate(${p.x},${p.y})`); };
      S.drag(M, svg, {
        move: (p) => {
          tM = Math.max(-360, Math.min(360, (p.x - r0.x) * ru.x + (p.y - r0.y) * ru.y));
          if (droite) { const q = geo.inter(droite[0], droite[1], r0, pr(1)); if (q) { const t = (q.x - r0.x) * ru.x + (q.y - r0.y) * ru.y; if (Math.abs(t - tM) < 16) tM = t; } }
          plM();
        },
      });
      plM();
      const trace = () => {
        tr.innerHTML = '';
        if (R.A) S.el('circle', { cx: A.x, cy: A.y, r: R.A * U, fill: 'none', stroke: '#e8590c', 'stroke-width': 3 }, tr);
        if (R.B) S.el('circle', { cx: B.x, cy: B.y, r: R.B * U, fill: 'none', stroke: '#1c7ed6', 'stroke-width': 3 }, tr);
        const X2 = R.A && R.B ? geo.circles(A, R.A * U, B, R.B * U) : [];
        X2.forEach((p) => S.el('circle', { cx: p.x, cy: p.y, r: 7, fill: '#9c36b5', stroke: '#fff', 'stroke-width': 2 }, tr));
        if (droite) {
          const v = { x: droite[1].x - droite[0].x, y: droite[1].y - droite[0].y }, l = Math.hypot(v.x, v.y), q = (k) => ({ x: droite[0].x + (v.x / l) * k, y: droite[0].y + (v.y / l) * k });
          line(tr, q(-900), q(900), { stroke: '#9c36b5', 'stroke-width': 4 });
        }
        return X2;
      };
      const info = h('b', { style: 'align-self:center;min-width:132px;text-align:center' });
      const regle = (k) => { ouv = Math.max(1, Math.min(8, ouv + k)); info.textContent = `écart : ${ouv} case${ouv > 1 ? 's' : ''}`; };
      regle(0);
      const cercle = (v) => { R[v] = ouv; droite = null; trace(); };
      const bA = h('button', { class: 'btn', onclick: () => cercle('A') }, 'Cercle en A'), bB = h('button', { class: 'btn', onclick: () => cercle('B') }, 'Cercle en B');
      const bD = h('button', {
        class: 'btn', onclick: () => {
          if (!R.A || !R.B) return Atlas.UI.toast('Trace d\'abord un cercle en A et un cercle en B.', 'bad');
          const X2 = trace();
          if (X2.length < 2) return ctx.fail('Les deux cercles ne se croisent pas : ouvre davantage le compas. Il faut <b>plus de la moitié</b> de AB.');
          droite = X2; trace();
        },
      }, 'Droite par les croisements');
      const bM = h('button', {
        class: 'btn btn-go', onclick: () => {
          if (occupe) return;
          occupe = true;
          const p = pr(tM), a = Math.hypot(p.x - A.x, p.y - A.y), b = Math.hypot(p.x - B.x, p.y - B.y);
          fx.innerHTML = '';
          [[A, a, '#e8590c'], [B, b, '#1c7ed6']].forEach(([q, l, c]) => { line(fx, p, q, { stroke: c, 'stroke-width': 5, 'stroke-dasharray': '10 8' }); txt(fx, (p.x + q.x) / 2, (p.y + q.y) / 2, Atlas.fmt(l / U, 1), { fill: c }); });
          if (Math.abs(a - b) < 5) { ctx.pi('MA = MB : le relais est sur la <b>médiatrice</b> de [AB]. Tous les points de la médiatrice sont à égale distance de A et de B.', 'good'); return gagne(2600); }
          ctx.fail(`Le relais est plus près de <b>${a < b ? 'A' : 'B'}</b>. ${droite && R.A !== R.B ? 'Tes deux cercles n\'ont pas le même rayon : garde le <b>même écart</b> en A et en B.' : droite ? 'Place M là où ta droite <b>coupe la route</b>.' : 'À l\'œil, c\'est trop difficile : construis la médiatrice avec le compas.'}`);
          plus(() => { fx.innerHTML = ''; occupe = false; }, 2800);
        },
      }, 'Poser le relais');
      host.append(boutons(h('button', { class: 'btn', onclick: () => regle(-1) }, '−'), info, h('button', { class: 'btn', onclick: () => regle(1) }, '+'), bA, bB, bD, bM));
      ctx.pi('Règle l\'écart du compas, trace tes cercles, puis fais glisser <b>M</b> sur la route.');
      ctx.setHints(['Les points à égale distance de A et de B forment une droite : la <b>médiatrice</b> de [AB].',
        `Trace deux cercles de <b>même rayon</b>, un en A et un en B. Pour qu'ils se croisent, prends au moins <b>${mini} cases</b>.`,
        'Trace la droite qui passe par les deux croisements violets, puis mets M là où elle coupe la route.']);
      demo(() => {
        R.A = R.B = 0; droite = null; trace();
        const but = Math.min(8, mini + 1), t0 = tM, t1 = (X.x - r0.x) * ru.x + (X.y - r0.y) * ru.y;
        let i = 0;
        const glisse = () => { i++; tM = t0 + ((t1 - t0) * i) / 20; plM(); if (i < 20) return plus(glisse, 45); bM.click(); };
        const pas = () => {
          if (ouv !== but) { regle(Math.sign(but - ouv)); return plus(pas, 260); }
          bA.click(); plus(() => { bB.click(); plus(() => { bD.click(); plus(glisse, 900); }, 900); }, 900);
        };
        plus(pas, 500);
      });
    });
  };

  /* ================================================================ Angles : opposés, supplémentaires, adjacents */
  const secteur = (p, o, a1, a2, r, col, op = 0.45) => {
    const P1 = pol(o, a1, r), P2 = pol(o, a2, r);
    return S.el('path', { d: `M${o.x},${o.y} L${P1.x},${P1.y} A${r},${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} 0 ${P2.x},${P2.y} Z`, fill: col, 'fill-opacity': op, stroke: col, 'stroke-width': 3 }, p);
  };
  N.croisement = function (ctx, host, { rounds = ['opp', 'supp'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, onSolved, ({ kind, num, gagne, plus, demo }) => {
      const O = { x: 400, y: 262 }, b = r.int(-25, 25);
      const tire = (lo, hi) => (ctx.easy ? r.int(Math.ceil(lo / 10), Math.floor(hi / 10)) * 10 : r.int(lo, hi));
      const x = tire(32, 78), y = kind === 'adj' ? tire(34, 75) : 0;
      let donnes = [[b, b + x, x]], rayons = [b, b + x, b + 180, b + 180 + x], q0, q1, rep, regle;
      if (kind === 'opp') { q0 = b + 180; q1 = q0 + x; rep = x; regle = 'Les deux angles sont <b>opposés par le sommet</b> : ils ont la même mesure.'; }
      else if (kind === 'supp') { q0 = b + x; q1 = b + 180; rep = 180 - x; regle = 'Ensemble, les deux angles forment un <b>angle plat</b> : leur somme fait 180°.'; }
      else { donnes.push([b + x, b + x + y, y]); rayons = [b, b + x, b + x + y]; q0 = b; q1 = b + x + y; rep = x + y; regle = 'Les deux angles bleus sont <b>adjacents</b> (côte à côte) : le grand angle est leur somme.'; }
      const RJ = kind === 'adj' ? 178 : 118;
      ctx.consigne.innerHTML = lead + num + 'Le phare doit éclairer <b>tout l\'angle jaune</b>, sans déborder. Trouve sa mesure <b>sans rapporteur</b>.';
      const svg = S.root(host, VW, VH);
      S.el('rect', { width: VW, height: VH, fill: '#1f3f66' }, svg);
      const fais = S.el('g', {}, svg), g = S.el('g', {}, svg);
      secteur(g, O, q0, q1, RJ, '#ffe066', 0.16);
      rayons.forEach((a) => line(g, O, pol(O, a, 238), { stroke: '#fff', 'stroke-width': 4 }));
      const et = (a0, a1, t, c, d) => { const p = pol(O, (a0 + a1) / 2, d); txt(g, p.x, p.y, t, { 'font-size': 28, fill: c, stroke: '#1f3f66', 'stroke-width': 6 }); };
      donnes.forEach(([a0, a1, v]) => { secteur(g, O, a0, a1, 62, '#74c0fc', 0.5); et(a0, a1, v + '°', '#a5d8ff', 96); });
      et(q0, kind === 'adj' ? q1 + (x > y ? 18 : -18) : q1, '?', '#ffe066', RJ + 27);
      S.el('circle', { cx: O.x, cy: O.y, r: 11, fill: '#e03131', stroke: '#fff', 'stroke-width': 3 }, g);
      let occupe = false;
      const ans = Atlas.UI.answer(host, {
        label: 'Angle jaune :', unit: '°',
        onSubmit: (v) => {
          if (occupe) return;
          if (v <= 0 || v >= 360) return Atlas.UI.toast('Écris une mesure entre 1 et 359.', 'bad');
          occupe = true; fais.innerHTML = '';
          secteur(fais, O, q0, q0 + v, 225, '#fff3bf', 0.75);
          if (Atlas.near(v, rep)) { ctx.pi(`${rep}°, pile ! ${regle}`, 'good'); return gagne(2200); }
          ctx.fail(`Le faisceau est <b>${v > rep ? 'trop large' : 'trop étroit'}</b>. ${regle}`);
          plus(() => { fais.innerHTML = ''; occupe = false; ans.clear(); }, 2800);
        },
      });
      ctx.pi('Regarde comment les angles sont placés les uns par rapport aux autres.');
      ctx.setHints(kind === 'opp' ? ['Deux droites qui se croisent forment 4 angles. Ceux qui se font <b>face</b> sont égaux.', 'L\'angle jaune est juste en face de l\'angle bleu : ils sont <b>opposés par le sommet</b>.', `Ils ont la même mesure : écris <b>${rep}</b>.`]
        : kind === 'supp' ? ['Les angles bleu et jaune sont côte à côte, le long d\'une ligne <b>droite</b>.', 'Une ligne droite, c\'est un angle <b>plat</b> : 180°. Bleu + jaune = 180°.', `Calcule 180 − ${x}.`]
          : ['L\'angle jaune contient les deux angles bleus.', 'Les deux angles bleus sont côte à côte : on peut les <b>additionner</b>.', `Calcule ${x} + ${y}.`]);
      demo(() => { ctx.pi(regle, 'hint'); plus(() => { ans.input.value = String(rep); plus(() => ans.row.querySelector('button').click(), 900); }, 1600); });
    });
  };

  /* ================================================================ Triangle : le troisième angle */
  N.coin = function (ctx, host, { rounds = ['deux', 'rect'], lead = '', onSolved }) {
    const r = ctx.rng;
    manches(ctx, host, rounds, onSolved, ({ kind, num, gagne, plus, demo }) => {
      const e = ctx.easy ? 10 : 1, v = (lo, hi) => r.int(Math.ceil(lo / e), Math.floor(hi / e)) * e;
      let a;
      if (kind === 'rect') { const p = v(28, 62); a = [90, p, 90 - p]; }
      else if (kind === 'iso') { const p = v(36, 70); a = [p, p, 180 - 2 * p]; }
      else { let p, q; do { p = v(35, 80); q = v(35, 80); } while (180 - p - q < 30 || 180 - p - q === 90 || p === q); a = [p, q, 180 - p - q]; }
      const noms = r.shuffle(['A', 'B', 'C']), rep = a[2];
      // vrai triangle : base de longueur 1, angles a[0] et a[1] à la base
      const bx = Math.sin(a[1] * rad) / Math.sin(a[2] * rad), rot = r.int(-12, 12) * rad;
      let T = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: bx * Math.cos(a[0] * rad), y: -bx * Math.sin(a[0] * rad) }]
        .map((p) => ({ x: p.x * Math.cos(rot) - p.y * Math.sin(rot), y: p.x * Math.sin(rot) + p.y * Math.cos(rot) }));
      const X = T.map((p) => p.x), Y = T.map((p) => p.y), w = Math.max(...X) - Math.min(...X), ht = Math.max(...Y) - Math.min(...Y), sc = Math.min(420 / w, 250 / ht);
      T = T.map((p) => ({ x: 400 - (w * sc) / 2 + (p.x - Math.min(...X)) * sc, y: 178 - (ht * sc) / 2 + (p.y - Math.min(...Y)) * sc }));
      ctx.consigne.innerHTML = lead + num + `Il faut tailler la dernière pièce : combien mesure l'angle en <b>${noms[2]}</b> ?` + (kind === 'iso' ? ` Le triangle est <b>isocèle en ${noms[2]}</b>.` : '');
      const svg = S.root(host, VW, VH);
      S.el('rect', { width: VW, height: VH, fill: '#fff7e6' }, svg);
      S.el('polygon', { points: T.map((p) => `${p.x},${p.y}`).join(' '), fill: '#f3d9a8', stroke: '#8a5a2b', 'stroke-width': 9, 'stroke-linejoin': 'round' }, svg);
      const cen = { x: (T[0].x + T[1].x + T[2].x) / 3, y: (T[0].y + T[1].y + T[2].y) / 3 }, cols = ['#e8590c', '#1c7ed6', '#2f9e44'];
      T.forEach((p, i) => {
        const d = Math.hypot(cen.x - p.x, cen.y - p.y), u = { x: (cen.x - p.x) / d, y: (cen.y - p.y) / d };
        const [q1, q2] = T.filter((_, j) => j !== i);
        let d1 = geo.dir(p, q1), d2 = geo.dir(p, q2);
        if ((((d2 - d1) % 360) + 360) % 360 > 180) [d1, d2] = [d2, d1];
        while (d2 < d1) d2 += 360;
        const montre = i === 2 ? '?' : kind === 'iso' && i === 1 ? '' : `${a[i]}°`;
        if (i < 2 && a[i] === 90) {
          const f = (q) => { const l = Math.hypot(q.x - p.x, q.y - p.y); return { x: ((q.x - p.x) / l) * 24, y: ((q.y - p.y) / l) * 24 }; }, m = f(q1), n = f(q2);
          S.el('path', { d: `M${p.x + m.x},${p.y + m.y} L${p.x + m.x + n.x},${p.y + m.y + n.y} L${p.x + n.x},${p.y + n.y}`, fill: 'none', stroke: cols[i], 'stroke-width': 4 }, svg);
        } else {
          secteur(svg, p, d1, d2, 34, cols[i], 0.6);
          if (montre) txt(svg, p.x + u.x * 66, p.y + u.y * 66, montre, { fill: cols[i], 'font-size': 26 });
        }
        txt(svg, p.x - u.x * 28, p.y - u.y * 28, noms[i], { 'font-size': 28 });
      });
      if (kind === 'iso') [[T[0], T[2]], [T[1], T[2]]].forEach(([p, q]) => {
        const m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }, l = Math.hypot(q.x - p.x, q.y - p.y), n = { x: (-(q.y - p.y) / l) * 13, y: ((q.x - p.x) / l) * 13 };
        line(svg, { x: m.x - n.x, y: m.y - n.y }, { x: m.x + n.x, y: m.y + n.y }, { stroke: '#e03131', 'stroke-width': 5 });
      });
      // les trois coins mis côte à côte
      const bas = S.el('g', {}, svg), O = { x: 400, y: 474 };
      const colle = (z) => {
        bas.innerHTML = '';
        S.el('rect', { x: 250, y: 362, width: 300, height: 134, rx: 12, fill: '#fff', stroke: '#c8a96a', 'stroke-width': 3 }, bas);
        secteur(bas, O, 0, a[0], 92, cols[0], 0.7); secteur(bas, O, a[0], a[0] + a[1], 92, cols[1], 0.7); secteur(bas, O, a[0] + a[1], a[0] + a[1] + z, 92, cols[2], 0.7);
        line(bas, { x: 270, y: O.y }, { x: 530, y: O.y }, { stroke: '#2b1d0e', 'stroke-width': 4 });
      };
      let occupe = false;
      const ans = Atlas.UI.answer(host, {
        label: `Angle en ${noms[2]} :`, unit: '°',
        onSubmit: (z) => {
          if (occupe) return;
          if (z <= 0 || z >= 180) return Atlas.UI.toast('Un angle de triangle mesure entre 0° et 180°.', 'bad');
          occupe = true; colle(z);
          if (Atlas.near(z, rep)) { ctx.pi(`Les trois coins forment un <b>angle plat</b> : ${a[0]} + ${a[1]} + ${rep} = 180.`, 'good'); return gagne(2600); }
          const iso = kind === 'iso' && z === 180 - a[0] ? `Il y a <b>deux</b> angles de ${a[0]}° (les angles à la base). ` : kind === 'iso' && z === a[0] ? `${a[0]}°, c'est l'angle à la base. Ici on cherche l'angle au sommet. ` : '';
          ctx.fail(`${iso}Mis côte à côte, les trois coins ${z > rep ? 'dépassent' : 'ne remplissent pas'} l'angle plat : ${a[0]} + ${a[1]} + ${Atlas.fmt(z)} = ${Atlas.fmt(a[0] + a[1] + z)}, pas 180.`);
          plus(() => { bas.innerHTML = ''; occupe = false; ans.clear(); }, 3400);
        },
      });
      ctx.pi('Dans un triangle, les trois angles mis côte à côte forment un <b>angle plat</b>.');
      ctx.setHints(['La somme des trois angles d\'un triangle fait toujours <b>180°</b>.',
        kind === 'rect' ? 'Le petit carré, c\'est un angle droit : <b>90°</b>.' : kind === 'iso' ? `Les angles à la base d'un triangle isocèle sont égaux : en ${noms[1]}, c'est aussi <b>${a[0]}°</b>.` : 'Additionne les deux angles connus.',
        `Calcule 180 − ${a[0]} − ${a[1]}.`]);
      demo(() => { ctx.pi(`${a[0]} + ${a[1]} = ${a[0] + a[1]}, et 180 − ${a[0] + a[1]} = <b>${rep}</b>.`, 'hint'); plus(() => { ans.input.value = String(rep); plus(() => ans.row.querySelector('button').click(), 900); }, 1700); });
    });
  };

  /* ================================================================ Arrondir : la gare la plus proche */
  N.arrondi = function (ctx, host, { rounds = ['dixieme', 'centieme'], lead = '', onSolved }) {
    const r = ctx.rng, RG = { unite: [1000, 'à l\'unité', 'une unité', 0], dixieme: [100, 'au dixième', 'un dixième', 1], centieme: [10, 'au centième', 'un centième', 2] };
    manches(ctx, host, rounds, onSolved, ({ kind, num, gagne, plus, demo }) => {
      const [pas, nomR, unR, dec] = RG[kind];
      let V;
      do { V = r.int(2000, 19999); if (kind !== 'centieme' && (ctx.easy || r.chance(0.5))) V = Math.round(V / 10) * 10; } while (V % pas === 0 || (V % pas) * 2 === pas || (kind !== 'centieme' && V % 100 === 0));
      const bas = Math.floor(V / pas) * pas, rep = (V % pas) * 2 > pas ? bas + pas : bas;
      const f = (v) => (v / 1000).toFixed(dec).replace('.', ','), nv = Atlas.fmt(V / 1000, 3);
      let lo = bas + pas * r.pick([-2, -1, 1, 2]), occupe = false;
      ctx.consigne.innerHTML = lead + num + `Arrondis <b>${nv}</b> <b>${nomR}</b> : place les deux gares autour de la pépite, puis fais-la rouler vers la plus proche.`;
      const svg = S.root(host, VW, 330);
      S.el('rect', { width: VW, height: 330, fill: '#4a3a2c' }, svg);
      const X0 = 130, X1 = 670, Y = 205, g = S.el('g', {}, svg), pep = S.el('g', { style: 'transition:transform 1s' }, svg);
      S.el('circle', { r: 19, fill: '#ffd43b', stroke: '#fff', 'stroke-width': 4 }, pep);
      txt(pep, 0, -40, nv, { 'font-size': 30, fill: '#ffd43b', stroke: '#4a3a2c', 'stroke-width': 6 });
      const px = (v) => X0 + ((v - lo) / pas) * (X1 - X0), dedans = () => V > lo && V < lo + pas;
      const ou = () => { pep.style.transform = dedans() ? `translate(${px(V)}px,${Y - 24}px)` : `translate(${V < lo ? 70 : 730}px,90px)`; };
      const dessine = () => {
        g.innerHTML = '';
        line(g, { x: X0, y: Y }, { x: X1, y: Y }, { stroke: '#dee2e6', 'stroke-width': 8 });
        for (let i = 0; i <= 10; i++) { const x = X0 + (i * (X1 - X0)) / 10, l = i % 10 === 0 ? 26 : i === 5 ? 18 : 11; line(g, { x, y: Y - l }, { x, y: Y + l }, { stroke: i === 5 ? '#ff922b' : '#fff', 'stroke-width': i % 10 ? 3 : 6 }); }
        txt(g, 400, Y + 36, 'milieu', { 'font-size': 17, fill: '#ff922b', stroke: 'none' });
        [[X0, lo], [X1, lo + pas]].forEach(([x, v]) => txt(g, x, Y + 58, f(v), { 'font-size': 32, fill: '#fff', stroke: 'none' }));
        ou();
      };
      dessine();
      const bouge = (k) => { if (occupe || lo + k * pas < 0) return; lo += k * pas; dessine(); };
      const roule = (cote) => {
        if (occupe) return;
        if (!dedans()) return ctx.fail(`${nv} n'est pas entre ${f(lo)} et ${f(lo + pas)}. Avance ou recule d'${unR} à la fois jusqu'à l'encadrer.`);
        occupe = true;
        const c = cote ? lo + pas : lo;
        pep.style.transform = `translate(${px(c)}px,${Y - 24}px)`;
        if (c === rep) { ctx.pi(`${nv} est plus près de <b>${f(rep)}</b> : c'est son arrondi ${nomR}.`, 'good'); return gagne(2400); }
        ctx.fail(`${nv} a dû passer par le <b>milieu</b> : l'autre gare était plus proche.`);
        plus(() => { occupe = false; ou(); }, 2400);
      };
      host.append(boutons(h('button', { class: 'btn', onclick: () => bouge(-1) }, `◀ Reculer d'${unR}`), h('button', { class: 'btn', onclick: () => bouge(1) }, `Avancer d'${unR} ▶`)),
        boutons(h('button', { class: 'btn btn-go', onclick: () => roule(0) }, '⬅ Rouler à gauche'), h('button', { class: 'btn btn-go', onclick: () => roule(1) }, 'Rouler à droite ➡')));
      ctx.pi('La pépite se pose sur les rails quand les deux gares l\'encadrent.');
      ctx.setHints([`Arrondir ${nomR}, c'est trouver le nombre ${dec ? `à ${dec} chiffre${dec > 1 ? 's' : ''} après la virgule` : 'entier'} qui est <b>le plus proche</b>.`,
        `${nv} est entre <b>${f(bas)}</b> et <b>${f(bas + pas)}</b> : place les deux gares là.`,
        `Compare avec le milieu : ${nv} est ${rep === bas ? 'avant' : 'après'}. Fais rouler vers <b>${f(rep)}</b>.`]);
      demo(() => { const va = () => { if (lo !== bas) { bouge(Math.sign(bas - lo)); return plus(va, 650); } plus(() => roule(rep === bas ? 0 : 1), 1300); }; plus(va, 500); });
    });
  };
})();

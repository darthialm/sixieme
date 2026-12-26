/* =========================================================
   Région 8 — LE RELAIS DES MESSAGERS · chapitre 8 « Division, durées »
   Attendus : division euclidienne (diviseur < 100), division décimale par un entier < 10,
   calculs d'horaires, conversions de durées (1 h = 60 min ; 2,5 h = 2 h 30 min).
   Énigmes :
     traineaux  157 colis, 12 par traîneau : l'élève règle le nombre de traîneaux pleins ET le nombre de colis restants ;
                le monde charge les traîneaux et montre ce qui reste sur le quai.
     depart     l'arrivée est fixée, le trajet dure un certain temps : l'élève règle l'heure de départ sur une horloge à
                aiguilles ; le messager part, l'horloge tourne, il arrive en avance, pile ou en retard.
     corde      une corde à partager entre n chevaux : l'élève règle la longueur d'un morceau ; les n morceaux sont posés
                bout à bout, à l'échelle, le long de la corde.
   Gardien : la Tempête de neige (division euclidienne plus dure, puis 3 départs à caler sur un pont à sens unique).
   Calculs faits en entiers (minutes, centièmes), affichés avec Atlas.fmt.
   ========================================================= */
(function () {
  'use strict';
  const { h, svg: S } = Atlas;
  const VW = 800;

  /* ---------- Outils communs ---------- */
  const txt = (p, x, y, t, o = {}) => S.el('text', Object.assign({ x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 24, 'font-weight': 800, fill: '#2b1d0e', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', text: t }, o), p);
  const line = (p, a, b, o) => S.el('line', Object.assign({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, 'stroke-linecap': 'round' }, o), p);
  const pad = (n) => String(n).padStart(2, '0');
  const hm = (t) => { const m = ((Math.round(t) % 1440) + 1440) % 1440; return `${Math.floor(m / 60)} h ${pad(m % 60)}`; };
  const duree = (m) => (m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${pad(m % 60)} min` : `${m / 60} h`);
  const plur = (k, a, b) => (k > 1 ? b : a);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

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

  /* Réglage par boutons : − … [valeur] … + (pas = liste de pas). */
  function reglage(label, { min, max, val, pas, etiq = String, fmt = String, onChange }) {
    let v = val;
    const out = h('b', { style: 'align-self:center;min-width:112px;text-align:center;font-size:22px' });
    const set = (x) => { v = Math.max(min, Math.min(max, x)); out.textContent = fmt(v); if (onChange) onChange(v); };
    const mk = (d) => h('button', { class: 'btn', style: 'min-width:48px;padding:6px 9px', onclick: () => set(v + d) }, (d < 0 ? '−' : '+') + etiq(Math.abs(d)));
    const gr = pas.slice().sort((a, b) => b - a), pe = pas.slice().sort((a, b) => a - b);
    const lab = typeof label === 'string' ? h('span', { style: 'align-self:center;font-weight:800' }, label) : label;
    const el = h('div', { class: 'puz-tools' }, lab, gr.map((d) => mk(-d)), out, pe.map(mk));
    set(val);
    return { el, get: () => v, set };
  }
  /* Fait avancer un réglage vers une cible, un pas à la fois (démonstrations). */
  function vise(st, cible, plus, fin, grands = [], ms = 110) {
    const pas = () => {
      const v = st.get(), dv = cible - v;
      if (dv === 0) return plus(fin, 450);
      const p = grands.find((g) => Math.abs(dv) >= g) || 1;
      st.set(v + Math.sign(dv) * p);
      plus(pas, ms);
    };
    pas();
  }

  /* ================================================================ 1. Les traîneaux : division euclidienne */
  const MOTS_COLIS = { item: 'colis', items: 'colis', cont: 'traîneau', conts: 'traîneaux', lieu: 'quai', sur: 'sur le quai', go: 'Charger' };
  const MOTS_COURRIER = { item: 'lettre', items: 'lettres', cont: 'sac', conts: 'sacs', lieu: 'table de tri', sur: 'sur la table de tri', go: 'Remplir' };

  function buildTraineaux(ctx, host, { rounds = ['a', 'b'], hard = false, mots = MOTS_COLIS, prefix = '', onSolved }) {
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const r = ctx.rng, M = mots, easy = ctx.easy;
      let d, q;
      if (hard) { d = easy ? r.int(22, 34) : r.int(26, 48); q = easy ? r.int(5, 9) : r.int(6, 11); }
      else if (easy) { d = r.int(6, 12); q = r.int(3, 9); }
      else if (kind === 'b') { d = r.int(13, 25); q = r.int(5, 12); }
      else { d = r.int(6, 15); q = r.int(4, 12); }
      const rest = hard ? r.int(2, d - 2) : r.int(1, d - 1), T = d * q + rest;
      const itemN = (k) => plur(k, M.item, M.items), contN = (k) => plur(k, M.cont, M.conts);

      ctx.consigne.innerHTML = `${prefix}${num}Il y a <b>${T} ${M.items}</b> ${M.sur}. Un ${M.cont} en prend <b>${d}</b>. Règle le nombre de ${M.conts} <b>pleins</b> et le nombre de ${M.items} qui <b>restent</b>.`;
      const svg = S.root(host, VW, 400);
      S.el('rect', { width: VW, height: 400, fill: '#eaf3f9' }, svg);
      S.el('rect', { x: 8, y: 8, width: 256, height: 384, rx: 12, fill: '#d9c3a0', stroke: '#8b6b3d', 'stroke-width': 3 }, svg);
      const gQ = S.el('g', {}, svg), gS = S.el('g', {}, svg);
      const sp = T > 400 ? 9 : 11, cols = 20;
      const dots = (g, n, x0, y0, c, s, fill, stroke, dash) => {
        for (let i = 0; i < n; i++) S.el('rect', { x: x0 + (i % c) * s, y: y0 + Math.floor(i / c) * s, width: s - 3, height: s - 3, rx: 1.5, fill, stroke, 'stroke-width': 1.2, 'stroke-dasharray': dash }, g);
      };
      const quai = (L, mode) => {
        gQ.innerHTML = '';
        txt(gQ, 136, 26, `${cap(M.lieu)} : ${L} ${itemN(L)}`, { 'font-size': 20 });
        for (let i = 0; i < L; i++) {
          const rouge = mode === 'trop' && i < d, vert = mode === 'ok';
          S.el('rect', { x: 24 + (i % cols) * sp, y: 44 + Math.floor(i / cols) * sp, width: sp - 3, height: sp - 3, rx: 1.5, fill: rouge ? '#ff8787' : vert ? '#8ce99a' : '#e8a33d', stroke: rouge ? '#c92a2a' : vert ? '#2b8a3e' : '#7a4a14', 'stroke-width': 1.2 }, gQ);
        }
        if (mode === 'trop') txt(gQ, 136, 372, `Ces ${d} ${M.items} remplissent un ${M.cont} de plus !`, { 'font-size': 14, fill: '#c92a2a' });
      };
      const cardDots = Math.ceil(Math.sqrt(d)), cs = Math.min(9, 46 / cardDots);
      const traineau = (i, charge) => {
        const x = 278 + (i % 8) * 64, y = 14 + Math.floor(i / 8) * 76;
        const g = S.el('g', {}, gS);
        S.el('rect', { x, y, width: 58, height: 56, rx: 6, fill: '#8b5e34', stroke: '#4a2f14', 'stroke-width': 3 }, g);
        S.el('rect', { x: x + 3, y: y + 3, width: 52, height: 50, rx: 4, fill: '#f3e3c3' }, g);
        const ox = x + (58 - cardDots * cs) / 2 + 1, oy = y + 5;
        for (let k = 0; k < d; k++) {
          const ok = k < charge;
          S.el('rect', { x: ox + (k % cardDots) * cs, y: oy + Math.floor(k / cardDots) * cs, width: cs - 2, height: cs - 2, rx: 1, fill: ok ? '#e8a33d' : 'none', stroke: ok ? '#7a4a14' : '#e03131', 'stroke-width': ok ? 1 : 1.3, 'stroke-dasharray': ok ? null : '2 1.5' }, g);
        }
        if (M.cont === 'traîneau') S.el('path', { d: `M${x - 2},${y + 64} L${x + 56},${y + 64} Q${x + 66},${y + 64} ${x + 62},${y + 54}`, fill: 'none', stroke: '#4a3a2c', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
        else S.el('path', { d: `M${x + 4},${y + 56} Q${x + 29},${y + 66} ${x + 54},${y + 56}`, fill: 'none', stroke: '#8b5e34', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
        return g;
      };
      quai(T);
      const stN = reglage(`${cap(M.conts)} pleins`, { min: 0, max: 30, val: 0, pas: [1, 5] });
      const stR = reglage(`${cap(M.items)} qui restent`, { min: 0, max: hard ? 60 : 40, val: 0, pas: [1, 5, 10] });
      let occupe = false;
      const go = h('button', {
        class: 'btn btn-go', onclick: () => {
          if (occupe) return;
          occupe = true;
          const n = stN.get(), rs = stR.get(), L = T - n * d, depasse = n * d > T;
          gS.innerHTML = '';
          let i = 0;
          const fin = () => {
            const win = n === q && rs === rest;
            quai(depasse ? 0 : L, win ? 'ok' : L >= d ? 'trop' : null);
            const calc = `${n} × ${d} = ${n * d}`;
            if (win) { ctx.pi(`${d} × ${q} = ${d * q}, et ${T} − ${d * q} = ${rest}. On écrit <b>${T} = ${d} × ${q} + ${rest}</b>, avec ${rest} &lt; ${d}.`, 'good'); return gagne(3000); }
            let msg;
            if (depasse) msg = `${calc}, c'est plus que ${T}. Il n'y a pas assez de ${M.items} pour remplir ${n} ${M.conts} : les cases rouges restent vides. Mets moins de ${M.conts}.`;
            else if (L >= d && rs === L) msg = `Tu dis qu'il reste ${L} ${itemN(L)}, mais ${L} est plus grand que ${d}. On peut encore remplir <b>au moins un</b> ${contN(1)}. Le reste doit être <b>plus petit</b> que ${d}.`;
            else if (L >= d) msg = `${calc}. Il reste ${L} ${itemN(L)} ${M.sur}, pas ${rs}. Et ${L} est plus grand que ${d} : on peut encore remplir <b>au moins un</b> ${contN(1)}.`;
            else msg = `${calc}, et ${T} − ${n * d} = ${L}. Il reste <b>${L}</b> ${itemN(L)}, pas ${rs}.`;
            ctx.fail(msg);
            plus(() => { gS.innerHTML = ''; quai(T); occupe = false; }, 3600);
          };
          const pose = () => {
            if (i >= n) return fin();
            traineau(i, Math.max(0, Math.min(d, T - i * d)));
            i++;
            plus(pose, n > 12 ? 80 : 190);
          };
          pose();
        },
      }, `${M.go} ▶`);
      host.append(stN.el, stR.el, h('div', { class: 'puz-tools' }, go));
      ctx.pi(`Règle les deux nombres, puis touche « ${M.go} ». Chaque ${M.cont} doit être <b>plein</b>.`);
      ctx.setHints([
        `Un ${M.cont} prend ${d} ${M.items}. Cherche combien de fois ${d} « rentre » dans ${T}.`,
        `Essaie des multiples de ${d} : ${d} × ${q - 1} = ${d * (q - 1)}, puis ${d} × ${q} = ${d * q}, puis ${d} × ${q + 1} = ${d * (q + 1)}. Lequel est le plus grand sans dépasser ${T} ?`,
        `${d} × ${q} = ${d * q}. Pour le reste : ${T} − ${d * q} = ${rest}. Et ${rest} est plus petit que ${d} : c'est bon.`,
      ]);
      demo(() => {
        ctx.pi(`${d} × ${q} = ${d * q}, et ${T} − ${d * q} = ${rest}.`, 'hint');
        vise(stN, q, plus, () => vise(stR, rest, plus, () => go.click(), [10, 5], 80), [5], 100);
      });
    });
  }

  /* ================================================================ 2. L'heure du départ : durées */
  function buildDepart(ctx, host, { rounds = ['min', 'dec'], prefix = '', onSolved }) {
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const r = ctx.rng, easy = ctx.easy, VH = 470;
      const hh = r.int(1, 3);
      let mm, frac = 0, decTxt = '';
      if (kind === 'min') mm = easy ? r.pick([15, 30, 45]) : r.pick([10, 15, 20, 25, 35, 40, 45, 50, 55]);
      else { frac = easy ? 0.5 : r.pick([0.25, 0.5, 0.75]); mm = Math.round(frac * 60); decTxt = String(frac).split('.')[1]; }
      const D = hh * 60 + mm;
      const choix = [];
      for (let x = 0; x < 60; x += 5) if (easy || x < mm) choix.push(x);
      const am = r.pick(choix.filter((x) => x > 0).length ? choix.filter((x) => x > 0) : choix);
      const A = r.int(10, 17) * 60 + am, bon = A - D;
      const dTxt = kind === 'min' ? `${hh} h ${pad(mm)} min` : `${Atlas.fmt(hh + frac)} h`;
      let t = 7 * 60 + (bon === 7 * 60 ? 30 : 0);

      ctx.consigne.innerHTML = `${prefix}${num}Le messager doit arriver à <b>${hm(A)}</b>. Le trajet dure <b>${dTxt}</b>. Règle l'<b>heure de départ</b> sur l'horloge.`;
      const svg = S.root(host, 800, VH);
      S.el('rect', { width: 800, height: VH, fill: '#eaf3f9' }, svg);
      const CX = 205, CY = 205, R = 180, rad = Math.PI / 180;
      const P = (rr, ang) => ({ x: CX + rr * Math.sin(ang * rad), y: CY - rr * Math.cos(ang * rad) });
      S.el('circle', { cx: CX, cy: CY, r: R, fill: '#fffdf5', stroke: '#6b4f2a', 'stroke-width': 9 }, svg);
      for (let k = 0; k < 60; k++) line(svg, P(R - (k % 5 ? 14 : 26), k * 6), P(R - 6, k * 6), { stroke: '#6b4f2a', 'stroke-width': k % 5 ? 2 : 5 });
      for (let n = 1; n <= 12; n++) { const p = P(R - 52, n * 30); txt(svg, p.x, p.y, String(n), { 'font-size': 30, stroke: 'none' }); }
      const gH = S.el('g', {}, svg), gM = S.el('g', {}, svg);
      line(gH, { x: CX, y: CY + 14 }, { x: CX, y: CY - 98 }, { stroke: '#2b1d0e', 'stroke-width': 12 });
      line(gM, { x: CX, y: CY + 18 }, { x: CX, y: CY - 138 }, { stroke: '#e8590c', 'stroke-width': 7 });
      S.el('circle', { cx: CX, cy: CY - 138, r: 14, fill: '#e8590c', stroke: '#fff', 'stroke-width': 4 }, gM);
      S.el('circle', { cx: CX, cy: CY, r: 10, fill: '#2b1d0e' }, svg);
      const hit = S.el('circle', { cx: CX, cy: CY, r: R, fill: 'transparent' }, svg);
      S.el('rect', { x: 55, y: 400, width: 300, height: 58, rx: 12, fill: '#2b1d0e' }, svg);
      const digital = txt(svg, 205, 430, '', { 'font-size': 38, fill: '#ffe066', stroke: 'none', 'font-family': 'monospace' });
      const setClock = (tt) => {
        gH.setAttribute('transform', `rotate(${((tt % 720) / 720) * 360} ${CX} ${CY})`);
        gM.setAttribute('transform', `rotate(${(tt % 60) * 6} ${CX} ${CY})`);
        digital.textContent = hm(Math.floor(tt + 1e-6));
      };
      // panneau de droite
      const carte = (y, titre, grand, col) => {
        S.el('rect', { x: 430, y, width: 350, height: 82, rx: 12, fill: '#fff', stroke: col, 'stroke-width': 4 }, svg);
        txt(svg, 605, y + 20, titre, { 'font-size': 18, stroke: 'none', fill: '#495057' });
        txt(svg, 605, y + 56, grand, { 'font-size': 36, fill: col, stroke: 'none' });
      };
      carte(16, 'Arrivée voulue', hm(A), '#2f9e44');
      carte(108, 'Durée du trajet', dTxt, '#1c7ed6');
      const XR = 470, XV = 750, YR = 262;
      line(svg, { x: XR, y: YR }, { x: XV, y: YR }, { stroke: '#b9a58c', 'stroke-width': 16 });
      line(svg, { x: XR, y: YR }, { x: XV, y: YR }, { stroke: '#fff', 'stroke-width': 3, 'stroke-dasharray': '12 10' });
      txt(svg, XR, YR + 36, 'Relais', { 'font-size': 18, stroke: 'none' });
      txt(svg, XV, YR + 36, 'Village', { 'font-size': 18, stroke: 'none' });
      txt(svg, XR, YR - 8, '🏠', { 'font-size': 32, stroke: 'none', 'dominant-baseline': 'auto' });
      txt(svg, XV, YR - 8, '🏘️', { 'font-size': 32, stroke: 'none', 'dominant-baseline': 'auto' });
      const mes = S.el('g', {}, svg);
      S.el('rect', { x: -16, y: -12, width: 32, height: 16, rx: 5, fill: '#8b5e34', stroke: '#4a2f14', 'stroke-width': 2 }, mes);
      S.el('circle', { cx: 0, cy: -22, r: 8, fill: '#ffd8a8', stroke: '#6b4f2a', 'stroke-width': 2 }, mes);
      S.el('rect', { x: -9, y: -18, width: 18, height: 8, rx: 3, fill: '#c92a2a' }, mes);
      const placeMes = (f) => mes.setAttribute('transform', `translate(${XR + (XV - XR) * f},${YR - 12})`);
      placeMes(0);
      const bilan = txt(svg, 605, 345, '', { 'font-size': 22, stroke: 'none' });
      const bilan2 = txt(svg, 605, 385, '', { 'font-size': 26, stroke: 'none' });

      let occupe = false;
      const setT = (x) => { t = Math.max(0, Math.min(1439, x)); setClock(t); };
      const deplace = (p) => {
        if (occupe) return;
        const a = (Math.atan2(p.x - CX, -(p.y - CY)) / rad + 360) % 360, m = (Math.round(a / 30) * 5) % 60, cm = t % 60;
        let hr = Math.floor(t / 60);
        if (cm >= 45 && m <= 15) hr++; else if (cm <= 15 && m >= 45) hr--;
        setT(Math.max(0, Math.min(23, hr)) * 60 + m);
      };
      S.drag(hit, svg, { start: deplace, move: deplace });
      setClock(t);

      const go = h('button', {
        class: 'btn btn-go', onclick: () => {
          if (occupe) return;
          occupe = true;
          const t0 = t, t1 = t0 + D, N = 64;
          bilan.textContent = ''; bilan2.textContent = '';
          let i = 0;
          const fin = () => {
            const diff = t1 - A;
            setClock(t1); placeMes(1);
            bilan.textContent = `Arrivée : ${hm(t1)}`;
            if (diff === 0) { bilan2.textContent = 'Pile à l\'heure !'; bilan2.setAttribute('fill', '#2f9e44'); ctx.pi(`${hm(A)} − ${dTxt} = <b>${hm(bon)}</b>. Le messager arrive pile à l'heure !`, 'good'); return gagne(3000); }
            bilan2.textContent = diff > 0 ? `${duree(diff)} de retard` : `${duree(-diff)} d'avance`;
            bilan2.setAttribute('fill', '#e03131');
            let extra = diff > 0 ? 'Il faut partir plus tôt.' : 'Il faut partir plus tard.';
            if (t0 > A) extra = 'Il part après l\'heure d\'arrivée ! On cherche le départ : on <b>recule</b> dans le temps.';
            if (kind === 'min') {
              const fx = Math.floor(A / 60) * 100 + (A % 60) - (hh * 100 + mm), hx = Math.floor(fx / 100), mx = fx % 100;
              if (mx >= 60 && t0 === hx * 60 + mx && t0 !== bon) extra = `Tu as écrit ${hx} h ${mx} min en comptant 1 h = 100 min. Mais ${mx} min, c'est plus d'une heure : <b>1 h = 60 min</b>.`;
            } else {
              const mauvais = A - (hh * 60 + Number(decTxt));
              if (t0 === mauvais) extra = `${Atlas.fmt(frac)} h, ce n'est pas ${decTxt} min. ${Atlas.fmt(frac)} h, c'est ${mm} min (1 h = 60 min). Donc ${dTxt} = ${hh} h ${pad(mm)} min.`;
            }
            ctx.fail(`Il part à ${hm(t0)} et arrive à ${hm(t1)} : ${duree(Math.abs(diff))} ${diff > 0 ? 'de retard' : 'd\'avance'}. ${extra}`);
            plus(() => { setClock(t0); placeMes(0); bilan.textContent = ''; bilan2.textContent = ''; occupe = false; }, 3800);
          };
          const pas = () => {
            if (i > N) return fin();
            setClock(t0 + (D * i) / N); placeMes(i / N);
            i++;
            plus(pas, 40);
          };
          pas();
        },
      }, 'Le messager part ▶');
      const bt = (lab, d) => h('button', { class: 'btn', style: 'min-width:80px', onclick: () => { if (!occupe) setT(t + d); } }, lab);
      host.append(h('div', { class: 'puz-tools' }, bt('− 1 h', -60), bt('− 5 min', -5), bt('+ 5 min', 5), bt('+ 1 h', 60), go));
      ctx.pi('Fais glisser la grande aiguille orange, ou touche les boutons. Le départ, c\'est <b>avant</b> l\'arrivée.');

      const reculer = (base, m) => {
        const k = base % 60;
        return k >= m ? `${hm(base)} − ${m} min = ${hm(base - m)}`
          : `${hm(base)} : on recule de ${k} min jusqu'à ${hm(base - k)}, puis encore de ${m - k} min. On arrive à ${hm(base - m)}`;
      };
      ctx.setHints([
        `On cherche le départ : il faut <b>reculer</b> de ${dTxt} depuis ${hm(A)}.`,
        kind === 'min' ? `D'abord les heures : ${hm(A)} − ${hh} h = ${hm(A - hh * 60)}. Ensuite il reste ${mm} min à reculer. 1 h = 60 min.`
          : `${Atlas.fmt(frac)} h, c'est ${mm} min. Donc ${dTxt} = ${hh} h ${pad(mm)} min. Reviens en arrière : d'abord ${hh} h.`,
        `${hm(A)} − ${hh} h = ${hm(A - hh * 60)}. Puis ${reculer(A - hh * 60, mm)}.`,
      ]);
      demo(() => {
        ctx.pi(`${hm(A)} − ${dTxt} = ${hm(bon)}.`, 'hint');
        const st = { get: () => t, set: (x) => setT(x) };
        vise(st, bon, plus, () => go.click(), [60, 5], 160);
      });
    });
  }

  /* ================================================================ 3. La corde : division décimale */
  /* Dessin commun (énigme et leçon) : la corde, les morceaux posés bout à bout à l'échelle, les chevaux. */
  function cordeUI(host, { n, T, start, onGo }) {
    const sc = 720 / (T / 100), X0 = 40;
    const svg = S.root(host, VW, 320);
    S.el('rect', { width: VW, height: 320, fill: '#eaf3f9' }, svg);
    txt(svg, 400, 22, `Corde : ${Atlas.fmt(T / 100)} m — pour ${n} chevaux`, { 'font-size': 22 });
    S.el('rect', { x: X0, y: 40, width: 720, height: 24, rx: 6, fill: '#c8a165', stroke: '#6b4f2a', 'stroke-width': 3 }, svg);
    for (let m = 1; m < T / 100; m++) line(svg, { x: X0 + m * sc, y: 64 }, { x: X0 + m * sc, y: 72 }, { stroke: '#6b4f2a', 'stroke-width': 2 });
    txt(svg, X0, 84, '0', { 'font-size': 16, stroke: 'none' });
    txt(svg, X0 + 720, 84, `${Atlas.fmt(T / 100)} m`, { 'font-size': 16, stroke: 'none' });
    const gP = S.el('g', {}, svg), gH = S.el('g', {}, svg), gE = S.el('g', {}, svg);
    const horses = [];
    for (let i = 0; i < n; i++) {
      const cx = X0 + ((i + 0.5) * 720) / n;
      txt(svg, cx, 200, '🐴', { 'font-size': 44, stroke: 'none' });
      txt(svg, cx, 238, String(i + 1), { 'font-size': 18, stroke: 'none' });
      horses.push(txt(svg, cx, 268, '', { 'font-size': 20, stroke: 'none' }));
    }
    const pose = (p) => {
      gP.innerHTML = ''; gE.innerHTML = '';
      horses.forEach((e) => { e.textContent = ''; });
      if (!p) return;
      const w = (p / 100) * sc, cols = ['#4dabf7', '#69db7c'];
      for (let i = 0; i < n; i++) {
        const x = X0 + i * w, ok = (i + 1) * p <= T;
        if (x >= 796) break;
        S.el('rect', { x, y: 110, width: Math.min(w, 800 - x), height: 34, fill: ok ? cols[i % 2] : '#fa5252', stroke: '#fff', 'stroke-width': 2 }, gP);
        if (w >= 22) txt(gP, x + w / 2, 127, String(i + 1), { 'font-size': 18, stroke: 'none', fill: '#fff' });
        horses[i].textContent = ok ? '✓' : '✗';
        horses[i].setAttribute('fill', ok ? '#2f9e44' : '#e03131');
      }
      if (n * p < T) {
        const x = X0 + (n * p / 100) * sc;
        S.el('rect', { x, y: 110, width: X0 + 720 - x, height: 34, fill: '#ffd8a8', stroke: '#e8590c', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, gE);
        txt(gE, x + (X0 + 720 - x) / 2, 160, `reste ${Atlas.fmt((T - n * p) / 100)} m`, { 'font-size': 16, stroke: 'none', fill: '#e8590c' });
      }
      line(gE, { x: X0 + 720, y: 40 }, { x: X0 + 720, y: 150 }, { stroke: '#e03131', 'stroke-width': 3, 'stroke-dasharray': '6 5' });
    };
    const st = reglage('Un morceau', { min: 1, max: T, val: start, pas: [1, 10, 100], etiq: (d) => Atlas.fmt(d / 100, 2), fmt: (v) => `${Atlas.fmt(v / 100, 2)} m` });
    const go = h('button', { class: 'btn btn-go', onclick: () => { const p = st.get(); pose(p); onGo(p); } }, 'Couper ✂ ▶');
    host.append(st.el, h('div', { class: 'puz-tools' }, go));
    return { st, go, pose };
  }

  function buildCorde(ctx, host, { rounds = ['un', 'deux'], prefix = '', onSolved }) {
    manches(ctx, host, rounds, onSolved, ({ kind, num, plus, gagne, demo }) => {
      const r = ctx.rng, easy = ctx.easy;
      let n, P;
      if (kind === 'un') {
        n = r.pick(easy ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 7, 8, 9]);
        do { P = r.int(5, 40) * 10; } while (P % 100 === 0);
      } else {
        n = r.pick(easy ? [2, 4] : [2, 3, 4, 5, 6, 8, 9]);
        do { P = r.int(110, 450); } while (P % 10 === 0 || (easy && P % 25 !== 0));
      }
      const T = n * P, F = (c) => Atlas.fmt(c / 100, 2);
      ctx.consigne.innerHTML = `${prefix}${num}Il faut partager <b>${F(T)} m</b> de corde entre <b>${n} chevaux</b>, en morceaux <b>égaux</b>, sans rien perdre. Règle la longueur d'un morceau.`;
      let occupe = false, start = 100;
      if (start === P) start = 50;
      const ui = cordeUI(host, {
        n, T, start,
        onGo: (p) => {
          if (occupe) return;
          occupe = true;
          if (p === P) { ctx.pi(`${F(T)} : ${n} = <b>${F(P)}</b>. Et ${n} × ${F(P)} = ${F(T)} : toute la corde est utilisée !`, 'good'); return gagne(3000); }
          const tot = n * p;
          let extra = '';
          if (p * 10 === P) extra = ' Ton morceau est <b>10 fois trop court</b> : regarde la place de la virgule.';
          else if (p === P * 10) extra = ' Ton morceau est <b>10 fois trop long</b> : regarde la place de la virgule.';
          else if (p % 100 === 0 && p === Math.floor(P / 100) * 100) extra = ' Tu t\'es arrêté aux mètres entiers : <b>continue la division après la virgule</b>.';
          const msg = tot > T
            ? `${n} × ${F(p)} = ${F(tot)} m, c'est plus que ${F(T)} m. Il manque de la corde pour ${n - Math.floor(T / p)} ${plur(n - Math.floor(T / p), 'cheval', 'chevaux')} : tes morceaux sont trop longs.`
            : `${n} × ${F(p)} = ${F(tot)} m. Il reste ${F(T - tot)} m de corde : tes morceaux sont trop courts.`;
          ctx.fail(msg + extra);
          plus(() => { ui.pose(0); occupe = false; }, 3800);
        },
      });
      ctx.pi('Touche les boutons pour choisir la longueur, puis « Couper ». Les morceaux se posent <b>bout à bout</b> sous la corde.');
      ctx.setHints([
        `Pour partager ${F(T)} m en ${n} morceaux égaux, on <b>divise</b> : ${F(T)} ÷ ${n}.`,
        `Un morceau mesure entre <b>${Atlas.fmt(Math.floor(P / 100))} m</b> et <b>${Atlas.fmt(Math.floor(P / 100) + 1)} m</b>. Continue la division après la virgule.`,
        `Il mesure entre ${F(Math.floor(P / 10) * 10)} m et ${F(Math.floor(P / 10) * 10 + 10)} m. Vérifie avec une multiplication : ${n} × (ton morceau) doit faire ${F(T)}.`,
      ]);
      demo(() => {
        ctx.pi(`${F(T)} ÷ ${n} = ${F(P)}.`, 'hint');
        vise(ui.st, P, plus, () => ui.go.click(), [100, 10], 130);
      });
    });
  }

  /* ================================================================ Gardien, étape 2 : trois départs sur un pont */
  function buildPont(ctx, host, { prefix = '', onSolved }) {
    manches(ctx, host, ['pont'], onSolved, ({ num, plus, gagne, demo }) => {
      const r = ctx.rng, easy = ctx.easy, open = 8 * 60;
      const c = r.pick(easy ? [15, 20] : [15, 20, 25]);
      let a, tries = 0, ok = false;
      do {
        a = [r.int(9, 30) * 5, r.int(9, 30) * 5, r.int(9, 30) * 5];
        const s = a.slice().sort((x, y) => x - y);
        ok = s[0] < s[1] && s[1] < s[2] && (s[1] - s[0] < c || s[2] - s[1] < c);
        tries++;
      } while (!ok && tries < 300);
      const forme = a.map((v) => (v % 15 === 0 ? r.int(0, 2) : r.int(0, 1)));
      const dTxt = (v, f) => (f === 2 ? `${Atlas.fmt(v / 60)} h` : f === 1 ? `${v} min` : duree(v));
      const ordre = [0, 1, 2].sort((i, j) => a[i] - a[j]);
      const sol = [0, 0, 0];
      let libre = 0;
      ordre.forEach((i) => { const st = Math.max(open + a[i], libre); libre = st + c; sol[i] = st - a[i]; });
      const deadline = libre + (easy ? 30 : 15);
      const COL = ['#e03131', '#1c7ed6', '#2f9e44'], NOM = ['rouge', 'bleu', 'vert'];
      const nm = (i) => `<b style="color:${COL[i]}">${NOM[i]}</b>`;
      const dep = [open, open, open];

      ctx.consigne.innerHTML = `${prefix}${num}Trois traîneaux doivent passer le pont <b>un par un</b>. Une traversée dure <b>${c} min</b>. Tous doivent avoir fini avant la tempête, à <b>${hm(deadline)}</b>. Pas de départ avant ${hm(open)}. Règle les 3 départs.`;
      const svg = S.root(host, VW, 250);
      S.el('rect', { width: VW, height: 250, fill: '#eaf3f9' }, svg);
      const XR = 60, XB0 = 350, XB1 = 470, XV = 740, YR = 140;
      S.el('rect', { x: XB0 - 10, y: 60, width: XB1 - XB0 + 20, height: 160, fill: '#74c0fc' }, svg);
      S.el('rect', { x: 20, y: YR - 20, width: 760, height: 40, rx: 6, fill: '#b9a58c' }, svg);
      S.el('rect', { x: XB0, y: YR - 26, width: XB1 - XB0, height: 52, fill: '#8b5e34', stroke: '#4a2f14', 'stroke-width': 3 }, svg);
      for (let k = 1; k < 8; k++) line(svg, { x: XB0 + (k * (XB1 - XB0)) / 8, y: YR - 26 }, { x: XB0 + (k * (XB1 - XB0)) / 8, y: YR + 26 }, { stroke: '#4a2f14', 'stroke-width': 2 });
      txt(svg, (XB0 + XB1) / 2, 78, 'Pont : un seul traîneau', { 'font-size': 15, stroke: '#74c0fc' });
      txt(svg, XR, 62, '🏠', { 'font-size': 32, stroke: 'none' });
      txt(svg, XR, 94, 'Relais', { 'font-size': 16, stroke: 'none' });
      txt(svg, XV, 62, '🏘️', { 'font-size': 32, stroke: 'none' });
      txt(svg, XV, 94, 'Village', { 'font-size': 16, stroke: 'none' });
      const horloge = txt(svg, 400, 24, '', { 'font-size': 24, stroke: 'none' });
      const gT = S.el('g', {}, svg);
      const tr = [0, 1, 2].map((i) => {
        const g = S.el('g', {}, gT);
        S.el('rect', { x: -15, y: -9, width: 30, height: 18, rx: 5, fill: COL[i], stroke: '#fff', 'stroke-width': 2 }, g);
        txt(g, 0, 1, String(i + 1), { 'font-size': 13, fill: '#fff', stroke: 'none' });
        return g;
      });
      const place = (tt) => tr.forEach((g, i) => {
        const d = dep[i], b = d + a[i], lane = YR + (i - 1) * 13;
        let x, y = lane;
        if (tt < d) x = XR;
        else if (tt < b) x = XR + ((XB0 - XR) * (tt - d)) / a[i];
        else if (tt < b + c) { x = XB0 + ((XB1 - XB0) * (tt - b)) / c; y = YR; }
        else x = XB1 + Math.min(1, (tt - b - c) / 40) * (XV - XB1);
        g.setAttribute('transform', `translate(${x},${y})`);
      });
      const neige = S.el('rect', { width: 800, height: 250, fill: '#fff', opacity: 0 }, svg);
      const fx = S.el('g', {}, svg);
      place(open - 10);

      const rows = [0, 1, 2].map((i) => reglage(
        h('span', { style: 'align-self:center;font-weight:800;min-width:230px;text-align:right', html: `${nm(i)} (${i + 1}) : route ${dTxt(a[i], forme[i])}` }),
        { min: open, max: 12 * 60, val: open, pas: [5, 60], etiq: (d) => (d === 60 ? '1 h' : `${d} min`), fmt: hm, onChange: (v) => { dep[i] = v; place(open - 10); } }));
      let occupe = false;
      const go = h('button', {
        class: 'btn btn-go', onclick: () => {
          if (occupe) return;
          occupe = true;
          const b = dep.map((d, i) => d + a[i]);
          let col = null;
          for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
            if (b[i] < b[j] + c && b[j] < b[i] + c) { const tt = Math.max(b[i], b[j]); if (!col || tt < col.t) col = { t: tt, i, j }; }
          }
          const fin = col ? col.t : Math.max(...b) + c + 10;
          const pas = Math.max(2, Math.ceil((fin - open) / 70));
          let tt = Math.min(...dep) - 5;
          const tick = () => {
            tt = Math.min(tt + pas, fin);
            place(tt); horloge.textContent = `Il est ${hm(tt)}`;
            neige.setAttribute('opacity', tt > deadline ? Math.min(0.55, (tt - deadline) / 40) : 0);
            if (tt < fin) return plus(tick, 45);
            bilan();
          };
          const bilan = () => {
            if (col) {
              const f = b[col.i] <= b[col.j] ? col.i : col.j, s = f === col.i ? col.j : col.i;
              txt(fx, (XB0 + XB1) / 2, YR - 38, '💥', { 'font-size': 40, stroke: 'none' });
              ctx.fail(`Choc sur le pont à ${hm(col.t)} ! Le traîneau ${nm(f)} est sur le pont de ${hm(b[f])} à ${hm(b[f] + c)}, mais le ${nm(s)} y monte à ${hm(b[s])}. Le suivant doit arriver au pont à ${hm(b[f] + c)} ou après.`);
            } else {
              const fins = b.map((x) => x + c), pire = fins.indexOf(Math.max(...fins));
              if (fins[pire] <= deadline) { ctx.pi(`Aucun choc, et tous ont passé avant ${hm(deadline)}. Départs : ${nm(0)} à ${hm(dep[0])}, ${nm(1)} à ${hm(dep[1])}, ${nm(2)} à ${hm(dep[2])}. Arrivée au pont = départ + durée de la route.`, 'good'); return gagne(3500); }
              ctx.fail(`Le traîneau ${nm(pire)} finit de traverser à ${hm(fins[pire])}, mais la tempête ferme le pont à ${hm(deadline)}. Il faut partir plus tôt.`);
            }
            plus(() => { fx.innerHTML = ''; neige.setAttribute('opacity', 0); horloge.textContent = ''; place(open - 10); occupe = false; }, 3800);
          };
          tick();
        },
      }, 'Lancer les départs ▶');
      host.append(...rows.map((x) => x.el), h('div', { class: 'puz-tools' }, go));
      ctx.pi('Pour chaque traîneau : <b>arrivée au pont = départ + durée de la route</b>. Sur le pont, un seul à la fois !');
      const ar = [0, 1, 2].map((i) => `${nm(i)} ${hm(open + a[i])}`).join(', ');
      const p0 = ordre[0], p1 = ordre[1];
      ctx.setHints([
        'Heure d\'arrivée au pont = heure de départ + durée de la route. Attention : 1 h = 60 min, et 0,5 h = 30 min.',
        `Si tous partent à ${hm(open)}, ils arrivent au pont à : ${ar}. Ils se gênent ! Fais partir les autres plus tard.`,
        `Le plus rapide est le ${nm(p0)} : il part à ${hm(sol[p0])}, monte sur le pont à ${hm(sol[p0] + a[p0])} et en sort à ${hm(sol[p0] + a[p0] + c)}. Le ${nm(p1)} doit monter sur le pont à ${hm(sol[p0] + a[p0] + c)} ou après.`,
      ]);
      demo(() => {
        ctx.pi(`Départs : ${nm(0)} ${hm(sol[0])}, ${nm(1)} ${hm(sol[1])}, ${nm(2)} ${hm(sol[2])}.`, 'hint');
        const suite = (k) => { if (k > 2) return go.click(); vise(rows[k], sol[k], plus, () => suite(k + 1), [60, 5], 130); };
        suite(0);
      });
    });
  }

  /* ================================================================ Leçon : dessins */
  const traSvg = (x, y, n) => {
    let s = `<rect x="${x}" y="${y}" width="46" height="22" rx="4" fill="#8b5e34" stroke="#4a2f14" stroke-width="2"/>`;
    for (let k = 0; k < n; k++) s += `<rect x="${x + 4 + k * 8}" y="${y + 6}" width="6" height="8" rx="1" fill="#e8a33d" stroke="#7a4a14"/>`;
    return s + `<path d="M${x - 2},${y + 29} L${x + 46},${y + 29} Q${x + 55},${y + 29} ${x + 52},${y + 21}" fill="none" stroke="#4a3a2c" stroke-width="3" stroke-linecap="round"/>`;
  };
  const tasSvg = (x, y, n, rouges) => {
    let s = '';
    for (let k = 0; k < n; k++) s += `<rect x="${x + (k % 4) * 11}" y="${y + Math.floor(k / 4) * 11}" width="8" height="8" rx="1.5" fill="${k < rouges ? '#ff8787' : '#e8a33d'}" stroke="${k < rouges ? '#c92a2a' : '#7a4a14'}"/>`;
    return s;
  };
  const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-weight="800" ${o}>${t}</text>`;
  const SVG_EUCLIDE = `<svg viewBox="0 0 400 240">
    ${[0, 1, 2, 3].map((i) => traSvg(8 + i * 56, 20, 5)).join('')}${tasSvg(250, 24, 3, 0)}
    ${T(8, 82, '23 = 5 × 4 + 3', 'font-size="24" fill="#2b1d0e"')}${T(260, 82, '3 &lt; 5 ✓', 'font-size="22" fill="#2f9e44"')}
    ${[0, 1, 2].map((i) => traSvg(8 + i * 56, 124, 5)).join('')}${tasSvg(196, 126, 8, 5)}
    ${T(300, 182, '8 ≥ 5 : encore un traîneau !', 'font-size="15" fill="#c92a2a" text-anchor="middle"')}
    ${T(8, 214, '23 = 5 × 3 + 8  ✗', 'font-size="24" fill="#c92a2a"')}</svg>`;
  const SVG_60 = `<svg viewBox="0 0 400 230">
    <line x1="30" y1="110" x2="370" y2="110" stroke="#2b1d0e" stroke-width="4"/>
    <g fill="#e8590c"><circle cx="30" cy="110" r="7"/><circle cx="370" cy="110" r="7"/></g><circle cx="294" cy="110" r="7" fill="#1c7ed6"/>
    <path d="M370,98 Q332,56 294,98" fill="none" stroke="#1c7ed6" stroke-width="4"/><path d="M294,98 Q162,30 30,98" fill="none" stroke="#e8590c" stroke-width="4"/>
    ${T(332, 52, '− 10 min', 'font-size="18" fill="#1c7ed6" text-anchor="middle"')}${T(162, 40, '− 35 min', 'font-size="18" fill="#e8590c" text-anchor="middle"')}
    ${T(30, 140, '10 h 25', 'font-size="18" text-anchor="middle"')}${T(294, 140, '11 h 00', 'font-size="18" text-anchor="middle"')}${T(366, 140, '11 h 10', 'font-size="18" text-anchor="middle"')}
    ${T(200, 182, '11 h 10 − 45 min = 10 h 25', 'font-size="22" text-anchor="middle"')}${T(200, 214, '1 h = 60 min  (pas 100 !)', 'font-size="22" fill="#c92a2a" text-anchor="middle"')}</svg>`;
  const pie = (cx, cy, rr, part) => {
    const f = { 0.25: `M${cx},${cy} L${cx},${cy - rr} A${rr},${rr} 0 0 1 ${cx + rr},${cy} Z`, 0.5: `M${cx},${cy} L${cx},${cy - rr} A${rr},${rr} 0 0 1 ${cx},${cy + rr} Z`, 0.75: `M${cx},${cy} L${cx},${cy - rr} A${rr},${rr} 0 1 1 ${cx - rr},${cy} Z` }[part];
    return `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="#fffdf5" stroke="#6b4f2a" stroke-width="4"/><path d="${f}" fill="#74c0fc" stroke="#1864ab" stroke-width="2"/>`;
  };
  const SVG_DEC = `<svg viewBox="0 0 400 230">${pie(70, 70, 46, 0.5)}${pie(200, 70, 46, 0.25)}${pie(330, 70, 46, 0.75)}
    ${T(70, 148, '0,5 h = 30 min', 'font-size="15" text-anchor="middle"')}${T(200, 148, '0,25 h = 15 min', 'font-size="15" text-anchor="middle"')}${T(330, 148, '0,75 h = 45 min', 'font-size="15" text-anchor="middle"')}
    ${T(200, 186, '2,5 h = 2 h + 30 min = 2 h 30 min', 'font-size="20" text-anchor="middle"')}${T(200, 215, 'et pas 2 h 05 !', 'font-size="20" fill="#c92a2a" text-anchor="middle"')}</svg>`;
  const SVG_DIV = `<svg viewBox="0 0 400 250">
    ${T(200, 24, '13,5 m partagés en 6 morceaux', 'font-size="20" text-anchor="middle"')}
    <circle cx="22" cy="70" r="12" fill="#1c7ed6"/>${T(22, 76, '1', 'font-size="16" fill="#fff" text-anchor="middle"')}${T(44, 76, '13 ÷ 6 = 2, reste 1', 'font-size="19"')}${T(392, 76, '2', 'font-size="24" fill="#1c7ed6" text-anchor="end"')}
    <circle cx="22" cy="118" r="12" fill="#e8590c"/>${T(22, 124, '2', 'font-size="16" fill="#fff" text-anchor="middle"')}${T(44, 124, '15 dixièmes ÷ 6 = 2, reste 3', 'font-size="19"')}${T(392, 124, '2,2', 'font-size="24" fill="#e8590c" text-anchor="end"')}
    <circle cx="22" cy="166" r="12" fill="#2f9e44"/>${T(22, 172, '3', 'font-size="16" fill="#fff" text-anchor="middle"')}${T(44, 172, '30 centièmes ÷ 6 = 5, reste 0', 'font-size="19"')}${T(392, 172, '2,25', 'font-size="24" fill="#2f9e44" text-anchor="end"')}
    ${T(200, 222, 'Vérifier : 6 × 2,25 = 13,5 ✓', 'font-size="21" text-anchor="middle"')}</svg>`;

  /* ================================================================ La carte du relais */
  const W = 26, H = 18;
  const map = Atlas.buildMap(W, H, (m) => {
    m.border('T');
    m.rect(9, 4, 16, 6, '#');            // place pavée sous la grande horloge
    m.rect(12, 7, 13, 16, '=');          // chemin du sud (village)
    m.rect(3, 8, 25, 9, '=');            // grand chemin est-ouest (jusqu'au jardin)
    m.rect(2, 11, 9, 15, ':');           // quai de chargement
    m.rect(16, 11, 23, 15, ':');         // enclos des chevaux
    m.sprinkle(',', 5, 3);
    m.rect(16, 10, 19, 10, 'F'); m.rect(22, 10, 23, 10, 'F');
    [[1, 4, 'T'], [2, 10, 'A'], [24, 3, 'T'], [23, 2, 'A'], [24, 6, 'a'], [1, 16, 'A'], [10, 16, 'T'], [6, 6, 'T'], [8, 2, 'T'], [15, 2, 'A'],
      [4, 6, 'A'], [19, 6, 'a'], [24, 12, 'T'], [20, 16, 'a'], [14, 16, 'B'], [23, 15, 'B']].forEach(([x, y, c]) => m.set(x, y, c));
    [[10, 12], [6, 16], [14, 14]].forEach(([x, y]) => m.set(x, y, 'R'));
    m.set(11, 12, 'S');
  });

  Atlas.region({
    id: 'relais', num: 8, name: 'Le Relais des Messagers', chapter: 'Division, durées',
    map, spawn: { x: 12, y: 15 },
    theme: { neige: true, sky: '#cfe3f2', grass: ['#e9f1f6', '#dfeaf2', '#f4f9fc'], path: '#b9a58c' },
    signs: { '11,12': '<b>Relais des Messagers</b><br>« Un messager à l\'heure vaut dix messagers pressés. »<br>↑ la grande horloge · → la boulangerie' },
    exits: [{ x: 12, y: 17, to: 'village' }, { x: 13, y: 17, to: 'village' },
      { x: 25, y: 8, to: 'boulangerie', lockedText: 'Bats d\'abord le gardien de cette région.' }, { x: 25, y: 9, to: 'boulangerie', lockedText: 'Bats d\'abord le gardien de cette région.' }],
    props: [
      { x: 12, y: 2, t: 'mod:horloge', w: 2, d: 2 },
      { x: 3, y: 2, stamp: 'maison_bois' },
      { x: 19, y: 2, stamp: 'maison_rouge' },
      { x: 3, y: 12, t: 'mod:traineau', solid: true },
      { x: 8, y: 14, t: 'mod:traineau', solid: true },
      { x: 16, y: 13, t: 'mod:traineau', solid: true },
      { x: 2, y: 15, t: 'mod:colis', solid: true },
      { x: 7, y: 15, t: 'mod:colis', solid: true },
      { x: 2, y: 6, t: 'mod:botte_foin', solid: true },
      { x: 6, y: 3, t: 'mod:botte_foin', solid: true },
      { x: 22, y: 13, t: 'mod:botte_foin', solid: true },
      { x: 21, y: 14, t: 'mod:botte_foin', solid: true },
      { x: 17, y: 15, t: 'mod:botte_foin', solid: true },
    ],
    npcs: [
      {
        id: 'odile', x: 14, y: 5, t: 'dungeon:100', name: 'Odile, la maîtresse de poste',
        look: { top: '#7b3f8c', bottom: '#3a2a1a', hair: '#c9c9c9', style: 'chignon', shawl: '#c0392b' },
        talk: (A) => A.done('depart')
          ? ['Pile à l\'heure ! Mon horloge a retrouvé le sourire.', 'Retiens bien : 1 h = 60 min. Et 2,5 h = 2 h 30.']
          : ['Je suis Odile, la maîtresse de poste. Ici, tout est une affaire d\'heures.', 'Le panneau des départs est sous la grande horloge. Un messager attend que tu règles son départ.'],
      },
      {
        id: 'mina', x: 7, y: 11, t: 'dungeon:88', name: 'Mina, l\'apprentie',
        look: { top: '#2b8a9e', bottom: '#4a3a2c', hair: '#8b4513', style: 'queue', hat: 'bandana', hatColor: '#e8590c', scale: 0.88 },
        talk: (A) => A.done('traineaux')
          ? ['Je comprends enfin : le reste est toujours plus petit que le nombre de colis par traîneau !', 'Sinon, on remplit un traîneau de plus. Merci !']
          : ['Je compte les colis depuis ce matin, et je me trompe toujours !', 'Chaque traîneau prend le même nombre de colis. Va voir les colis sur le quai.'],
      },
      {
        id: 'bastien', x: 17, y: 12, t: 'dungeon:85', name: 'Bastien, le palefrenier',
        look: { top: '#5a3a1c', bottom: '#33281f', hair: '#3b2412', style: 'court', beard: '#3b2412', hat: 'beret', hatColor: '#2f6f3e', apron: '#8b6b3d' },
        talk: (A) => A.done('corde')
          ? ['Un morceau par cheval, et pas un bout de trop ! Mes chevaux sont fiers.', 'Quand on partage en parts égales, on divise. Toujours.']
          : ['Hop là ! Je dois couper la corde pour mes chevaux, mais je coupe toujours trop long.', 'La corde est près de la botte de foin, juste là.'],
      },
      {
        id: 'gaspard', x: 17, y: 7, t: 'dungeon:111', name: 'Gaspard, le vieux messager',
        look: { top: '#46607a', bottom: '#2b2b33', hair: '#e9ecef', style: 'court', moustache: '#e9ecef', hat: 'kepi', hatColor: '#34495e', scale: 1.02 },
        talk: (A) => Atlas.hasPage('relais')
          ? ['La tempête est passée et le courrier aussi. Dans ma jeunesse, je ne comptais pas aussi bien que toi !']
          : A.done('depart') && A.done('traineaux') && A.done('corde')
            ? ['Tu as tout réparé ici. Il reste le gardien, près de la maison rouge : la Tempête de neige.', 'Fais attention aux heures sur le pont.']
            : ['Hm. Mon dos me fait mal. Autrefois, j\'arrivais toujours à l\'heure.', 'Le plus dur, c\'est de savoir à quelle heure partir.'],
      },
    ],
    objects: [
      { id: 'o-traineaux', x: 5, y: 13, t: 'mod:colis', kind: 'enigme', enigme: 'traineaux' },
      { id: 'o-depart', x: 11, y: 5, t: 'mod:panneau', kind: 'enigme', enigme: 'depart' },
      { id: 'o-corde', x: 19, y: 13, t: 'mod:botte_foin', kind: 'enigme', enigme: 'corde' },
      {
        id: 'o-gardien', x: 22, y: 6, t: 'dungeon:87', name: 'La Tempête de neige', kind: 'gardien',
        notReady: 'Wouuuuh ! Je suis la Tempête de neige. Reviens quand tu auras chargé les traîneaux, réglé le départ et coupé la corde.',
        intro: ['Wouuuuh ! Tu as remis le relais en marche… mais moi, je souffle fort !', 'Du courrier à répartir en paquets égaux, puis trois traîneaux à faire passer sur un pont étroit. Prêt ?'],
      },
    ],
    treasure: {
      x: 23, y: 15, needs: 'balance',
      hint: 'Ce buisson sous la neige cache quelque chose… Il faudrait une <b>balance</b> pour savoir où creuser. (On la gagne à la Forge aux Machines.)',
      text: 'Avec la balance, on trouve la bonne cache : ici ! Un vieux coffre de messager, plein de lettres jaunies.',
    },
    lesson: [
      {
        text: 'On charge <b>23 colis</b>, <b>5 par traîneau</b> : 4 traîneaux pleins et <b>3 colis de reste</b>. Le <b>reste</b> est toujours <b>plus petit</b> que 5, sinon on remplit un traîneau de plus.',
        svg: SVG_EUCLIDE,
      },
      {
        text: 'Une heure, c\'est <b>60 minutes</b>, pas 100. Pour reculer de 45 min : d\'abord jusqu\'à l\'heure <b>ronde</b>, puis on continue.',
        svg: SVG_60,
      },
      {
        text: 'Une durée décimale : <b>0,5 h = 30 min</b>. Donc <b>2,5 h = 2 h 30 min</b>, et pas 2 h 05.',
        svg: SVG_DEC,
      },
      {
        text: 'On partage une longueur : on <b>divise</b>. Après la virgule, on continue jusqu\'à un <b>reste 0</b> : 13,5 ÷ 6 = <b>2,25</b>.',
        svg: SVG_DIV,
      },
      {
        text: 'À toi ! Partage <b>9 m</b> de corde entre <b>4 chevaux</b>. Règle la longueur d\'un morceau.',
        act: (el, done) => {
          const info = h('div', { class: 'consigne', style: 'text-align:center;min-height:30px;font-weight:800' });
          let fini = false;
          cordeUI(el, {
            n: 4, T: 900, start: 100,
            onGo: (p) => {
              if (fini) return;
              if (p === 225) { fini = true; info.innerHTML = '9 ÷ 4 = 2,25. Les 4 morceaux remplissent toute la corde !'; return done(); }
              info.innerHTML = p * 4 > 900 ? 'Trop long : il manque de la corde pour un cheval.' : 'Trop court : il reste de la corde.';
            },
          });
          el.append(info);
        },
      },
    ],
    enigmes: {
      traineaux: {
        title: 'Charger les traîneaux',
        consigne: '',
        build: (ctx) => buildTraineaux(ctx, ctx.el, {
          rounds: ['a', 'b'],
          onSolved: () => ctx.win('Les traîneaux sont chargés ! Le <b>reste</b> est toujours <b>plus petit</b> que le nombre de colis par traîneau.'),
        }),
      },
      depart: {
        title: 'L\'heure du départ',
        consigne: '',
        build: (ctx) => buildDepart(ctx, ctx.el, {
          rounds: ['min', 'dec'],
          onSolved: () => ctx.win('Le messager arrive pile à l\'heure ! <b>1 h = 60 min</b>, et <b>0,5 h = 30 min</b>.'),
        }),
      },
      corde: {
        title: 'Couper la corde',
        consigne: '',
        build: (ctx) => buildCorde(ctx, ctx.el, {
          rounds: ['un', 'deux'],
          onSolved: () => ctx.win('Chaque cheval a sa corde, rien ne reste ! On <b>divise</b>, et on continue <b>après la virgule</b> jusqu\'au reste 0.'),
        }),
      },
    },
    gardien: {
      title: 'La Tempête de neige',
      consigne: '',
      build: (ctx) => {
        buildTraineaux(ctx, ctx.el, {
          rounds: ['dur'], hard: true, mots: MOTS_COURRIER, prefix: '<b>Étape 1 / 2</b> — ',
          onSolved: () => {
            Atlas.UI.toast('Étape 1 réussie !', 'good');
            setTimeout(() => {
              if (!ctx.el.isConnected) return;
              buildPont(ctx, ctx.el, {
                prefix: '<b>Étape 2 / 2</b> — ',
                onSolved: () => ctx.win('La tempête se calme : trois traîneaux sont passés, un par un, avant la neige ! Voici la page de l\'Atlas, et mon Sablier.'),
              });
            }, 900);
          },
        });
      },
    },
    tool: {
      id: 'sablier', name: 'Sablier',
      icon: '<svg viewBox="0 0 30 30"><path d="M7,3 H23 M7,27 H23" stroke="#7c4a00" stroke-width="3" stroke-linecap="round"/><path d="M9,4 H21 V8 L16,15 L21,22 V26 H9 V22 L14,15 L9,8 Z" fill="#e7f5ff" stroke="#7c4a00" stroke-width="2" stroke-linejoin="round"/><path d="M11,6 H19 L15,11 Z" fill="#f4c542"/><path d="M11,25 H19 L15,19 Z" fill="#f4c542"/></svg>',
    },
  });
})();

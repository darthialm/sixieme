/* Démo « règle des 180° » — fichier identique dans site 6eme et site 5eme (toute modification se recopie).
   Usage : <div class="demo-180"></div> (option data-noms="ABC").
   On déplace les sommets ; « Rassembler les angles » découpe les trois angles et les pose bout à bout :
   ils forment un angle plat. Les mesures sont calculées sur la vraie figure (figure honnête). */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const COUL = ['#d64545', '#3b6fd8', '#2f9e5b'];
  const W = 640, H = 300, P = { x: 500, y: 225 };

  const css = `
.demo-180 { margin: 14px 0; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); padding: 10px 12px 12px; }
.demo-180 svg { width: 100%; height: auto; display: block; touch-action: none; user-select: none; }
.demo-180 .d180-tri { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; }
.demo-180 .d180-pt { fill: var(--surface); stroke: var(--ink); stroke-width: 2; cursor: grab; }
.demo-180 .d180-pt:hover, .demo-180 .d180-pt.on { fill: var(--highlight); }
.demo-180 .d180-hit { fill: transparent; cursor: grab; }
.demo-180 .d180-nom { font: 700 18px 'Atkinson Hyperlegible', sans-serif; fill: var(--ink); pointer-events: none; }
.demo-180 .d180-mes { font: 700 15px 'Atkinson Hyperlegible', sans-serif; pointer-events: none; paint-order: stroke; stroke: var(--surface); stroke-width: 4px; }
.demo-180 .d180-plat { stroke: var(--ink); stroke-width: 2.2; transition: opacity .4s; }
.demo-180 .d180-platlbl { font: 700 15px 'Atkinson Hyperlegible', sans-serif; fill: var(--ink); transition: opacity .4s; }
.demo-180 .d180-bar { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; justify-content: space-between; margin-top: 6px; }
.demo-180 .d180-eq { font: 700 1.15rem 'Atkinson Hyperlegible', sans-serif; }
.demo-180 .d180-eq b { padding: 0 2px; }
.demo-180 .d180-aide { margin: 4px 0 0; font-size: .92rem; color: var(--muted); }
@media print { .demo-180 { display: none; } }`;

  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  // angles « mathématiques » (sens direct, y vers le haut) ; l'écran a y vers le bas
  const dirAng = (from, to) => Math.atan2(-(to.y - from.y), to.x - from.x) * 180 / Math.PI;
  const vec = (deg, r) => ({ x: r * Math.cos(deg * Math.PI / 180), y: -r * Math.sin(deg * Math.PI / 180) });
  const norm = (d) => ((d % 360) + 360) % 360;
  const norm180 = (d) => { d = norm(d); return d > 180 ? d - 360 : d; };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // angle intérieur au sommet V : direction de départ (sens direct) et ouverture
  function secteur(V, U1, U2) {
    const a1 = dirAng(V, U1), a2 = dirAng(V, U2), d = norm(a2 - a1);
    return d < 180 ? { debut: a1, ouv: d } : { debut: a2, ouv: 360 - d };
  }
  function cheminSecteur(r, debut, ouv) { // secteur centré en (0,0)
    const p1 = vec(debut, r), p2 = vec(debut + ouv, r);
    return `M0,0 L${p1.x.toFixed(2)},${p1.y.toFixed(2)} A${r},${r} 0 0 0 ${p2.x.toFixed(2)},${p2.y.toFixed(2)} Z`;
  }

  function monter(box) {
    if (box.dataset.pret) return;
    box.dataset.pret = '1';
    const noms = (box.dataset.noms || 'ABC').split('');
    let pts = [{ x: 60, y: 245 }, { x: 330, y: 245 }, { x: 215, y: 55 }];
    let t = 0, cible = 0, anim = null; // t = 0 : sur le triangle ; t = 1 : rassemblés

    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Triangle dont on rassemble les trois angles pour former un angle plat' }, box);
    const gPlat = el('g', {}, svg);
    const plat = el('line', { class: 'd180-plat', x1: P.x - 125, y1: P.y, x2: P.x + 125, y2: P.y }, gPlat);
    const platLbl = el('text', { class: 'd180-platlbl', x: P.x, y: P.y + 26, 'text-anchor': 'middle' }, gPlat);
    platLbl.textContent = 'angle plat : 180°';
    const secs = COUL.map((c) => el('path', { fill: c, 'fill-opacity': .38, stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg));
    const tri = el('polygon', { class: 'd180-tri' }, svg);
    const mes = COUL.map((c) => el('text', { class: 'd180-mes', fill: c, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg));
    const lbls = noms.map((n) => { const e = el('text', { class: 'd180-nom', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); e.textContent = n; return e; });
    const hits = pts.map(() => el('circle', { class: 'd180-hit', r: 22 }, svg));
    const dots = pts.map(() => el('circle', { class: 'd180-pt', r: 7 }, svg));

    const bar = document.createElement('div'); bar.className = 'd180-bar'; box.appendChild(bar);
    const eq = document.createElement('div'); eq.className = 'd180-eq'; bar.appendChild(eq);
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn primary'; bar.appendChild(btn);
    const aide = document.createElement('p'); aide.className = 'd180-aide'; box.appendChild(aide);
    aide.textContent = `Déplace les sommets ${noms.join(', ')}, puis rassemble les trois angles : quelle que soit la forme du triangle, ils forment toujours un angle plat.`;

    function dessiner() {
      const G = { x: (pts[0].x + pts[1].x + pts[2].x) / 3, y: (pts[0].y + pts[1].y + pts[2].y) / 3 };
      const S = pts.map((V, i) => secteur(V, pts[(i + 1) % 3], pts[(i + 2) % 3]));
      // mesures affichées : entiers dont la somme fait bien 180
      const m = S.map((s) => Math.round(s.ouv));
      m[2] = 180 - m[0] - m[1];
      const minCote = Math.min(dist(pts[0], pts[1]), dist(pts[1], pts[2]), dist(pts[2], pts[0]));
      const r = Math.max(24, Math.min(62, minCote * 0.36));
      // position finale : B à droite, C au milieu, A à gauche, sur la droite horizontale passant par P
      const debutsCible = [S[1].ouv + S[2].ouv, 0, S[1].ouv];
      const e = ease(t);
      tri.setAttribute('points', pts.map((p) => `${p.x},${p.y}`).join(' '));
      tri.style.opacity = 1 - 0.55 * e;
      S.forEach((s, i) => {
        const rot = norm180(debutsCible[i] - s.debut) * e;
        const cx = pts[i].x + (P.x - pts[i].x) * e, cy = pts[i].y + (P.y - pts[i].y) * e;
        secs[i].setAttribute('d', cheminSecteur(r, s.debut + rot, s.ouv));
        secs[i].setAttribute('transform', `translate(${cx.toFixed(2)},${cy.toFixed(2)})`);
        const bis = s.debut + rot + s.ouv / 2, rl = r + (s.ouv < 40 ? 22 : 16);
        const q = vec(bis, t > 0 ? rl : Math.max(rl, 0));
        mes[i].setAttribute('x', (cx + q.x).toFixed(1));
        mes[i].setAttribute('y', (cy + q.y).toFixed(1));
        mes[i].textContent = m[i] + '°';
        const d = Math.hypot(pts[i].x - G.x, pts[i].y - G.y) || 1;
        lbls[i].setAttribute('x', pts[i].x + (pts[i].x - G.x) / d * 20);
        lbls[i].setAttribute('y', pts[i].y + (pts[i].y - G.y) / d * 20);
        dots[i].setAttribute('cx', pts[i].x); dots[i].setAttribute('cy', pts[i].y);
        hits[i].setAttribute('cx', pts[i].x); hits[i].setAttribute('cy', pts[i].y);
      });
      const fin = t > 0.97 ? 1 : 0;
      plat.style.opacity = fin; platLbl.style.opacity = fin;
      plat.setAttribute('x1', P.x - r - 55); plat.setAttribute('x2', P.x + r + 55);
      platLbl.setAttribute('y', P.y + 26);
      eq.innerHTML = m.map((v, i) => `<b style="color:${COUL[i]}">${v}°</b>`).join(' + ') + ` = <b>180°</b>`;
      btn.textContent = cible ? '↺ Remettre les angles en place' : '✂ Rassembler les angles';
    }

    function animer(vers) {
      cible = vers;
      cancelAnimationFrame(anim);
      const t0 = t, d0 = performance.now(), duree = 1400 * Math.abs(vers - t0) || 1;
      const pas = (now) => {
        const k = Math.min(1, (now - d0) / duree);
        t = t0 + (vers - t0) * k;
        dessiner();
        if (k < 1) anim = requestAnimationFrame(pas);
      };
      anim = requestAnimationFrame(pas);
    }
    btn.addEventListener('click', () => animer(cible ? 0 : 1));

    // déplacer un sommet
    let drag = -1;
    const pos = (ev) => {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      return { x: Math.max(22, Math.min(370, p.x)), y: Math.max(22, Math.min(H - 22, p.y)) };
    };
    const ok = (q) => { // triangle pas trop aplati
      for (let i = 0; i < 3; i++) if (secteur(q[i], q[(i + 1) % 3], q[(i + 2) % 3]).ouv < 10) return false;
      return Math.min(dist(q[0], q[1]), dist(q[1], q[2]), dist(q[2], q[0])) > 60;
    };
    hits.concat(dots).forEach((h, k) => h.addEventListener('pointerdown', (ev) => {
      drag = k % 3; ev.preventDefault();
      svg.setPointerCapture(ev.pointerId);
      dots[drag].classList.add('on');
      if (cible || t > 0) { cancelAnimationFrame(anim); cible = 0; t = 0; dessiner(); }
    }));
    svg.addEventListener('pointermove', (ev) => {
      if (drag < 0) return;
      const q = pts.slice(); q[drag] = pos(ev);
      if (ok(q)) { pts = q; dessiner(); }
    });
    const lacher = () => { if (drag >= 0) dots[drag].classList.remove('on'); drag = -1; };
    svg.addEventListener('pointerup', lacher);
    svg.addEventListener('pointercancel', lacher);

    dessiner();
    // première apparition : la démo se joue une fois toute seule
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        if (ents.some((x) => x.isIntersecting)) { io.disconnect(); setTimeout(() => { if (!cible && t === 0 && drag < 0) animer(1); }, 700); }
      }, { threshold: 0.6 });
      io.observe(box);
    }
  }

  function tout() { document.querySelectorAll('.demo-180').forEach(monter); }
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tout); else tout();
  window.addEventListener('hashchange', () => setTimeout(tout, 50));
})();

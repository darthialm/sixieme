/* =========================================================
   CALENDRIER DE L'AVENT — la page (identique dans les sites de 6e et de 5e)
   - les cases s'ouvrent selon la date (le serveur du suivi fait foi, la date de l'appareil sert sans réseau) ;
   - élève connecté : 1er essai = concours (chrono gardé par le serveur, points), ensuite entraînement ;
   - élève non connecté : entraînement ; la correction de la case du jour n'arrive que le lendemain ;
   - les réponses ne sont pas dans ce fichier : le serveur corrige (voir suivi/private/avent.php).
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const NIV = document.body.dataset.niveau === '5' ? '5' : '6';
  /* en 5e, les cases 2 à 24 viennent de enigmes5.js (plus dures) ; la case 1 est commune */
  const E = Object.assign({}, window.AventEnigmes, NIV === '5' ? window.AventEnigmes5 || {} : {}), C = window.AventCouleurs;
  const ETOILES = (j) => (j <= 6 ? 1 : j <= 15 ? 2 : 3);
  const DUREE = { 1: 180, 2: 210, 3: 240 };
  const PTS = { 1: 3, 2: 4, 3: 5 };
  const ORDRE = [13, 6, 21, 2, 17, 9, 24, 4, 11, 19, 1, 15, 8, 22, 5, 12, 18, 3, 20, 10, 7, 23, 14, 16];
  const LOCAL = 'avent-local';
  /* les lots (mêmes noms que sur la page et dans suivi/private/avent-lib.php) */
  const LOTS = {
    memoire: { ic: '🧠', nom: 'Le défi mémoire du prof', txt: 'Le prof retient de tête ton nombre de 100 chiffres… et le récite devant la classe !' },
    musique: { ic: '🎵', nom: 'La musique de la séance', txt: 'Une musique calme ou instrumentale (validée par le prof) pendant un temps d\'exercices.' },
    place: { ic: '🪑', nom: 'Ta place pour une semaine', txt: 'Tu choisis ta place dans le plan de classe pendant une semaine.' },
    jeu: { ic: '🎮', nom: 'Le jeu de ton choix', txt: 'Le prof crée sur le site un jeu de maths sur ton idée.' },
  };
  const PI100 = '1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679';
  const par10 = (n) => String(n).replace(/(\d{10})(?=\d)/g, '$1 ');
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const getJ = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const setJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* rien */ } };
  const ptoken = () => { try { return sessionStorage.getItem('suivi-ptoken'); } catch (e) { return null; } };
  const fmtPts = (p) => (Math.round(p * 10) / 10).toString().replace('.', ',');

  let ETAT = null;         // réponse du serveur (avent_etat), null sans réseau
  let horsLigne = false;

  /* ---------- dates (appareil) ---------- */
  function dateLocale() {
    const d = new Date(), m = d.getMonth(), j = d.getDate();
    const annee = m === 11 ? d.getFullYear() : d.getFullYear() - 1;
    let ouvertes = 0, duJour = 0;
    if (m === 11) { ouvertes = Math.min(24, j); duJour = j <= 24 ? j : 0; } else if (m === 0 && j <= 3) ouvertes = 24;
    const fermees = m === 11 ? Math.max(0, Math.min(24, j - 2)) : 24;   // comme le serveur : la case J ferme le jour J + 2
    return { annee, ouvertes, duJour, fermees, clos: !(m === 11 || (m === 0 && j <= 3)) };
  }
  const etat = () => ETAT || dateLocale();
  const local = () => { const all = getJ(LOCAL, {}); const a = etat().annee; all[a] = all[a] || {}; return { all, a: all[a] }; };
  const ligne = (j) => (ETAT && ETAT.moi ? ETAT.moi.jours.find((r) => r.jour === j) : null);

  /* ---------- outils de dessin pour les énigmes ---------- */
  function outils(svg) {
    const sel = new Set(), clics = new Map();
    const F = {
      svg, sel, clics,
      e(tag, attrs, parent) { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); (parent || svg).appendChild(n); return n; },
      t(x, y, txt, attrs, parent) { const n = F.e('text', Object.assign({ x, y, 'text-anchor': 'middle', 'font-size': 16, fill: C.ink, 'font-family': 'Fredoka, "Atkinson Hyperlegible", sans-serif' }, attrs || {}), parent); n.textContent = txt; return n; },
      $$: (s, r) => Array.from((r || svg).querySelectorAll(s)),
      consigne(lignes) {
        lignes.forEach((l, i) => {
          const n = F.t(240, 24 + i * 21, l, { 'font-size': lignes.length > 1 ? 15.5 : 17, 'font-weight': 600 });
          try { if (n.getComputedTextLength() > 464) { n.setAttribute('textLength', 464); n.setAttribute('lengthAdjust', 'spacingAndGlyphs'); } } catch (e) { /* rien */ }
        });
      },
      clic(id, node, st) {
        const appl = (x) => { if (typeof x === 'function') x(); else for (const k in x) node.setAttribute(k, x[k]); };
        node.style.cursor = 'pointer';
        clics.set(id, node);
        node.addEventListener('click', () => { if (F.fige) return; if (sel.has(id)) { sel.delete(id); appl(st.off); } else { sel.add(id); appl(st.on); } });
      },
      ic: {
        sapin(x, b, h, p) {
          const w = h * 0.7, g = F.e('g', {}, p);
          F.e('rect', { x: x - h * 0.07, y: b - h * 0.18, width: h * 0.14, height: h * 0.18, fill: C.bois }, g);
          F.e('path', { d: `M${x} ${b - h} L${x + w / 2} ${b - h * 0.18} H${x - w / 2} Z`, fill: C.vert }, g);
          F.e('path', { d: `M${x} ${b - h} L${x + w * 0.36} ${b - h * 0.5} H${x - w * 0.36} Z`, fill: C.vertF, opacity: 0.35 }, g);
          return g;
        },
        etoile(x, y, r, p) {
          let d = '';
          for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); }
          return F.e('path', { d: d + 'Z', fill: C.or, stroke: '#a77a08', 'stroke-width': 1 }, p);
        },
        boule(x, y, r, fill, p) {
          const g = F.e('g', {}, p);
          F.e('circle', { cx: x, cy: y, r, fill, stroke: 'rgba(0,0,0,.25)', 'stroke-width': 1 }, g);
          F.e('circle', { cx: x - r * 0.35, cy: y - r * 0.35, r: r * 0.25, fill: '#fff', opacity: 0.6 }, g);
          F.e('rect', { x: x - r * 0.3, y: y - r - 3, width: r * 0.6, height: 4, fill: C.gris }, g);
          return g;
        },
        cadeau(x, b, s, fill, p) {
          const g = F.e('g', {}, p);
          F.e('rect', { x: x - s / 2, y: b - s * 0.8, width: s, height: s * 0.8, rx: 2, fill }, g);
          F.e('rect', { x: x - s * 0.08, y: b - s * 0.8, width: s * 0.16, height: s * 0.8, fill: C.or }, g);
          F.e('rect', { x: x - s / 2 - 2, y: b - s * 0.86, width: s + 4, height: s * 0.18, rx: 2, fill, stroke: 'rgba(0,0,0,.2)' }, g);
          F.e('ellipse', { cx: x - s * 0.15, cy: b - s * 0.93, rx: s * 0.14, ry: s * 0.08, fill: 'none', stroke: C.or, 'stroke-width': 3 }, g);
          F.e('ellipse', { cx: x + s * 0.15, cy: b - s * 0.93, rx: s * 0.14, ry: s * 0.08, fill: 'none', stroke: C.or, 'stroke-width': 3 }, g);
          return g;
        },
        cloche(x, y, s, p) {
          const g = F.e('g', {}, p);
          F.e('path', { d: `M${x - s * 0.45} ${y + s * 0.35} Q${x - s * 0.35} ${y + s * 0.2} ${x - s * 0.32} ${y - s * 0.1} Q${x - s * 0.3} ${y - s * 0.45} ${x} ${y - s * 0.45} Q${x + s * 0.3} ${y - s * 0.45} ${x + s * 0.32} ${y - s * 0.1} Q${x + s * 0.35} ${y + s * 0.2} ${x + s * 0.45} ${y + s * 0.35} Z`, fill: C.or, stroke: '#a77a08', 'stroke-width': 1.5 }, g);
          F.e('circle', { cx: x, cy: y + s * 0.42, r: s * 0.1, fill: '#a77a08' }, g);
          F.e('path', { d: `M${x - s * 0.12} ${y - s * 0.45} Q${x} ${y - s * 0.62} ${x + s * 0.12} ${y - s * 0.45}`, fill: 'none', stroke: C.rouge, 'stroke-width': 3 }, g);
          return g;
        },
        lutin(x, y, s, coul, p) {
          const g = F.e('g', {}, p);
          F.e('path', { d: `M${x - s * 0.7} ${y + s * 1.05} Q${x} ${y + s * 0.35} ${x + s * 0.7} ${y + s * 1.05} Z`, fill: coul }, g);
          F.e('circle', { cx: x, cy: y + s * 0.1, r: s * 0.55, fill: '#f7d2b6', stroke: 'rgba(0,0,0,.2)' }, g);
          F.e('circle', { cx: x - s * 0.2, cy: y + s * 0.05, r: s * 0.07, fill: C.ink }, g);
          F.e('circle', { cx: x + s * 0.2, cy: y + s * 0.05, r: s * 0.07, fill: C.ink }, g);
          F.e('path', { d: `M${x - s * 0.18} ${y + s * 0.3} Q${x} ${y + s * 0.42} ${x + s * 0.18} ${y + s * 0.3}`, fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
          F.e('path', { d: `M${x - s * 0.6} ${y - s * 0.2} Q${x} ${y - s * 0.4} ${x + s * 0.6} ${y - s * 0.2} L${x + s * 0.5} ${y - s * 1.05} Z`, fill: coul }, g);
          F.e('circle', { cx: x + s * 0.5, cy: y - s * 1.05, r: s * 0.14, fill: '#fff' }, g);
          F.e('rect', { x: x - s * 0.62, y: y - s * 0.3, width: s * 1.24, height: s * 0.16, rx: s * 0.08, fill: '#fff' }, g);
          return g;
        },
        maison(x, b, s, p) {
          const g = F.e('g', {}, p);
          F.e('rect', { x: x - s / 2, y: b - s * 0.6, width: s, height: s * 0.6, fill: '#f3e3cf', stroke: C.bois }, g);
          F.e('path', { d: `M${x - s * 0.65} ${b - s * 0.55} L${x} ${b - s * 1.05} L${x + s * 0.65} ${b - s * 0.55} Z`, fill: C.rouge }, g);
          F.e('path', { d: `M${x - s * 0.6} ${b - s * 0.6} L${x} ${b - s * 1.08} L${x + s * 0.6} ${b - s * 0.6}`, fill: 'none', stroke: '#fff', 'stroke-width': 3 }, g);
          F.e('rect', { x: x - s * 0.1, y: b - s * 0.32, width: s * 0.2, height: s * 0.32, fill: C.bois }, g);
          return g;
        },
        painEpices(x, y, k, p) {
          const g = F.e('g', { transform: `translate(${x} ${y}) scale(${k})` }, p);
          F.e('path', { d: 'M0 -26 a9 9 0 1 1 0.1 0 Z M-6 -12 H6 L18 -6 L16 0 L6 -4 L10 14 L4 16 L0 6 L-4 16 L-10 14 L-6 -4 L-16 0 L-18 -6 Z', fill: '#c47a35' }, g);
          F.e('circle', { cx: -3, cy: -18, r: 1.5, fill: '#fff' }, g); F.e('circle', { cx: 3, cy: -18, r: 1.5, fill: '#fff' }, g);
          F.e('path', { d: 'M-10 -6 L-4 -6 M4 -6 L10 -6', stroke: '#fff', 'stroke-width': 1.5 }, g);
          return g;
        },
      },
    };
    return F;
  }
  function figure(j, host) {
    const en = E[j];
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 480 ${en.h || 320}`);
    svg.setAttribute('class', 'av-fig');
    svg.setAttribute('role', 'img');
    host.appendChild(svg);
    const F = outils(svg);
    en.draw(F);
    return F;
  }
  window.AventApercu = (j, host) => figure(j, host);   // aperçu d'une figure (vérifications)
  function optionHtml(j, o) {
    if (o.frac) return `<span class="av-frac"><span>${o.frac[0]}</span><span>${o.frac[1]}</span></span>`;
    return o.label ? `<span>${esc(o.label)}</span>` : '';
  }

  /* ---------- le calendrier ---------- */
  function infos(j) {
    const st = etat(), l = ligne(j), loc = local().a[j];
    if (ptoken()) return { cle: l && l.fini ? 'fait' : 'prof', l };
    if (j > st.ouvertes) return { cle: 'verrou' };
    if (l && l.fini) return { cle: 'fait', l };
    if (l && !l.fini) return { cle: 'encours', l };
    /* à partir du jour J + 2, la réponse a pu être montrée en classe : plus de points, entraînement pour tous */
    if (j <= (st.fermees || 0)) return { cle: 'ferme', loc };
    if (Suivi.connecte() && ETAT && !st.clos) return { cle: j === st.duJour ? 'jour' : 'ratt' };
    /* pendant le concours, pas d'énigme sans compte (ni sans réseau) : sinon on la découvre en invité, puis on se connecte pour les points */
    if (!st.clos) return { cle: 'invite' };
    return { cle: j === st.duJour ? 'jourAnon' : 'entr', loc };
  }
  function dessinerCalendrier() {
    const st = etat(), grid = $('#av-grille');
    grid.innerHTML = '';
    ORDRE.forEach((j, i) => {
      const inf = infos(j), b = document.createElement('button');
      b.type = 'button';
      b.className = `av-porte av-${inf.cle} av-t${i % 5}`;
      let sous = '';
      if (inf.cle === 'verrou') sous = `🔒 le ${j} déc.`;
      else if (inf.cle === 'invite') sous = Suivi.connecte() ? '⚠ hors ligne' : '👤 connecte-toi';
      else if (inf.cle === 'jour' || inf.cle === 'jourAnon') sous = '✨ Aujourd\'hui';
      else if (inf.cle === 'encours') sous = inf.l.rouverte ? '🔓 rouverte' : '⏱ en cours';
      else if (inf.cle === 'fait') sous = inf.l.ok ? `✔ ${fmtPts(inf.l.pts)} pt${inf.l.pts > 1 ? 's' : ''}` : '✘ 0 pt';
      else if (inf.cle === 'ratt') sous = 'rattrapage · dernier jour';
      else if (inf.cle === 'prof') sous = 'essai prof';
      else if (inf.loc && inf.loc.ok !== undefined) sous = inf.loc.ok ? '✔ entraînement' : '✘ entraînement';
      else if (inf.loc) sous = 'correction demain';
      else if (inf.cle === 'ferme') sous = '📖 corrigée';
      else sous = 'entraînement';
      b.innerHTML = `<span class="av-num">${j}</span><span class="av-et">${'★'.repeat(ETOILES(j))}</span><span class="av-sous">${sous}</span>`;
      b.setAttribute('aria-label', `Case ${j} : ${sous}`);
      b.onclick = () => ouvrir(j);
      grid.appendChild(b);
    });
    // bandeau d'état
    const bd = $('#av-etat');
    const d = new Date();
    let html = '';
    if (ptoken()) html = `🔑 <b>Mode prof</b> : toutes les cases sont ouvertes en entraînement (rien n'est compté). <button type="button" class="av-lien" id="av-prof-out">Quitter le mode prof</button>`;
    else if (st.ouvertes === 0 && d.getMonth() === 10) {
      const n = Math.ceil((new Date(d.getFullYear(), 11, 1) - d) / 86400000);
      html = `🎁 Le calendrier s'ouvre le <b>1<sup>er</sup> décembre</b>${n > 0 ? ` (dans ${n} jour${n > 1 ? 's' : ''})` : ''}. Une case par jour, jusqu'au 24 !`;
    } else if (st.ouvertes === 0) html = 'Le calendrier de l\'Avent revient le 1<sup>er</sup> décembre.';
    else if (Suivi.connecte() && ETAT && ETAT.moi) {
      const m = ETAT.moi, ok = m.jours.filter((r) => r.ok).length;
      html = `🎄 <b>${fmtPts(m.total)} point${m.total > 1 ? 's' : ''}</b> · ${ok} case${ok > 1 ? 's' : ''} réussie${ok > 1 ? 's' : ''} sur ${m.jours.length} jouée${m.jours.length > 1 ? 's' : ''}.`;
    } else if (Suivi.connecte() && horsLigne) html = '⚠ Pas de connexion au serveur : les cases restent visibles, mais on ne peut pas jouer pour les points. Réessaie plus tard.';
    else if (!st.clos) html = `👤 Pour jouer les cases, <b>connecte-toi avec ta carte</b>${st.fermees ? ' (sans carte : seulement les cases déjà corrigées, en entraînement)' : ''}. <button type="button" class="av-lien" id="av-co">Me connecter</button>`;
    else html = `👤 Tu n'es pas connecté : tu peux t'entraîner, mais pas gagner de points. <button type="button" class="av-lien" id="av-co">Me connecter</button>`;
    bd.innerHTML = html;
    const co = $('#av-co'); if (co) co.onclick = () => Suivi.ouvrir();
    const po = $('#av-prof-out'); if (po) po.onclick = () => { try { sessionStorage.removeItem('suivi-ptoken'); } catch (e) { /* rien */ } dessinerCalendrier(); };
    dessinerGagne();
  }

  /* ---------- à partir du 25 décembre : les 3 premiers de la classe gagnent et choisissent leur lot, chacun à son tour ---------- */
  function dessinerGagne() {
    const box = $('#av-gagne');
    if (!box) return;
    const vu = ETAT && Suivi.connecte() && !ptoken();
    const g = vu ? ETAT.gagne : null;
    /* le 25, si le rattrapage de la case 24 peut encore changer le podium de la classe : on attend demain */
    if (vu && ETAT.serre) {
      box.hidden = false; box.classList.add('av-serre');
      box.innerHTML = `<div class="av-g-titre"><span class="av-g-coupe">🏁</span><div><h2>Les résultats sont serrés !</h2>
        <p>Dans ta classe, les écarts sont si petits que le rattrapage de la case 24 peut encore changer le podium. <b>On l'annonce demain !</b></p></div></div>`;
      return;
    }
    box.classList.remove('av-serre');
    box.hidden = !g;
    if (!g) { box.innerHTML = ''; return; }
    const place = g.rang === 1 ? '1<sup>re</sup>' : g.rang + '<sup>e</sup>';
    let corps;
    if (g.lot) {
      const l = LOTS[g.lot] || { ic: '🎁', nom: g.lot };
      corps = `<p class="av-g-lot"><span>${l.ic}</span><span>Ton lot : <b>${esc(l.nom)}</b></span></p>
        ${g.detail ? `<p class="av-g-detail ${g.lot === 'memoire' ? 'av-g-nb' : ''}">${esc(g.lot === 'memoire' ? par10(g.detail) : g.detail)}</p>` : ''}
        <p class="av-mut">C'est noté : le prof a reçu ton choix.</p>`;
    } else if (g.attend) {
      corps = `<p class="av-g-attend">⏳ Le ${g.attend === 1 ? '1<sup>er</sup>' : g.attend + '<sup>e</sup>'} de ta classe n'a pas encore choisi son lot. Reviens un peu plus tard : tu choisiras dès que ce sera ton tour.</p>
        ${lotsHtml(g, false)}
        <div class="av-row"><button type="button" class="av-btn av-sec" data-maj>Actualiser</button></div>`;
    } else {
      corps = `<p><b>C'est à toi de choisir ton lot !</b> Attention : ton choix est définitif.</p>${lotsHtml(g, true)}`;
    }
    box.innerHTML = `<div class="av-g-titre"><span class="av-g-coupe">🏆</span><div><h2>Bravo, tu as gagné !</h2>
      <p>Tu termines à la <b>${place} place</b> de ta classe au calendrier de l'Avent.</p></div></div>${corps}`;
    box.querySelectorAll('[data-lot]').forEach((b) => (b.onclick = () => choisirLot(b.dataset.lot)));
    const maj = $('[data-maj]', box);
    if (maj) maj.onclick = async () => { maj.disabled = true; await charger(); dessinerCalendrier(); };
    if (!box.dataset.fete) { box.dataset.fete = '1'; confettis(); }
  }
  function lotsHtml(g, actif) {
    return `<div class="av-g-lots">${Object.keys(LOTS).map((k) => {
      const l = LOTS[k], pris = g.pris.includes(k);
      return `<button type="button" class="av-g-choix" ${actif && !pris ? `data-lot="${k}"` : 'disabled'}><span>${l.ic}</span><b>${esc(l.nom)}</b><small>${pris ? 'déjà pris' : esc(l.txt)}</small></button>`;
    }).join('')}</div>`;
  }
  function confettis() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('div'); c.className = 'av-confettis'; c.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('i');
      s.style.left = (i * 37) % 100 + '%'; s.style.animationDelay = (i % 10) * 0.12 + 's';
      s.style.background = ['#e9c46a', '#c8312f', '#1f7a4d', '#fff', '#2d5a9c'][i % 5];
      s.style.transform = `rotate(${i * 47}deg)`;
      c.appendChild(s);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 4500);
  }
  function choisirLot(k) {
    const l = LOTS[k], ov = calque();
    ov.veil.classList.remove('nocopy');   // on peut coller son nombre
    let champ = '';
    if (k === 'memoire') champ = `<p>Écris un nombre de <b>100 chiffres pile</b>. Le prof devra le retenir de tête et le réciter devant la classe !</p>
      <textarea class="av-g-saisie av-g-nbs" rows="4" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="Tape tes 100 chiffres ici"></textarea>
      <p class="av-g-compte"></p>
      <p><button type="button" class="av-lien" data-pi>💡 Pas d'idée ? Prends les 100 premières décimales de π</button></p>`;
    else if (k === 'musique') champ = `<p>Quelle musique aimerais-tu ? (calme ou instrumentale ; tu pourras en reparler avec le prof)</p>
      <input class="av-g-saisie" maxlength="200" placeholder="Titre, artiste… (facultatif)">`;
    else if (k === 'jeu') champ = `<p>Quelle est ton idée de jeu de maths ? (tu pourras en reparler avec le prof)</p>
      <textarea class="av-g-saisie" rows="3" maxlength="200" placeholder="Ton idée… (facultatif)"></textarea>`;
    else champ = `<p>${esc(l.txt)} Si tu restes efficace et concentré (le prof peut l'annuler sinon).</p>`;
    ov.box.innerHTML = `<div class="av-intro av-g-fen"><div class="av-g-ic">${l.ic}</div><h2>${esc(l.nom)}</h2>${champ}
      <p class="av-ko av-perr"></p>
      <div class="av-row"><button type="button" class="av-btn av-sec" data-x>Retour</button><button type="button" class="av-btn" data-go>Je choisis ce lot</button></div></div>`;
    const saisie = $('.av-g-saisie', ov.box), go = $('[data-go]', ov.box), err = $('.av-perr', ov.box);
    $('[data-x]', ov.box).onclick = ov.fermer;
    if (k === 'memoire') {
      const compte = $('.av-g-compte', ov.box);
      const maj = () => {
        const v = saisie.value.replace(/\D/g, '');
        if (v !== saisie.value) saisie.value = v;   // seulement des chiffres
        const n = v.length;
        compte.innerHTML = n === 100 ? (v[0] === '0' ? '⚠ 100 chiffres, mais un nombre ne commence pas par 0.' : '✔ <b>100 chiffres pile !</b>')
          : `<b>${n}</b> / 100 chiffres${n > 100 ? ` : enlève-en ${n - 100}` : n ? ` : encore ${100 - n}` : ''}`;
        compte.className = 'av-g-compte' + (n === 100 && v[0] !== '0' ? ' ok' : n > 100 ? ' trop' : '');
        go.disabled = !(n === 100 && v[0] !== '0');
      };
      saisie.oninput = maj;
      $('[data-pi]', ov.box).onclick = () => { saisie.value = PI100; maj(); };
      maj();
    }
    setTimeout(() => saisie && saisie.focus(), 50);
    go.onclick = async () => {
      const detail = saisie ? saisie.value.trim() : '';
      if (!confirm(`Choisir « ${l.nom} » ? Ton choix est définitif.`)) return;
      go.disabled = true; err.textContent = '';
      try {
        const r = await Suivi.appel('avent_choisir', { lot: k, detail });
        if (ETAT) ETAT.gagne = r.gagne;
        ov.fermer();
        toast('🎁 Lot choisi !');
      } catch (e) {
        err.textContent = e.message; go.disabled = false;
        await charger(); dessinerGagne();   // un lot vient peut-être d'être pris, ou ce n'est pas encore ton tour
      }
    };
  }

  /* ---------- ouvrir une case ---------- */
  function ouvrir(j) {
    const inf = infos(j);
    if (inf.cle === 'verrou') { toast(`Patience : la case ${j} s'ouvre le ${j} décembre.`); return; }
    if (inf.cle === 'invite') {
      if (Suivi.connecte()) toast('Pas de connexion au serveur : réessaie plus tard.');
      else { toast('Connecte-toi avec ta carte pour ouvrir les cases.'); Suivi.ouvrir(); }
      return;
    }
    const e = ETOILES(j), concours = ['jour', 'ratt', 'encours'].includes(inf.cle);
    const ov = calque();
    let texte;
    if (inf.cle === 'encours' && inf.l.rouverte) texte = "Le prof a rouvert cette case pour toi. <b>Le chrono démarre dès que tu l'ouvres.</b> Une seule réponse compte (moitié des points si ce n'est pas le jour même).";
    else if (inf.cle === 'encours') texte = 'Tu as déjà ouvert cette case : le chrono a continué. Reprends vite !';
    else if (concours) texte = `<b>Le chrono démarre dès que tu ouvres la case</b> et ne s'arrête pas si tu fermes la page. Une seule réponse compte pour les points${inf.cle === 'ratt' ? ' (rattrapage : moitié des points)' : ''}.`;
    else if (inf.cle === 'jourAnon') texte = 'Tu n\'es pas connecté : pas de points, et la correction de la case du jour s\'affichera <b>demain</b>.';
    else if (inf.cle === 'ferme') texte = 'Cette case est fermée : sa réponse a été donnée en classe. Entraînement : pas de points.';
    else texte = 'Entraînement : pas de points, juste pour le plaisir de chercher.';
    ov.box.innerHTML = `<div class="av-intro">
      <div class="av-intro-num">${j}</div>
      <p class="av-intro-et">${'★'.repeat(e)} · ${Math.floor(DUREE[e] / 60)} min${DUREE[e] % 60 ? ' ' + (DUREE[e] % 60) + ' s' : ''}${concours ? ` · ${PTS[e]} points (+1 si tu es rapide)` : ''}</p>
      <p>${texte}</p>
      <div class="av-row"><button type="button" class="av-btn av-sec" data-x>Plus tard</button><button type="button" class="av-btn" data-go>${inf.cle === 'encours' && !inf.l.rouverte ? 'Reprendre' : 'Ouvrir la case'}</button></div></div>`;
    ov.box.querySelector('[data-x]').onclick = ov.fermer;
    ov.box.querySelector('[data-go]').onclick = async (ev) => {
      ev.target.disabled = true;
      if (!concours) { jouer(ov, j, { mode: inf.cle === 'jourAnon' ? 'anon' : 'entr', reste: DUREE[e], duree: DUREE[e] }); return; }
      try {
        const r = await Suivi.appel('avent_ouvrir', { jour: j });
        if (r.fini) { await charger(); resultatSeul(ov, j, r); return; }
        jouer(ov, j, { mode: 'concours', reste: r.reste, duree: r.duree, ratt: r.rattrapage });
      } catch (err) { ev.target.disabled = false; ov.box.querySelector('p:last-of-type').innerHTML = `<span class="av-ko">⚠ ${esc(err.message)}</span>`; }
    };
  }
  function calque() {
    const veil = document.createElement('div');
    veil.className = 'av-veil nocopy';
    veil.innerHTML = '<div class="av-box" role="dialog" aria-modal="true"></div>';
    document.body.appendChild(veil);
    document.body.classList.add('av-ouvert');
    const stop = (e) => e.preventDefault();
    ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach((t) => veil.addEventListener(t, stop));
    const o = { veil, box: veil.firstChild, fermer: () => { if (o.timer) clearInterval(o.timer); veil.remove(); document.body.classList.remove('av-ouvert'); document.removeEventListener('keydown', o.key || (() => {})); dessinerCalendrier(); } };
    return o;
  }

  /* ---------- jouer ---------- */
  function jouer(ov, j, opt) {
    const en = E[j], e = ETOILES(j);
    const modeTxt = { concours: opt.ratt ? 'Rattrapage · ½ points' : 'Pour les points', entr: 'Entraînement', anon: 'Entraînement' }[opt.mode];
    ov.box.innerHTML = `<div class="av-jeu">
      <div class="av-haut"><span class="av-badge">Case ${j} · ${'★'.repeat(e)}</span><span class="av-mode">${modeTxt}</span>
        <span class="av-chrono" aria-live="off"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" class="av-c0"/><circle cx="20" cy="20" r="17" class="av-c1"/></svg><b></b></span>
        <button type="button" class="av-x" title="Fermer" aria-label="Fermer">✕</button></div>
      <div class="av-scene"></div>
      <div class="av-rep"></div></div>`;
    const F = figure(j, $('.av-scene', ov.box));
    const zone = $('.av-rep', ov.box);
    let choix = null, nombre = '', fini = false;

    if (en.type === 'nombre') {
      zone.innerHTML = `<div class="av-ecran" aria-live="polite">&nbsp;</div><div class="av-pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✔'].map((k) => `<button type="button" data-k="${k}" class="${k === '✔' ? 'av-ok' : ''}">${k}</button>`).join('')}</div>`;
      const ecran = $('.av-ecran', zone), maj = () => { ecran.innerHTML = nombre || '&nbsp;'; };
      const touche = (k) => {
        if (fini) return;
        if (k === '⌫') nombre = nombre.slice(0, -1); else if (k === '✔') { if (nombre) envoyer(nombre); return; } else if (nombre.length < 9) nombre = (nombre === '0' ? '' : nombre) + k;
        maj();
      };
      zone.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => touche(b.dataset.k)));
      ov.key = (ev) => { if (/^[0-9]$/.test(ev.key)) touche(ev.key); else if (ev.key === 'Backspace') touche('⌫'); else if (ev.key === 'Enter') touche('✔'); };
      document.addEventListener('keydown', ov.key);
    } else if (en.type === 'choix') {
      const box = en.optBox ? `style="--box:${en.optBox}px"` : '';
      zone.innerHTML = `<div class="av-choix ${en.optDraw ? 'av-choix-fig' : ''}" ${box}>${en.options.map((o) => `<button type="button" data-k="${esc(o.k)}">${en.optDraw ? `<b>${esc(o.k.length === 1 ? o.k : '')}</b>` : ''}${optionHtml(j, o)}</button>`).join('')}</div>
        <button type="button" class="av-btn av-valider" disabled>Valider</button>`;
      zone.querySelectorAll('[data-k]').forEach((b) => {
        const o = en.options.find((x) => String(x.k) === b.dataset.k);
        if (en.optDraw) {
          const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', `0 0 ${en.optBox} ${en.optBox}`); b.prepend(s);
          const g = document.createElementNS(NS, 'g'); s.appendChild(g); en.optDraw(outils(s), o, g);
        }
        b.onclick = () => { if (fini) return; choix = b.dataset.k; zone.querySelectorAll('[data-k]').forEach((x) => x.classList.toggle('sel', x === b)); $('.av-valider', zone).disabled = false; };
      });
      $('.av-valider', zone).onclick = () => { if (choix) envoyer(choix); };
    } else {
      zone.innerHTML = '<button type="button" class="av-btn av-valider">Valider</button>';
      $('.av-valider', zone).onclick = () => envoyer([...F.sel].sort().join(','));
    }

    // chrono
    const fin = Date.now() + opt.reste * 1000, rond = $('.av-c1', ov.box), lab = $('.av-chrono b', ov.box), L = 2 * Math.PI * 17;
    rond.style.strokeDasharray = L;
    const tic = () => {
      const r = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      lab.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
      rond.style.strokeDashoffset = L * (1 - r / opt.duree);
      $('.av-chrono', ov.box).classList.toggle('av-urgent', r <= 30);
      if (r <= 0 && !fini) envoyer(en.type === 'nombre' ? nombre : en.type === 'choix' ? (choix || '') : [...F.sel].sort().join(','), true);
    };
    tic(); ov.timer = setInterval(tic, 250);

    $('.av-x', ov.box).onclick = () => {
      if (!fini && opt.mode === 'concours' && !confirm('Le chrono continue même si tu fermes la case. Fermer quand même ?')) return;
      ov.fermer();
    };

    async function envoyer(rep, auto) {
      if (fini) return;
      fini = true; F.fige = true; clearInterval(ov.timer);
      zone.querySelectorAll('button').forEach((b) => (b.disabled = true));
      zone.insertAdjacentHTML('beforeend', '<p class="av-attente">⏳ Correction…</p>');
      let r;
      try {
        if (opt.mode === 'concours') r = await Suivi.appel('avent_repondre', { jour: j, rep });
        else r = await Suivi.appel('avent_verifier', { jour: j, rep, niveau: NIV, ptoken: ptoken() || undefined });
      } catch (err) {
        $('.av-attente', zone).innerHTML = `<span class="av-ko">⚠ ${esc(err.message)}</span> <button type="button" class="av-btn av-sec av-retry">Réessayer</button>`;
        $('.av-retry', zone).onclick = () => { fini = false; $('.av-attente', zone).remove(); envoyer(rep, auto); };
        return;
      }
      const { all, a } = local();
      if (r.attendre) {
        a[j] = { rep, ts: Date.now() }; setJ(LOCAL, all);
        zone.innerHTML = `<div class="av-res"><p class="av-gros">📮 Réponse gardée !</p><p>Reviens demain : la correction de cette case s'affichera ici.${auto && !rep ? ' (Le temps est écoulé.)' : ''}</p>
          <p class="av-mut">Connecte-toi avec ta carte pour gagner des points les prochains jours.</p>
          <div class="av-row"><button type="button" class="av-btn" data-x>Retour au calendrier</button></div></div>`;
        $('[data-x]', zone).onclick = ov.fermer;
        return;
      }
      if (opt.mode !== 'concours') { a[j] = Object.assign(a[j] || {}, { rep, ok: !!r.juste, ts: Date.now() }); setJ(LOCAL, all); }
      if (opt.mode === 'concours') await charger();
      montrerCorrection(ov, F, j, rep, r, opt.mode === 'concours', auto);
    }
  }

  function texteReponse(j, r) {
    const en = E[j];
    if (en.type === 'nombre') return `<b>${esc(r)}</b>`;
    if (en.type === 'choix') { const o = en.options.find((x) => String(x.k) === String(r)); return o ? (o.frac ? `<b>${o.frac[0]}/${o.frac[1]}</b>` : `<b>${esc(o.label || 'réponse ' + o.k)}</b>`) : esc(r); }
    return 'en <b>doré</b> sur la figure';
  }
  function montrerCorrection(ov, F, j, rep, r, concours, auto) {
    const en = E[j], zone = $('.av-rep', ov.box);
    if (en.type === 'clic') {
      const att = String(r.r).split(',');
      F.clics.forEach((node, id) => {
        const bb = node.getBBox();
        if (att.includes(id)) F.e('rect', { x: bb.x - 2, y: bb.y - 2, width: bb.width + 4, height: bb.height + 4, rx: 4, fill: 'none', stroke: C.or, 'stroke-width': 4, 'pointer-events': 'none' });
        else if (F.sel.has(id)) F.e('rect', { x: bb.x + 3, y: bb.y + 3, width: bb.width - 6, height: bb.height - 6, fill: 'none', stroke: C.rouge, 'stroke-width': 3, 'stroke-dasharray': '4 3', 'pointer-events': 'none' });
      });
    }
    if (en.type === 'choix') zone.querySelectorAll('[data-k]').forEach((b) => { if (b.dataset.k === String(r.r)) b.classList.add('juste'); else if (b.dataset.k === rep) b.classList.add('faux'); });
    const titre = r.juste ? '✔ Bravo, c\'est juste !' : (concours && r.atemps === false) || (auto && !rep) ? '⏱ Temps écoulé…' : '✘ Pas tout à fait…';
    const pts = concours ? `<p class="av-pts">${r.juste ? `+ ${fmtPts(r.pts)} point${r.pts > 1 ? 's' : ''}` : '0 point'}</p>` : '';
    const html = `<div class="av-res ${r.juste ? 'av-res-ok' : 'av-res-ko'}"><p class="av-gros">${titre}</p>${pts}
      <p>La réponse : ${texteReponse(j, r.r)}${!r.juste && rep && en.type === 'nombre' ? ` (tu as répondu ${esc(rep)})` : ''}.</p>
      <p class="av-corr">💡 ${esc(r.corr)}</p>
      <div class="av-row"><button type="button" class="av-btn" data-x>Retour au calendrier</button></div></div>`;
    if (en.type === 'choix') zone.querySelector('.av-valider').outerHTML = html; else zone.innerHTML = html;
    $('.av-attente', zone) && $('.av-attente', zone).remove();
    $('[data-x]', zone).onclick = ov.fermer;
  }
  /* une case déjà jouée pour les points : on montre la correction sans rejouer */
  function resultatSeul(ov, j, r) {
    ov.box.innerHTML = '<div class="av-jeu"><div class="av-haut"><span class="av-badge">Case ' + j + '</span><span class="av-mode">déjà jouée</span><button type="button" class="av-x">✕</button></div><div class="av-scene"></div><div class="av-rep"></div></div>';
    const F = figure(j, $('.av-scene', ov.box)); F.fige = true;
    $('.av-x', ov.box).onclick = ov.fermer;
    montrerCorrection(ov, F, j, r.rep, { juste: r.ligne ? !!r.ligne.ok : r.juste, pts: r.ligne ? r.ligne.pts : r.pts, r: r.r, corr: r.corr, atemps: r.atemps }, true);
  }

  /* ---------- petites choses ---------- */
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'av-toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.classList.add('on'), 10); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, 2600);
  }
  /* réponses d'entraînement de la case du jour gardées sur l'appareil : leur correction arrive le lendemain */
  async function corrigerEnAttente() {
    const { all, a } = local(), st = etat();
    let chg = false;
    for (const j of Object.keys(a).map(Number)) {
      if (a[j].ok !== undefined || (st.duJour && j === st.duJour)) continue;   // case du jour : correction demain
      try { const r = await Suivi.appel('avent_verifier', { jour: j, rep: a[j].rep, niveau: NIV }); if (!r.attendre) { a[j].ok = !!r.juste; chg = true; } } catch (e) { break; }
    }
    if (chg) { setJ(LOCAL, all); dessinerCalendrier(); }
  }
  async function charger() {
    try { ETAT = await Suivi.appel('avent_etat', {}); horsLigne = false; }
    catch (e) { ETAT = null; horsLigne = true; }
  }
  function modeProf() {
    const ov = calque();
    ov.box.innerHTML = `<div class="av-intro"><h2>🔑 Mode prof</h2><p>Pour essayer toutes les cases avant leur date (rien n'est compté). Ton code prof du suivi :</p>
      <input type="password" class="av-pcode" autocomplete="current-password"><p class="av-ko av-perr"></p>
      <div class="av-row"><button type="button" class="av-btn av-sec" data-x>Annuler</button><button type="button" class="av-btn" data-go>Entrer</button></div>
      <p class="av-mut">Classement et résultats : <a href="https://aurarush.alwaysdata.net/suivi/" target="_blank" rel="noopener">espace prof du suivi</a> → 🎄 Calendrier de l'Avent.</p></div>`;
    const i = $('.av-pcode', ov.box);
    ov.veil.classList.remove('nocopy');
    const go = async () => {
      try { const r = await Suivi.appel('prof_login', { code: i.value }); sessionStorage.setItem('suivi-ptoken', r.ptoken); ov.fermer(); }
      catch (e) { $('.av-perr', ov.box).textContent = e.message; }
    };
    $('[data-go]', ov.box).onclick = go; i.onkeydown = (e) => { if (e.key === 'Enter') go(); };
    $('[data-x]', ov.box).onclick = ov.fermer;
    setTimeout(() => i.focus(), 50);
  }

  /* ---------- démarrage ---------- */
  async function demarrer() {
    $('#av-prof').onclick = modeProf;
    dessinerCalendrier();
    await charger();
    dessinerCalendrier();
    corrigerEnAttente();
    Suivi.onChange(() => charger().then(dessinerCalendrier));
    // une nouvelle case peut s'ouvrir à minuit, page restée ouverte
    setInterval(async () => { const avant = etat().ouvertes; await charger(); if (etat().ouvertes !== avant) dessinerCalendrier(); else dessinerGagne(); }, 10 * 60 * 1000);
    // un des 3 premiers attend son tour pour choisir son lot : on regarde souvent si c'est à lui
    setInterval(async () => { if (ETAT && ETAT.gagne && ETAT.gagne.attend && !document.hidden && !document.body.classList.contains('av-ouvert')) { await charger(); dessinerGagne(); } }, 30 * 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();

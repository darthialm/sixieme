'use strict';
/* =========================================================
   CALQUE — figures en chaîne (jeu en ligne, à partir de 2 joueurs)
   Une figure passe de main en main : un joueur écrit son programme de construction (avec des étiquettes),
   le suivant la retrace d'après ce programme, le suivant la décrit à nouveau… À la fin, on superpose le premier
   et le dernier calque, et on cherche à quel maillon la figure a changé.
   - On HÉBERGE une partie (code à 4 lettres) ou on la REJOINT. En classe, le prof héberge (sans jouer) et projette ;
     à la maison, un élève héberge et joue.
   - Modes : « Programme » (la chaîne ci-dessus, à partir d'une figure tirée au sort) et « Mémoire » (tout le monde voit la
     même figure 15, 30 ou 45 s, avec plus de mesures qu'il n'en faut, puis la retrace sans modèle ; on superpose).
     L'hôte coche les familles de figures (FAM) que la classe sait tracer.
   - Les tracés se font avec la planche du site (../planche.js) : règle, compas, équerre, rapporteur…
   Serveur : ../../calque-serveur (alwaysdata). Dossier IDENTIQUE dans « site 6eme » et « site 5eme ».
   ========================================================= */
(function () {
  const API = (() => {
    const q = new URLSearchParams(location.search).get('api');
    if (q && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(q)) return q;
    return /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8840/api.php' : 'https://aurarush.alwaysdata.net/calque/api.php';
  })();
  const KEY = 'calque-partie';
  const app = document.getElementById('app');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r = app) => r.querySelector(s);
  const $$ = (s, r = app) => [...r.querySelectorAll(s)];
  const fr = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

  let S = null;          // { code, pid, tok } : ma place dans la partie
  let V = null;          // dernière vue reçue du serveur
  let off = 0;           // heure du serveur − heure de l'appareil (s)
  let pollT = 0;
  const ui = { cle: '', tr: -1, entree: undefined, board: null, prog: null, envoye: -1, cv: -1, chaines: null, envoiEnCours: false, mem: null, bil: null, sel: null };

  /* ---------- serveur ---------- */
  async function api(a, data = {}) {
    let r;
    try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a, ...data }) }); }
    catch (e) { const er = new Error('Pas de connexion au serveur.'); er.reseau = true; throw er; }
    let j; try { j = await r.json(); } catch (e) { throw new Error('Le serveur ne répond pas correctement.'); }
    if (!j.ok) { const er = new Error(j.error || 'Erreur.'); er.code = r.status; throw er; }
    return j;
  }
  const moi = () => ({ code: S.code, pid: S.pid, tok: S.tok });
  function garder() { try { localStorage.setItem(KEY, JSON.stringify({ ...S, t: Date.now() })); } catch (e) { /* rien */ } }
  function oublier() { S = null; V = null; try { localStorage.removeItem(KEY); } catch (e) { /* rien */ } }
  function reprise() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && Date.now() - s.t < 6 * 3600e3) return s; } catch (e) { /* rien */ }
    return null;
  }
  function reseau(ok) {
    let b = document.querySelector('.reseau');
    if (ok) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.className = 'reseau'; b.textContent = '📡 Connexion perdue… je réessaie.'; document.body.appendChild(b); }
  }
  async function poll() {
    clearTimeout(pollT);
    if (!S) return;
    try {
      const v = await api('etat', { ...moi(), tr: ui.tr, cv: ui.cv });
      reseau(true); vue(v);
    } catch (e) {
      if (e.code === 403 || e.code === 404) { oublier(); accueil(e.message); return; }
      reseau(false);
    }
    pollT = setTimeout(poll, V && V.phase === 'revele' ? 2000 : 1400);
  }
  const maintenant = () => Date.now() / 1000 + off;
  const nomDe = (pid) => { const j = V && V.joueurs.find((x) => x.id === pid); return j ? j.nom : '?'; };
  const suisHote = () => V && S && V.hote === S.pid;

  /* ---------- dessins communs ---------- */
  const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="9" width="28" height="30" rx="2" fill="#fff" stroke="#c9bfa8"/><rect x="15" y="5" width="28" height="30" rx="2" fill="rgba(220,235,250,.6)" stroke="#9fb4cc" stroke-width="1.2"/><path d="M10 33 L26 15 L29 33 Z" fill="none" stroke="#1d5fa8" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 29 L34 11 L38 30 Z" fill="none" stroke="#e8590c" stroke-width="2.2" stroke-dasharray="4 2.5" stroke-linejoin="round"/></svg>`;
  function tete() {
    const info = S && V ? `<span class="code-mini">${esc(V.code)}</span> · ${esc(V.moi.nom)} <button type="button" class="bt small" data-quitter style="margin-left:8px">Quitter</button>` : '';
    return `<header class="tete"><div class="logo">${LOGO}<span>Calque</span></div><div class="info">${info}</div></header>`;
  }
  function brancherQuitter() {
    const b = $('[data-quitter]'); if (!b) return;
    b.addEventListener('click', async () => {
      if (!confirm('Quitter cette partie ?')) return;
      try { await api('quitter', moi()); } catch (e) { /* rien */ }
      oublier(); clearTimeout(pollT); accueil();
    });
  }
  function ecran(html) { app.classList.toggle('large', !!(V && V.phase === 'revele')); app.innerHTML = tete() + html; brancherQuitter(); }

  /* =========================================================
     ACCUEIL
     ========================================================= */
  const DEMO = (() => {
    const tri = (cls, d = '') => `<svg viewBox="0 0 100 70"><path d="M15 58 L80 58 L40 14 Z" class="${cls}" ${d}/></svg>`;
    const txt = `<svg viewBox="0 0 100 70"><text x="8" y="20" class="ptxt">Trace [AB]…</text><text x="8" y="36" class="ptxt">AB = 6,5 cm</text><text x="8" y="52" class="ptxt">l'angle BAC…</text></svg>`;
    const tri2 = `<svg viewBox="0 0 100 70"><path d="M15 58 L82 56 L46 12 Z" class="dt2"/></svg>`;
    const sup = `<svg viewBox="0 0 100 70"><path d="M15 58 L80 58 L40 14 Z" class="dt"/><path d="M15 58 L82 56 L46 12 Z" class="dt2" stroke-dasharray="5 3"/></svg>`;
    return `<div class="demo" aria-hidden="true">
      <div class="pas">${tri('dt')}une figure</div><span class="fl">→</span>
      <div class="pas">${txt}📝 on la décrit</div><span class="fl">→</span>
      <div class="pas">${tri2}✏️ on la retrace</div><span class="fl">→</span>
      <div class="pas">${txt}📝 … et ainsi de suite</div><span class="fl">→</span>
      <div class="pas">${sup}🔍 on superpose</div></div>`;
  })();
  function accueil(erreur = '') {
    clearTimeout(pollT); ui.cle = '';
    ecran(`<section class="calque">${DEMO}
      <p class="muted" style="text-align:center;margin:6px 0 0">Une figure passe de main en main. À la fin, on pose le dernier calque sur le premier : est-ce encore la même ?</p></section>
      <div class="choix">
        <button type="button" class="bt go" data-go="h">🏠 Héberger une partie<small>Je crée la partie, les autres me rejoignent avec le code</small></button>
        <button type="button" class="bt" data-go="r">🔑 Rejoindre une partie<small>J'ai un code de 4 lettres</small></button>
      </div><p class="err">${esc(erreur)}</p>`);
    $('[data-go="h"]').addEventListener('click', heberger);
    $('[data-go="r"]').addEventListener('click', () => rejoindre());
  }

  const MODES = {
    programme: ['📝 Programme', 'La figure passe de main en main : on la décrit, on la retrace, on la décrit…'],
    memoire: ['🧠 Mémoire', 'Tout le monde voit la même figure quelques secondes, puis la retrace sans modèle.'],
  };
  const FAM = { tri: 'Triangles', tripart: 'Triangles particuliers', droites: 'Parallèles et perpendiculaires', cercles: 'Cercles', quadri: 'Rectangle, carré, losange', para: 'Parallélogrammes', comp: 'Figures composées' };
  const CAS = { '3c': '3 côtés', '2c1a': '2 côtés et 1 angle', '1c2a': '1 côté et 2 angles', choix: 'Au choix' };
  const triSeul = (R) => R.fam.length === 1 && R.fam[0] === 'tri';
  const RYTHMES = { court: 'Rapide', normal: 'Normal', long: 'Tranquille' };
  function reglagesHTML(R, { joue = true, avecJoue = true } = {}) {
    const seg = (k, vals, cur) => `<div class="seg" data-k="${k}">${Object.entries(vals).map(([v, t]) => `<button type="button" data-v="${v}" class="${String(cur) === v ? 'on' : ''}">${t}</button>`).join('')}</div>`;
    return `<label class="ch">Mode de jeu</label>
      <div class="cartes">${Object.entries(MODES).map(([k, [t, d]]) => `<button type="button" class="carte${R.mode === k ? ' on' : ''}" data-mode="${k}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
      <label class="ch">Figures <span class="muted small">(tirées au sort parmi celles que tu coches)</span></label>
      <div class="fams">${Object.entries(FAM).map(([k, t]) => `<button type="button" class="fam${R.fam.includes(k) ? ' on' : ''}" data-fam="${k}" aria-pressed="${R.fam.includes(k)}">${t}</button>`).join('')}</div>
      <div data-si="cas"><label class="ch">Ce qu'on donne dans le programme</label>${seg('cas', CAS, R.cas)}</div>
      <div data-si="memoire"><label class="ch">La figure reste visible</label>${seg('voir', { 15: '15 s', 30: '30 s', 45: '45 s' }, R.voir)}
        <label class="ch">Nombre de figures</label>${seg('manches', { 1: '1', 3: '3', 5: '5' }, R.manches)}</div>
      <div data-si="programme"><label class="ch">Groupes de</label>${seg('groupe', { 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8' }, R.groupe)}
        <p class="small muted" style="margin:4px 0 0">Les joueurs sont répartis au hasard. Chaque groupe fait passer ses figures en cercle.</p></div>
      <label class="ch">Temps pour tracer et pour écrire</label>${seg('rythme', RYTHMES, R.rythme)}
      ${avecJoue ? `<label class="toggle"><input type="checkbox" data-joue${joue ? ' checked' : ''}> Je joue aussi <span class="muted small">(décoche si tu projettes la partie au tableau)</span></label>` : ''}`;
  }
  /** branche les réglages ; onChange(R) à chaque changement */
  function brancherReglages(root, R, onChange) {
    const montrerUtiles = () => {
      const oui = { cas: R.mode === 'programme' && triSeul(R), memoire: R.mode === 'memoire', programme: R.mode === 'programme' };
      $$('[data-si]', root).forEach((x) => { x.hidden = !oui[x.dataset.si]; });
    };
    montrerUtiles();
    root.addEventListener('click', (e) => {
      const fa = e.target.closest('[data-fam]');
      if (fa) {
        const k = fa.dataset.fam, on = !R.fam.includes(k);
        if (!on && R.fam.length === 1) return;   // au moins une famille
        R.fam = Object.keys(FAM).filter((x) => (x === k ? on : R.fam.includes(x)));
        fa.classList.toggle('on', on); fa.setAttribute('aria-pressed', on); montrerUtiles(); onChange(R); return;
      }
      const m = e.target.closest('[data-mode]');
      if (m) { R.mode = m.dataset.mode; $$('[data-mode]', root).forEach((x) => x.classList.toggle('on', x === m)); montrerUtiles(); onChange(R); return; }
      const b = e.target.closest('.seg button');
      if (b) { const k = b.parentElement.dataset.k; R[k] = ['groupe', 'voir', 'manches'].includes(k) ? Number(b.dataset.v) : b.dataset.v; $$('button', b.parentElement).forEach((x) => x.classList.toggle('on', x === b)); onChange(R); }
    });
    const j = $('[data-joue]', root);
    if (j) j.addEventListener('change', () => { R.joue = j.checked; onChange(R); });
  }

  function heberger() {
    const R = { mode: 'programme', fam: ['tri'], cas: 'choix', groupe: 5, rythme: 'normal', voir: 30, manches: 3, joue: true };
    ecran(`<section class="calque"><h2>🏠 Héberger une partie</h2>
      <label class="ch" for="nom">Ton prénom ou un pseudo</label><input id="nom" class="tx" maxlength="16" autocomplete="off">
      <div id="reg">${reglagesHTML(R)}</div>
      <div class="row between" style="margin-top:16px"><button type="button" class="bt" data-retour>← Retour</button><button type="button" class="bt go" data-creer>Créer la partie</button></div>
      <p class="err"></p></section>`);
    brancherReglages($('#reg'), R, () => {});
    $('[data-retour]').addEventListener('click', () => accueil());
    const go = async () => {
      const nom = $('#nom').value.trim(); if (!nom) { $('.err').textContent = 'Écris ton prénom ou un pseudo.'; $('#nom').focus(); return; }
      $('[data-creer]').disabled = true;
      try { const r = await api('creer', { nom, ...R }); S = { code: r.code, pid: r.pid, tok: r.tok }; garder(); poll(); }
      catch (e) { $('.err').textContent = e.message; $('[data-creer]').disabled = false; }
    };
    $('[data-creer]').addEventListener('click', go);
    $('#nom').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    $('#nom').focus();
  }

  function rejoindre(code = '') {
    ecran(`<section class="calque"><h2>🔑 Rejoindre une partie</h2>
      <label class="ch" for="code">Code de la partie</label><input id="code" class="tx code" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(code)}">
      <label class="ch" for="nom">Ton prénom ou un pseudo</label><input id="nom" class="tx" maxlength="16" autocomplete="off">
      <div class="row between" style="margin-top:16px"><button type="button" class="bt" data-retour>← Retour</button><button type="button" class="bt go" data-ok>Rejoindre</button></div>
      <p class="err"></p></section>`);
    $('[data-retour]').addEventListener('click', () => accueil());
    const go = async () => {
      const c = $('#code').value.replace(/[^a-z]/gi, '').toUpperCase(), nom = $('#nom').value.trim();
      if (c.length !== 4) { $('.err').textContent = 'Le code a 4 lettres.'; $('#code').focus(); return; }
      if (!nom) { $('.err').textContent = 'Écris ton prénom ou un pseudo.'; $('#nom').focus(); return; }
      $('[data-ok]').disabled = true;
      try { const r = await api('rejoindre', { code: c, nom }); S = { code: c, pid: r.pid, tok: r.tok }; garder(); poll(); }
      catch (e) { $('.err').textContent = e.message; $('[data-ok]').disabled = false; }
    };
    $('[data-ok]').addEventListener('click', go);
    $$('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); }));
    $('#code').addEventListener('input', (e) => { e.target.value = e.target.value.replace(/[^a-z]/gi, '').toUpperCase(); });
    (code ? $('#nom') : $('#code')).focus();
  }

  /* =========================================================
     ROUTAGE SELON LA PHASE
     ========================================================= */
  function vue(v) {
    off = v.now - Date.now() / 1000;
    const phaseAvant = V && V.phase;
    V = v;
    if (phaseAvant === 'revele' && v.phase === 'jeu') { // nouvelle manche, ou nouvelle partie lancée très vite
      ui.envoye = -1; ui.cle = ''; ui.trRecu = -2; ui.entree = null;
      if (ui.tr === v.r && v.tache) { ui.tr = -1; poll(); return; }
    }
    if (v.mem) { ui.mem = v.mem; ui.cv = v.cv; ui.bil = null; ui.sel = null; }
    if (v.chaines) { ui.chaines = v.chaines; ui.cv = v.cv; }
    if (v.tache && 'entree' in v.tache) { ui.entree = v.tache.entree; ui.trRecu = v.r; }
    if (phaseAvant !== v.phase) ui.cle = '';
    if (v.phase === 'salle') salle();
    else if (v.mode === 'memoire') { if (v.phase === 'jeu') jeuMemoire(); else reveleMemoire(); }
    else if (v.phase === 'jeu') jeu();
    else revele();
  }

  /* ---------- salle d'attente ---------- */
  function salle() {
    const hote = suisHote(), joueurs = V.joueurs;
    const cle = 'salle|' + JSON.stringify([joueurs, V.mode, V.fam, V.cas, V.groupe, V.rythme, V.voir, V.manches, hote]);
    if (cle === ui.cle) return; ui.cle = cle; ui.tr = -1; ui.envoye = -1; ui.cv = -1; ui.chaines = null;
    const nJ = joueurs.filter((j) => j.joue).length;
    const R = { mode: V.mode, fam: [...V.fam], cas: V.cas, groupe: V.groupe, rythme: V.rythme, voir: V.voir, manches: V.manches, joue: V.moi.joue };
    ecran(`<section class="calque" style="text-align:center"><p class="muted" style="margin:0 0 6px">Code de la partie</p><div class="gros-code">${esc(V.code)}</div>
      <p class="muted small" style="margin:8px 0 0">Les autres ouvrent le jeu Calque, touchent « Rejoindre » et tapent ce code.</p></section>
      <section class="calque"><h2>👥 Joueurs (${nJ})</h2>
      <div class="joueurs">${joueurs.map((j) => `<span class="joueur${j.id === V.hote ? ' hote' : ''}">${j.id === V.hote ? '🏠 ' : ''}${esc(j.nom)}${j.joue ? '' : ' <span class="muted small">(ne joue pas)</span>'}${hote && j.id !== V.hote ? `<button type="button" class="x" data-x="${j.id}" aria-label="Retirer ${esc(j.nom)}">✕</button>` : ''}</span>`).join('')}</div></section>
      ${hote ? `<section class="calque"><h2>⚙️ Réglages</h2><div id="reg">${reglagesHTML(R, { joue: V.moi.joue })}</div>
        <div class="row end" style="margin-top:16px"><button type="button" class="bt go" data-lancer${nJ < 2 ? ' disabled' : ''}>▶ Lancer la partie</button></div>
        <p class="small muted" style="text-align:right">${nJ < 2 ? 'Il faut au moins 2 joueurs.' : nJ === 2 && V.mode === 'programme' ? 'À 2, ça marche ; à partir de 3, c\'est plus drôle.' : ''}</p><p class="err"></p></section>`
      : `<section class="calque"><p class="attente">L'hôte va lancer la partie…</p><p class="small muted" style="margin:8px 0 0">Mode : <b>${MODES[V.mode][0]}</b>${V.mode === 'memoire' ? ` · figure visible ${V.voir} s` : triSeul(V) ? ` · ${CAS[V.cas]}` : ''} · ${V.fam.map((f) => FAM[f]).join(', ')}</p></section>`}`);
    $$('[data-x]').forEach((b) => b.addEventListener('click', async () => { try { await api('exclure', { ...moi(), qui: Number(b.dataset.x) }); poll(); } catch (e) { $('.err').textContent = e.message; } }));
    if (hote) {
      brancherReglages($('#reg'), R, async (r) => { try { await api('reglages', { ...moi(), ...r }); poll(); } catch (e) { $('.err').textContent = e.message; } });
      $('[data-lancer]').addEventListener('click', async (e) => { e.target.disabled = true; try { await api('lancer', moi()); poll(); } catch (er) { $('.err').textContent = er.message; e.target.disabled = false; } });
    }
  }

  /* =========================================================
     PENDANT LA PARTIE
     ========================================================= */
  const ROLE = {
    dessin: ['✏️', 'Trace la figure décrite', 'Suis le programme à la lettre, avec tes instruments.'],
    texte: ['📝', 'Écris le programme de construction', 'Mesure la figure avec tes instruments, puis écris le programme avec les étiquettes : le suivant devra la retracer sans la voir.'],
  };
  function jeu() {
    const T = V.tache, r = V.r, hote = suisHote();
    const fait = !T || T.rendu || ui.envoye === r;
    const cle = `jeu|${r}|${T ? 'j' : 'n'}|${fait ? 'f' : 'a'}|${hote}`;
    if (cle !== ui.cle) {
      ui.cle = cle;
      const tours = `<div class="tours">${Array.from({ length: V.R }, (_, i) => `<i class="${i < r ? 'f' : i === r ? 'c' : ''}"></i>`).join('')}</div>`;
      let corps = '';
      if (T && !fait) {
        const [ico, titre, aide] = ROLE[T.type];
        corps = `<section class="calque"><div class="barre"><div class="etape"><span class="ico">${ico}</span><div><h2>${titre}</h2><div class="small muted">${aide}</div></div></div><div class="chrono" id="chrono"></div></div>${tours}</section>
          <section class="calque" id="tache"></section>`;
      } else {
        corps = `<section class="calque"><div class="barre"><div class="etape"><span class="ico">${T ? '✅' : '🕰️'}</span><div><h2>${T ? 'Envoyé !' : 'La partie est en cours'}</h2><div class="small muted" id="faits"></div></div></div><div class="chrono" id="chrono"></div></div>${tours}
          <p class="attente" style="margin-top:12px">${T ? 'On attend les autres joueurs…' : 'Les joueurs travaillent.'}</p></section>`;
      }
      if (hote) corps += bordHTML(true);
      ecran(corps);
      if (T && !fait) monterTache(T, r);
      if (hote) brancherBord();
    }
    // parties qui bougent à chaque nouvelle vue
    const f = $('#faits'); if (f) f.textContent = `${V.faits} sur ${V.total} maillons rendus`;
    remplirBord(`Tour <b>${r + 1}</b> sur ${V.R}`);
  }
  /* tableau de bord de l'hôte */
  function bordHTML(chaine) {
    return `<section class="calque"><h2>🧭 Tableau de bord</h2><div id="bord"></div>
      <div class="row end" style="margin-top:12px"><button type="button" class="bt small" data-passer>⏭ Ne plus attendre${chaine ? ' (tour suivant)' : ''}</button>${chaine ? '<button type="button" class="bt small" data-finir>⏹ Arrêter et révéler</button>' : ''}</div></section>`;
  }
  function brancherBord() {
    const agir = (sel, question, a) => { const b = $(sel); if (b) b.addEventListener('click', async () => { if (confirm(question)) { try { await api(a, { ...moi(), r: V.r }); poll(); } catch (e) { alert(e.message); } } }); };
    agir('[data-passer]', V.mode === 'memoire' ? 'Passer tout de suite aux résultats ? Les figures pas encore envoyées seront perdues.' : 'Passer au tour suivant ? Les maillons pas encore envoyés seront perdus.', 'passer');
    agir('[data-finir]', 'Arrêter la partie et passer à la révélation ?', 'finir');
  }
  function remplirBord(titre) {
    const bord = $('#bord'); if (!bord) return;
    const enJeu = V.joueurs.filter((j) => j.joue), rendus = new Set(V.rendus || []);
    bord.innerHTML = `<p style="margin:0 0 6px">${titre} · <b>${V.faits}</b> / ${V.total} rendus</p>
      <div class="joueurs">${enJeu.map((j) => `<span class="joueur${rendus.has(j.id) ? ' fait' : ''}">${esc(j.nom)}</span>`).join('')}</div>`;
  }

  /* ---------- mode Mémoire : prêts ? → on regarde → on trace ---------- */
  const moment = () => { const t = maintenant(); return t < V.deb ? 'pret' : t < V.cache ? 'voir' : 'tracer'; };
  function jeuMemoire() {
    const T = V.tache, hote = suisHote(), r = V.r, m = moment();
    if (T && 'entree' in T) ui.tr = r;
    const fait = !T || T.rendu || ui.envoye === r;
    const cle = `mem|${r}|${m}|${T ? 'j' : 'n'}|${fait ? 'f' : 'a'}|${hote}`;
    if (cle !== ui.cle) {
      ui.cle = cle;
      const F = ui.trRecu === r ? ui.entree : null;
      const [ico, titre, aide] = m === 'pret' ? ['⏳', 'Prêts ?', 'Une figure va apparaître. Il y a trop de mesures : choisis celles à retenir.']
        : !T ? ['🕰️', m === 'voir' ? 'Les joueurs regardent la figure' : 'Les joueurs tracent', '']
        : m === 'voir' ? ['👀', 'Regarde bien !', 'Quelles mesures suffisent pour la retracer ?']
        : fait ? ['✅', 'Envoyé !', 'On attend les autres joueurs…'] : ['✏️', 'Retrace la figure de mémoire', 'Avec tes instruments et les mêmes noms de points.'];
      const points = Array.from({ length: V.R }, (_, i) => `<i class="${i < r ? 'f' : i === r ? 'c' : ''}"></i>`).join('');
      let corps = `<section class="calque"><div class="barre"><div class="etape"><span class="ico">${ico}</span><div><h2>${titre}</h2><div class="small muted">${aide}</div></div></div><div class="chrono" id="chrono"></div></div><div class="tours">${points}</div></section>`;
      if (T && m === 'voir') corps += `<section class="calque modele">${F ? sceneSVG([[F, 'mes']]) + infosHTML(F) : '<p class="casse-msg">La figure n\'est pas arrivée à temps. Tu pourras jouer la prochaine.</p>'}</section>`;
      if (T && m === 'tracer' && !fait) corps += `<section class="calque" id="tache"><div class="planche"></div>
        <div class="row between" style="margin-top:12px"><span class="compte" id="compte"></span><button type="button" class="bt go" data-envoyer>Envoyer ma figure ✓</button></div></section>`;
      if (hote) corps += bordHTML(false);
      ecran(corps);
      ui.board = null; ui.prog = null;
      if ($('#tache')) {
        ui.board = createBoard($('.planche'), { prot: true, names: T.noms, tool: 'seg', onChange: compte });
        compte(); $('[data-envoyer]').addEventListener('click', () => envoyer(false));
      }
      if (hote) brancherBord();
    }
    remplirBord(`Figure <b>${r + 1}</b> sur ${V.R}`);
  }
  const infosHTML = (F) => (F && F.txt ? `<ul class="infos">${F.txt.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '');

  /* chrono + envoi automatique à la fin du temps */
  setInterval(() => {
    const c = document.getElementById('chrono');
    if (!c || !V || V.phase !== 'jeu') return;
    const mem = V.mode === 'memoire', m = mem ? moment() : '';
    if (mem && ui.cle.split('|')[2] !== m) { jeuMemoire(); return; }
    const reste = Math.max(0, Math.ceil((m === 'pret' ? V.deb : m === 'voir' ? V.cache : V.fin) - maintenant()));
    c.textContent = `${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, '0')}`;
    c.classList.toggle('vite', m !== 'pret' && reste <= (m === 'voir' ? 5 : 15));
    if (reste <= 0 && V.tache && !V.tache.rendu && ui.envoye !== V.r && document.getElementById('tache')) envoyer(true);
  }, 250);

  function monterTache(T, r) {
    ui.tr = r; ui.board = null; ui.prog = null;
    const box = $('#tache'), E = ui.trRecu === r ? ui.entree : null;
    if (T.type === 'dessin') {
      const lettres = E ? lettresDe(E) : [];
      box.innerHTML = `<div class="recu"><div class="de">📩 Le programme que tu as reçu :</div>${E ? progHTML(E) : '<p class="prog vide">Le message s\'est perdu en route ! Trace une figure de ton choix.</p>'}</div>
        <div class="planche"></div>
        <div class="row between" style="margin-top:12px"><span class="compte" id="compte"></span><button type="button" class="bt go" data-envoyer>Envoyer ma figure ✓</button></div>`;
      ui.board = createBoard($('.planche', box), { prot: true, names: lettres, tool: 'seg', onChange: compte });
      compte();
    } else {
      box.innerHTML = `<div class="recu"><div class="de">📩 La figure que tu as reçue (mesure-la avec tes instruments) :</div>${E ? '' : '<p class="prog vide">La figure s\'est perdue en route ! Invente un programme de construction.</p>'}${infosHTML(E)}<div class="planche"></div></div>
        <h3 style="margin-top:14px">📝 Ton programme de construction</h3>
        <div id="atelier"></div>
        <div class="row end" style="margin-top:12px"><button type="button" class="bt go" data-envoyer>Envoyer mon programme ✓</button></div>`;
      ui.board = createBoard($('.planche', box), { prot: true, names: [], tool: 'seg', fig: E || { pts: [], objs: [] } });
      ui.prog = { l: [[]], cur: 0 };
      atelier(E);
    }
    $('[data-envoyer]', box).addEventListener('click', () => envoyer(false));
  }
  function compte() {
    const c = document.getElementById('compte'); if (!c || !ui.board) return;
    const n = ui.board.objCount();
    c.textContent = `${n} tracé${n > 1 ? 's' : ''}`;
  }
  async function envoyer(auto) {
    if (ui.envoiEnCours || !V || !V.tache) return;
    const r = V.r, T = V.tache;
    let c;
    if (T.type !== 'texte') {
      c = ui.board ? ui.board.exportFig() : { pts: [], objs: [] };
      if (!auto && !c.objs.length && !confirm('Ta figure est vide. L\'envoyer quand même ?')) return;
    } else {
      c = { l: (ui.prog ? ui.prog.l : []).filter((l) => l.length) };
      if (!auto && !c.l.length && !confirm('Ton programme est vide. L\'envoyer quand même ?')) return;
    }
    ui.envoiEnCours = true;
    try { await api('rendre', { ...moi(), r, c }); ui.envoye = r; ui.cle = ''; poll(); }
    catch (e) { if (!auto) alert(e.message); }
    finally { ui.envoiEnCours = false; }
  }

  /* =========================================================
     PROGRAMME DE CONSTRUCTION : étiquettes
     ========================================================= */
  const isL = (t) => /^[A-Z]$/.test(t), isN = (t) => /^\d+(,\d+)?$/.test(t), isP = (t) => ['[', ']', '(', ')'].includes(t);
  /** une ligne d'étiquettes -> texte lisible : [AB], (d), l'angle ABC avec son chapeau, 5 cm, 40° */
  function ligneHTML(toks) {
    let s = '', prev = null, chapeau = null;
    const fermerChapeau = () => { if (chapeau !== null) { s += `<span class="hat">${esc(chapeau)}</span>`; chapeau = null; } };
    toks.forEach((t) => {
      if (chapeau !== null && isL(t)) { chapeau += t; prev = t; return; }
      fermerChapeau();
      const colle = prev === null || ['[', '('].includes(prev) || [']', ')', '°'].includes(t) || (isL(t) && isL(prev)) || (isL(t) && prev === "'");
      if (!colle) s += ' ';
      if (t === "l'angle") { s += "l'angle "; chapeau = ''; prev = t; return; }
      s += esc(t); prev = t;
    });
    fermerChapeau();
    return s.replace(/^\s+/, '');
  }
  function progHTML(p) {
    const l = (p && p.l) || [];
    if (!l.length) return '<p class="prog vide">(programme vide)</p>';
    return `<ol class="prog">${l.map((x) => `<li>${ligneHTML(x)}</li>`).join('')}</ol>`;
  }
  function lettresDe(p) {
    const out = [];
    (p.l || []).forEach((l) => l.forEach((t) => { if (isL(t) && !out.includes(t)) out.push(t); }));
    return out;
  }

  function palette(E) {
    const tri = triSeul(V), a = (...f) => f.some((x) => V.fam.includes(x));   // a('cercles') : cette famille est dans la partie
    const angles = !tri || V.cas !== '3c';
    const noms = [];
    ((E && E.pts) || []).forEach((p) => { if (p.n && /^[A-Z]$/.test(p.n) && !noms.includes(p.n)) noms.push(p.n); });
    const voulu = Math.max(3, noms.length + (tri && noms.length ? 0 : 2));
    for (const x of 'ABCDEFGHIJKLMNOPRSTUVWXYZ') { if (noms.length >= voulu) break; if (!noms.includes(x)) noms.push(x); }
    const droites = a('droites', 'comp'), cercles = a('cercles', 'comp'), quadri = a('quadri', 'comp');
    const G = [['Verbes', 'v', ['Trace', 'Construis', 'Place']],
      ['Objets', 'o', ['le triangle', 'le segment', 'le point', ...(angles ? ["l'angle"] : []), ...(tri ? [] : ['la droite', 'la demi-droite']), ...(cercles ? ['le cercle'] : []),
        ...(quadri ? ['le rectangle', 'le carré', 'le losange', 'la diagonale'] : []), ...(a('para') ? ['le parallélogramme', ...(quadri ? [] : ['la diagonale'])] : [])]],
      ...(a('tripart') ? [['Sorte', 'o', ['isocèle en', 'équilatéral', 'rectangle en']]] : []),
      ['Liens', 'r', ['tel que', 'de longueur', ...(quadri || a('tripart') ? ['de côté'] : []), ...(droites ? ['perpendiculaire à', 'parallèle à'] : []), ...(droites || cercles ? ['passant par'] : []),
        ...(cercles ? ['de centre', 'de rayon', 'de diamètre'] : []), ...(cercles || a('para') ? ['milieu de'] : []), ...(tri ? [] : ["l'intersection de", 'coupe', 'en']), 'et', '=', 'sur', 'à']]];
    return `<div class="palette">${G.map(([n, c, t]) => `<div class="pal"><span class="nom">${n}</span>${t.map((x) => `<button type="button" class="tile ${c}" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div>`).join('')}
      <div class="pal"><span class="nom">Points</span>${noms.map((x) => `<button type="button" class="tile l" data-t="${x}">${x}</button>`).join('')}
        ${['[', ']', '(', ')'].map((x) => `<button type="button" class="tile p" data-t="${x}">${x}</button>`).join('')}</div>
      <div class="pal"><span class="nom">Mesures</span><span class="nb"><input type="text" inputmode="decimal" maxlength="6" placeholder="ex. 6,5" aria-label="Nombre"><button type="button" class="tile n" data-nb>➕</button></span>
        <button type="button" class="tile n" data-t="cm">cm</button>${angles ? '<button type="button" class="tile n" data-t="°">°</button>' : ''}</div></div>`;
  }
  function atelier(E) {
    const box = $('#atelier');
    box.innerHTML = `<div class="lignes"></div>
      <div class="outils-l"><button type="button" class="bt small" data-nl>↵ Nouvelle ligne</button><button type="button" class="bt small" data-bk>⌫ Effacer la dernière étiquette</button></div>
      ${palette(E)}`;
    const P = ui.prog;
    const dessiner = () => {
      $('.lignes', box).innerHTML = P.l.map((l, i) => `<div class="ligne${i === P.cur ? ' on' : ''}" data-li="${i}"><span class="num">${i + 1}.</span>${l.map((t, k) => `<button type="button" class="tk${isN(t) || t === 'cm' || t === '°' ? ' n' : isL(t) ? ' l' : isP(t) ? ' p' : ''}" data-k="${k}" title="Toucher pour enlever">${esc(t)}</button>`).join('')}${i === P.cur ? '<span class="curseur"></span>' : ''}${l.length ? `<span class="apercu">${ligneHTML(l)}</span>` : (i === P.cur ? '<span class="muted small">Touche des étiquettes ci-dessous…</span>' : '')}</div>`).join('');
    };
    const ajouter = (t) => { if (P.l[P.cur].length >= 30) return; P.l[P.cur].push(t); dessiner(); };
    box.addEventListener('click', (e) => {
      const tk = e.target.closest('.tk');
      if (tk) { const li = Number(tk.closest('.ligne').dataset.li); P.l[li].splice(Number(tk.dataset.k), 1); P.cur = li; dessiner(); return; }
      const lg = e.target.closest('.ligne'); if (lg) { P.cur = Number(lg.dataset.li); dessiner(); return; }
      const t = e.target.closest('[data-t]'); if (t) { ajouter(t.dataset.t); return; }
      if (e.target.closest('[data-nb]')) { nombre(); return; }
      if (e.target.closest('[data-nl]')) { if (P.l.length >= 14) return; if (P.l[P.cur].length) { P.l.splice(P.cur + 1, 0, []); P.cur++; } dessiner(); return; }
      if (e.target.closest('[data-bk]')) {
        const l = P.l[P.cur];
        if (l.length) l.pop(); else if (P.l.length > 1) { P.l.splice(P.cur, 1); P.cur = Math.max(0, P.cur - 1); }
        dessiner();
      }
    });
    const inp = $('.nb input', box);
    const nombre = () => {
      const v = inp.value.trim().replace('.', ',');
      if (!/^\d{1,3}(,\d{1,2})?$/.test(v)) { inp.focus(); inp.select(); return; }
      ajouter(v); inp.value = '';
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); nombre(); } });
    dessiner();
  }

  /* =========================================================
     FIGURES : dessin, alignement, comparaison
     ========================================================= */
  const TAU = 2 * Math.PI;
  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y }), add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y }), mul = (a, k) => ({ x: a.x * k, y: a.y * k });
  const norm = (a) => { const l = Math.hypot(a.x, a.y) || 1; return { x: a.x / l, y: a.y / l }; };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const f3 = (v) => v.toFixed(3);
  const ptsMap = (fig) => { const m = {}; (fig.pts || []).forEach((p) => { m[p.id] = p; }); return m; };
  const nommes = (fig) => { const m = {}; (fig.pts || []).forEach((p) => { if (p.n && !p.t && !m[p.n]) m[p.n] = p; }); return m; };

  /** cadre d'affichage : la feuille (16 × 11) agrandie si la figure en sort */
  function cadre(figs) {
    let x0 = 0, y0 = 0, x1 = 16, y1 = 11;
    figs.forEach((f) => (f.pts || []).forEach((p) => { x0 = Math.min(x0, p.x - 0.8); y0 = Math.min(y0, p.y - 0.8); x1 = Math.max(x1, p.x + 0.8); y1 = Math.max(y1, p.y + 0.8); }));
    return { x0, y0, w: x1 - x0, h: y1 - y0 };
  }
  function figG(fig, cls = '') {
    const P = ptsMap(fig); let s = '';
    const L = (a, b, c) => `<line x1="${f3(a.x)}" y1="${f3(a.y)}" x2="${f3(b.x)}" y2="${f3(b.y)}" class="t${c ? ' ' + c : ''}"/>`;
    (fig.objs || []).forEach((o) => {
      if (o.k === 'seg') { if (P[o.a] && P[o.b]) s += L(P[o.a], P[o.b]); }
      else if (o.k === 'line' || o.k === 'hray') {
        const A = P[o.a], B = P[o.b]; if (!A || !B) return; const d = norm(sub(B, A));
        s += L(o.k === 'line' ? add(A, mul(d, -60)) : A, add(A, mul(d, 60)), 'l');
      } else if (o.k === 'perp' || o.k === 'par') {
        const A = P[o.p]; if (!A) return; const d = norm(o.d); s += L(add(A, mul(d, -60)), add(A, mul(d, 60)), 'l');
      } else if (o.k === 'circle') {
        const C = P[o.c]; if (!C) return;
        if (Math.abs(o.sw) >= TAU - 0.01) s += `<circle cx="${f3(C.x)}" cy="${f3(C.y)}" r="${f3(o.r)}" class="t c"/>`;
        else {
          const p0 = { x: C.x + o.r * Math.cos(o.a0), y: C.y + o.r * Math.sin(o.a0) }, p1 = { x: C.x + o.r * Math.cos(o.a0 + o.sw), y: C.y + o.r * Math.sin(o.a0 + o.sw) };
          s += `<path d="M${f3(p0.x)} ${f3(p0.y)} A ${f3(o.r)} ${f3(o.r)} 0 ${Math.abs(o.sw) > Math.PI ? 1 : 0} ${o.sw > 0 ? 1 : 0} ${f3(p1.x)} ${f3(p1.y)}" class="t c"/>`;
        }
      }
    });
    if (!cls || cls === 'mes') s += codSVG(fig.cod, P);
    if (cls === 'mes') s += mesSVG(fig, P);
    const vis = (fig.pts || []).filter((p) => !p.t);
    const c = vis.length ? { x: vis.reduce((a, p) => a + p.x, 0) / vis.length, y: vis.reduce((a, p) => a + p.y, 0) / vis.length } : { x: 8, y: 5 };
    vis.forEach((p) => {
      const k = 0.11; s += `<path d="M${f3(p.x - k)} ${f3(p.y - k)} L${f3(p.x + k)} ${f3(p.y + k)} M${f3(p.x - k)} ${f3(p.y + k)} L${f3(p.x + k)} ${f3(p.y - k)}" class="pt"/>`;
      if (!p.n) return;
      let d = sub(p, c); if (Math.hypot(d.x, d.y) < 0.3) d = { x: 0.3, y: -1 };
      const l = add(p, mul(norm(d), 0.5));
      s += `<text x="${f3(l.x)}" y="${f3(l.y)}" class="lb">${esc(p.n)}</text>`;
    });
    return `<g class="fig ${cls}">${s}</g>`;
  }
  /** les mesures affichées sur le modèle (mode Mémoire), calculées d'après les points */
  function mesSVG(fig, P) {
    const L = (fig.pts || []), c = mul(L.reduce(add, { x: 0, y: 0 }), 1 / (L.length || 1));
    return (fig.mes || []).map((m) => {
      if (m[0] === 'l') {
        const A = P[m[1]], B = P[m[2]], mi = mul(add(A, B), 0.5), u = norm(sub(B, A)); let w = { x: -u.y, y: u.x };
        const cote = w.x * (mi.x - c.x) + w.y * (mi.y - c.y);
        if (cote < -0.05) w = mul(w, -1);
        else if (cote < 0.05) { // trait qui passe par le centre de la figure : on écrit du côté où il n'y a pas d'angle marqué
          const bouts = [m[1], m[2]], g = fig.mes.find((x) => x[0] === 'a' && bouts.includes(x[1]) && (bouts.includes(x[2]) || bouts.includes(x[3])));
          if (g) { const autre = P[bouts.includes(g[2]) ? g[3] : g[2]], e = sub(autre, P[g[1]]); if (w.x * e.x + w.y * e.y > 0) w = mul(w, -1); }
        }
        let an = (Math.atan2(u.y, u.x) * 180) / Math.PI; if (an > 90) an -= 180; if (an <= -90) an += 180;
        const q = add(mi, mul(w, 0.46));
        return `<text x="${f3(q.x)}" y="${f3(q.y)}" transform="rotate(${an.toFixed(1)} ${f3(q.x)} ${f3(q.y)})" class="ms">${fr(dist(A, B))} cm</text>`;
      }
      const S0 = P[m[1]], A = P[m[2]], B = P[m[3]], a = norm(sub(A, S0)), b = norm(sub(B, S0)), an = angleEn(S0, A, B), bi = norm(add(a, b));
      const r = 0.8, p0 = add(S0, mul(a, r)), p1 = add(S0, mul(b, r)), q = add(S0, mul(bi, Math.min(2.3, Math.max(1.3, 0.5 / Math.sin((an * Math.PI) / 360)))));
      return `<path d="M${f3(p0.x)} ${f3(p0.y)} A ${r} ${r} 0 0 ${a.x * b.y - a.y * b.x > 0 ? 1 : 0} ${f3(p1.x)} ${f3(p1.y)}" class="arc"/><text x="${f3(q.x)}" y="${f3(q.y)}" class="ms an">${Math.round(an)}°</text>`;
    }).join('');
  }
  function sceneSVG(figs) {   // figs : [[fig, cls], …]
    const B = cadre(figs.map((x) => x[0]));
    let g = '';
    for (let x = Math.ceil(B.x0); x < B.x0 + B.w; x++) g += `<line x1="${x}" y1="${f3(B.y0)}" x2="${x}" y2="${f3(B.y0 + B.h)}" class="grille"/>`;
    for (let y = Math.ceil(B.y0); y < B.y0 + B.h; y++) g += `<line x1="${f3(B.x0)}" y1="${y}" x2="${f3(B.x0 + B.w)}" y2="${y}" class="grille"/>`;
    return `<div class="scene"><svg viewBox="${f3(B.x0)} ${f3(B.y0)} ${f3(B.w)} ${f3(B.h)}" role="img" aria-label="Figure"><g class="fig">${g}</g>${figs.map(([f, c]) => figG(f, c)).join('')}</svg></div>`;
  }

  /** meilleure superposition (déplacement, rotation, retournement du calque) de fB sur fA, par les points de même nom */
  function caler(fA, fB) {
    const A = nommes(fA), B = nommes(fB), noms = Object.keys(A).filter((n) => B[n]);
    if (noms.length < 2) return { noms, ecart: null, T: (p) => p, lin: (d) => d, miroir: false };
    const a = noms.map((n) => A[n]), b0 = noms.map((n) => B[n]);
    let best = null;
    for (const miroir of [false, true]) {
      const b = b0.map((p) => (miroir ? { x: -p.x, y: p.y } : p));
      const ca = mul(a.reduce(add, { x: 0, y: 0 }), 1 / a.length), cb = mul(b.reduce(add, { x: 0, y: 0 }), 1 / b.length);
      let sxx = 0, sxy = 0;
      a.forEach((p, i) => { const u = sub(b[i], cb), v = sub(p, ca); sxx += u.x * v.x + u.y * v.y; sxy += u.x * v.y - u.y * v.x; });
      const th = Math.atan2(sxy, sxx), co = Math.cos(th), si = Math.sin(th);
      const lin = (d) => { const q = miroir ? { x: -d.x, y: d.y } : d; return { x: q.x * co - q.y * si, y: q.x * si + q.y * co }; };
      const T = (p) => add(lin(sub(p, miroir ? { x: -cb.x, y: cb.y } : cb)), ca);
      const ecart = Math.sqrt(a.reduce((s, p, i) => s + dist(T(b0[i]), p) ** 2, 0) / a.length);
      if (!best || ecart < best.ecart - 1e-9) best = { noms, ecart, T, lin, miroir };
    }
    return best;
  }
  function deplacer(fig, K) {
    const pts = fig.pts.map((p) => ({ ...p, ...K.T(p) }));
    const P = ptsMap(fig);
    const objs = fig.objs.map((o) => {
      if (o.k === 'perp' || o.k === 'par') return { ...o, d: K.lin(o.d) };
      if (o.k === 'circle' && P[o.c]) {
        const C = P[o.c], s0 = { x: C.x + o.r * Math.cos(o.a0), y: C.y + o.r * Math.sin(o.a0) };
        const C2 = K.T(C), s2 = K.T(s0);
        return { ...o, a0: Math.atan2(s2.y - C2.y, s2.x - C2.x), sw: K.miroir ? -o.sw : o.sw };
      }
      return o;
    });
    return { pts, objs };
  }
  const angleEn = (S, A, B) => { const u = sub(A, S), v = sub(B, S); return (Math.acos(Math.max(-1, Math.min(1, (u.x * v.x + u.y * v.y) / ((Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y)) || 1)))) * 180) / Math.PI; };
  /** compare F1 à la figure de départ F0 : écart des points, et tracés de F0 qu'on ne retrouve pas dans F1 */
  function bilan(F0, F1) {
    const vide = { K: null, ecart: null, manque: [], note: null, pts: 0 };
    if (!F0 || !F1) return vide;
    const K = caler(F0, F1); if (K.ecart === null) return { ...vide, K };
    const F = deplacer(F1, K), P0 = ptsMap(F0), P1 = ptsMap(F), N1 = nommes(F1), tol = Math.min(1.5, Math.max(0.6, K.ecart * 1.5 + 0.3));
    const droit = (o, P) => {
      if (o.k === 'circle') return null;
      if (o.k === 'par' || o.k === 'perp') return P[o.p] ? { P: P[o.p], d: norm(o.d), t0: -Infinity, t1: Infinity } : null;
      const A = P[o.a], B = P[o.b]; if (!A || !B) return null;
      return { P: A, d: norm(sub(B, A)), t0: o.k === 'line' ? -Infinity : 0, t1: o.k === 'seg' ? dist(A, B) : Infinity };
    };
    const L1 = F.objs.map((o) => droit(o, P1)).filter(Boolean);
    const loin = (q, L, inf) => { let t = (q.x - L.P.x) * L.d.x + (q.y - L.P.y) * L.d.y; if (!inf) t = Math.max(L.t0, Math.min(L.t1, t)); return dist(q, add(L.P, mul(L.d, t))); };
    const total = Object.keys(nommes(F0)).length + F0.objs.length;
    const manque = Object.keys(nommes(F0)).filter((n) => !N1[n]).map((n) => `le point ${n}`);
    F0.objs.forEach((o) => {
      const nom = (id) => (P0[id] ? P0[id].n : '?');
      if (o.k === 'circle') {
        const C = P0[o.c];
        if (!F.objs.some((x) => x.k === 'circle' && Math.abs(x.sw) >= 5 && P1[x.c] && dist(P1[x.c], C) < tol && Math.abs(x.r - o.r) < tol)) manque.push(`le cercle de centre ${nom(o.c)}`);
        return;
      }
      const L = droit(o, P0);
      if (o.k === 'seg') {
        const l = L.t1; let ok = true;
        for (let i = 0; i <= 6 && ok; i++) { const q = add(L.P, mul(L.d, l * (0.05 + 0.15 * i))); ok = L1.some((x) => loin(q, x) < tol); }
        if (!ok) manque.push(`[${nom(o.a)}${nom(o.b)}]`);
      } else if (!L1.some((x) => Math.abs(x.d.x * L.d.y - x.d.y * L.d.x) < Math.sin((8 * Math.PI) / 180) && loin(L.P, x, true) < tol)) {
        manque.push(o.k === 'line' ? `la droite (${nom(o.a)}${nom(o.b)})` : `la ${o.k === 'par' ? 'parallèle' : 'perpendiculaire'} passant par ${nom(o.p)}`);
      }
    });
    return { K, ecart: K.ecart, manque, note: K.ecart + 0.7 * manque.length, pts: Math.round(Math.max(0, 100 - 60 * Math.max(0, K.ecart - 0.1)) * (1 - manque.length / total) ** 1.5) };
  }
  const manqueHTML = (b) => (b.manque.length ? `<p class="casse-msg">Pas retrouvé : <b>${b.manque.map(esc).join(', ')}</b>.</p>` : '');
  function verdict(e, manque = 0) {
    if (e !== null && e <= 0.7 && manque) return ['🧩', 'Il manque un morceau', `Les points sont bien placés (écart moyen : ${fr(e, 2)} cm), mais il manque des tracés.`];
    if (e === null) return ['🤷', 'Impossible de superposer', 'Les noms des points se sont perdus en route : impossible de savoir quel point va avec quel point.'];
    if (e <= 0.25) return ['✨', 'Calque parfait !', `Écart moyen : ${fr(e, 2)} cm. La figure est arrivée intacte.`];
    if (e <= 0.7) return ['👍', 'Presque !', `Écart moyen : ${fr(e)} cm. Une petite imprécision s'est glissée.`];
    if (e <= 1.8) return ['😬', 'Ça a glissé…', `Écart moyen : ${fr(e)} cm. Une information a dû manquer quelque part.`];
    return ['😱', 'Méconnaissable !', `Écart moyen : ${fr(e)} cm. La figure a beaucoup changé en route.`];
  }

  /* =========================================================
     RÉVÉLATION
     ========================================================= */
  function etapes(ch) { return ch.et || []; }
  function premiereFig(ch) { const e = etapes(ch)[0]; return e && e.c ? e.c : null; }
  function derniereFig(ch) { const E = etapes(ch); for (let i = E.length - 1; i > 0; i--) if (E[i].type === 'dessin' && E[i].c) return { i, fig: E[i].c }; return null; }
  function depart(ch) { const M = V.groupes[ch.g] || []; return M[ch.k]; }
  /** pour chaque figure retracée : écart avec la figure de départ ; et l'étape où l'écart a le plus grandi */
  function analyse(ch) {
    const F0 = premiereFig(ch); if (!F0) return { ecarts: {}, casse: null };
    const ecarts = {}; let prev = 0, casse = null, saut = 0.5;
    etapes(ch).forEach((e, i) => {
      if (i === 0 || e.type !== 'dessin' || !e.c) return;
      const K = bilan(F0, e.c); ecarts[i] = K.ecart;
      if (K.note !== null) { if (K.note - prev > saut) { saut = K.note - prev; casse = i; } prev = K.note; }
    });
    return { ecarts, casse };
  }

  function revele() {
    if (!ui.chaines) return;
    const hote = suisHote(), C = ui.chaines, rv = V.rv, R = V.R;
    const cle = `rev|${ui.cv}|${rv.ch}|${rv.et}|${hote}`;
    if (cle === ui.cle) return; ui.cle = cle;
    const ch = C[rv.ch], E = etapes(ch), A = analyse(ch);
    const nomEt = (i) => (i === 0 ? 'Départ' : `${i + 1}. ${E[i] ? (E[i].type === 'dessin' ? '✏️' : '📝') : ''} ${E[i] && E[i].pid ? esc(nomDe(E[i].pid)) : ''}`);
    const fil = `<div class="fil">${Array.from({ length: R }, (_, i) => `<button type="button" data-et="${i}" class="${i === rv.et ? 'on' : ''}${A.casse !== null && (i === A.casse || i === A.casse - 1) ? ' casse' : ''}"${hote ? '' : ' disabled'}>${nomEt(i)}</button>`).join('')}
      <button type="button" data-et="${R}" class="${rv.et === R ? 'on' : ''}"${hote ? '' : ' disabled'}>🔍 Superposition</button></div>`;
    const nav = C.length > 1 ? `<div class="chaine-nav">${C.map((c, i) => `<button type="button" data-ch="${i}" class="${i === rv.ch ? 'on' : ''}"${hote ? '' : ' disabled'}>Chaîne de ${esc(nomDe(depart(c)))}</button>`).join('')}</div>` : '';
    let scene = '';
    if (rv.et >= R) scene = superposition(ch, A);
    else {
      const e = E[rv.et] || { type: rv.et % 2 ? 'texte' : 'dessin', c: null };
      const auteur = rv.et === 0 ? '<p class="muted">La figure tirée au sort au départ.</p>' : `<p>${e.type === 'dessin' ? 'Tracé' : 'Écrit'} par <span class="auteur">${esc(nomDe(e.pid))}</span>${rv.et > 0 ? ` d'après ${e.type === 'dessin' ? 'le programme' : 'la figure'} de l'étape ${rv.et}` : ''}</p>`;
      const avant = rv.et > 0 && E[rv.et - 1] && E[rv.et - 1].type === 'texte'
        ? `<div class="recu"><div class="de">📩 Programme reçu (étape ${rv.et}) :</div>${E[rv.et - 1].c ? progHTML(E[rv.et - 1].c) : '<p class="prog vide">(perdu)</p>'}</div>` : '';
      if (!e.c) scene = `${auteur}${avant ? `<div class="duo">${avant}<div></div></div>` : ''}<p class="casse-msg">Ce maillon s'est perdu (pas envoyé à temps).</p>`;
      else if (e.type === 'dessin') {
        // le programme suivi, en grand, à gauche de la figure tracée d'après lui
        const ec = A.ecarts[rv.et];
        const fig = `<div>${sceneSVG([[e.c, '']])}${infosHTML(e.c)}${ec !== undefined && ec !== null ? `<p class="small muted">Écart avec la figure de départ : ${fr(ec)} cm.</p>` : ''}</div>`;
        scene = `${auteur}${avant ? `<div class="duo">${avant}${fig}</div>` : fig}`;
        if (A.casse === rv.et) scene += `<p class="casse-msg">C'est ici que la figure a le plus changé. Relis le programme reçu : qu'est-ce qui manquait, ou qu'est-ce qui a été mal lu ?</p>`;
      } else {
        // le programme écrit, en grand, à gauche de la figure qu'il décrit
        const figAvant = E[rv.et - 1] && E[rv.et - 1].c ? `<div class="recu"><div class="de">📩 Figure reçue (étape ${rv.et}) :</div>${sceneSVG([[E[rv.et - 1].c, '']])}${infosHTML(E[rv.et - 1].c)}</div>` : '<div></div>';
        scene = `${auteur}<div class="duo"><div class="recu" style="border-left-color:#1d5fa8"><div class="de">📝 Son programme :</div>${progHTML(e.c)}</div>${figAvant}</div>`;
      }
    }
    ecran(`<section class="calque"><div class="rev-tete"><h2>🔍 La révélation</h2>${hote ? '<span class="small muted">Touche les étapes (ou ← →) : tout le monde voit la même chose.</span>' : '<span class="small muted">L\'hôte fait défiler les étapes.</span>'}</div>${nav}${fil}</section>
      <section class="calque">${scene}</section>
      ${hote ? '<div class="row end"><button type="button" class="bt go" data-rejouer>🔁 Nouvelle partie (mêmes joueurs)</button></div>' : ''}`);
    if (hote) {
      $$('[data-et]').forEach((b) => b.addEventListener('click', () => montrer(rv.ch, Number(b.dataset.et))));
      $$('[data-ch]').forEach((b) => b.addEventListener('click', () => montrer(Number(b.dataset.ch), 0)));
      $('[data-rejouer]').addEventListener('click', async () => { try { await api('rejouer', moi()); poll(); } catch (e) { alert(e.message); } });
    }
  }
  function superposition(ch, A) {
    const F0 = premiereFig(ch), D = derniereFig(ch);
    if (!F0 || !D) return '<p class="casse-msg">Il manque la première ou la dernière figure : pas de superposition possible pour cette chaîne.</p>';
    const B = bilan(F0, D.fig), K = B.K, [emo, t, d] = verdict(K.ecart, B.manque.length);
    const F1 = K.ecart === null ? D.fig : deplacer(D.fig, K);
    let tab = '';
    const N0 = nommes(F0), N1 = nommes(D.fig), noms = Object.keys(N0).filter((n) => /^[A-Z]$/.test(n));
    if (noms.length === 3 && F0.objs.length === 3 && F0.objs.every((o) => o.k === 'seg') && noms.every((n) => N1[n])) {
      const [a, b, c] = noms, L = (F, x, y) => dist(F[x], F[y]);
      const ligne = (lbl, v0, v1, u, tol) => `<tr><td>${lbl}</td><td>${fr(v0)}${u === '°' ? '' : ' '}${u}</td><td class="${Math.abs(v1 - v0) > tol ? 'ko' : ''}">${fr(v1)}${u === '°' ? '' : ' '}${u}</td></tr>`;
      tab = `<table class="cotes"><tr><th></th><th>Départ</th><th>Arrivée</th></tr>
        ${[[a, b], [b, c], [a, c]].map(([x, y]) => ligne(x + y, L(N0, x, y), L(N1, x, y), 'cm', 0.3)).join('')}
        ${[[a, b, c], [b, a, c], [c, a, b]].map(([s, x, y]) => ligne(`<span class="hat">${x}${s}${y}</span>`, angleEn(N0[s], N0[x], N0[y]), angleEn(N1[s], N1[x], N1[y]), '°', 3)).join('')}</table>`;
    }
    const casse = A.casse !== null ? `<p class="casse-msg">La figure a le plus changé à l'étape ${A.casse + 1} (tracé de <b>${esc(nomDe(etapes(ch)[A.casse].pid))}</b>, d'après le programme de <b>${esc(nomDe((etapes(ch)[A.casse - 1] || {}).pid))}</b>). Qu'est-ce qui manquait dans le programme ?</p>` : '';
    return `<div class="verdict">${emo} ${t}<small>${d}</small></div>
      <div class="legende"><span class="b">━ Premier calque</span><span class="o">╍ Dernier calque (étape ${D.i + 1})${K.miroir ? ', retourné' : ''}</span></div>
      ${sceneSVG([[F0, 'bleu'], [F1, 'orange']])}${manqueHTML(B)}${tab}${casse}`;
  }

  /* ---------- résultats d'une manche (mode Mémoire) : chacun regarde le calque qu'il veut ---------- */
  const VMEM = { '✨': 'Quelle mémoire !', '👍': 'Très proche du modèle.', '😬': 'Une mesure a dû t\'échapper.', '😱': 'La figure a beaucoup changé.', '🧩': 'Il manque des tracés.', '🤷': 'Les points n\'ont pas les mêmes noms que sur le modèle, ou rien n\'a été envoyé.' };
  function reveleMemoire() {
    if (!ui.mem) return;
    const M = ui.mem, hote = suisHote(), derniere = V.r + 1 >= V.R;
    if (!ui.bil) {
      ui.bil = M.rendus.map((x) => ({ ...x, nom: nomDe(x.pid), b: bilan(M.fig, x.c) }));
      ui.bil.forEach((x) => { x.total = ((V.pts || {})[x.pid] || 0) + x.b.pts; });
      ui.sel = ui.bil.some((x) => x.pid === S.pid) ? S.pid : 'modele';
    }
    const cle = `mrev|${ui.cv}|${ui.sel}|${hote}`; if (cle === ui.cle) return; ui.cle = cle;
    const rang = (x) => ui.bil.filter((y) => y.total > x.total).length;
    const podium = ui.bil.filter((x) => rang(x) < 3 && x.total > 0).sort((x, y) => y.total - x.total).slice(0, 5);
    const chip = (k, t) => `<button type="button" data-sel="${k}" class="${String(ui.sel) === String(k) ? 'on' : ''}">${t}</button>`;
    let scene = '';
    if (ui.sel === 'modele') {
      scene = `<div class="duo"><div class="recu"><div class="de">🧠 Ce qu'il suffisait de retenir</div><p class="cle">${esc(M.fig.cle || '')}</p></div><div>${sceneSVG([[M.fig, 'mes']])}${infosHTML(M.fig)}</div></div>`;
    } else {
      const x = ui.bil.find((y) => y.pid === ui.sel), b = x.b, [emo, t] = verdict(b.ecart, b.manque.length);
      const calque = b.K && b.ecart !== null ? [[M.fig, 'bleu'], [deplacer(x.c, b.K), 'orange']] : x.c ? [[x.c, 'orange']] : [[M.fig, 'bleu']];
      scene = `<div class="duo"><div><div class="verdict">${emo} ${t}<small>${VMEM[emo]}${b.ecart !== null ? ` Écart moyen : ${fr(b.ecart, 2)} cm.` : ''}</small></div>
        <p class="score">${b.pts}<small> / 100</small></p>${manqueHTML(b)}<div class="recu"><div class="de">🧠 Ce qu'il suffisait de retenir</div><p class="cle petite">${esc(M.fig.cle || '')}</p></div></div>
        <div><div class="legende"><span class="b">━ Le modèle</span><span class="o">╍ Calque de ${esc(x.nom)}${b.K && b.K.miroir ? ', retourné' : ''}</span></div>${sceneSVG(calque)}</div></div>`;
    }
    ecran(`<section class="calque"><div class="rev-tete"><h2>🔍 Figure ${V.r + 1} sur ${V.R}${derniere ? ' : classement final' : ''}</h2><span class="small muted">Touche un prénom pour voir son calque.</span></div>
        ${podium.length ? `<div class="podium">${podium.map((x) => `<span>${['🥇', '🥈', '🥉'][rang(x)]} <b>${esc(x.nom)}</b> ${x.total} pts</span>`).join('')}</div>` : ''}
        <div class="chaine-nav">${chip('modele', '📐 Le modèle')}${[...ui.bil].sort((x, y) => x.nom.localeCompare(y.nom)).map((x) => chip(x.pid, esc(x.nom))).join('')}</div></section>
      <section class="calque">${scene}</section>
      ${hote ? `<div class="row end"><button type="button" class="bt${derniere ? ' go' : ''}" data-rejouer>🔁 Nouvelle partie</button>${derniere ? '' : '<button type="button" class="bt go" data-suivante>▶ Figure suivante</button>'}</div>` : `<p class="attente">${derniere ? 'L\'hôte peut relancer une partie.' : 'L\'hôte va lancer la figure suivante…'}</p>`}`);
    $$('[data-sel]').forEach((b) => b.addEventListener('click', () => { ui.sel = b.dataset.sel === 'modele' ? 'modele' : Number(b.dataset.sel); reveleMemoire(); }));
    if (!hote) return;
    const agir = (sel, f) => { const b = $(sel); if (b) b.addEventListener('click', async () => { b.disabled = true; try { await f(); poll(); } catch (e) { b.disabled = false; alert(e.message); } }); };
    agir('[data-suivante]', () => api('suivante', { ...moi(), r: V.r, pts: Object.fromEntries(ui.bil.map((x) => [x.pid, x.b.pts])) }));
    agir('[data-rejouer]', () => api('rejouer', moi()));
  }
  async function montrer(ch, et) {
    try { await api('montrer', { ...moi(), ch, et }); poll(); } catch (e) { alert(e.message); }
  }
  document.addEventListener('keydown', (e) => {
    if (!V || V.phase !== 'revele' || V.mode === 'memoire' || !suisHote() || e.target.closest('input')) return;
    if (e.key === 'ArrowRight') montrer(V.rv.ch, Math.min(V.R, V.rv.et + 1));
    else if (e.key === 'ArrowLeft') montrer(V.rv.ch, Math.max(0, V.rv.et - 1));
  });

  /* ---------- démarrage ---------- */
  const deja = reprise();
  const codeLien = (new URLSearchParams(location.search).get('code') || '').replace(/[^a-z]/gi, '').toUpperCase();
  if (deja && (!codeLien || codeLien === deja.code)) { S = deja; app.innerHTML = tete() + '<section class="calque"><p class="attente">Je retrouve ta partie…</p></section>'; poll(); }
  else if (codeLien.length === 4) rejoindre(codeLien);
  else accueil();
})();

/* L'Atlas perdu — accès au jeu : même règle et même réserve de minutes que Mathcraft (serveur du suivi, lib-mathcraft.php).
   - élève non connecté : pas de jeu ;
   - tous les exercices ouverts du site validés : jeu libre ;
   - sinon 10 minutes par exercice validé pour la 1re fois AUJOURD'HUI (rien n'est reporté au lendemain), comptées par le serveur, seulement quand le jeu est à l'écran.
   Une épreuve commencée se termine toujours (3 min au plus). La partie n'est jamais touchée : seule l'entrée se ferme.
   Libre aussi : appareil du prof (Espace professeur du site déverrouillé) et essais en local (sauf avec ?acces). */
(function () {
  'use strict';
  const NOUVELLES = 30000, DELAI = 180000;
  const lire = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const prof = () => lire('suivi-exempt') === '1' || lire('revisions6e-prof') === 'prof:ok';
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]acces\b/.test(location.search);
  if (prof() || local) return;

  let E = null, fin = 0, voile = null, pastille = null, minuteur = 0, prevenu = false, limite = 0, tour = 0, titres = null;
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const visible = () => document.visibilityState !== 'hidden';
  const joue = () => !voile && visible();

  /* ---------- écrans ---------- */
  function fermer(html, actions) {
    if (voile) voile.remove();
    voile = el(`<div class="acces"><div class="acces-boite" role="alertdialog" aria-modal="true">${html}</div></div>`);
    document.body.append(voile);
    for (const [q, f] of Object.entries(actions || {})) voile.querySelectorAll(q).forEach((b) => { b.onclick = f; });
    if (pastille) pastille.hidden = true;
  }
  function ouvrir() { if (voile) voile.remove(); voile = null; peindre(); }
  const RETOUR = '<a class="btn" href="../index.html" target="_top">Retour au site</a>';
  const revoir = (e) => { e.currentTarget.disabled = true; demander('etat'); };

  function connexion() {
    fermer(`<h2>🗺️ L'Atlas perdu</h2><p>Connecte-toi avec le code de ta carte pour jouer.</p>
      <div class="acces-bas">${RETOUR}<button class="btn btn-go" data-in>👤 Me connecter</button></div>`, { '[data-in]': () => window.Suivi && Suivi.ouvrir() });
  }
  /* Noms des exercices : ceux du site (titre de la page), lus une seule fois */
  async function lireTitres() {
    if (titres) return titres;
    const T = {};
    try {
      const doc = new DOMParser().parseFromString(await (await fetch('../index.html')).text(), 'text/html');
      doc.querySelectorAll('.page[data-ch][data-p]').forEach((s) => { T[s.dataset.ch + '/' + s.dataset.p] = s.dataset.title || s.dataset.p; });
      titres = T;
    } catch (e) { /* sans réseau : adresse courte */ }
    return T;
  }
  async function epuise() {
    const pages = [];
    (E.manque || []).forEach((x) => { const a = `${x.ch}/${x.p}`; const d = pages.find((y) => y.a === a); if (d) d.n++; else pages.push({ a, n: 1 }); });
    const T = await lireTitres();
    if (!E || E.acces) return;
    fermer(`<h2>⏳ ${E.gagne ? 'Tes minutes sont finies' : 'Gagne du temps de jeu'}</h2>
      <p><b>1 nouvel exercice validé aujourd'hui = 10 minutes.</b><br>Valider : 4 justes du 1<sup>er</sup> coup, sans indice, sur 5 questions.</p>
      ${E.ouverts ? `<p class="acces-mini">Tout validé = jeu illimité. Encore ${E.manque.length} sur ${E.ouverts}.</p>` : ''}
      <div class="acces-liste">${pages.slice(0, 8).map((p) => `<a class="btn" target="_top" href="../index.html#/${esc(p.a)}">${esc(T[p.a] || p.a)}${p.n > 1 ? ` <small>× ${p.n}</small>` : ''}</a>`).join('')}</div>
      <div class="acces-bas">${RETOUR}<button class="btn btn-go" data-re>C'est validé !</button></div>`, { '[data-re]': revoir });
  }
  const seance = () => fermer(`<h2>🔒 Pas maintenant</h2><p>L'Atlas est fermé pendant la séance.<br>Ta partie est gardée.</p>
      <div class="acces-bas">${RETOUR}<button class="btn" data-re>Réessayer</button></div>`, { '[data-re]': revoir });
  const horsLigne = (m) => fermer(`<h2>📡 Pas de réponse</h2><p>${esc(m || 'Vérifie le réseau.')}<br>Ta partie est gardée.</p>
      <div class="acces-bas">${RETOUR}<button class="btn btn-go" data-re>Réessayer</button></div>`, { '[data-re]': revoir });

  /* ---------- temps ---------- */
  function peindre() {
    if (!pastille) { pastille = el('<div class="acces-temps" hidden></div>'); document.body.append(pastille); }
    pastille.hidden = !!voile || !E || !E.acces || E.libre;
    if (pastille.hidden) return;
    const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
    pastille.textContent = `⏳ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    pastille.classList.toggle('peu', s <= 120);
    if (s <= 120 && s > 0 && !prevenu) { prevenu = true; if (window.Atlas && Atlas.UI) Atlas.UI.toast('Encore 2 minutes de jeu !'); }
  }
  /* Fin du temps : une épreuve commencée se termine d'abord */
  function arreter(ecran) {
    if (voile) { ecran(); return; }
    if (!limite) limite = Date.now() + DELAI;
    if (window.Atlas && Atlas.enCours && Date.now() < limite) return;
    limite = 0;
    try { if (window.Atlas && Atlas.profile && Atlas.profile()) Atlas.save(); } catch (e) { /* rien à garder */ }
    ecran();
  }
  const ecranFerme = () => (E && E.raison === 'ferme' ? seance() : epuise());

  async function demander(etat) {
    clearTimeout(minuteur);
    if (!window.Suivi || !Suivi.connecte()) { E = null; connexion(); return; }
    const n = ++tour;
    try {
      const r = await Suivi.appel('mathcraft', { etat, jeu: 'jeu-atlas' });
      if (n !== tour) return;                                         // une demande plus récente est partie
      const avant = E; E = r;
      if (E.acces) {
        fin = Date.now() + E.reste * 1000; limite = 0;
        if (E.reste > 120) prevenu = false;
        const entre = !!voile;
        ouvrir();
        if (entre && !avant?.acces && visible()) return demander('joue');   // le compte part à l'entrée
      } else arreter(ecranFerme);
    } catch (e) {
      if (n !== tour) return;
      if (e.status === 401 || e.status === 403) { E = null; connexion(); return; }
      /* réseau coupé en pleine partie : on continue jusqu'au bout du temps connu ; jamais d'entrée sans réponse du serveur */
      if (!(E && E.acces && !voile && (E.libre || Date.now() < fin))) arreter(() => horsLigne(e.message));
    }
    if (visible()) minuteur = setTimeout(() => demander(joue() ? 'joue' : 'etat'), NOUVELLES);
  }

  setInterval(() => {
    if (voile || !E) return;
    peindre();
    if (E.acces && !E.libre && Date.now() >= fin) { E.acces = false; E.raison = 'epuise'; demander('joue'); }
    else if (!E.acces) arreter(ecranFerme);
  }, 1000);
  document.addEventListener('visibilitychange', () => demander(visible() ? (voile ? 'etat' : 'joue') : (voile ? 'etat' : 'pause')));
  window.addEventListener('keydown', (e) => { if (voile && !document.querySelector('.sv-veil')) e.stopImmediatePropagation(); }, true);

  const css = document.createElement('style');
  css.textContent = `.acces{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:14px;background:rgba(20,16,30,.93)}
.acces-boite{max-width:560px;max-height:94vh;overflow:auto;background:var(--paper);color:var(--ink);border:3px solid var(--edge-dark);border-radius:16px;padding:20px 24px;text-align:center;font:600 18px/1.45 var(--font)}
.acces-boite h2{margin:0 0 8px;font-size:26px}.acces-boite p{margin:8px 0}.acces-mini{font-size:15px;opacity:.8}
.acces .btn{display:inline-block;min-height:44px;box-sizing:border-box;text-decoration:none;line-height:24px}
.acces-liste{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
.acces-bas{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:16px}
.acces-temps{position:fixed;left:10px;top:52px;z-index:12;padding:4px 10px;border-radius:10px;background:rgba(20,16,30,.8);color:#fff;font:700 15px var(--font);pointer-events:none}
.acces-temps[hidden]{display:none}.acces-temps.peu{background:var(--bad)}`;
  document.head.append(css);

  window.Acces = { etat: () => E, demander };
  fermer('<h2>🗺️ L\'Atlas perdu</h2><p>Un instant…</p>');
  demander('etat');
})();

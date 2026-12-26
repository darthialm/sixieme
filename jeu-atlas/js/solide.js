/* L'Atlas perdu — solidité : journal des erreurs, reprise après un souci, jeu gardé sur l'appareil. Chargé en premier. */
(function () {
  'use strict';
  const CLE = 'atlas6.journal', REPRISE = 'atlas6.reprise';
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { return []; } };
  const ou = () => { try { const A = window.Atlas; return [A.world && A.world.regionId, A.enCours].filter(Boolean).join(' / ') || 'accueil'; } catch (e) { return '?'; } };
  const Solide = (window.Solide = {
    chargements: 0,
    lire,
    /* Reste sur l'appareil : aucun nom, rien n'est envoyé. Une même erreur répétée est comptée, pas recopiée. */
    note(quoi, detail) {
      try {
        const J = lire(), m = `${quoi} : ${String(detail || '').slice(0, 220)}`, o = ou(), d = J.find((x) => x.m === m && x.o === o);
        if (d) { d.n++; d.t = Date.now(); } else J.push({ t: Date.now(), m, o, n: 1 });
        localStorage.setItem(CLE, JSON.stringify(J.slice(-30)));
      } catch (e) { /* stockage plein ou interdit */ }
    },
    texte() {
      const w = window.Atlas && Atlas.world;
      return [`L'Atlas perdu, journal du ${new Date().toLocaleString('fr-FR')}`, navigator.userAgent, `Écran ${innerWidth} × ${innerHeight}, graphismes ${w && w.fps.low ? 'légers' : 'beaux'}`,
        ...lire().slice().reverse().map((x) => `${new Date(x.t).toLocaleString('fr-FR')} · ${x.o} · ${x.m}${x.n > 1 ? ` (${x.n} fois)` : ''}`)].join('\n');
    },
    /* Écran simple, sans dépendre du reste du jeu */
    ecran(texte, bouton = 'Réessayer', f = () => location.reload()) {
      let d = document.getElementById('solide'); if (d) d.remove();
      d = document.createElement('div'); d.id = 'solide';
      d.style.cssText = 'position:fixed;inset:0;z-index:100000;display:grid;place-content:center;justify-items:center;gap:22px;padding:24px;text-align:center;background:#14101e;color:#fbf3e0;font:700 22px "Trebuchet MS",sans-serif';
      const p = document.createElement('div'); p.textContent = texte; d.append(p);
      if (bouton) { const b = document.createElement('button'); b.textContent = bouton; b.style.cssText = 'font:inherit;padding:14px 26px;border-radius:14px;border:0;background:#40c057;color:#0b2912'; b.onclick = f; d.append(b); }
      document.body.append(d); return d;
    },
    /* Recharge la page et rouvre la même partie. Deux fois au plus en 3 minutes : ensuite, c'est l'élève qui touche le bouton. */
    relancer(pourquoi) {
      Solide.note('Relance', pourquoi);
      let R = {}; try { R = JSON.parse(sessionStorage.getItem(REPRISE)) || {}; } catch (e) { /* */ }
      const L = (R.fois || []).filter((t) => Date.now() - t < 18e4), P = window.Atlas && Atlas.profile && Atlas.profile();
      const go = () => { try { sessionStorage.setItem(REPRISE, JSON.stringify({ id: P && P.id, fois: [...L, Date.now()] })); if (L.length) localStorage.setItem('atlas6.quality', 'low'); } catch (e) { /* */ } location.reload(); };
      Solide.ecran('L\'image s\'est figée. Ta partie est bien enregistrée.', L.length < 2 ? '' : 'Reprendre', go);
      if (L.length < 2) setTimeout(go, 900);
    },
    aReprendre() { try { const R = JSON.parse(sessionStorage.getItem(REPRISE)) || {}, id = R.id; if (id) { delete R.id; sessionStorage.setItem(REPRISE, JSON.stringify(R)); } return id || null; } catch (e) { return null; } },
  });

  const chezNous = (s) => /\/jeu-atlas\//.test(s || '');
  const souci = (quoi, msg, pile) => {
    if (!chezNous(pile)) return;
    const l = String(pile).match(/([\w.-]+\.js)[^:]*:(\d+)/);
    Solide.note(quoi, msg + (l ? ` (${l[1]}:${l[2]})` : ''));
    if (window.Atlas && Atlas.relance) Atlas.relance(); // une épreuve est ouverte : on propose de la recommencer
  };
  window.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'SCRIPT') { if (chezNous(t.src)) { Solide.note('Fichier non chargé', t.src.split('/').pop()); Solide.ecran('La connexion a coupé pendant le chargement.'); } return; }
    if (e.message) souci('Erreur', e.message, `${e.filename}:${e.lineno} ${(e.error && e.error.stack) || ''}`);
  }, true);
  window.addEventListener('unhandledrejection', (e) => { const r = e.reason; souci('Erreur', (r && r.message) || r, (r && r.stack) || ''); });

  /* Le jeu attend quelque chose qui n'est plus à l'écran : on rend la main au bout de 10 s. */
  let coince = 0;
  setInterval(() => {
    const U = window.Atlas && Atlas.UI; if (!U) return;
    if (U.busy < 0) { U.busy = 0; return; }
    coince = U.busy > 0 && !Solide.chargements && !document.hidden && !document.querySelector('.panel-wrap, .dialog, .title-screen, #solide') ? coince + 1 : 0;
    if (coince >= 5) { Solide.note('Jeu en attente', 'commandes débloquées'); U.busy = 0; coince = 0; if (Atlas.world && Atlas.world.fade) Atlas.world.fade.style.opacity = '0'; }
  }, 2000);

  /* Menu : « Un souci ? » */
  window.addEventListener('DOMContentLoaded', () => {
    const A = window.Atlas; if (!A || !A.openMenu) return; const avant = A.openMenu;
    A.openMenu = function () {
      avant(); const zone = [...document.querySelectorAll('.menu-btns')].pop(); if (!zone) return;
      zone.append(A.h('button', { class: 'btn', onclick: () => {
        const n = lire().length, pan = A.UI.panel('🛠 Un souci ?'), z = A.h('textarea', { readonly: '', style: 'width:100%;height:210px;font:13px monospace' }); z.value = Solide.texte();
        z.addEventListener('keydown', (e) => e.stopPropagation());
        pan.body.append(A.h('p', {}, n ? `${n} souci${n > 1 ? 's' : ''} noté${n > 1 ? 's' : ''} sur cet appareil. Montre cette page à ton professeur.` : 'Aucun souci noté sur cet appareil.'), z, A.h('div', { class: 'menu-btns' },
          A.h('button', { class: 'btn', onclick: async () => { z.select(); try { await navigator.clipboard.writeText(z.value); } catch (e) { document.execCommand('copy'); } A.UI.toast('Copié !', 'good'); } }, '📋 Copier'),
          A.h('button', { class: 'btn', onclick: () => location.reload() }, '🔄 Relancer le jeu'),
          A.h('button', { class: 'btn', onclick: () => { localStorage.removeItem(CLE); pan.close(); A.UI.toast('Journal effacé.', 'good'); } }, '🗑 Effacer')));
      } }, '🛠 Un souci ?'));
    };
  });

  /* Le jeu gardé sur l'appareil */
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', async () => {
      try {
        await navigator.serviceWorker.register('sw.js'); const reg = await navigator.serviceWorker.ready;
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
        const envoyer = () => reg.active && reg.active.postMessage({ garder: [location.href.split(/[?#]/)[0], ...performance.getEntriesByType('resource').map((x) => x.name)] });
        performance.setResourceTimingBufferSize(1000); setTimeout(envoyer, 3000); Solide.garder = envoyer;
      } catch (e) { Solide.note('Copie sur l\'appareil impossible', e.message); }
    });
  }
})();

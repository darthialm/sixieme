/* =========================================================
   MES COMPÉTENCES (#/competences) — espace de l'élève connecté au suivi
   - les compétences de ses contrôles papier, avec le niveau (et le rattrapage) ;
   - « À retravailler » : les compétences MF / MI, avec un bouton qui lance les bons exercices ;
     le retravail est VALIDÉ quand l'élève a 4 réponses justes au 1er essai, sans indice, sur 5 questions à la suite
     (calculé par le serveur du suivi, voir suivi/private/lib-comp.php) ; il peut alors passer le rattrapage ;
   - un graphique araignée par trimestre : une branche par chapitre évalué (moyenne des niveaux de ses compétences),
     le détail par compétence en touchant le chapitre ;
   - un rappel sur l'accueil tant qu'il reste quelque chose à retravailler ;
   - la page « Mon contrôle » demande de se connecter (sinon le retravail ne serait pas compté).
   Utilise GENS, ctlSubs, ctlLabel, CTL_MERGE, LEVEL_TXT et esc de script.js.
   ========================================================= */
(function () {
  'use strict';
  const RANG = { MI: 1, MF: 2, MS: 3, TB: 4 }, TONE = { TB: 'ok', MS: 'ok2', MF: 'mid', MI: 'ko' };
  const CACHE = 'competences-cache';                         // réponse du serveur gardée 2 min (accueil)
  let data = null, trim = null;

  const connecte = () => !!(window.Suivi && Suivi.connecte());
  const dateFr = (ts) => new Date(ts * 1000).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  const nom = (c) => c.label || ctlLabel(c.k);
  /** Les exercices du site qui travaillent cette compétence (comme les exercices proposés par « Mon contrôle ») */
  const types = (k) => [...new Set(ctlSubs(k).flatMap((x) => CTL_MERGE[x] || x))].filter((x) => GENS[x]);
  const lienRetravail = (k) => {
    const ks = types(k), cl = (Suivi.session() || {}).classe || '';
    return ks.length ? `#/devoir/${ks.join(',')}/5/r${cl ? '/c=' + encodeURIComponent(cl) : ''}` : '';
  };
  const badge = (lv) => `<span class="lv lv-${TONE[lv] || 'none'}">${lv || '?'}</span>`;

  async function charger(force) {
    if (!connecte()) return null;
    const me = Suivi.session().id;
    if (!force) {
      try { const c = JSON.parse(sessionStorage.getItem(CACHE) || 'null'); if (c && c.me === me && Date.now() - c.at < 120000) return c.j; } catch (e) { /* rien */ }
    }
    const j = await Suivi.appel('competences', {});
    try { sessionStorage.setItem(CACHE, JSON.stringify({ me, at: Date.now(), j })); } catch (e) { /* rien */ }
    return j;
  }
  /** Compétences de tous les contrôles, la plus récente d'abord */
  const toutes = (j) => j.controles.slice().reverse().flatMap((d) => d.comps.map((c) => Object.assign({}, c, { ctl: d })));
  const aFaire = (j) => toutes(j).filter((c) => c.etat === 'a_faire' || c.etat === 'commence');
  const prets = (j) => toutes(j).filter((c) => c.etat === 'valide');

  /* ---------- Trimestres : fins données par le serveur (« 2026-12-11 » = dernier jour du 1er trimestre) ---------- */
  function trimestreDe(ts, t) {
    const fin = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d + 1).getTime() / 1000; };
    return ts < fin(t[0]) ? 1 : ts < fin(t[1]) ? 2 : 3;
  }
  /** Chapitre d'une compétence (envoyé avec le contrôle, sinon celui de son premier type d'exercice) */
  const chapDe = (c) => c.ch || GENS[ctlSubs(c.k)[0]]?.ch || '';
  /** Une branche par chapitre du trimestre : moyenne des niveaux finaux de ses compétences
      (MI = 1, MF = 2, MS = 3, TB = 4 ; même compétence vue deux fois : le contrôle le plus récent) */
  function branches(j, n) {
    const seen = new Map();
    j.controles.filter((d) => trimestreDe(d.ts, j.trimestres) === n).forEach((d) => d.comps.forEach((c) => {
      if (c.final) seen.set(nom(c), Object.assign({}, c, { ctl: d }));
    }));
    const par = new Map();
    seen.forEach((c) => { const ch = chapDe(c); if (!par.has(ch)) par.set(ch, []); par.get(ch).push(c); });
    const ordre = (ch) => { const i = CHAPTERS.findIndex((x) => x.id === ch); return i < 0 ? 99 : i; };
    return [...par].sort((a, b) => ordre(a[0]) - ordre(b[0])).map(([ch, comps]) => {
      const v = comps.reduce((t, c) => t + RANG[c.final], 0) / comps.length;
      const chap = CHAPTERS.find((x) => x.id === ch);
      return { ch, titre: chap ? `Ch. ${chap.num} · ${chap.title}` : 'Autres compétences', v, lv: Object.keys(RANG).find((l) => RANG[l] === Math.round(v)), comps };
    });
  }

  /* ---------- Graphique araignée ---------- */
  function radar(items) {
    const N = items.length, S = 340, C = S / 2, R = 128;
    const pt = (i, v) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / N; return [C + (R * v / 4) * Math.cos(a), C + (R * v / 4) * Math.sin(a)]; };
    const poly = (v) => items.map((_, i) => pt(i, typeof v === 'function' ? v(i) : v).map((x) => x.toFixed(1)).join(',')).join(' ');
    const rings = [1, 2, 3, 4].map((v) => `<polygon class="rd-ring${v === 3 ? ' rd-ms' : ''}" points="${poly(v)}"/>`).join('');
    const ringLab = ['MI', 'MF', 'MS', 'TB'].map((l, v) => { const [x, y] = pt(0, v + 1); return `<text class="rd-rl" x="${(x + 4).toFixed(1)}" y="${(y + 4).toFixed(1)}">${l}</text>`; }).join('');
    const axes = items.map((_, i) => { const [x, y] = pt(i, 4); return `<line class="rd-axe" x1="${C}" y1="${C}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('');
    const val = (i) => items[i].v;
    const dots = items.map((c, i) => { const [x, y] = pt(i, val(i)); return `<circle class="rd-pt lv-${TONE[c.lv]}" data-i="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"><title>${esc(c.titre)}</title></circle>`; }).join('');
    const nums = items.map((c, i) => { const [x, y] = pt(i, 4.55); return `<text class="rd-num" data-i="${i}" x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}">${i + 1}</text>`; }).join('');
    return `<svg class="rd" viewBox="0 0 ${S} ${S}" role="img" aria-label="Graphique de tes compétences : la liste en dessous donne chaque niveau">
      ${rings}${axes}<polygon class="rd-val" points="${poly(val)}"/>${dots}${ringLab}${nums}</svg>`;
  }

  /* ---------- La page ---------- */
  function carteRetravail(c, R) {
    const rt = c.retravail || { n: 0, bons: 0 }, lien = lienRetravail(c.k);
    const pts = Array.from({ length: R.fenetre }, (_, i) => `<span class="cp-dot${i < rt.bons ? ' on' : ''}"></span>`).join('');
    return `<li class="cp-item">
      <div class="cp-top">${badge(c.lv)} <b>${esc(nom(c))}</b></div>
      <div class="small muted">${c.ctl.source === 'ed' ? 'Évaluation' : 'Contrôle'} « ${esc(c.ctl.titre || c.ctl.id)} » du ${dateFr(c.ctl.ts)}</div>
      <div class="cp-prog"><span class="cp-dots" aria-hidden="true">${pts}</span>
        <span class="small">${rt.n ? `${rt.bons} juste${rt.bons > 1 ? 's' : ''} du premier coup sur tes ${Math.min(rt.n, R.fenetre)} dernière${Math.min(rt.n, R.fenetre) > 1 ? 's' : ''} réponse${Math.min(rt.n, R.fenetre) > 1 ? 's' : ''}` : 'Pas encore commencé'}</span></div>
      ${lien ? `<a class="btn primary" href="${lien}">🔁 Je retravaille</a>` : ''}
      ${c.ctl.lien ? ` <a class="btn" href="${esc(c.ctl.lien)}">📄 Mon corrigé</a>` : ''}</li>`;
  }
  function afficher(host, j) {
    const R = j.regle || { fenetre: 5, reussis: 4 };
    const todo = aFaire(j), ok = prets(j);
    const tris = [1, 2, 3].filter((n) => branches(j, n).length);
    if (!trim || !tris.includes(trim)) trim = tris.includes(1) ? 1 : tris[tris.length - 1];
    const br = trim ? branches(j, trim) : [];
    host.innerHTML = `
      <div class="card cp-card"><h2>📌 À retravailler</h2>
        ${todo.length ? `<p class="small">Pour valider une compétence : <b>${R.reussis} réponses justes du premier coup, sans indice, sur ${R.fenetre} questions à la suite</b>. Pour un contrôle fait avec le site, tu pourras ensuite la repasser au rattrapage.</p>
          <ul class="cp-list">${todo.map((c) => carteRetravail(c, R)).join('')}</ul>`
          : `<p>${j.controles.length ? '✨ Rien à retravailler pour l\'instant. Bravo !' : 'Aucun contrôle pour l\'instant : tes compétences apparaîtront ici après ton premier contrôle.'}</p>`}
      </div>
      ${ok.length ? `<div class="card cp-card"><h2>✅ Retravail validé</h2>
        <p class="small">Bravo ! ${ok.some((c) => c.ctl.source !== 'ed') ? 'Pour un contrôle fait avec le site, ton professeur te donnera une feuille de rattrapage.' : ''}</p>
        <ul class="ctl-bilan">${ok.map((c) => `<li>${badge(c.lv)} <b>${esc(nom(c))}</b> <span class="small muted">évaluation du ${dateFr(c.ctl.ts)}</span>${c.ctl.source !== 'ed' ? ' <span class="small ok-t">rattrapage à venir</span>' : ''}</li>`).join('')}</ul></div>` : ''}
      ${tris.length ? `<div class="card cp-card"><h2>🕸️ Mon bilan du ${trim === 1 ? '1<sup>er</sup>' : trim + '<sup>e</sup>'} trimestre</h2>
        ${tris.length > 1 ? `<p class="cp-tabs">${tris.map((n) => `<button type="button" class="mini${n === trim ? ' on' : ''}" data-tri="${n}">${n === 1 ? '1er' : n + 'e'} trimestre</button>`).join(' ')}</p>` : ''}
        <div class="cp-radar">${br.length >= 3 ? radar(br) : '<p class="small muted">Le graphique apparaît à partir de 3 chapitres évalués dans le trimestre.</p>'}
          <ol class="cp-leg">${br.map((b, i) => `<li><details data-i="${i}"><summary>${badge(b.lv)} <b>${esc(b.titre)}</b> <span class="small muted">${b.comps.length} compétence${b.comps.length > 1 ? 's' : ''}</span></summary>
            <ul class="ctl-bilan">${b.comps.map((c) => `<li>${badge(c.final)} ${esc(nom(c))}${c.ratt ? ` <span class="small muted">(rattrapage : ${c.lv} → ${c.final})</span>` : ''}</li>`).join('')}</ul></details></li>`).join('')}</ol></div>
        <p class="small muted">Une branche par chapitre : plus le point est loin du centre, mieux le chapitre est maîtrisé (moyenne de ses compétences). Le cercle en gras : maîtrise satisfaisante (MS). Touche un chapitre pour voir ses compétences.</p></div>` : ''}
      ${j.controles.length ? `<div class="card cp-card"><h2>📚 Tous mes contrôles</h2>${j.controles.slice().reverse().map((d) => `
        <h3 class="cp-ctl">${esc(d.titre || d.id)} <span class="small muted">· ${dateFr(d.ts)}</span>${d.lien ? ` <a class="small" href="${esc(d.lien)}">Mon corrigé</a>` : ''}</h3>
        <ul class="ctl-bilan">${d.comps.map((c) => `<li>${badge(c.final)} ${esc(nom(c))}${c.ratt ? ` <span class="small muted">(au contrôle : ${c.lv}, rattrapage : ${c.ratt})</span>` : ''}
          ${c.etat === 'valide' ? '<span class="small ok-t">✓ retravail validé</span>' : c.etat === 'commence' ? '<span class="small warn-t">◐ retravail commencé</span>' : c.etat === 'a_faire' ? '<span class="small ko-t">à retravailler</span>' : ''}</li>`).join('')}</ul>`).join('')}</div>` : ''}`;
    // toucher un point ou un numéro du graphique ouvre le détail de ce chapitre
    host.querySelectorAll('.rd [data-i]').forEach((el) => el.addEventListener('click', () => {
      const d = host.querySelector(`.cp-leg details[data-i="${el.dataset.i}"]`); if (!d) return;
      d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }));
    host.querySelectorAll('[data-tri]').forEach((b) => b.addEventListener('click', () => { trim = Number(b.dataset.tri); afficher(host, j); }));
  }

  async function page() {
    const host = document.querySelector('.page[data-p="competences"] .cp-host');
    if (!host) return;
    if (!connecte()) {
      host.innerHTML = `<div class="card"><p>Connecte-toi avec le code de ta carte pour retrouver tes compétences, ce que tu dois retravailler et ton bilan du trimestre.</p>
        <p><button type="button" class="btn primary" id="cp-login">👤 Me connecter</button></p></div>`;
      host.querySelector('#cp-login').addEventListener('click', () => Suivi.ouvrir());
      return;
    }
    if (!data) host.innerHTML = '<p class="small muted">⏳ Chargement…</p>';
    try { data = await charger(true); afficher(host, data); }
    catch (e) { host.innerHTML = `<div class="card"><p class="warn">⚠ ${esc(e.message)}</p><p><button type="button" class="btn" id="cp-retry">Réessayer</button></p></div>`; host.querySelector('#cp-retry').addEventListener('click', page); }
  }

  /** Rappel sur l'accueil du site */
  async function carteAccueil() {
    const el = document.getElementById('comp-card'); if (!el) return;
    if (!connecte()) { el.innerHTML = ''; return; }
    let j = null; try { j = await charger(false); } catch (e) { /* hors ligne : pas de rappel */ }
    if (!j) { el.innerHTML = ''; return; }
    const n = aFaire(j).length, p = prets(j).length;
    el.innerHTML = `<a class="auto-card cp-home${n ? '' : ' done'}" href="#/competences"><span class="auto-ico">${n ? '📌' : '📊'}</span>
      <span class="auto-txt"><b>Mes compétences</b><br><span class="small">${n ? `${n} compétence${n > 1 ? 's' : ''} de tes contrôles à retravailler` : p ? `${p} compétence${p > 1 ? 's' : ''} prête${p > 1 ? 's' : ''} pour le rattrapage` : 'Ton bilan et ton graphique du trimestre'}</span></span>
      <span class="auto-st">${n ? 'À faire' : '✔'}</span></a>`;
  }

  /** « Mon contrôle » : il faut être connecté, sinon le retravail ne compterait pas (le professeur garde l'accès) */
  function bloqueMonControle() {
    if (!window.Suivi || connecte()) return false;
    try { if (typeof psCfg === 'function' && psCfg()) return false; } catch (e) { /* rien */ }
    const host = document.querySelector('.page[data-p="retour"] .retour');
    host.innerHTML = `<div class="hero"><p class="kicker">Mon contrôle</p><h1>Connecte-toi d'abord</h1>
      <p class="lead">Ton corrigé et tes exercices t'attendent. Connecte-toi avec le code de ta carte : ainsi, ton professeur verra que tu as retravaillé, et tu pourras passer le rattrapage.</p></div>
      <div class="card"><p><button type="button" class="btn primary" id="mc-login">👤 Me connecter</button></p>
      <p class="small muted">Tu as perdu ta carte ? Demande ton code à ton professeur.</p></div>`;
    host.querySelector('#mc-login').addEventListener('click', () => Suivi.ouvrir());
    return true;
  }

  /** Lien « 📊 Mes compétences » dans l'en-tête, pour l'élève connecté */
  function lienEnTete() {
    const box = document.querySelector('.top-links'); if (!box) return;
    let a = document.getElementById('comp-link');
    if (!connecte()) { a?.remove(); return; }
    if (!a) { a = document.createElement('a'); a.id = 'comp-link'; a.href = '#/competences'; a.className = 'prof-link'; a.title = 'Mes compétences et mon bilan'; a.textContent = '📊 Mes compétences'; box.insertBefore(a, box.firstChild); }
  }
  if (window.Suivi) Suivi.onChange(() => { data = null; try { sessionStorage.removeItem(CACHE); } catch (e) { /* rien */ } lienEnTete(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lienEnTete); else lienEnTete();

  window.Competences = { page, carteAccueil, bloqueMonControle };
})();

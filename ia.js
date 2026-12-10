/* =========================================================
   AIDE DE L'IA dans les exercices — fichier IDENTIQUE dans les sites de 6e et de 5e
   (l'original est dans suivi/ia.js : après une modification, le recopier dans les deux sites).
   À charger après suivi.js. Le serveur de suivi interroge Mistral (suivi/private/routes-indice.php) :
   la clé n'est jamais dans les sites. Réservé aux élèves connectés avec leur carte.

   Dans le moteur d'exercices :
     const ia = IA.exercice({ actions, fb, apres, etat: () => ({ ch, comp, q, qEl, corr, interdit }) });
     ia.nouvelle()      à chaque nouvelle question
     ia.verifie(ok)     après « Vérifier » (corr = correction affichée)
     ia.cacher()        sur l'écran de bilan
   ========================================================= */
(function () {
  'use strict';
  const MAX = 300;

  /* ---------- texte lisible par l'IA ---------- */
  /* les fractions empilées (<span class="frac"><span>n</span><span>d</span></span>) deviennent « n/d » au lieu de « nd » */
  function fracs(el) {
    el.querySelectorAll('.frac').forEach((f) => {
      const [n, d] = f.children;
      const p = (e) => { const s = e.textContent.replace(/\s+/g, ' ').trim(); return /[ +−×÷-]/.test(s.replace(/^−/, '')) ? `(${s})` : s; };
      const t = document.createTextNode(n && d ? ` ${p(n)}/${p(d)} ` : f.textContent);
      if (f.querySelector('mark')) { const m = document.createElement('mark'); m.append(t); f.replaceWith(m); } else f.replaceWith(t);
    });
    return el;
  }
  const brut = (html) => {
    if (!html) return '';
    const d = document.createElement('div'); d.innerHTML = String(html);
    fracs(d);
    d.querySelectorAll('svg, script, style, canvas, button').forEach((e) => e.remove());
    d.querySelectorAll('*').forEach((e) => e.append(' '));
    return d.textContent.replace(/\s+/g, ' ').trim();
  };
  /* réponse de l'élève : chaque case remplie (une fraction à deux cases donne « 3/4 ») ; sinon celle du suivi */
  function reponse(qEl) {
    if (!qEl) return '';
    const c = qEl.cloneNode(true), orig = qEl.querySelectorAll('input, select, textarea'), copies = c.querySelectorAll('input, select, textarea');
    copies.forEach((i, n) => {
      if (i.type === 'radio' || i.type === 'checkbox' || i.type === 'hidden' || i.type === 'button') return;
      const v = String(orig[n].value || '').trim();
      const m = document.createElement('mark'); m.textContent = v || '(vide)'; i.replaceWith(m);
    });
    fracs(c);
    const parts = [...c.querySelectorAll('mark')].filter((m) => !m.parentElement.closest('mark')).map((m) => m.textContent.replace(/\s+/g, ' ').trim());
    const r = parts.length && parts.some((p) => p !== '(vide)') ? parts.join(' | ') : (window.Suivi && Suivi.reponse(qEl)) || '';
    return r.slice(0, 200);
  }

  /* ---------- la figure de l'exercice, en image (PNG), pour que l'IA la voie ----------
     On prend la plus grande figure (svg ou canvas) de l'exercice, telle qu'elle est à l'écran (avec les tracés
     de l'élève), on recopie les couleurs et épaisseurs calculées par la feuille de style, puis on la dessine
     sur fond blanc. Rien si l'exercice n'a pas de figure. */
  const PROPS = ['fill', 'stroke', 'stroke-width', 'vector-effect', 'paint-order', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity',
    'stroke-opacity', 'font-size', 'font-family', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'visibility', 'display'];
  function figure(qEl) {
    if (!qEl) return Promise.resolve(null);
    const aire = (e) => { const r = e.getBoundingClientRect(); return r.width > 60 && r.height > 40 ? r.width * r.height : 0; };
    const fig = [...qEl.querySelectorAll('svg, canvas')].filter((e) => !e.closest('button') && aire(e)).sort((a, b) => aire(b) - aire(a))[0];
    if (!fig) return Promise.resolve(null);
    const r = fig.getBoundingClientRect(), k = Math.min(2, 1000 / r.width), W = Math.round(r.width * k), H = Math.round(r.height * k);
    const fini = (draw) => new Promise((ok) => {
      try {
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
        draw(g, () => { try { ok(c.toDataURL('image/png')); } catch (e) { ok(null); } });
      } catch (e) { ok(null); }
    });
    if (fig.tagName.toLowerCase() === 'canvas') return fini((g, end) => { g.drawImage(fig, 0, 0, W, H); end(); });
    const clone = fig.cloneNode(true), src = [fig, ...fig.querySelectorAll('*')], dst = [clone, ...clone.querySelectorAll('*')];
    /* thème sombre : l'image est toujours sur fond blanc, donc les traits clairs passent en noir et les fonds sombres en blanc */
    const fond = [qEl, document.body, document.documentElement].map((e) => getComputedStyle(e).backgroundColor).find((c) => c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c));
    const mf = /(\d+),\s*(\d+),\s*(\d+)/.exec(fond || ''), sombre = !!mf && (+mf[1] + +mf[2] + +mf[3]) / 3 < 90;
    src.forEach((e, i) => {
      const cs = getComputedStyle(e);
      dst[i].setAttribute('style', PROPS.map((p) => {
        let v = cs.getPropertyValue(p);
        if (sombre && (p === 'stroke' || p === 'fill') && v && v !== 'none' && /rgb/.test(v)) {
          const m = /(\d+),\s*(\d+),\s*(\d+)/.exec(v), l = m ? (+m[1] + +m[2] + +m[3]) / 3 : 128;
          if (l > 200) v = '#222'; else if (l < 60) v = '#fff';
        }
        return `${p}:${v}`;
      }).join(';'));
    });
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', r.width); clone.setAttribute('height', r.height);
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    return fini((g, end) => { const im = new Image(); im.onload = () => { g.drawImage(im, 0, 0, W, H); end(); }; im.onerror = end; im.src = url; });
  }

  /* ---------- style (une seule fois) ---------- */
  function css() {
    if (document.getElementById('ia-css')) return;
    const s = document.createElement('style'); s.id = 'ia-css';
    s.textContent = `
.ia-panel{margin-top:10px;border:1px solid var(--line,#d8d5cc);border-radius:12px;padding:10px 12px;background:var(--surface-2,rgba(127,127,127,.06))}
.ia-panel[hidden]{display:none}
.ia-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}
.ia-head b{font-size:1rem}
.ia-note{font-size:.82rem;opacity:.75;margin:0 0 8px}
.ia-fil{display:flex;flex-direction:column;gap:6px;margin-bottom:8px}
.ia-bulle{padding:7px 10px;border-radius:10px;max-width:92%;white-space:pre-wrap;line-height:1.4}
.ia-moi{align-self:flex-end;background:var(--accent-soft,#e8ecff)}
.ia-lui{align-self:flex-start;background:rgba(240,200,60,.18);border:1px solid rgba(200,160,30,.35)}
.ia-err{align-self:flex-start;opacity:.85;font-style:italic}
.ia-form{display:flex;gap:8px;align-items:flex-end}
.ia-form textarea{flex:1;min-height:2.6em;max-height:8em;resize:vertical;font:inherit;padding:7px 9px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--surface,#fff);color:inherit}
.ia-reste{font-size:.8rem;opacity:.7}
.ia-box{margin-top:8px}`;
    document.head.appendChild(s);
  }
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const connecte = () => !!(window.Suivi && Suivi.connecte && Suivi.connecte() && Suivi.appel);

  function exercice({ actions, fb, apres, etat }) {
    css();
    const bQ = el('<button type="button" class="btn ia-q" hidden>💬 Une question ?</button>');
    const bE = el('<button type="button" class="btn ia-e" hidden>🤖 Comprendre mon erreur</button>');
    const last = actions.lastElementChild;   // « Question suivante » reste à la fin
    actions.insertBefore(bE, last); actions.insertBefore(bQ, bE);
    const panel = el(`<div class="ia-panel" hidden>
      <div class="ia-head"><b>💬 Pose ta question à l'IA</b><button type="button" class="mini ia-close" title="Fermer">✕</button></div>
      <p class="ia-note">Sur cet exercice ou sur le cours. L'IA t'aide à trouver toi-même : elle ne donne pas la réponse. Elle peut se tromper : en cas de doute, demande à ton professeur.</p>
      <div class="ia-fil" aria-live="polite"></div>
      <div class="ia-form"><textarea maxlength="${MAX}" rows="2" placeholder="Par exemple : je ne sais pas par quoi commencer…"></textarea>
        <button type="button" class="btn primary ia-send">Envoyer</button></div>
      <div class="ia-reste"></div></div>`);
    (apres || actions).after(panel);
    const fil = panel.querySelector('.ia-fil'), ta = panel.querySelector('textarea'), bSend = panel.querySelector('.ia-send'), reste = panel.querySelector('.ia-reste');
    let histo = [], faux = false, enCours = false;

    const contexte = async () => {
      const e = etat() || {};
      const base = { ch: e.ch || null, comp: e.comp || null, q: brut(e.q).slice(0, 800), rep: reponse(e.qEl), corr: e.corr ? brut(e.corr).slice(0, 800) : null };
      const img = await figure(e.qEl).catch(() => null);
      if (img && img.length < 700000) base.image = img;   // la figure, vue par l'IA (seulement si le serveur a un modèle qui lit les images)
      return { e, base };
    };
    function bulle(cls, txt) { const b = document.createElement('div'); b.className = 'ia-bulle ' + cls; b.textContent = txt; fil.appendChild(b); return b; }
    function pasConnecte(where) {
      const b = el('<div class="ia-bulle ia-err">Pour utiliser l\'IA, connecte-toi avec ta carte. <button type="button" class="btn mini">👤 Me connecter</button></div>');
      b.querySelector('button').addEventListener('click', () => window.Suivi && Suivi.ouvrir && Suivi.ouvrir());
      where.appendChild(b);
    }
    function boutons() {
      const e = etat() || {};
      const ok = !e.interdit && !e.vide;
      bQ.hidden = !ok;
      bE.hidden = !ok || !faux;
      if (!ok) panel.hidden = true;
    }

    async function envoyer() {
      const question = ta.value.trim().slice(0, MAX);
      if (!question || enCours) return;
      if (!connecte()) { fil.innerHTML = ''; pasConnecte(fil); return; }
      enCours = true; bSend.disabled = true;
      const { base } = await contexte();
      bulle('ia-moi', question);
      ta.value = '';
      const attente = bulle('ia-lui', '…');
      try {
        const j = await Suivi.appel('indice', Object.assign({ mode: 'question', question, histo: histo.slice(-3) }, base));
        attente.textContent = j.indice;
        histo.push({ q: question, r: j.indice });
        reste.textContent = j.reste != null ? `Encore ${j.reste} aide${j.reste > 1 ? 's' : ''} de l'IA aujourd'hui.` : '';
      } catch (err) {
        attente.className = 'ia-bulle ia-err';
        attente.textContent = err.message || 'L\'IA ne répond pas pour l\'instant.';
      }
      enCours = false; bSend.disabled = false;
      ta.focus({ preventScroll: true });
    }

    async function erreur() {
      bE.disabled = true; bE.textContent = '🤖 L\'IA réfléchit…';
      const box = document.createElement('div'); box.className = 'hint-box ia-box';
      if (!connecte()) { pasConnecte(box); fb.appendChild(box); bE.hidden = true; return; }
      const { base } = await contexte();
      try {
        const j = await Suivi.appel('indice', Object.assign({ mode: 'erreur' }, base));
        box.innerHTML = '<b>🤖 Ce que l\'IA remarque :</b> <span></span><p class="small muted">L\'IA peut se tromper : en cas de doute, demande à ton professeur. Tu peux aussi lui poser une question avec « 💬 Une question ? ».</p>';
        box.querySelector('span').textContent = j.indice;   // texte seul : rien de ce que renvoie l'IA n'est interprété
      } catch (err) {
        box.innerHTML = '<b>🤖</b> <span></span>';
        box.querySelector('span').textContent = err.message || 'L\'aide de l\'IA n\'est pas disponible.';
      }
      bE.hidden = true;
      fb.appendChild(box);   // sous la correction ; effacé avec elle à la question suivante
      box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    bQ.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        if (!connecte() && !fil.querySelector('.ia-err')) pasConnecte(fil);
        ta.focus({ preventScroll: true }); panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
    panel.querySelector('.ia-close').addEventListener('click', () => { panel.hidden = true; });
    bSend.addEventListener('click', envoyer);
    ta.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envoyer(); } });
    bE.addEventListener('click', erreur);

    return {
      nouvelle() { histo = []; faux = false; fil.innerHTML = ''; reste.textContent = ''; ta.value = ''; panel.hidden = true; bE.disabled = false; bE.textContent = '🤖 Comprendre mon erreur'; boutons(); },
      verifie(ok) { faux = !ok; bE.disabled = false; bE.textContent = '🤖 Comprendre mon erreur'; boutons(); },
      cacher() { bQ.hidden = true; bE.hidden = true; panel.hidden = true; },
    };
  }

  window.IA = { exercice, texte: brut, reponse, figure };
})();

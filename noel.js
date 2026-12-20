/* =========================================================
   THÈME DE NOËL — identique dans les sites de 6e et de 5e (avec noel.css)
   - automatique du 1er décembre au 3 janvier (date de l'appareil) ;
   - interrupteur dans le pied de page : Auto / Activé / Désactivé (gardé sur l'appareil) ;
   - en décembre (et jusqu'au 3 janvier), lien « 🎄 Avent » dans l'en-tête et bandeau sur l'accueil, même thème désactivé.
   À charger juste après <body> ou en fin de page : <script src="noel.js"></script>
   ========================================================= */
(function () {
  'use strict';
  const CLE = 'noel-theme';
  const get = () => { try { return localStorage.getItem(CLE) || 'auto'; } catch (e) { return 'auto'; } };
  const set = (v) => { try { localStorage.setItem(CLE, v); } catch (e) { /* rien */ } };
  const d = new Date(), m = d.getMonth(), j = d.getDate();
  const periode = m === 11 || (m === 0 && j <= 3);
  const actif = () => { const p = get(); return p === 'on' || (p === 'auto' && periode); };

  function appliquer() {
    const on = actif();
    document.documentElement.classList.toggle('noel', on);
    let n = document.querySelector('.noel-neige');
    const calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (on && !n && !calme) {
      n = document.createElement('div'); n.className = 'noel-neige'; n.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 14; i++) {
        const f = document.createElement('span'); f.textContent = '❄';
        f.style.left = (i * 7.3 + (i % 3) * 2) % 100 + '%';
        f.style.animationDuration = 14 + (i * 3) % 11 + 's';
        f.style.animationDelay = -((i * 5) % 17) + 's';
        f.style.fontSize = 9 + (i * 5) % 9 + 'px';
        n.appendChild(f);
      }
      document.body.appendChild(n);
    } else if (!on && n) n.remove();
    const b = document.getElementById('noel-switch');
    if (b) b.textContent = '🎄 Thème de Noël : ' + { auto: 'automatique', on: 'activé', off: 'désactivé' }[get()];
  }

  function brancher() {
    // lien vers le calendrier, dans l'en-tête
    const liens = document.querySelector('.top-links');
    if (liens && (periode || get() === 'on') && !document.getElementById('noel-avent')) {
      const a = document.createElement('a');
      a.id = 'noel-avent'; a.href = 'avent/'; a.className = 'prof-link noel-avent-link'; a.title = 'Une énigme par jour jusqu\'au 24 décembre';
      const jour = m === 11 && j <= 24 ? j : 0;
      a.innerHTML = '🎄 Avent' + (jour ? `<span class="noel-avent-jour" aria-label="case du jour : ${jour}">${jour}</span>` : '');
      liens.insertBefore(a, liens.querySelector('.games-link, .prof-link'));
    }
    // bandeau sur l'accueil
    const hero = document.querySelector('[data-ch=""][data-p="accueil"] .hero');
    if (hero && periode && !document.getElementById('noel-bandeau')) {
      const jour = m === 11 && j <= 24 ? j : 0;
      const p = document.createElement('a');
      p.id = 'noel-bandeau'; p.href = 'avent/'; p.className = 'noel-bandeau';
      p.innerHTML = jour ? `<span>🎁</span><b>Calendrier de l'Avent</b> La case n° ${jour} est ouverte : une énigme t'attend !<i>→</i>`
        : '<span>🎁</span><b>Calendrier de l\'Avent</b> Rejoue les 24 énigmes de décembre.<i>→</i>';
      hero.appendChild(p);
    }
    // du 25 décembre à fin janvier : les 3 premiers de chaque classe voient sur l'accueil qu'ils ont gagné (le serveur le dit)
    if (hero && ((m === 11 && j >= 25) || m === 0) && window.Suivi && Suivi.connecte() && !document.getElementById('noel-gagne')) {
      Suivi.appel('avent_etat', {}).then((r) => {
        const g = r && r.gagne;
        if (!(r && r.serre) && (!g || g.lot)) return;
        if (document.getElementById('noel-gagne')) return;
        const p = document.createElement('a');
        p.id = 'noel-gagne'; p.href = 'avent/'; p.className = 'noel-bandeau noel-gagne';
        p.innerHTML = r.serre ? '<span>🏁</span><b>Calendrier de l\'Avent</b> Les résultats de ta classe sont serrés : le podium sera annoncé demain !<i>→</i>' : `<span>🏆</span><b>Bravo, tu as gagné !</b> ${g.attend ? 'Tu es sur le podium du calendrier de l\'Avent. Ton lot t\'attend : tu choisiras juste après le ' + (g.attend === 1 ? '1er' : g.attend + 'e') + '.' : 'Tu es sur le podium du calendrier de l\'Avent : viens choisir ton lot !'}<i>→</i>`;
        const b = document.getElementById('noel-bandeau');
        if (b) b.replaceWith(p); else hero.appendChild(p);
      }).catch(() => { /* hors ligne : rien */ });
    }
    // interrupteur dans le pied de page
    const foot = document.querySelector('.foot');
    if (foot && !document.getElementById('noel-switch')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'noel-switch'; b.className = 'linkbtn noel-switch';
      b.title = 'Automatique : du 1er décembre au 3 janvier';
      b.onclick = () => { const ordre = ['auto', 'on', 'off']; set(ordre[(ordre.indexOf(get()) + 1) % 3]); appliquer(); };
      const p = document.createElement('p'); p.className = 'noel-foot'; p.appendChild(b); foot.appendChild(p);
    }
    appliquer();
  }
  document.documentElement.classList.toggle('noel', actif());   // tout de suite, sans clignotement
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancher); else brancher();
})();

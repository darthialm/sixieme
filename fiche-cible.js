/* =========================================================
   INDICES → LA BONNE PARTIE DU COURS — fichier IDENTIQUE dans les sites de 6e et de 5e
   (<script src="fiche-cible.js" data-niveau="6|5">, après script.js).
   Un clic sur « la fiche » dans un indice ouvre la fiche de cours PAR-DESSUS l'exercice, à la partie qui sert pour ce type
   d'exercice. On ne change pas de page : la question en cours est gardée (« Mes erreurs » et les automatismes en tireraient
   une autre). Le moteur d'exercices écrit le type de la question dans data-cle (render, script.js).

   CIBLES : type d'exercice → début d'un titre (h2, h3) ou d'un mot en gras de la fiche, sans son numéro.
   Plusieurs cas : [[mot cherché dans l'indice, titre], …, titre par défaut]. « la règle 2 », « la Méthode 5 » dans
   l'indice passent avant. Si on renomme un titre de fiche : FicheCible.verifier() dans la console donne les cibles perdues.
   ========================================================= */
(function () {
  'use strict';
  const niveau = (document.currentScript && document.currentScript.dataset.niveau) || '6';
  const CIBLES = {
    6: {
      'd-codage': 'Le point', 'd-appartient': 'Appartenance', 'd-noms': 'La droite', 'd-position': 'Position de deux droites', 'd-prop': 'Propriété',
      'd-perp': 'Tracer la perpendiculaire', 'd-par': 'Tracer la parallèle',
      'n-rang': [[/virgule/, 'Reconnaître le rang d\'un chiffre décimal'], 'Reconnaître le rang d\'un chiffre et'],
      'n-combien': [[/(dix|cent|mill)ièmes/, 'Reconnaître le rang d\'un chiffre décimal'], 'Reconnaître le rang d\'un chiffre et'],
      'n-tranches': 'Principes de numération', 'n-decomp': 'Décomposer un nombre entier', 'n-zeros': 'Zéros inutiles', 'n-fracdec': 'Fractions décimales',
      'n-lettres': 'Fractions décimales', 'n-formes': 'À retenir',
      'c-notation': 'Segment, demi-droite', 'c-ecrire': [[/milieu/, 'Milieu d\'un segment'], 'Attention aux notations'], 'c-milieu': 'Milieu d\'un segment',
      'c-tracer': [[/milieu/, 'Milieu d\'un segment'], 'Segment, demi-droite'], 'c-med-prop': [[/réciproque/, 'Réciproque'], 'Propriété d\'équidistance'],
      'c-med-trace': 'Méthode : tracer la médiatrice', 'c-voc': 'Vocabulaire du cercle', 'c-rd': 'Propriétés des longueurs',
      'c-disque': [[/Différence/, 'Différence entre cercle'], 'Vocabulaire du cercle'], 'c-trace-cercle': 'Vocabulaire du cercle',
      'e-lire': 'Méthode 1', 'e-placer': 'Méthode 2', 'e-comparer': 'Méthode 3', 'e-ranger': 'Méthode 4', 'e-intercaler': 'Méthode 5', 'e-encadrer': 'Méthode 6',
      'e-arrondir': 'Méthode technique',
      'o-voc': 'Le vocabulaire des opérations', 'o-gauche': 'Règle 1', 'o-par': 'Règle 2', 'o-par2': 'Règle 3', 'o-prio': 'Les règles de calcul',
      'o-add': 'Addition et soustraction', 'o-pa': 'Addition et soustraction', 'o-ps': 'Addition et soustraction', 'o-mul': 'Multiplication', 'o-pm': 'Multiplication',
      'o-pb': 'Résoudre un problème',
      'a-nom': 'Nommer un angle', 'a-nature': 'Nature d\'un angle', 'a-mesure': 'Mesurer un angle', 'a-construire': 'Construire un angle',
      'a-calcul': 'Relations entre deux angles', 'a-reco': 'Relations entre deux angles', 'a-biss': [[/Construire/, 'Construire la bissectrice'], 'La bissectrice d\'un angle'],
      't-voc': [[/rectangle/, 'Rectangle'], 'Construire un triangle'], 't-nature': 'Les triangles particuliers', 't-3cotes': 'Méthode : connaissant les trois côtés',
      't-angles': [[/compris/, 'Deux côtés et l\'angle compris'], 'Méthode : un côté et les deux angles'],
      't-iso': [[/équilatéral/, 'Équilatéral'], 'Méthode : construire un triangle isocèle'], 't-rect': 'Méthode : construire un triangle rectangle',
      't-180': 'Les angles d\'un triangle', 't-natang': 'Les angles d\'un triangle', 't-cercle': 'Le cercle circonscrit',
      't-droites': [[/confondre/, 'Pour ne pas les confondre'], 'Les droites remarquables'], 't-hauteur': 'Tracer une hauteur', 't-mediane': 'Tracer une médiane',
      'v-vocab': 'La division euclidienne', 'v-euclid': 'Poser la division', 'v-pb': 'La division euclidienne', 'v-mult': 'Multiples et diviseurs',
      'v-critere': 'Les critères de divisibilité', 'v-dec': 'La division décimale', 'v-encadre': 'La division décimale', 'v-conv': 'Convertir', 'v-duree': 'Calculer',
      'fr-bande': 'La fraction pour mesurer', 'fr-entier': 'La fraction est un nombre', 'fr-lire': 'La fraction est un nombre', 'fr-placer': 'La fraction est un nombre',
      'fr-robot': 'Les deux sens', 'fr-quotient': 'Le quotient', 'fr-famille': 'Le quotient', 'fr-egales': 'Fractions égales', 'fr-simplifier': 'Fractions égales',
      'fr-comparer': 'Comparer des fractions', 'fr-ranger': 'Comparer des fractions', 'fr-add': 'Additionner et soustraire', 'fr-add2': 'Additionner et soustraire',
      'fr-nombre': 'Fraction d\'un nombre', 'fr-fois': 'Fraction d\'un nombre', 'fr-pb': 'Résoudre un problème',
    },
    5: {
      'c-sans': 'Sans priorité', 'c-prio': 'Avec priorité', 'c-par': 'Parenthèses simples', 'c-imb': 'Parenthèses imbriquées', 'c-first': 'À retenir',
      'c-mot': 'Vocabulaire sur les opérations', 'c-derniere': 'Vocabulaire sur les opérations', 'c-phrase': 'Traduire une phrase', 'c-traduire': 'Traduire un calcul',
      't-construire': 'Construire un triangle', 't-ineg': 'Inégalité triangulaire :', 't-angles': 'Somme des angles', 't-droites': 'Droites remarquables', 't-prop': 'Médiatrices',
      't-trace-med': 'Médiatrices', 't-trace-droite': [[/médiane/, 'Médianes'], 'Hauteurs'],
      tables: 'Tables de multiplication', decimal: 'Écritures décimales', quotient: 'Multiplications à trou', lire: 'Lire et placer', placer: 'Lire et placer',
      egales: 'Reconnaître des fractions égales', simplifier: 'Simplifier une fraction', formes: 'Formes multiples',
      'p-reconnaitre': 'Reconnaître un tableau', 'p-situation': 'Reconnaître un tableau', 'p-coef': 'Tableau de proportionnalité', 'p-completer': 'Compléter un tableau',
      'p-probleme': 'Résoudre un problème', 'p-pct-appliquer': 'Appliquer un pourcentage', 'p-pct-calculer': 'Calculer un pourcentage', 'p-solde': 'Prix après',
      'p-echelle-app': 'Échelles', 'p-echelle-calc': 'Échelles', 'p-vitesse': 'Durées et vitesses', 'p-duree': 'Durées et vitesses',
      'a-180': 'Somme des angles', 'a-rect': 'Triangles particuliers', 'a-iso': 'Triangles particuliers', 'a-nature': 'Triangles particuliers',
      'a-vocab': 'Angles formés', 'a-par-calc': 'Parallèles', 'a-prouver': 'Parallèles',
      'f-meme': 'Fractions égales', 'f-couple': 'Fractions égales', 'f-comparer': 'Comparer des fractions', 'f-encadrer': 'Encadrer une fraction',
      'f-add-meme': 'Additionner', 'f-add-1': 'Additionner', 'f-add-2': 'Additionner', 'f-probleme': 'Additionner',
      'd-euclid': 'Division euclidienne', 'd-egalite': 'Division euclidienne', 'd-decimal': 'Division décimale', 'd-vocab': 'Multiples et diviseurs',
      'd-multiples': 'Multiples et diviseurs', 'd-diviseurs': 'Chercher tous les diviseurs', 'd-criteres': 'Critères de divisibilité', 'd-critere-nb': 'Critères de divisibilité',
      'd-premier': 'Nombres premiers',
    },
  }[niveau] || {};

  const net = (t) => String(t || '').replace(/[’]/g, '\'').replace(/\s+/g, ' ').trim().replace(/^\d+ ?(?=\p{L})/u, '').toLowerCase();
  const page = (ch) => document.querySelector(`.page[data-ch="${CSS.escape(ch)}"][data-p="fiche"]`);
  function trouver(pg, titre) {
    const t = net(titre);
    for (const s of ['h2', 'h3', 'b, strong']) for (const e of pg.querySelectorAll(s)) if (net(e.textContent).startsWith(t)) return e;
    return null;
  }
  function cible(pg, cle, txt, memeChapitre) {
    const num = /(règle|méthode) (\d)/i.exec(txt);
    let e = num && trouver(pg, `${num[1]} ${num[2]}`);
    const c = CIBLES[cle];
    if (!e && c && memeChapitre) e = trouver(pg, Array.isArray(c) ? (c.find((x) => Array.isArray(x) && x[0].test(txt)) || [0, c[c.length - 1]])[1] : c);
    const guil = /«\s*([^»]+?)\s*»/.exec(txt);
    return e || (guil && trouver(pg, guil[1])) || null;
  }

  function style() {
    if (document.getElementById('fc-css')) return;
    const s = document.createElement('style'); s.id = 'fc-css';
    s.textContent = `
.fc-dlg{width:min(900px,96vw);max-width:none;height:92vh;max-height:none;padding:0;border:0;border-radius:16px;background:var(--bg,#fff);color:inherit;overflow:hidden}
.fc-dlg[open]{display:flex;flex-direction:column}
.fc-dlg::backdrop{background:rgba(0,0,0,.6)}
.fc-tete{flex:none;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line,#ccc)}
.fc-corps{flex:1;overflow:auto;padding:14px 16px 40vh;position:relative}
.fc-corps .page{display:block;animation:none}
.fc-ici{outline:3px solid #f0a020;outline-offset:6px;border-radius:8px}`;
    document.head.appendChild(s);
  }
  let dlg = null;
  function ouvrir(ch, cle, txt, chCle) {
    const pg = page(ch); if (!pg || dlg) return false;
    style();
    const place = document.createComment('fiche'), active = pg.classList.contains('active');
    if (active) return false;
    dlg = document.createElement('dialog'); dlg.className = 'fc-dlg';
    dlg.innerHTML = '<div class="fc-tete"><b>📖 Le cours</b><button type="button" class="btn primary fc-ret">← Retour à l\'exercice</button></div><div class="fc-corps"></div>';
    pg.before(place);
    const corps = dlg.querySelector('.fc-corps'); corps.appendChild(pg);
    document.body.appendChild(dlg);
    const e = cible(pg, cle, txt, !chCle || chCle === ch);
    const bloc = e && (/^H\d$/.test(e.tagName) ? e : e.closest('.rule, .tip, .warnbox, li, p, td') || e);
    const d = dlg; let fait = false;                                      // une seule fois, et seulement CETTE fenêtre
    const fermer = () => {
      if (fait) return; fait = true;
      bloc?.classList.remove('fc-ici'); place.replaceWith(pg); window.removeEventListener('hashchange', fermer);
      if (dlg === d) dlg = null;
      if (d.open) d.close(); d.remove();
      if (window.speechSynthesis) speechSynthesis.cancel();
    };
    dlg.querySelector('.fc-ret').onclick = fermer;
    dlg.addEventListener('close', fermer);
    dlg.addEventListener('click', (ev) => { if (ev.target === dlg) fermer(); });
    window.addEventListener('hashchange', fermer);
    dlg.showModal();
    if (bloc) { bloc.classList.add('fc-ici'); corps.scrollTop += bloc.getBoundingClientRect().top - corps.getBoundingClientRect().top - 18; }
    return true;
  }
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href^="#/"][href$="/fiche"]');
    if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    const zone = a.closest('.hint-box, .ex-fb, .ex-hints'); if (!zone) return;
    const ex = a.closest('[data-cle]'), cle = ex ? ex.dataset.cle : '';
    const chCle = typeof GENS !== 'undefined' && GENS[cle] ? GENS[cle].ch : '';
    if (ouvrir(a.getAttribute('href').split('/')[1], cle, zone.textContent, chCle)) ev.preventDefault();
  });

  window.FicheCible = {
    /* Cibles perdues (titre de fiche renommé) et types d'exercices sans cible */
    verifier() {
      const ko = [];
      for (const [k, g] of Object.entries(GENS)) {
        const pg = page(g.ch), c = CIBLES[k];
        if (!c) { ko.push(k + ' : pas de cible'); continue; }
        if (!pg) { ko.push(k + ' : pas de fiche ' + g.ch); continue; }
        for (const t of Array.isArray(c) ? c.map((x) => Array.isArray(x) ? x[1] : x) : [c]) if (!trouver(pg, t)) ko.push(`${k} : « ${t} » introuvable`);
      }
      return ko;
    },
  };
})();

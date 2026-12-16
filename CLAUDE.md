# Site « sixième » — consignes pour Claude

## Corriger un contrôle papier (PDF de copies scannées)

Quand le professeur donne un PDF de copies « Contrôle » (code de copie en haut à gauche, ex. `BMG-03`) :

1. **Préparer, en une seule commande** (ne rien chercher d'autre, ne pas demander le fichier de correction) :
   ```bash
   cd "C:/Users/mimib/Desktop/API EcoleDirecte/ecoledirecte-api"
   node --env-file=.env scripts/controle-correction.ts "<chemin du PDF>" [ID]
   ```
   Le script extrait les pages (`%TEMP%\controle-ID\p01.jpg…`, 1240 px de large), garde la pleine résolution dans
   `%TEMP%\controle-ID\hd\`, récupère le fichier pour la correction assistée dans `prof.json` (dépôt privé, chiffré)
   et affiche le nombre de questions par compétence de chaque copie (les copies aménagées en ont moins).
   Si l'ID n'est pas deviné d'après le nom du PDF, il liste les contrôles : lire le code sur la 1re page et relancer.

2. **Lire les copies** : chaque page une seule fois, 3 ou 4 par message. Calculer soi-même les réponses à partir
   des énoncés imprimés. `corrige-compact.txt` (une ligne par question, ex. `grep "BMG-08 Q8"`) seulement pour une
   question douteuse ; ne pas lire `correction.txt` en entier.
   **Doute de lecture** (chiffre ou virgule peu lisible, rature, deux cases marquées, réponse surlignée mais pas
   cochée, case presque vide…) : **ne jamais choisir seul**. Relire d'abord cette page dans `hd\` ; si le doute
   reste, **poser la question au professeur** avec l'outil de question (copie, prénom, question, ce qui est lu, les
   deux lectures possibles, image de la zone si possible) et **attendre sa réponse** avant de donner la ligne de cette
   copie. Regrouper les doutes en une ou deux séries de questions plutôt que de les poser un par un.

3. **Noter** :
   - Par question : `1` si entièrement juste, `0` sinon (ces chiffres alimentent le corrigé en ligne de l'élève).
     Deux cases cochées = 0.
   - On ne compte pas tout faux quand une partie du raisonnement est juste : une question **en partie juste**
     (inattention : retenue, virgule, recopie ; une étape fausse puis la suite cohérente ; 2 calculs justes sur 3 ;
     problème pas terminé) garde `0` mais compte **½ pour le niveau**.
   - Niveau = (justes + ½ × en partie justes) / nombre de questions : tout = TB, ≥ 2/3 MS, ≥ 1/3 MF, sinon MI.
     Une seule question (le problème), jugée d'abord sur le choix des opérations : tout juste TB ; bonnes
     opérations à chaque étape, même avec des erreurs de calcul, ou problème presque fini (dernière étape
     manquante) MS ; au moins une étape juste (bonne opération ou calcul juste), ou juste avec les nombres de
     l'élève, MF ; aucune MI.
   - **Tracés (hauteur, médiane, médiatrice, triangle, cercle…)** : ne pas trop sanctionner une erreur de vocabulaire.
     En partie juste (½) : une **autre droite bien tracée** (médiane au lieu de médiatrice) ; bon tracé mais
     au mauvais sommet ; angle droit ou milieu oublié, ou un peu décalé ; une longueur ou un angle juste sur deux.
     Faux : toutes les données fausses, tracé sans rapport, vide. La remarque dit toujours **avec quoi l'élève a
     confondu** (« médiane au lieu de hauteur ») ou **ce qu'il a oublié** (« angle droit oublié »).
   - Compétence entièrement vide (dos oublié, pas eu le temps) : demander au professeur s'il la note ; sinon `C4=NN`
     (non noté), jamais MI.
   - Le niveau écrit dans la ligne l'emporte sur les chiffres : le site le lit tel quel.

4. **Répondre en 4 parties** :
   1. **À vérifier** : les copies absentes du scan, et le rappel des doutes de lecture tranchés par le professeur.
      Aucun doute ne doit rester sans avoir été posé.
   2. **Lignes à coller**, dans l'ordre des codes, sans aucune remarque :
      `BMG-03 C1=MF(100) C2=MF(00001) C3=MS(0)`
   3. **À écrire sur les copies** : **une fiche par élève**, affichée avec l'outil de visuel interactif
      (`show_widget`), avec des flèches ← → (boutons et clavier) pour passer d'un élève à l'autre, dans l'**ordre des
      pages du scan**. Ne pas répéter les fiches en texte. Si l'outil n'est pas disponible : en texte, une
      ligne par question. Chaque fiche : prénom (lu sur la bande ; sinon le code), n° de page, code, niveaux C1 C2 C3,
      Q1, Q2… avec ✓ (juste), ½ (en partie juste) ou ✗ (faux ou vide), puis la Remarque. Une question à plusieurs calculs (ex. priorités D, C, E) : marquer chaque
      calcul dans l'ordre de la copie (« D✓ C✗ E✓ ») pour que le professeur valide ou barre chacun. Le problème :
      marquer chaque étape (« Dépense✗ Reçue✓ Finale✓* », ✓* = calcul juste avec les nombres de l'élève), puis
      le niveau. Une question à cases : préciser la case fausse (« ½ 3e case »). Au moins une remarque par copie
      (si tout est juste : un mot sur le travail). La remarque : 1 ou 2 phrases courtes et didactiques qui
      réengagent l'élève : ce qui est réussi, une piste pour trouver soi-même l'erreur (question à se poser, ordre de
      grandeur, vérification), ou un renvoi au corrigé en ligne. Pas de correction toute faite.
      **Présentation** (le professeur recopie vite) : un élève par écran, niveaux C1, C2… en haut, puis **une ligne par
      question**, même juste : numéro, signe bien visible (✓ vert, ½ jaune, ✗ rouge), quelques mots si ½ ou ✗ ; la
      Remarque encadrée en bas. Jamais les questions collées dans un paragraphe ou une case de tableau. Donner aussi
      les fiches en page HTML autonome dans Téléchargements (`fiches-…-classe.html`, liste déroulante des élèves),
      ouverte dans le navigateur ; jamais dans le dossier du site (prénoms).
   4. **Bilan pour la classe** (à dire en rendant les copies, sans nommer personne) : ce qui est réussi par la
      plupart ; 2 ou 3 erreurs fréquentes avec la question, le nombre de copies et une piste à reprendre ensemble ;
      un mot d'encouragement.

Les mêmes règles sont écrites dans le fichier de correction produit par le site (`aiText` dans `script.js`) : si on
les change, changer les deux. Les pages scannées restent dans le dossier temporaire : ne jamais les copier dans le
projet (les bandes portent parfois les prénoms).

Après la correction, le professeur colle les lignes dans « Résultats » (Espace professeur) puis clique sur
« Mettre les résultats en ligne » : `resultats/ID.json` (dépôt public du site, codes anonymes, aucun prénom). L'élève
scanne le QR de sa copie (`#/m/ABC-07`) ou tape son code sur `#/m`, et arrive sur sa page « Mon contrôle » (corrigé de
son sujet, détail par question, exercices de remédiation). Les étiquettes QR restent possibles.

**Feuille de rattrapage** (contrôle avec `c.rt`, titre « Rattrapage — … », souvent pour toute une classe : compétences de
plusieurs contrôles) : chaque copie n'a que certaines compétences, numérotées comme sur la feuille (une copie peut n'avoir
que C2 et C4). La ligne à coller ne contient que celles de la copie :
`3WA-02 C3=MS(1)`. Le reste de la correction est identique. Voir `../suivi/GUIDE.md` (« Compétences, retravail et
rattrapage »).

## Mettre en ligne

Les deux dossiers `site 6eme` et `site 5eme` sont reliés à leur dépôt GitHub (`darthialm/sixieme`, `darthialm/cinquieme`,
publiés par GitHub Pages). Mettre en ligne = `git pull` (le bouton « Mettre les résultats en ligne » écrit directement
dans le dépôt), puis `git add` des seuls fichiers du travail fait, `git commit`, `git push`. Regarder `git status` avant :
ne pas envoyer les fichiers d'un autre travail en cours. Ajouter une entrée en tête de `MISE-A-JOUR.txt`. Vérifier
ensuite sur darthialm.github.io (1 à 2 minutes).

## Jeux (solo + duel sur tablette)

- `jeux-commun/moteur.js` et `moteur.css` (questions, pavés, écran coupé gauche/droite, `Moteur.match` pour les duels au
  tour par tour) et le dossier `jeu-trigone/` sont **identiques dans les deux sites** : toute modification se recopie
  dans l'autre site (Trigone choisit sa version avec `<body data-niveau="6|5">`).
- `jeu-vitrail/` (Le Vitrail : rosaces = angles, lancettes = triangles) est aussi **identique dans les deux sites** :
  `<body data-niveau="6|5">` ; en 5e (rappel) tout est ouvert d'emblée et la progression est dans `u5e-vitrail`.
- `demo-180.js` (démo animée de la règle des 180°, `<div class="demo-180"></div>`) est aussi **identique dans les deux
  sites**.
- `planche.js` + `planche.css` (planche de tracé : règle, compas, équerre, rapporteur, « Mes mesures »…) sont
  **identiques dans les deux sites**. Le site de 6e les charge avant `script.js` / `style.css` ; le site de 5e garde
  encore sa propre planche dans son `script.js` et ne s'en sert que pour Calque.
- `jeu-calque/` (**Calque**, figures en chaîne, jeu en ligne à plusieurs : on héberge une partie ou on la rejoint avec un
  code) est **identique dans les deux sites** (`<body data-niveau="6|5">`). Exception à la règle solo + duel. Serveur :
  `../calque-serveur/` (voir son `LISEZMOI.md`, à envoyer sur alwaysdata avant les sites).
- Exception : **L'Atlas perdu** (`jeu-atlas/`, grand jeu d'aventure, une région par chapitre) est **solo seulement**.
  Sa conception est dans `../jeu-aventure-6e/BIBLE.md` et `../jeu-aventure-6e/GUIDE-REGIONS.md`.
- Un nouveau jeu doit avoir un mode solo et un mode duel, et une vraie mécanique où les décisions du joueur sont des
  décisions mathématiques (pas un quiz habillé, pas seulement une course).
- `ia.js` (aide de l'IA dans les exercices : « 💬 Une question ? », « 🤖 Comprendre mon erreur ») est **identique dans
  les deux sites** ; l'original est `../suivi/ia.js` (le serveur : `../suivi/private/routes-indice.php`, qui interroge
  Mistral ; la clé est dans `../suivi/private/config.php`, jamais dans les sites). L'IA ne doit jamais donner la
  réponse d'un exercice.
- **Suivi des élèves** (`../suivi/GUIDE.md`) : la page du jeu charge `../suivi.js` ; chaque décision jugée est envoyée
  avec `Moteur.trace({ jeu, ch, comp, ok, rep, att, err })` en solo et `ctx.trace(k, {…})` en duel (`Suivi.jeu` pour un
  jeu sans le moteur). Une progression gardée dans le navigateur : ajouter sa clé à `CLES` dans `suivi/suivi.js`,
  puis recopier `suivi.js` dans les deux sites.

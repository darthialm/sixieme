# Le Vitrail · version 2 — fiche de conception (à valider)

## 1. Ce qui ne va pas aujourd'hui (relevé en jouant)

- **Toutes les étapes ont le même dessin** : un disque coupé en parts (camembert) dans un cadre carré marron.
  Seuls le nombre de rayons et les mesures changent : on ne « voit » jamais un nouveau vitrail.
- **Ça ne ressemble pas à un vitrail** : pas de réseau de plombs, pas de fenêtre (ogive, rosace à lobes…),
  pas de lumière. Les deux cercles concentriques coupent les vitres sans raison.
- **Le verre est plat** : vitre éteinte = gris uniforme ; vitre donnée = blanc-bleu laiteux ; vitre allumée =
  une seule couleur avec un bruit granuleux (le rouge « moucheté » fait plus papier peint que verre).
- **Le décor est pauvre** : 16 pastilles de couleur et 4 cercles dans les coins ; la récompense (pastilles qui
  s'allument) est minuscule.
- **Le fond** (grille sombre) et l'écran d'accueil (7 cartes identiques avec la même mini-rosace) ne donnent
  aucune envie d'avancer.

La mécanique (toucher une vitre → choisir la propriété → taper la mesure, indice en 3 marches, propriétés
comptées, duel) **est gardée telle quelle**.

## 2. Principes

1. **Que des vitraux**, un différent à chaque étape, dessiné avec soin (pas d'images figuratives).
2. **Figure honnête** : les **plombs maîtres** (épais) sont la figure mathématique, tracée à la mesure exacte.
   Les **plombs de remplissage** (fins) décorent l'intérieur des vitres mais sont **toujours courbes** (arcs,
   lobes, festons) : ils ne peuvent jamais être pris pour une demi-droite ou un côté. Ils ne portent aucune mesure.
3. **Un dessin fixe, des mesures qui varient** : chaque vitrail est un modèle paramétré. Les angles sont tirés au
   hasard dans une marge où le dessin se déforme sans casser → on rejoue sans refaire le même calcul.
4. **La lumière est la récompense** : une vitre allumée laisse passer le jour et projette sa couleur sur le
   dallage de pierre sous la fenêtre. Vitrail fini = toute la fenêtre s'embrase.
5. **Règles montrées, pas écrites** : chaque nouvelle propriété arrive avec une petite démo animée (comme
   aujourd'hui), sans paragraphe.

## 3. Le rendu graphique

- **Le verre** : chaque vitre a sa couleur de vitrail (bleu de Chartres, rubis, émeraude, ambre, pourpre,
  jaune d'argent) avec un dégradé, de légères variations d'un morceau à l'autre, quelques bulles et stries.
  Éteinte : la même couleur très sombre, presque noire (on devine déjà le dessin du vitrail). Allumée : la
  couleur s'allume depuis le centre de la vitre (comme un liquide de lumière) + petit éclat + son cristallin.
- **La grisaille** : motifs peints très fins sur certains verres (rinceaux, feuillages stylisés), seulement en
  bordure, jamais sur l'angle à lire.
- **Les plombs** : en relief (ombre + reflet), sertissages arrondis aux jonctions.
- **La pierre** : encadrement en pierre de taille, chanfreins, ombres portées ; mur de la cathédrale autour.
- **La lumière** : faisceaux colorés qui descendent vers un dallage ; lumière du jour qui tourne doucement.
- **Les mesures** restent très lisibles : étiquette sur un médaillon clair (sur verre sombre, un texte seul ne
  se lit pas).
- **Accueil** : la façade de la cathédrale, chaque étape est une de ses fenêtres (on voit son vrai dessin,
  éteint ou allumé). Les étapes réussies restent allumées sur la façade.

## 4. Les vitraux, étape par étape

### Partie A — les Rosaces (chapitre 6 « Angles », comme aujourd'hui)

| # | Vitrail | Ce qu'on travaille | Dessin |
|---|---|---|---|
| A1 | **L'Oculus** | opposés par le sommet, angle plat | fenêtre ronde simple, deux grandes croisées de plomb, bordure de perles |
| A2 | **La Rose à pétales** | angle plat (180°) | pétales en arc entre les rayons, couronne de petits cercles |
| A3 | **La Rose à l'équerre** | angle droit (90°) | rosace en croix, quadrilobes dans les écoinçons |
| A4 | **La Rose rayonnante** | angles adjacents, propriétés comptées | rayons fins comme des colonnettes, arcs trilobés en couronne |
| A5 | **La Rose à double couronne** | longues chaînes, comptées | deux couronnes de lobes, médaillon central travaillé |
| A6 | **La Rose flamboyante** (boss) | tout le chapitre | réseau en flammes (soufflets, mouchettes) autour de la figure |

**Bissectrice** : pas faite cette année → retirée des étapes (elle reste possible avec `?tout`, ou une option
professeur si tu veux la remettre une autre année).

### Partie B — les Lancettes (réalisée le 2026-12-06)

Onglet « ⛪ Les lancettes » sur l'accueil (façade : 4 lancettes + une grande au centre). Adresse directe :
`index.html?partie=B` (page « 🎮 Le Vitrail » du chapitre Triangles). Fenêtres en arc brisé ; les plombs maîtres sont
les côtés des triangles, tracés à la mesure exacte ; chaque vitre à trouver est un **coin de triangle**.

| # | Vitrail | Ce qu'on travaille | Inspiré de |
|---|---|---|---|
| B1 | **La lancette** | somme des angles (+ angle plat) : un triangle coupé par une droite issue d'un sommet | Notre-Dame de la Belle Verrière (Chartres) |
| B2 | **Le pavage** | copies d'un même triangle entre deux parallèles : sur chaque droite, un coin de chaque couleur → angle plat | grisailles cisterciennes (Aubazine) |
| B3 | **L'arbre de vie** | triangles rectangle (codé), équilatéral, isocèle (codages des côtés) | Matisse, chapelle du Rosaire (Vence) |
| B4 | **Les iris** | longues chaînes, propriétés comptées ; parfois deux triangles opposés par le sommet | Louis Comfort Tiffany |
| B5 | **Le jardin de lumière** (boss) | tout, triangles particuliers, comptées | mosquée Nasir-ol-Molk (Chiraz) |

Propriétés ajoutées : somme des angles du triangle (180°), triangle rectangle (les deux autres : 90°), équilatéral
(60°), isocèle (angles à la base égaux ; depuis le sommet : (180 − sommet) ÷ 2). Pas d'angle droit non codé hors B3/B5.

**Le geste des 180°** : chaque fois qu'un coin est trouvé par la somme des angles (et au 1er indice), les trois coins
du triangle (rouge, bleu, vert, comme `demo-180.js`) quittent la figure et se posent bout à bout sur un plomb droit
(« angle plat : 180° »). Duel : modes « Le pavage » et « Le jardin de lumière ». Suivi : `ch: 'triangles'`.

### (projet initial de la partie B, pour mémoire)
 (chapitre 7 « Triangles » : la somme des angles)

Nouvelle propriété dans le plateau : **« Somme des angles du triangle (180°) »**, puis **« triangle rectangle
(90°) »**, **« équilatéral (60°) »**, **« isocèle (angles à la base égaux) »** — exactement les propriétés de la
fiche du chapitre.

| # | Vitrail | Ce qu'on travaille | Dessin |
|---|---|---|---|
| B1 | **La Lancette** | somme des angles du triangle | grande fenêtre en ogive ; le réseau de plombs maîtres forme des triangles |
| B2 | **La Baie géminée** | somme + angle plat (enchaîner) | deux lancettes sous un oculus ; les triangles s'appuient sur une traverse droite |
| B3 | **Le Losangé** | pavage : copies d'un même triangle | verrière en losanges et triangles (motif typique des vitraux de grisaille) |
| B4 | **Le Triplet** | triangles particuliers (rectangle, équilatéral, isocèle) | trois lancettes, une par type de triangle, codages visibles |
| B5 | **Le Pignon** | trouver la nature du triangle | fenêtre triangulaire de pignon, découpée en triangles |
| B6 | **La Grande baie** (boss) | rosace + triangles mélangés | lancettes surmontées d'une rose : angles autour d'un point ET triangles |

**Le geste des 180°** (démo de B1, reprise de `demo-180.js`, mêmes couleurs rouge/bleu/vert) : le maître
verrier découpe les trois coins d'une vitre triangulaire et les pose bout à bout sur une baguette de plomb
droite → ils la remplissent exactement. Rejouable depuis l'indice dès qu'on bloque sur un triangle.

**B3, le Losangé** est l'étape qui fait vraiment voir la propriété : toutes les vitres sont des copies du même
triangle ; sur chaque traverse droite, un coin de chaque couleur se rejoint → angle plat. Les inconnues se
trouvent soit par « angle plat », soit par « somme des angles du triangle » : choisir la bonne propriété au
bon endroit est le cœur de l'étape.

### Finale — la Façade

Quand les deux parties sont finies, la façade entière s'allume (toutes les fenêtres de l'accueil).

## 5. Ordre et déblocage

- Partie A ouverte avec le chapitre « Angles », partie B avec le chapitre « Triangles » (le jeu apparaît dans
  les deux chapitres du site).
- À partir de A4 / B2 : propriétés comptées (il faut prévoir l'ordre), comme aujourd'hui.
- `?tout` ouvre tout (professeur).
- **5e** : même jeu copié sur le site 5e, en rappel (les deux parties ouvertes d'emblée).

## 6. Duel (tablette coupée en deux)

Même vitrail pour les deux ; chacun son tour allume une vitre (mesure juste ET bonne propriété) et gagne ses
degrés, comme aujourd'hui. Choix du vitrail parmi ceux de la partie A, de la partie B, ou mélangés.
Nuance stratégique : la vitre qu'on allume peut rendre trouvable une grosse vitre pour l'adversaire → on peut
préférer une petite vitre « fermée ».

## 7. Ce qui ne change pas

Indice en 3 marches, « Ma rédaction » avec les notations, étoiles, suivi élève (`u6e-vitrail` : la progression
déjà enregistrée est conservée ; les anciennes étapes 1-7 sont reportées sur les nouvelles A1-A6).

## 8. Plan de réalisation

1. **Un seul vitrail fini** pour juger le rendu : **A1 L'Oculus** (le plus vu par les élèves), avec le nouveau
   verre, les plombs, la pierre et la lumière.
2. Après ton avis : les autres rosaces (A2-A6) + nouvel accueil en façade.
3. La partie B (nouvelles propriétés, triangles, démo des 180°, Losangé).
4. Duel, copie 5e, mise à jour du README et des pages des chapitres.

## Questions pour toi

1. La liste des vitraux te va (noms, nombre : 6 + 6) ?
2. Partie B dans le même jeu (apparaît aussi au chapitre Triangles), d'accord ?
3. On commence bien par A1 L'Oculus pour juger le rendu ?

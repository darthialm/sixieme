/* L'Atlas perdu — la fiche de chaque habitant : elle complète son `look` de région (couleurs) dans le nouveau monde.
   age : 'petit' | 'enfant' | 'ado' | 'vieux' (sinon adulte) ; corps : 'fort' | 'fin' ; f : femme ou fille ; skin : teint
   coif : queue, couettes, tresse, boucles, afro, meches, carre, longs, chignon, court, ras, chauve
   hat : paille, toque, bonnet, haut, turban, couronne, chantier, mineur, kepi, casque (garde), beret, capuche, bandana, mage (hatColor) ; hat: null l'enlève
   bottom : pantalon ; jupe : couleur ; pantalon : enlève la jupe ; courte : jupe aux genoux ; apron (tablier), shawl (châle), echarpe, sac : couleurs ; lunettes ; beard, moustache : couleurs ; longue : grande barbe */
const P2 = '#eec39c', P3 = '#cf9468', P4 = '#a06a45', P5 = '#7a4d33';
export const FICHES = {
  /* village */
  'Mireille, la marchande': { f: 1, top: '#9c36b5', coif: 'chignon', hair: '#8a4a24', jupe: '#5f2570', apron: '#fff0d2', shawl: null, corps: 'fort' },
  'Le maire Hubert': { corps: 'fort', top: '#8b1e2e', bottom: '#3b3f4a', hat: 'haut', hatColor: '#4a2a38', moustache: '#f1f3f5', beard: null, echarpe: '#1c7ed6', age: 'vieux' },
  'Gardienne de la Porte': { f: 1 },
  'Léo': { age: 'enfant', top: '#e8743b', coif: 'meches', hair: '#8a4a1e', sac: '#1c7ed6', bottom: '#3b5b8a' },
  /* gare */
  "Lina, l'aiguilleuse": { f: 1, top: '#2b8a9e', coif: 'tresse', hair: '#3b2314', skin: P2, hat: 'kepi', hatColor: '#1c5866', pantalon: 1, bottom: '#2b4a66' },
  'Victor, le poseur de rails': { corps: 'fort', top: '#c2571a', coif: 'ras', hair: '#2b1b12', skin: P5, beard: null, hat: 'chantier', hatColor: '#ffb020', apron: null },
  'Nina, la batelière': { f: 1, top: '#d9480f', coif: 'queue', hair: '#c0703a', hat: 'paille', hatColor: '#1864ab', jupe: '#1d4e6b', courte: 1 },
  'Chef Gaston': { corps: 'fort' },
  /* marche */
  'Rosa, la marchande': { f: 1, jupe: '#8a2f1d', skin: P3, coif: 'tresse' },
  'Maître Oscar': { age: 'vieux', longue: 1, lunettes: 1 },
  'Tilda': { f: 1, age: 'enfant', top: '#2f9e44', coif: 'couettes', hair: '#e8590c', jupe: '#1f6b30', courte: 1 },
  'Grand-mère Cristalline': { f: 1, age: 'vieux', jupe: '#6a2a7f', lunettes: 1 },
  /* tour */
  'Ysia, la guetteuse': { f: 1, coif: 'queue', skin: P4 },
  'Gaspard, le puisatier': { corps: 'fort', scale: 0.93, top: '#46607a', hair: '#c0703a', beard: '#c0703a', hat: 'paille', hatColor: '#2b4a66' },
  'Tim, le messager': { age: 'enfant', top: '#c92a2a', coif: 'boucles', hair: '#2b1b12', skin: P3, sac: '#f2c230', bottom: '#495057' },
  'Berthe, la doyenne': { f: 1, age: 'vieux', top: '#a6517c', coif: 'chignon', hair: '#f1f3f5', jupe: '#5c3350', shawl: '#e9d8b4', lunettes: 1 },
  'Capitaine Bastien': { f: 0, coif: 'court', hair: '#5a3a1c', moustache: '#5a3a1c' },
  /* mine */
  'Edgar, le guide': { top: '#a8752a', coif: 'court', hair: '#3b2412', skin: P2, hat: 'paille', hatColor: '#7a3b1d', moustache: '#3b2412' },
  'Gustave, le wagonnier': { corps: 'fort', scale: 0.93, top: '#7a5230', hat: 'mineur', hatColor: '#c9582a', beard: '#c0703a', hair: '#c0703a', longue: 1 },
  'Lola, la foreuse': { f: 1, top: '#c2571a', coif: 'queue', hair: '#1b1b1b', skin: P4, hat: 'mineur', hatColor: '#f2b01e' },
  'Zoé, la trieuse': { f: 1, age: 'enfant', top: '#1c7ed6', coif: 'afro', hair: '#2b1b12', skin: P5, apron: '#e9d8b4' },
  'Contremaître Bruno': { corps: 'fort', hat: 'mineur', hatColor: '#f8f9fa' },
  /* forge */
  'Magda, la forgeronne': { f: 1, corps: 'fort', coif: 'tresse' },
  "Tom, l'apprenti": { age: 'enfant', coif: 'meches', apron: '#8a6a4a' },
  'Hugo, le charbonnier': { corps: 'fort', scale: 0.95, top: '#4a4f57', coif: 'boucles', hair: '#1b1b1b', beard: '#1b1b1b', skin: P3 },
  "L'intendant du château": { age: 'vieux', corps: 'fin', lunettes: 1, beard: null, moustache: '#f1f3f5' },
  /* port */
  'Yann, le pilote': { top: '#1c4e80', coif: 'court', hair: '#d9a441', beard: '#d9a441', hat: 'bonnet', hatColor: '#c92a2a' },
  'Pia, la cartographe': { f: 1, top: '#0b7285', coif: 'carre', hair: '#6b2f14', skin: P2, jupe: '#e9d8b4', lunettes: 1 },
  'Gus, le vieux loup de mer': { age: 'vieux', top: '#1b2a45', longue: 1, hat: 'kepi', hatColor: '#f1f3f5' },
  'Mina, la mousse': { f: 1, age: 'enfant', top: '#f1f3f5', coif: 'couettes', hair: '#1b1b1b', skin: P3, hat: 'bandana', hatColor: '#c92a2a' },
  'Capitaine Lou': { f: 1 },
  /* chantier */
  "Léonie, l'apprentie": { f: 1, age: 'ado', top: '#e8a317', coif: 'queue', hair: '#d9a441', hat: 'chantier', hatColor: '#e8590c' },
  'Gustave, le maçon': { corps: 'fort', scale: 0.95, top: '#8d6e4a', coif: 'court', hair: '#5a3a1c', beard: '#5a3a1c', apron: '#ded2b8' },
  'Madame Pauline': { f: 1, top: '#c2255c', coif: 'carre', hair: '#3b2314', skin: P4, jupe: '#7a1a3c', shawl: null, lunettes: 1 },
  'Ferdinand': { corps: 'fort', top: '#2f6f9f', hat: 'chantier', hatColor: '#ffd43b', beard: '#8a5a33' },
  /* relais */
  'Odile, la maîtresse de poste': { f: 1, age: 'vieux', jupe: '#4a2a55' },
  "Mina, l'apprentie": { f: 1, age: 'enfant', hat: 'bonnet', hatColor: '#e8590c', coif: 'tresse', echarpe: '#ffd43b', skin: P2 },
  'Bastien, le palefrenier': { corps: 'fort', echarpe: '#2f6f3e' },
  'Gaspard, le vieux messager': { age: 'vieux', sac: '#8b1e2e', echarpe: '#c92a2a', scale: 1 },
  'La Tempête de neige': { age: 'vieux', top: '#74c0fc', bottom: '#dbeafe', skin: '#c4dcee', coif: 'court', hair: '#f8fbff', beard: '#f8fbff', moustache: '#f8fbff', longue: 1, hat: 'mage', hatColor: '#a5d8ff', echarpe: '#ffffff', scale: 1.14 },
  /* boulangerie */
  'Mamie Brioche': { f: 1, age: 'vieux', corps: 'fort', top: '#e8956a', coif: 'chignon', hair: '#f1f3f5', jupe: '#a8552c', apron: '#fffaf0', shawl: null },
  'Pierrot, le mitron': { age: 'enfant', top: '#f1f3f5', coif: 'court', hair: '#c0703a', hat: 'toque', hatColor: '#ffffff', apron: '#fffaf0' },
  'Gaspard, le meunier': { corps: 'fort', coif: 'chauve', beard: '#e9ecef' },
  'Clémence, la livreuse': { f: 1, top: '#d9822b', coif: 'afro', hair: '#2b1b12', skin: P5, jupe: '#7a4a1e', courte: 1, sac: '#e9d8b4', hat: null },
  'Maître Fournil': { corps: 'fort', hat: 'toque', hatColor: '#ffffff' },
  /* ecluse */
  "Capucine, l'éclusière": { f: 1, coif: 'queue' },
  'Barnabé, le marinier': { corps: 'fort', age: 'vieux', longue: 1 },
  'Le Maître du Canal': { corps: 'fin' },
  /* lac */
  'Iris, la patineuse': { f: 1, corps: 'fin', coif: 'queue', jupe: '#b197fc', courte: 1, shawl: null, echarpe: '#ffffff', hat: 'bonnet', hatColor: '#9775fa', hair: '#e9d9b0' },
  'Osmond, le bâtisseur': { corps: 'fort', scale: 0.95, longue: 1 },
  'Lumi, la petite allumeuse': { f: 1, age: 'petit', coif: 'couettes', hat: 'bonnet', hatColor: '#e8590c', echarpe: '#4dabf7', jupe: '#a8641c', courte: 1 },
  /* jardin */
  'Perrine, la jardinière en chef': { f: 1, hat: 'paille', hatColor: '#d6336c', jupe: '#6b4f2a', skin: P2 },
  'Bastien, le tailleur de haies': { corps: 'fin', hat: 'paille', hatColor: '#2b8a3e', apron: '#8a6a4a' },
  'La comtesse Mélisande': { f: 1, corps: 'fin', jupe: '#5f3dc4', hat: 'couronne', skin: P5, hair: '#2b1b12', coif: 'longs' },
  "Gus, l'apprenti": { age: 'enfant', coif: 'boucles', skin: P3, hair: '#3b2314', scale: 1 },
  'Maître Buis, gardien du Labyrinthe': { age: 'vieux', longue: 1 },
  /* auberge */
  "Rosalie, l'aubergiste": { f: 1, corps: 'fort', jupe: '#7a2a1d' },
  "Basile, l'inventeur": { corps: 'fin', coif: 'meches', lunettes: 1, apron: '#8a6a4a' },
  'Nina, la jardinière': { f: 1, age: 'enfant', coif: 'couettes', hat: 'paille', hatColor: '#2f9e44', skin: P4 },
  'Le Grand Intendant': { corps: 'fort', lunettes: 1 },
  /* bazar */
  "Samir, l'allumeur de lanternes": { skin: P3, hat: 'turban', hatColor: '#862e9c', moustache: '#1b1b1b', corps: 'fin' },
  'Leïla, la marchande': { f: 1, skin: P3, jupe: '#155663', coif: 'tresse' },
  "Yanis, l'apprenti teinturier": { age: 'enfant', skin: P3, coif: 'boucles', apron: '#e9d8b4' },
  'Le Maître du Bazar': { skin: P4, corps: 'fort', hat: 'turban', hatColor: '#e8b13a', beard: '#f1f3f5' },
  /* enclos */
  'Colin, le berger': { hat: 'paille', hatColor: '#5c7a3a', echarpe: '#c9a15a' },
  'Marthe, la charronne': { f: 1, corps: 'fort', age: 'vieux' },
  'Zoé, la coureuse': { f: 1, age: 'enfant', coif: 'queue', skin: P2, hat: 'bandana', hatColor: '#ffd43b' },
  'La Grande Bergère': { f: 1, coif: 'tresse', hat: 'paille', hatColor: '#2b8a3e', jupe: '#1f5c2c', shawl: '#f3ead6' },
  /* champs */
  'Honorine, la semeuse': { f: 1, jupe: '#7a4a1e', hat: 'paille', hatColor: '#e67700' },
  'Gaspard, le fermier': { corps: 'fort', age: 'vieux', hat: 'paille', hatColor: '#2b8a3e' },
  "Lison, l'arpenteuse": { f: 1, age: 'enfant', coif: 'tresse', sac: '#e8b13a', lunettes: 1 },
  'La Reine des Moissons': { f: 1, hat: 'couronne', coif: 'longs', jupe: '#c9921f', shawl: '#fff0b8', skin: P2 },
  /* foire */
  'Marius, le forain': { hat: 'haut', hatColor: '#c92a2a', echarpe: '#ffd43b' },
  'Céleste, la joueuse': { f: 1, coif: 'boucles', jupe: '#4c2fa8', skin: P2 },
  "Otto, l'inspecteur des jeux": { age: 'vieux', corps: 'fin', lunettes: 1, beard: null, moustache: '#868e96' },
  'Le Maître des jeux': { corps: 'fin', hat: 'haut', hatColor: '#c2255c' },
  /* chateau */
  'Aldric, le maçon du roi': { corps: 'fort', hat: 'beret', hatColor: '#8b1e2e' },
  'Isaure, la gardienne des réserves': { f: 1, jupe: '#123f70', skin: P4, coif: 'chignon' },
  "Lubin, l'apprenti": { age: 'enfant', coif: 'meches', echarpe: '#ffd43b' },
  "L'Atlas, esprit du livre": { longue: 1, age: 'vieux', scale: 1.12 },
};
/* Enfants qui jouent à se poursuivre : [x1, y1, x2, y2] = tour de la place ; ils ne bloquent jamais le passage */
export const JEUX = {
  village: { tour: [12.3, 10.4, 17.7, 12.3], qui: [{ f: 1, age: 'petit', top: '#f783ac', hair: '#d9a441', coif: 'couettes', jupe: '#c2255c', courte: 1 }, { age: 'enfant', top: '#2f9e44', hair: '#1b1b1b', coif: 'boucles', skin: P4, bottom: '#3b5b8a' }] },
};
export const fiche = (n, L) => { const F = FICHES[n.name] || (n.name === 'Mireille' ? FICHES['Mireille, la marchande'] : null); return F && L ? Object.assign({}, L, F) : L; };

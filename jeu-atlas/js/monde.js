/* =========================================================
   L'ATLAS PERDU · nouveau monde (modèles Blender). Remplace l'affichage de world3d.js en gardant toute sa logique
   (chemins, énigmes, dialogues, gardiens…) : la classe Monde hérite de Atlas.World3D.
   Modèles : assets/3d/*.glb (sources : Ultimaths/jeu-aventure-6e/blender). Chargés par index.html.
   ========================================================= */
import * as THREE from 'three';
import { GLTFLoader } from '../lib/addons/loaders/GLTFLoader.js';
import { clone as cloneSquelette } from '../lib/addons/utils/SkeletonUtils.js';
import './world3d.js';
import { LIEUX, VOL, loinDe, modeles } from './ambiance.js';
import { fiche, JEUX } from './habitants.js';

const A = window.Atlas, UI = A.UI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const temps = { value: 0 };

/* ---------------------------------------------------------------- Chargement des modèles (à la demande) */
const charge = new GLTFLoader(), MOD = {}, promesses = {};
const DE_BASE = ['heros', 'heroine', 'pi', 'pi_aile'];
/* Wifi capricieux : trois essais (20 s au plus chacun). Ensuite une caisse remplace le décor, la région reste jouable,
   et le vrai modèle est redemandé à la prochaine occasion. */
const pause = (ms) => new Promise((r) => setTimeout(r, ms)), manque = new Set(), SO = window.Solide || { note() {}, chargements: 0 };
const essais = async (f, n = 0) => {
  try { return await Promise.race([f(), pause(20000).then(() => { throw new Error('trop long'); })]); } catch (e) {
    if (n >= 2) throw e;
    await pause(n ? 2500 : 800); return essais(f, n + 1);
  }
};
const texL = new THREE.TextureLoader(), TEX = {};
for (const [n, f] of Object.entries({ tenue: 'tenue.jpg', paysan: 'paysan.jpg', peau: 'peau.jpg', peau_f: 'peau_f.jpg', cheveux: 'cheveux_gris.jpg', yeux: 'yeux.png' })) {
  promesses['tex:' + n] = essais(() => texL.loadAsync('assets/3d/tex/' + f)).then((t) => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; TEX[n] = t; });
}
/* Les modèles voyagent compressés (.glbz, 5 fois plus légers) ; un vieux navigateur prend le .glb. */
const ZIP = 'DecompressionStream' in window;
async function lireModele(n) {
  let g;
  if (ZIP) {
    const r = await fetch(`assets/3d/${n}.glbz`); if (!r.ok) throw new Error('absent');
    g = await charge.parseAsync(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), '');
  } else g = await charge.loadAsync(`assets/3d/${n}.glb`);
  g.scene.traverse((o) => { // positions rangées sur 16 bits (alleger.py) : on les remet à l'échelle dans la géométrie
    const p = o.isMesh && !o.isSkinnedMesh && o.geometry.attributes.position;
    if (!p || !p.normalized) return;
    const x = new Float32Array(p.count * 3), v = V3(); o.updateMatrix();
    for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).applyMatrix4(o.matrix).toArray(x, i * 3);
    o.geometry.setAttribute('position', new THREE.BufferAttribute(x, 3)); o.geometry.boundingBox = o.geometry.boundingSphere = null;
    o.position.set(0, 0, 0); o.scale.set(1, 1, 1); o.updateMatrix();
  });
  return g;
}
const modele = (n) => (promesses[n] = promesses[n] || essais(() => lireModele(n)).then((g) => { MOD[n] = g; manque.delete(n); }, (e) => {
  delete promesses[n]; SO.note('Modèle non chargé', n);
  if (DE_BASE.includes(n) || n === 'caisse') throw e;
  manque.add(n);
  return modele('caisse').then(() => { MOD[n] = MOD[n] || MOD.caisse; });
}));
const charger = (l) => Promise.all([...l].map(modele));
const piece = (n) => { let o; MOD[n].scene.traverse((x) => { if (x.isMesh && !o) o = x; }); return o; };
const pret = Promise.all([charger(DE_BASE), ...Object.keys(promesses).map((k) => promesses[k])]);

/* Le jeu attend les modèles de base avant l'écran titre. */
const boot0 = A.boot;
A.boot = Object.assign(async () => {
  const d = Object.assign(document.createElement('div'), { textContent: 'Chargement de l\'aventure…' });
  Object.assign(d.style, { position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', background: '#14101e', color: '#fbf3e0', font: '700 22px "Trebuchet MS",sans-serif', zIndex: 99 });
  document.body.append(d);
  try { await pret; } catch (e) { d.remove(); if (window.Solide) Solide.ecran('Le chargement n\'a pas abouti. Vérifie la connexion.'); throw e; }
  d.remove();
  boot0();
  const id = window.Solide && Solide.aReprendre(); // après une image figée : on rouvre la même partie
  if (id) A.reprendre(id);
}, boot0);

/* ---------------------------------------------------------------- Jetons du jeu → modèles */
const OBJ = { 'town:95': 'signal', 'town:116': 'etabli', 'town:106': 'planches', 'town:57': 'charrette', 'dungeon:54': 'wagonnet', rock: 'rune', 'town:94': 'ruche', 'town:107': 'sac', 'town:131': 'tonneau', 'town:83': 'panneau', S: 'panneau', 'town:92': 'puits' };
const objet = (t) => (String(t).startsWith('mod:') ? t.slice(4) : OBJ[t] || 'caisse'); // 'mod:four' = assets/3d/four.glb
const LETTRE = { Y: 'arbre_automne', A: 'sapin', a: 'sapin_roux', B: 'buisson', R: 'rocher', m: 'champignon', F: 'barriere', f: 'barriere', S: 'panneau', L: 'planches', W: 'mur', k: 'sac', b: 'tonneau', C: 'charrette', '#': 'paves', _: 'ponton', h: 'rail', v: 'rail', H: 'haie' };
const STAMP = { maison_rouge: ['maison_rouge', 3, 3, 1.02], maison_grise: ['maison_bleue', 3, 3, 1.02], maison_bois: ['maison_bois', 2, 3, 0.84], puits: ['puits', 1, 1, 1], tour: ['tour', 1, 4, 0.92], chateau: ['chateau', 4, 3, 1.02] };

/* ---------------------------------------------------------------- Vent (herbe, feuillage) */
function vent(mat, force) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = temps;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec3 wp = vec3(0.);
      #ifdef USE_INSTANCING
        wp = instanceMatrix[3].xyz;
      #endif
      float am = ${force.toFixed(4)} * position.y * position.y;
      transformed.x += am * (sin(uT*1.6 + wp.x*.7 + wp.z*.5) + .35*sin(uT*4.1 + position.x*5. + wp.x*3.));
      transformed.z += am * .6 * cos(uT*1.3 + wp.z*.8 + position.y*2.);`);
  };
  mat.customProgramCacheKey = () => 'vent' + force;
  return mat;
}

/* ---------------------------------------------------------------- Personnages */
const PIED = { heros: 0.058, chef: 0.058, homme: 0.064, heroine: 0.08, garde: 0.08, femme: 0.08 };
const ECH = 0.69;
/* accessoires : seules les parties blanches ou grises prennent la couleur choisie (le ruban, pas la paille) */
const teindre = (m, couleur) => {
  m.side = THREE.DoubleSide;
  if (!couleur) return;
  const c = new THREE.Color(couleur);
  m.onBeforeCompile = (s) => { s.uniforms.uT = { value: c }; s.fragmentShader = 'uniform vec3 uT;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    float hi = max(vColor.r, max(vColor.g, vColor.b)), lo = min(vColor.r, min(vColor.g, vColor.b));
    diffuseColor.rgb *= mix(uT, vec3(1.), smoothstep(.05, .12, (hi - lo) / max(hi, .001)));`); };
  m.customProgramCacheKey = () => 'teint';
};
const f0 = (b) => b === 'homme' || b === 'femme';
function matiere(nom, base, teintes) {
  const f = base === 'heroine' || base === 'femme' || base === 'garde', p = base === 'homme' || base === 'femme';
  const m = new THREE.MeshStandardMaterial({ roughness: 0.8 });
  if (nom.startsWith('tenue')) {
    m.map = p ? TEX.paysan : TEX.tenue;
    const c = { value: new THREE.Color(teintes.haut) };
    // tout ce qui est bleu dans la texture prend la couleur voulue ; les cuirs et le métal restent
    const bas = f0(base) && teintes.bas ? new THREE.Color(teintes.bas) : null;
    m.onBeforeCompile = (s) => {
      s.uniforms.uH = c;
      s.fragmentShader = 'uniform vec3 uH;\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        float bl = smoothstep(.22, .42, (diffuseColor.b - max(diffuseColor.r, diffuseColor.g * .92)) / max(diffuseColor.b, .002));
        float lu = dot(diffuseColor.rgb, vec3(.2, .6, .2));
        diffuseColor.rgb = mix(diffuseColor.rgb, uH * (lu * 4.4 + .03), bl);`);
      if (bas) { // pantalon : de la cheville à la ceinture, repéré sur le corps au repos
        s.uniforms.uB = { value: bas };
        s.vertexShader = 'varying float vHaut;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvHaut = position.y;');
        s.fragmentShader = 'uniform vec3 uB;varying float vHaut;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
          float pan = smoothstep(.40, .42, vHaut) * (1. - smoothstep(.90, .93, vHaut));
          diffuseColor.rgb = mix(diffuseColor.rgb, uB * (dot(diffuseColor.rgb, vec3(.3, .6, .1)) * 7. + .12), pan);`);
      }
    };
    m.customProgramCacheKey = () => 'tenue' + (bas ? ':bas' : '');
  } else if (nom.startsWith('peau')) { m.map = f ? TEX.peau_f : TEX.peau; m.roughness = 0.65; m.color.setScalar(1.18); if (teintes.peau) { const a = new THREE.Color(teintes.peau), b = new THREE.Color('#ffd8b8'); m.color.setRGB(a.r / b.r, a.g / b.g, a.b / b.b); } }
  else if (nom.startsWith('cheveux')) { m.map = TEX.cheveux; m.color.set(teintes.cheveux); m.side = THREE.DoubleSide; m.roughness = 0.6; }
  else if (nom.startsWith('yeux')) { m.map = TEX.yeux; m.roughness = 0.25; }
  else { m.color.set(teintes[nom.split('.')[0]] || '#b8492e'); m.side = THREE.DoubleSide; }
  return m;
}
/* base : modèle ; t : {haut, cheveux, peau, cape, foulard, bandeau, barbe} ; coupe : 'c_…' ou null ; chapeau : [modèle, couleur] */
const GESTES = {};
/* Proportions : jambes, buste, bras (longueurs), épaules, tête, taille. Les enfants ont une tête presque adulte sur un corps plus court. */
const AGES = { petit: [0.8, 0.84, 0.82, 0.84, 1.36, 0.7], enfant: [0.87, 0.9, 0.88, 0.88, 1.24, 0.78], ado: [0.95, 0.95, 0.95, 0.94, 1.08, 0.91] };
const CORPS = { fort: 1.13, fin: 0.93 };
/* vêtements et coiffures (objets7.py) : os qui les porte, écart entre les corps d'homme et de femme */
const PORTE = { ac_jupe: 'pelvis', ac_jupette: 'pelvis', ac_tablier: 'spine_01', ac_tablier_j: 'spine_01', ac_tablier_f: 'spine_01', ac_chale: 'spine_03', ac_echarpe: 'spine_03', ac_sac: 'spine_02' };
const HAUT = { pelvis: 0.958, spine_01: 1.072, spine_02: 1.173, spine_03: 1.299, Head: 1.572 };
const CRANE = { femme: -0.03, garde: -0.03, heroine: -0.03 }; // l'os de la tête n'est pas au même endroit dans le corps de femme : on se règle sur le crâne
const VQ = new THREE.Quaternion(), VQ2 = new THREE.Quaternion(), VQ3 = new THREE.Quaternion(), HAUTY = V3(0, 1, 0), AXE = V3();
/* tourne un os autour d'un axe du monde, sans se soucier de son orientation propre */
const plier = (os, axe, a) => { os.parent.getWorldQuaternion(VQ); VQ2.setFromAxisAngle(axe, a); VQ3.copy(VQ).invert().multiply(VQ2).multiply(VQ); os.quaternion.premultiply(VQ3); };
/* visage : tous ont les sourcils et la bouche plus doux ; un enfant a aussi de plus grands yeux, le nez court, le menton petit, les joues rondes */
const VISAGE = new Map();
function visage(geo, base, enf, poils) {
  const cle = geo.uuid + !!enf;
  if (VISAGE.has(cle)) return VISAGE.get(cle);
  const g = geo.clone(), p = geo.attributes.position, n = p.count, a = new Float32Array(n * 3), dy = base === 'homme' ? 0 : -0.033, cloche = (d, r) => Math.exp(-(d * d) / (r * r));
  for (let i = 0; i < n; i++) {
    let x = p.getX(i), y = p.getY(i) - dy, z = p.getZ(i);
    if (y > 1.5 && Math.abs(x) < 0.13 && z > -0.02) {
      const s = x < 0 ? -1 : 1;
      if (poils && y > 1.7) { const q = Math.min(1, (y - 1.7) / 0.012); y += q * ((enf ? 0.016 : 0.011) * Math.max(0, 1 - Math.abs(x) / 0.07) + 0.001); z += 0.003 * q; }
      if (!poils) y += 0.0055 * cloche(Math.hypot(Math.abs(x) - 0.026, y - 1.603), 0.013);
      if (!enf) { a[i * 3] = x; a[i * 3 + 1] = y + dy; a[i * 3 + 2] = z; continue; }
      const ex = Math.abs(x) - 0.037, ey = y - 1.694, k = cloche(Math.hypot(ex, ey), 0.034) * Math.min(1, Math.max(0, (z - 0.03) / 0.04));
      x += s * ex * 0.24 * k; y += ey * 0.42 * k;
      const nez = cloche(Math.hypot(x / 0.75, y - 1.642), 0.03); if (z > 0.108) { z -= (z - 0.108) * 0.45 * nez; y += 0.007 * nez; }
      const me = cloche(Math.hypot(x * 0.6, (y - 1.545) * 0.9, (z - 0.09) * 0.7), 0.045); y += 0.013 * me; z -= 0.01 * me; x *= 1 - 0.09 * me;
      const jo = cloche(Math.hypot(Math.abs(x) - 0.06, y - 1.625, z - 0.075), 0.034); x += s * 0.007 * jo; z += 0.006 * jo;
    }
    a[i * 3] = x; a[i * 3 + 1] = y + dy; a[i * 3 + 2] = z;
  }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  VISAGE.set(cle, g);
  return g;
}
function personnage(base, t, { coupe = null, barbe = false, chapeau = null, echelle = 1, plus = [], age = null, carrure = null } = {}) {
  const g = new THREE.Group(), corps = cloneSquelette(MOD[base].scene), mats = {};
  let tete = null;
  const capes = [];
  corps.traverse((o) => {
    if (o.name === 'Head') tete = o;
    if (/^cape_\d$/.test(o.name)) capes.push({ o, q: o.quaternion.clone() });
    if (!o.isMesh) return;
    const piles = [o.name, o.parent && o.parent.name];
    const c = piles.find((n) => /^(c_|barbe)/.test(n || ''));
    if (!capes.length && base !== 'heros' && base !== 'heroine' && !c && /^(peau|yeux|cheveux)/.test(o.material.name)) o.geometry = visage(o.geometry, base === 'chef' ? 'homme' : base, !!AGES[age], /^cheveux/.test(o.material.name));
    if (c) o.visible = c.startsWith('barbe') ? barbe : !!coupe && c.startsWith(coupe);
    const k = (c && c.startsWith('barbe') ? 'barbe:' : '') + o.material.name;
    o.material = mats[k] = mats[k] || matiere(o.material.name, base, c && c.startsWith('barbe') ? Object.assign({}, t, { cheveux: t.barbe || t.cheveux }) : t);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
  });
  capes.sort((a, b) => (a.o.name < b.o.name ? -1 : 1));
  if (chapeau && tete && MOD[chapeau[0]]) {
    corps.updateMatrixWorld(true);
    const c = piece(chapeau[0]).clone();
    c.material = c.material.clone();
    teindre(c.material, chapeau[1]);
    c.castShadow = true;
    c.position.set(0, 1.722 + (CRANE[base] || 0), -0.013);
    c.scale.setScalar({ ch_capuche: 1.24, ch_beret: 0.98, ch_casque: 1.08, ch_kepi: 1.1, ch_foulard: 1.07 }[chapeau[0]] || 1.2);
    if (chapeau[0] === 'ch_paille') { c.rotation.x = -0.16; c.position.y += 0.022; c.position.z -= 0.012; c.scale.multiplyScalar(0.93); } // relevé : on voit les yeux
    corps.add(c);
    c.updateMatrixWorld(true);
    tete.attach(c);
  }
  const os = {};
  corps.traverse((o) => { if (o.isBone) os[o.name] = o; });
  if (plus.length) {
    corps.updateMatrixWorld(true);
    for (const [n, couleur] of plus) {
      if (!MOD[n]) continue;
      const po = os[PORTE[n] || 'Head']; if (!po) continue;
      const c = piece(n).clone(), dy = PORTE[n] ? po.getWorldPosition(V3()).y - HAUT[PORTE[n]] : CRANE[base] || 0;
      c.material = c.material.clone(); teindre(c.material, couleur);
      c.castShadow = c.receiveShadow = true;
      c.position.y = dy;
      if (AGES[age] && PORTE[n]) { const k = AGES[age][PORTE[n] === 'pelvis' ? 0 : 1], y = po.getWorldPosition(V3()).y; c.scale.y = k; c.position.y = y - (y - dy) * k; }
      corps.add(c); c.updateMatrixWorld(true); po.attach(c);
    }
  }
  const A0 = AGES[age];
  if (A0) {
    const [j, b, m, ep, te] = A0, x = (l, k) => l.forEach((n) => os[n] && os[n].position.multiplyScalar(k));
    x(['calf_l', 'calf_r', 'foot_l', 'foot_r', 'pelvis'], j); x(['thigh_l', 'thigh_r'], 0.94); x(['spine_01', 'spine_02', 'spine_03', 'neck_01', 'Head'], b);
    x(['lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r'], m); x(['upperarm_l', 'upperarm_r'], ep); os.Head.scale.setScalar(te);
  }
  const e = ECH * echelle * (A0 ? A0[5] : 1), la = CORPS[carrure] || 1;
  corps.scale.set(e * la, e, e * la);
  corps.position.y = -PIED[base] * e;
  g.add(corps);
  const mix = new THREE.AnimationMixer(corps), act = {};
  const robe = plus.some((p) => p[0] === 'ac_jupe'), cle = base + (A0 ? ':' + age : '') + (robe ? ':robe' : ''); // sous une jupe longue, les jambes restent droites
  if (!GESTES[cle]) { // les habitants n'ont pas de cape : on retire les mouvements qui ne les concernent pas
    const noms = new Set(); corps.traverse((o) => noms.add(o.name));
    GESTES[cle] = MOD.heros.animations.map((c) => new THREE.AnimationClip(c.name, c.duration, c.tracks.filter((p) => noms.has(p.name.split('.')[0]) && !(robe && /^(thigh|calf|foot|ball|pelvis\.pos)/.test(p.name)) && (!A0 || /quaternion$/.test(p.name) || p.name === 'pelvis.position')).map((p) => {
      if (!A0 || p.name !== 'pelvis.position') return p;
      const q = p.clone(); for (let i = 0; i < q.values.length; i++) q.values[i] *= A0[0]; return q; // les hanches d'un enfant sont plus basses
    })));
  }
  GESTES[cle].forEach((c) => { act[c.name] = mix.clipAction(c); });
  const P = { g, corps, mix, act, capes, os, h: 1.83 * e, nom: null, age, lacet: 0, envie: 4 + Math.random() * 12, garde: [],
    jouer(n, d = 0.2) { if (P.nom === n || !act[n]) return; act[n].reset().play(); if (P.nom) act[P.nom].crossFadeTo(act[n], d); P.nom = n; } };
  /* un habitant respire, regarde l'élève qui approche, fait un geste de temps en temps */
  P.vivre = (dt, x, z, libre) => {
    P.garde.forEach(([o, q]) => o.quaternion.copy(q)); P.garde.length = 0;
    mix.update(dt * (A0 ? 1.12 : age === 'vieux' ? 0.8 : 1));
    const dx = x - g.position.x, dz = z - g.position.z, d = Math.hypot(dx, dz), angle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    if (P.nom === 'parler' && !libre && d < 2.2) g.rotation.y += angle(Math.atan2(dx, dz) - g.rotation.y) * Math.min(1, dt * 5);
    const v = angle(Math.atan2(dx, dz) - g.rotation.y), but = d < 3.6 && Math.abs(v) < 1.9 ? Math.max(-0.95, Math.min(0.95, v)) : 0;
    P.lacet += (but - P.lacet) * Math.min(1, dt * 4);
    const note = (o) => P.garde.push([o, o.quaternion.clone()]);
    if (age === 'vieux' && os.spine_02) { AXE.set(Math.cos(g.rotation.y), 0, -Math.sin(g.rotation.y)); note(os.spine_02); note(os.Head); plier(os.spine_02, AXE, 0.2); os.spine_02.updateMatrixWorld(true); plier(os.Head, AXE, -0.14); }
    if (Math.abs(P.lacet) > 0.01 && os.Head) { if (age !== 'vieux') note(os.Head); note(os.neck_01); plier(os.neck_01, HAUTY, P.lacet * 0.4); os.neck_01.updateMatrixWorld(true); plier(os.Head, HAUTY, P.lacet * 0.6); }
    if (!libre) return;
    P.envie -= dt;
    if (P.envie < 0) {
      if (P.nom === 'attente') { P.jouer(A0 ? (d < 5 && Math.random() < 0.5 ? 'danse' : 'parler') : Math.random() < 0.4 ? 'agir' : 'parler', 0.35); P.envie = 2.2; P.geste = 1; }
      else { if (P.geste) { P.jouer('attente', 0.45); P.geste = 0; } P.envie = (A0 ? 6 : 10) + Math.random() * 10; }
    }
  };
  P.jouer('attente');
  mix.update(Math.random() * 2);
  if (A0) { // pieds exactement au sol
    corps.updateMatrixWorld(true);
    const y = Math.min(os.ball_l.getWorldPosition(V3()).y, os.ball_r.getWorldPosition(V3()).y);
    corps.position.y -= y - (0.099 - PIED[base]) * e; corps.updateMatrixWorld(true);
    P.h = os.Head.getWorldPosition(V3()).y + 0.258 * A0[4] * e;
  }
  return P;
}
const HEROS = { 85: ['heros', 'c_court'], 88: ['heros', 'c_court'], 99: ['heroine', 'c_long'], 112: ['heroine', 'c_long'] };
function heros(id, tenue) {
  const [b, coupe] = HEROS[id] || HEROS[85], L = A.HERO_LOOKS[id] || A.HERO_LOOKS[85], O = A.OUTFITS[tenue] || A.OUTFITS[0];
  return personnage(b, { haut: O.tunic, cape: O.cape, foulard: O.scarf, bandeau: O.band, cheveux: L.hair }, { coupe });
}
const apparence = (n) => { if (n.name && !n.habille && (n.look || /^dungeon/.test(n.t || ''))) { n.habille = true; const L = fiche(n, brute(n)); if (L) n.look = L; } return brute(n); };
const brute = (n) => n.look || (/^dungeon:(\d+)$/.test(n.t || '') ? A.NPC_LOOKS[+n.t.split(':')[1]] : null);
const CHAP = { mage: 'ch_mage', kepi: 'ch_kepi', casque: 'ch_casque', beret: 'ch_beret', capuche: 'ch_capuche', bandana: 'ch_foulard', paille: 'ch_paille', toque: 'ch_toque', bonnet: 'ch_bonnet', haut: 'ch_haut', turban: 'ch_turban', couronne: 'ch_couronne', chantier: 'ch_chantier', mineur: 'ch_mineur' };
const SEULE = { boucles: 'cv_boucles', afro: 'cv_afro', meches: 'cv_meches', carre: 'cv_carre' }, AJOUT = { queue: 'cv_queue', couettes: 'cv_couettes', tresse: 'cv_tresse' };
function recette(L) { // fiche d'un habitant → modèle, couleurs, accessoires
  const coif = L.coif || L.style || 'court', femme = L.f != null ? !!L.f : L.dress || /^(longs|queue|chignon|couettes|tresse|carre)$/.test(coif);
  const age = L.age || ((L.scale || 1) < 0.9 && !L.beard ? 'enfant' : null), enf = !!AGES[age];
  const base = femme ? (L.armor && !enf ? 'garde' : 'femme') : !enf && (L.armor || L.hat === 'kepi') ? 'chef' : 'homme';
  const cache = /^(casque|capuche|mage|chantier|mineur)$/.test(L.hat || ''), nu = L.hair == null || coif === 'chauve', plus = [], t = { haut: L.top || '#868e96', bas: L.bottom, cheveux: L.hair || L.beard || '#6b4423', peau: L.skin, barbe: L.beard || L.moustache };
  let coupe = null;
  if (!nu) {
    if (AJOUT[coif] && base !== 'garde') plus.push([AJOUT[coif], t.cheveux], ['cv_base', t.cheveux]);
    else if (SEULE[coif] && !cache && (!L.hat || L.hat === 'couronne')) plus.push([SEULE[coif], t.cheveux]);
    else if (femme && L.hat && coif !== 'longs' && coif !== 'chignon' && base !== 'garde') plus.push(['cv_base', t.cheveux]);
    else if (cache && base === 'homme' && L.hat !== 'mage' && L.hat !== 'capuche') coupe = 'c_ras';
    else if (!cache) coupe = femme ? (coif === 'longs' ? 'c_long' : coif === 'chignon' || base === 'garde' ? 'c_chignon' : 'c_court') : coif === 'ras' || L.hat === 'bandana' ? 'c_ras' : 'c_court';
  }
  const jupe = L.jupe || (L.dress && !L.pantalon ? L.bottom || L.top : null);
  if (jupe) plus.push([L.courte ? 'ac_jupette' : 'ac_jupe', jupe]);
  if (L.apron) plus.push([jupe ? 'ac_tablier_j' : femme ? 'ac_tablier_f' : 'ac_tablier', L.apron]);
  if (L.shawl) plus.push(['ac_chale', L.shawl]);
  if (L.echarpe) plus.push(['ac_echarpe', L.echarpe]);
  if (L.sac) plus.push(['ac_sac', L.sac]);
  if (L.lunettes) plus.push(['ac_lunettes', null]);
  if (L.moustache && !femme) plus.push(['ac_moustache', L.moustache]);
  if (L.beard && L.longue) plus.push(['ac_barbe', L.beard]);
  return { base, chapeau: L.hat ? CHAP[L.hat] : null, plus, t,
    o: { coupe, barbe: !!L.beard && !femme, echelle: enf ? ((L.scale || 1) < 0.9 ? 1 : L.scale || 1) : L.scale || 1, age, carrure: L.corps, plus, chapeau: L.hat ? [CHAP[L.hat], /^(casque|couronne)$/.test(L.hat) ? null : L.hatColor] : null } };
}
const habiller = () => { for (const g of [A.VILLAGE, ...Object.values(A.REG)]) if (g) [...g.npcs, ...g.objects].forEach((n) => apparence(n)); };
habiller();
const dire = UI.say; // un dialogue qui nomme un habitant par son jeton montre quand même son vrai portrait
UI.say = function (l, d) { const v = (q) => { if (!q || !q.name || !/^dungeon:/.test(q.who || '')) return q; const L = fiche(q, brute({ t: q.who })); return Object.assign({}, q, { who: 'look:' + JSON.stringify(L) }); }; return dire.call(UI, Array.isArray(l) ? l.map(v) : l, d); };
const habitant = (L) => { const r = recette(L); return personnage(r.base, r.t, r.o); };

function hibou() {
  const g = new THREE.Group(), c = piece('pi').clone();
  c.castShadow = true;
  g.add(c);
  const ailes = [1, -1].map((s) => { const p = new THREE.Group(), a = piece('pi_aile').clone(); a.material = a.material.clone(); a.material.side = THREE.DoubleSide; p.position.set(s * 0.17, 0.07, -0.02); p.scale.x = s; p.add(a); g.add(p); return p; });
  return { g, ailes };
}

/* ---------------------------------------------------------------- Portraits des dialogues */
const portraitAvant = A.portrait, caches = new Map();
let PR = null;
A.portrait = function (token) {
  const P = A.profile && A.profile();
  if (token === 'hero' && P) token = `hero:${P.hero}:${P.outfit || 0}`;
  if (caches.has(token)) return caches.get(token);
  let o = null, y = 0, d = 1, inc = -0.3;
  const L = token.startsWith('look:') ? JSON.parse(token.slice(5)) : apparence({ t: token });
  if (token === 'pi') { o = hibou().g; o.rotation.y = 0.25; y = 0.1; d = 1.45; inc = 0.35; }
  else if (token.startsWith('hero:')) { const [, a, b] = token.split(':'), p = heros(+a, +b); o = p.g; y = p.h - 0.15; d = 0.86; }
  else if (L && MOD[recette(L).base] && (!L.hat || MOD[CHAP[L.hat]]) && recette(L).plus.every((q) => MOD[q[0]])) { const p = habitant(L); o = p.g; y = p.h - 0.13; d = p.age && AGES[p.age] ? 0.98 * AGES[p.age][5] * AGES[p.age][4] : 0.95 * (L.scale || 1); y -= p.age && AGES[p.age] ? 0.02 : 0; }
  else if (!L && MOD[objet(token)]) { o = new THREE.Group(); o.add(piece(objet(token)).clone()); y = 0.65; d = 3; }
  if (!o) return portraitAvant(token);
  if (!PR) {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(200, 200);
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.1;
    const s = new THREE.Scene(), l = new THREE.DirectionalLight('#fff0d8', 2.6);
    l.position.set(1.5, 2.2, 3);
    s.add(new THREE.HemisphereLight('#eaf4ff', '#9a8a6a', 1.7), l);
    PR = { r, s, cam: new THREE.PerspectiveCamera(30, 1, 0.05, 20) };
    r.domElement.addEventListener('webglcontextlost', () => { PR = null; });
  }
  PR.s.add(o);
  PR.cam.position.set(Math.sin(inc) * d, y + 0.06 * d, Math.cos(inc) * d);
  PR.cam.lookAt(0, y, 0);
  PR.r.render(PR.s, PR.cam);
  const url = PR.r.domElement.toDataURL();
  PR.s.remove(o);
  caches.set(token, url);
  return url;
};
A.clearPortraitCache = (p) => { [...caches.keys()].forEach((k) => { if (!p || k.startsWith(p)) caches.delete(k); }); };

/* ---------------------------------------------------------------- Petits effets */
const ROND = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.45, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const bruit = (x, y) => Math.sin(x * 1.7 + Math.sin(y * 1.3)) * 0.5 + Math.sin(y * 2.1 + x * 0.7) * 0.3 + Math.sin(x * 4.3 - y * 3.7) * 0.2;
const borne = (x) => Math.max(0, Math.min(1, x));

const MAT_EAU = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { t: temps },
  vertexShader: 'attribute float m;varying float vm;varying vec2 p;void main(){vm=m;vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `varying float vm;varying vec2 p;uniform float t;
    float cell(vec2 q){vec2 i=floor(q),f=fract(q);float a=9.,c=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y),o=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5);o=.5+.5*sin(t*.9+6.28*o);float d=length(g+o-f);if(d<a){c=a;a=d;}else if(d<c)c=d;}return c-a;}
    void main(){ if(vm<.3) discard;
      vec3 c=mix(vec3(.36,.82,.84),vec3(.06,.38,.62),smoothstep(.55,1.,vm));
      c+=smoothstep(.09,.0,cell(p*1.5+vec2(t*.12,0.)))*.08;
      c=mix(c,vec3(1.),smoothstep(.05,.0,abs(vm-.5-.03*sin(t*1.3+p.x*3.+p.y*2.)))*.7);
      gl_FragColor=vec4(c,smoothstep(.3,.5,vm)*.9);
      #include <colorspace_fragment>
    }`,
});

/* ================================================================= LE MONDE */
const ZOOM = +(new URLSearchParams(location.search).get('zoom') || 1);
A.OUTFITS.push({ name: 'Cartographe', tunic: '#f2c230', tunicD: '#c99a1c', cape: '#1f4e9c', scarf: '#ffffff', band: '#ffd43b', price: 0, secret: true }); // offerte à la fin du jeu
class Monde extends A.World3D {
  constructor(parent) {
    super(parent);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.camera.fov = 36;
    this.hemi.color.set('#d4ecff'); this.hemi.groundColor.set('#6f8f4a'); this.hemi.intensity = 1.55;
    this.sun.color.set('#ffe6b8'); this.sun.intensity = 3.1;
    this.sun.shadow.normalBias = 0.03;
    this.bouffees = []; this.astre = V3(-6, 12, 7); this.grain = V3();
    this.resize();
    /* L'appareil manque de mémoire et coupe l'image : elle revient souvent seule ; sinon, on relance la partie. */
    const toile = this.renderer.domElement;
    toile.addEventListener('webglcontextlost', (e) => { e.preventDefault(); SO.note('Image coupée', 'mémoire de l\'appareil'); const voir = () => { if (document.hidden) return; clearInterval(this.perdu); if (window.Solide) Solide.relancer('image coupée'); }; clearInterval(this.perdu); this.perdu = setInterval(voir, 4000); });
    toile.addEventListener('webglcontextrestored', () => { clearInterval(this.perdu); SO.note('Image revenue', ''); if (!this.fps.low) this.setQuality(true); });
  }

  resize() {
    const w = innerWidth, h = innerHeight, k = (w / h < 0.8 ? 1.3 : 1) * ZOOM;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camOff.set(0, 8.7 * k, 8.9 * k);
    this.camera.updateProjectionMatrix();
  }

  setQuality(low) {
    super.setQuality(low);
    (this.herbes || []).forEach((h) => { h.count = low ? h.userData.n >> 1 : h.userData.n; });
  }

  /* modèles utiles à une région */
  besoins(def) {
    const LI = LIEUX[def.id || 'village'] || {}, blanc = (def.theme || {}).neige;
    const s = new Set([...(LI.loin || blanc ? [] : ['arbre_loin', 'sapin']), 'herbe', 'fleurs', 'panneau', ...DE_BASE]);
    if (blanc) s.add('sapin_neige');
    def.map.forEach((l) => [...l].forEach((c) => { if (LI[c] || (blanc && 'TYAa'.includes(c))) return; if (c === 'T') s.add('arbre'); else if (LETTRE[c]) s.add(LETTRE[c]); if (c === 'Y') s.add('arbre_loin_roux'); }));
    def.props.forEach((p) => s.add(p.stamp ? STAMP[p.stamp][0] : objet(p.t)));
    modeles(LI).forEach((n) => s.add(n));
    if (JEUX[def.id || 'village']) JEUX[def.id || 'village'].qui.forEach((L) => { const r = recette(L); s.add(r.base); r.plus.forEach((p) => s.add(p[0])); });
    [...def.npcs, ...def.objects].forEach((n) => { const L = apparence(n); if (L) { const r = recette(L); s.add(r.base); if (r.chapeau) s.add(r.chapeau); r.plus.forEach((p) => s.add(p[0])); } else if (n.t) s.add(objet(n.t)); });
    return s;
  }

  loadRegion(id, at) {
    const def = id === 'village' ? A.VILLAGE : A.REG[id];
    if (!def) return;
    this.fade.style.opacity = '1';
    UI.busy++; SO.chargements++;
    clearTimeout(this.lent); this.lent = setTimeout(() => { if (SO.chargements) UI.toast('Le chargement est long… Patiente un peu.'); }, 5000);
    const jeton = (this.jeton = (this.jeton || 0) + 1);
    charger(this.besoins(def)).then(() => {
      UI.busy--; SO.chargements--;
      if (jeton !== this.jeton) return;
      try { this.construire(id, def, at); } catch (e) {
        SO.note('Région non construite', `${id} : ${e.message}`);
        if (id === 'village') return window.Solide && Solide.relancer('village');
        UI.toast('Petit souci dans cette région : retour au village.', 'bad'); this.loadRegion('village');
      }
    }, () => { UI.busy--; SO.chargements--; this.fade.style.opacity = '0'; UI.toast('Cette région n\'a pas pu se charger. Vérifie la connexion.', 'bad'); });
  }

  /* pose des copies d'un modèle : liste de [x, z, rotation, échelle] */
  semer(n, liste, { y = 0, force = 0, ombre = true, teinte = null, nuance = false } = {}) {
    if (!liste.length) return null;
    const p = piece(n);
    let mat = p.material;
    if (force || teinte) { mat = mat.clone(); if (force) vent(mat, force); if (teinte) mat.color.copy(teinte); }
    const im = new THREE.InstancedMesh(p.geometry, mat, liste.length), q = new THREE.Quaternion(), h = V3(0, 1, 0), m = new THREE.Matrix4();
    liste.forEach(([x, z, r = 0, e = 1], i) => im.setMatrixAt(i, m.compose(V3(x, y, z), q.setFromAxisAngle(h, r), V3(e, e, e))));
    if (nuance) { const c = new THREE.Color(); liste.forEach(([x, z], i) => { const a = Math.abs(Math.sin(x * 12.99 + z * 78.23) * 43758.5) % 1; im.setColorAt(i, c.setRGB(0.86 + 0.26 * a, 0.88 + 0.2 * a, 0.84 + 0.18 * (1 - a))); }); } // deux arbres voisins n'ont jamais la même teinte
    im.castShadow = ombre; im.receiveShadow = true; im.frustumCulled = false;
    im.userData.n = liste.length;
    this.root.add(im);
    return im;
  }

  /* zone à toucher : un cylindre invisible, bien plus large que le modèle */
  cible(x, y, h, r = 0.55) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 8), new THREE.MeshBasicMaterial({ visible: false }));
    c.position.set(x, h / 2, y);
    c.userData.cell = { x, y };
    this.root.add(c);
    this.pickables.push(c);
  }

  construire(id, def, at) {
    if (this.root) {
      this.scene.remove(this.root);
      this.root.traverse((o) => { if (o.userData.propre && o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
      this.bouffees = [];
    }
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.def = def;
    this.regionId = id;
    const map = def.map, th = def.theme || {};
    this.rows = map.length;
    this.cols = map[0].length;
    this.solid = Array.from({ length: this.rows }, () => Array(this.cols).fill(false));
    this.things = {};
    this.pickables = [];
    this.npcs = []; this.jouent = [];
    this.fumees = [];
    let graine = 7 + id.length * 131;
    const R = (a = 0, b = 1) => { graine = (graine * 16807) % 2147483647; return a + ((b - a) * graine) / 2147483647; };
    const ciel = th.sky || '#a9d8f2';
    this.scene.background = new THREE.Color(ciel);
    const LI = LIEUX[id] || {}, au = (l) => l[Math.floor(R(0, l.length * 0.9999))];
    this.scene.fog = new THREE.Fog(ciel, ...(LI.brume || [20, 44]));
    const so = LI.soleil || ['#ffe6b8', 3.1, -6, 12, 7], ci = LI.ciel || ['#d4ecff', '#6f8f4a', 1.55];
    this.sun.color.set(so[0]); this.sun.intensity = so[1]; this.astre = V3(so[2], so[3], so[4]);
    this.hemi.color.set(ci[0]); this.hemi.groundColor.set(ci[1]); this.hemi.intensity = ci[2];

    /* ---- terrain continu : les cases se fondent les unes dans les autres */
    const C = this.cols, L = this.rows;
    // sous un objet (tonneau, sac, panneau…), le sol voisin continue
    const fond = map.map((l) => [...l]);
    map.forEach((l, j) => [...l].forEach((k, i) => {
      if (!'SLRWkbCBm'.includes(k)) return;
      const n = {};
      [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([a, b], q) => { const v = (map[j + b] || '')[i + a]; if (v && '_#=:g'.includes(v)) n[v] = (n[v] || 0) + (q < 4 ? 2 : 1); });
      const m = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
      if (m && m[1] >= 4) fond[j][i] = m[0];
    }));
    const lettre = (x, z) => {
      const i = Math.round(x), j = Math.round(z);
      if (i >= 0 && j >= 0 && i < C && j < L) return fond[j][i];
      const b = fond[Math.max(0, Math.min(L - 1, j))][Math.max(0, Math.min(C - 1, i))];
      return b === '=' || b === '~' || b === ':' ? b : '.';
    };
    const herbes = (th.grass || ['#5fae3f', '#7cc652', '#93d35c']).map((c) => new THREE.Color(c));
    const sols = { '=': th.path || '#ecc88c', ':': '#b98a55', g: '#a9a396', h: '#a39b8c', v: '#a39b8c', x: '#a39b8c', '#': '#8d877a', _: '#6d5236', '~': '#a08d5c' };
    Object.keys(sols).forEach((k) => { sols[k] = new THREE.Color(sols[k]); });
    const M = 13, pas = 1 / 6, nx = Math.round((C + 2 * M) / pas), nz = Math.round((L + 2 * M) / pas);
    const geo = new THREE.PlaneGeometry(C + 2 * M, L + 2 * M, nx, nz).rotateX(-Math.PI / 2).translate((C - 1) / 2, 0, (L - 1) / 2);
    geo.setIndex(new THREE.BufferAttribute(new Uint32Array(geo.index.array), 1));
    const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color(), c2 = new THREE.Color();
    const eauM = new Float32Array(pos.count);
    let eau = false;
    const taps = [[0, 0], [0.16, 0], [-0.16, 0], [0, 0.16], [0, -0.16]], grands = [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3], [0.21, 0.21], [-0.21, 0.21], [0.21, -0.21], [-0.21, -0.21]];
    for (let i = 0; i < pos.count; i++) {
      const x0 = pos.getX(i), z0 = pos.getZ(i);
      const x = x0 + 0.13 * bruit(x0 * 2.1, z0 * 2.1), z = z0 + 0.13 * bruit(z0 * 2.3 + 5, x0 * 1.9);
      const n = borne(bruit(x0 * 0.6, z0 * 0.6) * 0.5 + 0.5 + R(-0.09, 0.09));
      let r = 0, g = 0, b = 0, h = 0;
      for (const [dx, dz] of taps) {
        const k = lettre(x + dx, z + dz), s = sols[k];
        if (s) { c.copy(s).offsetHSL(0, 0, (n - 0.5) * 0.07); h += k === '=' || k === ':' ? 0.045 : k === '_' ? 0.16 : 0.02; } else if (n < 0.5) c.copy(herbes[0]).lerp(herbes[1], n * 2); else c.copy(herbes[1]).lerp(herbes[2 % herbes.length], n * 2 - 1);
        r += c.r; g += c.g; b += c.b;
      }
      c2.setRGB(r / 5, g / 5, b / 5);
      let w = 0;
      for (const [dx, dz] of grands) if (lettre(x + dx, z + dz) === '~') w++;
      w /= 9;
      if (w > 0) eau = true;
      eauM[i] = w;
      col.set([c2.r, c2.g, c2.b], i * 3);
      pos.setY(i, -h / 5 - 0.5 * w * w * (3 - 2 * w) + 0.025 * bruit(x0 * 0.5, z0 * 0.5));
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const sol = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    sol.receiveShadow = true; sol.userData.propre = true;
    this.root.add(sol);
    if (eau) {
      const g2 = new THREE.BufferGeometry(), p2 = pos.clone();
      for (let i = 0; i < p2.count; i++) p2.setY(i, -0.14);
      g2.setAttribute('position', p2); g2.setAttribute('m', new THREE.BufferAttribute(eauM, 1));
      const ix = [], src = geo.index.array;
      for (let i = 0; i < src.length; i += 3) if (eauM[src[i]] + eauM[src[i + 1]] + eauM[src[i + 2]] > 0) ix.push(src[i], src[i + 1], src[i + 2]);
      g2.setIndex(ix);
      const o = new THREE.Mesh(g2, MAT_EAU); o.userData.propre = true; o.renderOrder = 1; this.root.add(o);
    }

    /* ---- tri des cases */
    const lots = {}, mettre = (n, ...a) => (lots[n] = lots[n] || []).push(a), touffes = [], bouquets = [], Q = Math.PI / 2;
    for (let y = 0; y < L; y++) for (let x = 0; x < C; x++) {
      const k = map[y][x], bord = x === 0 || y === 0 || x === C - 1 || y === L - 1;
      if (k === '.' || k === ',' || k === '*' || k === 'm') {
        const nb = k === ',' ? 7 : 4;
        if (!th.neige || k === ',') for (let i = 0; i < (th.neige ? 2 : nb); i++) touffes.push([x + R(-0.48, 0.48), y + R(-0.48, 0.48), R(0, 6), R(0.7, 1.25)]);
        if (k === '*') for (let i = 0; i < 2; i++) { const q = [x + R(-0.3, 0.3), y + R(-0.3, 0.3), R(0, 6), R(0.8, 1.1)]; if (LI.fleur && i) mettre(LI.fleur, ...q); else bouquets.push(q); }
      }
      if (fond[y][x] !== k && '_#'.includes(fond[y][x])) mettre(LETTRE[fond[y][x]], x, y, 0, 1);
      if (k === '~') {
        this.solid[y][x] = true;
        if (LI.eau) {
          const v = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => (map[y + b] || '')[x + a]);
          if (v.every((q) => q === '~' || !q)) { if (R() < 0.13) mettre('nenuphars', x + R(-0.2, 0.2), y + R(-0.2, 0.2), R(0, 6), R(0.8, 1.2)); } else if (!v.some((q) => '=_#'.includes(q)) && R() < 0.55) mettre('roseaux', x + R(-0.2, 0.2), y + R(-0.2, 0.2), R(0, 6), R(0.7, 1));
        }
      }
      if ('TYAa'.includes(k)) {
        const e = (y >= L - 2 ? 0.6 : 0.82) * R(0.9, 1.12), n = LI[k] || (bord && LI.loin) ? (bord ? loinDe(au(LI.loin || LI[k])) : au(LI[k])) : k === 'T' ? (bord ? 'arbre_loin' : 'arbre') : k === 'Y' ? (bord ? 'arbre_loin_roux' : 'arbre_automne') : LETTRE[k];
        mettre(n, x + R(-0.12, 0.12), y + R(-0.12, 0.12), R(0, 6), e);
      } else if (LETTRE[k]) {
        const rot = k === 'f' || k === 'v' ? Q : k === 'm' || k === 'B' || k === 'R' ? R(0, 6) : 'SLkbC'.includes(k) ? R(-0.2, 0.2) : k === '#' ? Math.floor(R(0, 4)) * Q : 0;
        mettre('BR'.includes(k) && LI[k] ? au(LI[k]) : LETTRE[k], x, y, rot, k === 'S' ? 0.85 : k === 'C' ? 0.85 : k === 'R' ? R(0.85, 1.1) : 1);
      }
      if ('TYAaBFfSLRWkbCH'.includes(k)) this.solid[y][x] = true;
      if (k === 'S') { this.things[`${x},${y}`] = { kind: 'sign', text: def.signs[`${x},${y}`] || '…' }; this.cible(x, y, 1.1, 0.5); }
    }
    this.cibleExiste = true;
    for (const p of def.props) {
      if (p.stamp) {
        const [n, w, d, e] = STAMP[p.stamp] || ['caisse', 1, 1, 1], cx = p.x + (w - 1) / 2, cy = p.y + (d - 1) / 2 + (p.stamp === 'tour' ? 0.5 : 0);
        mettre(n, cx, cy, 0, e);
        if (n.startsWith('maison')) this.fumees.push(V3(cx + 0.78 * e, 3.45 * e, cy - 0.42 * e));
        for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) if (this.solid[p.y + j]) this.solid[p.y + j][p.x + i] = true;
      } else { if (p.w) {
        mettre(objet(p.t), p.x + (p.w - 1) / 2, p.y + (p.d - 1) / 2, p.r || 0, p.e || 1);
        for (let j = 0; j < p.d; j++) for (let i = 0; i < p.w; i++) if (this.solid[p.y + j]) this.solid[p.y + j][p.x + i] = true;
      } else { mettre(objet(p.t), p.x, p.y, p.r != null ? p.r : R(-0.2, 0.2), p.e || (p.t === 'town:57' ? 0.85 : 1)); if (p.solid) this.solid[p.y][p.x] = true; } }
    }
    (LI.poses || []).forEach(([n, x, z, r = 0, e = 1]) => mettre(n, x, z, r, e)); // décors posés, jamais bloquants
    /* pourtour : une forêt, pour ne jamais voir le vide */
    const libre = (x, z) => '.'.includes(lettre(x, z)) && Math.hypot(lettre(x + 1, z) === '.' ? 0 : 1, lettre(x - 1, z) === '.' ? 0 : 1) === 0;
    for (let i = 0; i < 150; i++) {
      const x = R(-9, C + 8), z = R(-9, L + 3);
      if ((x > -1.2 && x < C + 0.2 && z > -1.2 && z < L + 0.2) || !libre(x, z)) continue;
      if (LI.bord && z < L - 1 && R() < 0.14 && (x < -2.5 || x > C + 1.5 || z < -2.5)) { mettre(au(LI.bord), x, z, R(0, 6), R(0.9, 1.5)); continue; }
      mettre(LI.loin ? loinDe(au(LI.loin)) : R() < 0.3 ? 'sapin' : 'arbre_loin', x, z, R(0, 6), z > L ? R(0.5, 0.65) : R(0.85, 1.2));
    }
    if (th.neige) ['arbre', 'arbre_automne', 'arbre_loin', 'arbre_loin_roux', 'sapin', 'sapin_roux'].forEach((n) => { if (lots[n]) { lots.sapin_neige = (lots.sapin_neige || []).concat(lots[n]); delete lots[n]; } });
    const FORCE = { sapin_neige: 0.003, arbre: 0.007, arbre_automne: 0.007, arbre_loin: 0.007, arbre_loin_roux: 0.007, sapin: 0.004, sapin_roux: 0.004, buisson: 0.05, roseaux: 0.12, lavande: 0.35 };
    'palmier cypres olivier pin bouleau saule cerisier pommier peuplier lampions'.split(' ').forEach((n) => { FORCE[n] = FORCE[n + '_loin'] = n === 'saule' ? 0.012 : 0.006; });
    const PLAT = { paves: -0.005, ponton: 0.0, rail: 0.0, nenuphars: -0.13, roseaux: -0.12 };
    for (const [n, l] of Object.entries(lots)) this.semer(n, l, { force: FORCE[n] || 0, y: PLAT[n] || 0, ombre: !(n in PLAT), nuance: /arbre|sapin|_loin|palmier|cypres|olivier|^pin|bouleau|saule|cerisier|pommier|peuplier|buisson|cactus|lampions/.test(n) });
    // l'herbe prend la teinte de la région
    const ref = new THREE.Color('#7cc652'), te = new THREE.Color(herbes[1].r / ref.r, herbes[1].g / ref.g, herbes[1].b / ref.b);
    te.setRGB(Math.min(3, te.r), Math.min(2, te.g), Math.min(3, te.b));
    this.herbes = [this.semer('herbe', touffes, { force: 1.1, ombre: false, teinte: te })].filter(Boolean);
    this.semer('fleurs', bouquets, { force: 0.5, ombre: false });

    /* ---- habitants et objets */
    for (const n of def.npcs) {
      if (n.when && !n.when()) continue;
      const p = habitant(apparence(n) || {});
      p.g.position.set(n.x, 0, n.y);
      p.g.rotation.y = n.face != null ? n.face : R(-0.4, 0.4);
      this.root.add(p.g);
      this.npcs.push({ def: n, c: p });
      this.cible(n.x, n.y, 1.5);
      this.solid[n.y][n.x] = true;
      this.things[`${n.x},${n.y}`] = { kind: 'npc', ref: n, c: { g: p.g } };
    }
    for (const o of def.objects) {
      if (o.when && !o.when()) continue;
      const Lk = o.kind === 'gardien' ? apparence(o) : null;
      if (Lk) {
        const p = habitant(Lk);
        p.g.position.set(o.x, 0, o.y); p.g.rotation.y = 0.2;
        this.root.add(p.g);
        this.npcs.push({ def: o, c: p });
      } else {
        const m = piece(objet(o.t)).clone();
        m.position.set(o.x, 0, o.y); m.rotation.y = R(-0.2, 0.2); m.scale.setScalar(o.t === 'town:57' ? 0.85 : 1);
        m.castShadow = m.receiveShadow = true;
        this.root.add(m);
      }
      this.cible(o.x, o.y, 1.5);
      if (o.solid !== false) this.solid[o.y][o.x] = true;
      this.things[`${o.x},${o.y}`] = { kind: 'object', ref: o };
    }
    if (def.treasure && !(A.profile().regions[id] || {}).treasure) {
      const tr = def.treasure;
      this.things[`${tr.x},${tr.y}`] = { kind: 'object', ref: { kind: 'tresor', x: tr.x, y: tr.y, hidden: true } };
      this.solid[tr.y][tr.x] = true;
    }
    for (const e of def.exits) { this.things[`${e.x},${e.y}`] = { kind: 'exit', ref: e }; this.solid[e.y][e.x] = false; }
    this.refreshMarkers();
    const jeu = JEUX[id];
    if (jeu) jeu.qui.forEach((L, i) => { const c = habitant(L); this.root.add(c.g); this.jouent.push({ c, tour: jeu.tour, s: -i * 1.7, v: 2.5 }); });

    /* ---- héros, Pi, pollen */
    const P = A.profile(), d = at || def.spawn;
    this.P = { x: d.x, y: d.y, fx: d.x, fy: d.y, dir: 0, path: [], moving: null, pending: null, v: 0, vent: 0 };
    this.hero = heros(P.hero, P.outfit || 0);
    this.hero.g.position.set(d.x, 0, d.y);
    this.root.add(this.hero.g);
    this.owl = hibou();
    this.owl.g.scale.setScalar(0.66);
    this.owl.g.position.set(d.x + 0.8, 1.4, d.y);
    this.root.add(this.owl.g);
    const vo = LI.vol || ['pollen', '#fff3b8', 40], W0 = VOL[vo[0]];
    this.vol = vo[0];
    const pg = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: vo[2] }, () => [d.x + R(-13, 13), R(0, W0.haut), d.y + R(-13, 7)]).flat(), 3));
    this.pollen = new THREE.Points(pg, new THREE.PointsMaterial({ map: ROND, color: vo[1], size: W0.taille, transparent: true, opacity: 0.8, depthWrite: false, blending: /braises|lucioles/.test(vo[0]) ? THREE.AdditiveBlending : THREE.NormalBlending }));
    this.pollen.userData.propre = true;
    this.pollen.frustumCulled = false;
    this.root.add(this.pollen);
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.34, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.85, depthWrite: false }));
    this.ring.visible = false;
    this.ring.renderOrder = 2;
    this.root.add(this.ring);
    this.camLook.set(d.x, 0.5, d.y);
    if (this.fps.low) this.setQuality(true);
    this.fps.n = this.fps.t = 0;
    this.fade.style.opacity = '0';
    P.at = { region: id, x: d.x, y: d.y };
    if (!P.visited.includes(id)) P.visited.push(id);
    A.save();
    UI.hud();
    if (def.onEnter) setTimeout(() => def.onEnter(A.api), 300);
    else if (id !== 'village' && def.lesson && !A.rs(id).lesson) {
      setTimeout(async () => {
        if (this.regionId !== id) return; // l'élève est déjà reparti
        await UI.say([{ who: 'pi', text: `Bienvenue ! Voici <b>${def.name}</b>. Avant de commencer, je t'explique l'essentiel.` }]);
        await A.playLesson(id);
      }, 400);
    }
    if (!this.prechauffe) { this.prechauffe = true; setTimeout(() => this.prechauffer(), 4000); }
  }

  /* Les autres régions arrivent pendant que l'élève joue, une par une ; si le wifi coupe, on attend et on reprend. */
  async prechauffer() {
    for (let tour = 0; tour < 20; tour++) {
      try {
        for (const g of [A.VILLAGE, ...Object.values(A.REG)]) { await charger(this.besoins(g)); if (manque.size) break; }
        if (!manque.size) { if (SO.garder) SO.garder(); return; }
      } catch (e) { /* on réessaie plus bas */ }
      await pause(navigator.onLine === false ? 30000 : 15000);
    }
  }

  setHeroLook() {
    if (!this.hero) return;
    const P = A.profile(), v = this.hero.g;
    this.hero = heros(P.hero, P.outfit || 0);
    this.hero.g.position.copy(v.position);
    this.hero.g.rotation.copy(v.rotation);
    this.root.remove(v);
    this.root.add(this.hero.g);
    A.clearPortraitCache('hero');
  }

  async interact(x, y) {
    const th = this.things[`${x},${y}`], n = th && this.npcs.find((q) => q.def === th.ref);
    if (th && th.kind === 'object' && !n && this.hero) { this.hero.jouer('agir'); this.geste = 0.9; }
    if (n) n.c.jouer('parler');
    try { return await super.interact(x, y); } finally { if (n) n.c.jouer('attente', 0.4); }
  }

  async afterGardien() { if (this.hero) { this.hero.jouer('danse'); this.geste = 6; } await super.afterGardien(); if (this.def.fin) await this.def.fin(this); }

  /* deux enfants se poursuivent autour de la place ; ils s'arrêtent si l'élève est devant eux */
  courir(k, dt) {
    const [a, b, c, d] = k.tour, w = c - a, h = d - b, L = 2 * (w + h), lieu = (s) => { s = ((s % L) + L) % L; return s < w ? [a + s, b] : s < w + h ? [c, b + s - w] : s < 2 * w + h ? [c - (s - w - h), d] : [a, d - (s - 2 * w - h)]; };
    const dev = lieu(k.s + 0.7), stop = Math.hypot(dev[0] - this.P.fx, dev[1] - this.P.fy) < 0.95;
    k.v += ((stop || UI.busy ? 0 : 2.5) - k.v) * Math.min(1, dt * 6); k.s += k.v * dt;
    const [x, z] = lieu(k.s), g = k.c.g; g.position.set(x, 0, z);
    const but = Math.atan2(dev[0] - x, dev[1] - z), e = but - g.rotation.y; g.rotation.y += Math.atan2(Math.sin(e), Math.cos(e)) * Math.min(1, dt * 9);
    k.c.jouer(k.v > 0.6 ? 'course' : 'attente'); k.c.vivre(dt, this.P.fx, this.P.fy, false);
  }

  bouffee(p, c, t, v, vie, o) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ROND, color: c, transparent: true, opacity: o, depthWrite: false }));
    s.position.copy(p); s.scale.setScalar(t);
    this.root.add(s);
    this.bouffees.push({ s, v, vie, t: 0, o, t0: t });
  }

  /* ------------------------------------------------ boucle */
  tick() {
    if (!this.hero || !this.P) { this.clock.getDelta(); return; }
    const vrai = this.clock.getDelta();
    if (A.sousEpreuve) return; // une épreuve cache le monde : la tablette se repose
    this.image(Math.min(vrai, 0.05), vrai);
  }

  image(dt, vrai = dt) {
    temps.value += dt;
    const t = temps.value, P = this.P, H = this.hero;
    if (!this.fps.checked && vrai < 0.4) { // plus long : l'onglet était caché, ça ne dit rien de l'appareil
      this.fps.n++; this.fps.t += vrai;
      if (this.fps.t > 3) { this.fps.checked = true; if (this.fps.n / this.fps.t < 32 && !this.fps.low) this.setQuality(true); }
    }
    if (UI.busy) { P.path = []; P.pending = null; }
    let clavier = false;
    if (!P.moving && !P.path.length && !UI.busy) {
      const K = this.keys, d = K.arrowup || K.z || K.w ? [0, -1] : K.arrowdown || K.s ? [0, 1] : K.arrowleft || K.q || K.a ? [-1, 0] : K.arrowright || K.d ? [1, 0] : null;
      if (d) { clavier = true; P.dir = Math.atan2(d[0], d[1]); const nx = P.x + d[0], ny = P.y + d[1]; if (this.walkable(nx, ny)) P.path = [{ x: nx, y: ny }]; }
    }
    if (!P.moving && P.path.length) { P.moving = P.path.shift(); P.dir = Math.atan2(P.moving.x - P.x, P.moving.y - P.y); if (clavier) P.clavier = t; }
    if (P.moving) {
      const loin = P.path.length > 1 || (P.v > 2.6 && (P.path.length || t - (P.clavier || -9) < 0.5)) || t - (P.clavier || -9) < 0.4;
      P.v += ((loin ? 3.7 : 2) - P.v) * Math.min(1, dt * 7);
      let reste = P.v * dt;
      while (reste > 0 && P.moving) {
        const dx = P.moving.x - P.fx, dy = P.moving.y - P.fy, d = Math.hypot(dx, dy);
        if (d > reste) { P.fx += (dx / d) * reste; P.fy += (dy / d) * reste; break; }
        reste -= d;
        P.fx = P.x = P.moving.x; P.fy = P.y = P.moving.y; P.moving = null;
        A.profile().at = { region: this.regionId, x: P.x, y: P.y };
        const th = this.things[`${P.x},${P.y}`];
        if (th && th.kind === 'exit') { P.path = []; this.ring.visible = false; this.useExit(th.ref); }
        else if (P.path.length) { P.moving = P.path.shift(); P.dir = Math.atan2(P.moving.x - P.x, P.moving.y - P.y); }
        else { this.ring.visible = false; if (P.pending) { const a = P.pending; P.pending = null; this.face(a.x, a.y); this.interact(a.x, a.y); } }
      }
      this.pas = (this.pas || 0) + dt * P.v;
      if (P.v > 3 && this.pas > 1) { this.pas = 0; this.bouffee(V3(P.fx, 0.07, P.fy), '#e8d6ac', 0.16, V3(0, 0.25, 0), 0.6, 0.5); }
    } else if (!P.path.length) P.v += (0 - P.v) * Math.min(1, dt * 14);
    H.g.position.set(P.fx, 0, P.fy);
    let da = P.dir - H.g.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da));
    H.g.rotation.y += da * Math.min(1, dt * 10);
    this.geste = Math.max(0, (this.geste || 0) - dt);
    if (P.v > 0.5) this.geste = 0;
    if (!this.geste) H.jouer(P.v > 2.7 ? 'course' : P.v > 0.5 ? 'marche' : 'attente');
    H.act.marche.timeScale = 1.45; H.act.course.timeScale = 1.2;
    H.mix.update(dt);
    P.vent += (Math.min(1, P.v / 3.7) - P.vent) * Math.min(1, dt * 5);
    H.capes.forEach((c, i) => { const a = P.vent * [0.28, 0.34, 0.22][i] + Math.sin(t * (2 + P.vent * 7) - i * 1.1) * (0.025 + 0.07 * P.vent) * (1 + i * 0.4); c.o.quaternion.copy(c.q).multiply(QT.setFromEuler(EU.set(a, 0, Math.sin(t * 1.7 - i) * 0.025))); });
    this.npcs.forEach((n) => n.c.vivre(dt, P.fx, P.fy, !UI.busy));
    this.jouent.forEach((k) => this.courir(k, dt));
    const O = this.owl.g, cible = V3(P.fx + Math.cos(H.g.rotation.y) * 0.75 - Math.sin(H.g.rotation.y) * 0.25, 1.36 + Math.sin(t * 2.4) * 0.07, P.fy - Math.sin(H.g.rotation.y) * 0.75 - Math.cos(H.g.rotation.y) * 0.25);
    O.position.lerp(cible, Math.min(1, dt * 3));
    let dp = H.g.rotation.y * 0.8 + 0.25 - O.rotation.y; O.rotation.y += Math.atan2(Math.sin(dp), Math.cos(dp)) * Math.min(1, dt * 5);
    this.owl.ailes.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * (Math.sin(t * (9 + P.v * 2)) * 0.65 + 0.12); });
    for (let i = this.bouffees.length - 1; i >= 0; i--) {
      const b = this.bouffees[i], k = (b.t += dt) / b.vie;
      if (k > 1) { this.root.remove(b.s); b.s.material.dispose(); this.bouffees.splice(i, 1); continue; }
      b.s.position.addScaledVector(b.v, dt); b.s.scale.setScalar(b.t0 * (1 + k * 2.2)); b.s.material.opacity = b.o * (1 - k);
    }
    this.fum = (this.fum || 0) + dt;
    if (this.fum > 0.6) { this.fum = 0; this.fumees.forEach((f) => { if (Math.abs(f.x - P.fx) < 12) this.bouffee(f, '#ffffff', 0.2, V3(0.16, 0.42, 0), 3, 0.45); }); }
    const pp = this.pollen.geometry.attributes.position, W = VOL[this.vol] || VOL.pollen, q = this.grain;
    for (let i = 0; i < pp.count; i++) {
      q.fromBufferAttribute(pp, i); W.bouge(q, i, t, dt);
      if (q.x < P.fx - 13) q.x += 26; else if (q.x > P.fx + 13) q.x -= 26;
      if (q.z < P.fy - 13) q.z += 20; else if (q.z > P.fy + 7) q.z -= 20;
      if (q.y < 0) q.y += W.haut; else if (q.y > W.haut) q.y -= W.haut;
      pp.setXYZ(i, q.x, q.y, q.z);
    }
    pp.needsUpdate = true;
    (this.markers || []).forEach((m, i) => { m.position.y = m.userData.base + Math.sin(t * 3 + i) * 0.08; });
    if (this.ring.visible) this.ring.scale.setScalar(1 + Math.sin(t * 6) * 0.1);
    this.camLook.lerp(V3(P.fx, 0.5, P.fy), 1 - Math.exp(-dt * 5));
    this.camera.position.copy(this.camLook).add(this.camOff);
    this.camera.lookAt(this.camLook.x, 0.6, this.camLook.z - 0.4);
    this.sun.position.set(this.camLook.x + this.astre.x, this.astre.y, this.camLook.z + this.astre.z);
    this.sun.target.position.set(this.camLook.x, 0, this.camLook.z - 1);
    this.renderer.render(this.scene, this.camera);
  }
}
const QT = new THREE.Quaternion(), EU = new THREE.Euler();
A.World3D = Monde;

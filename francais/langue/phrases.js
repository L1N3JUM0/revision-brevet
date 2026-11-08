// Moteur de phrases (sans DOM) : rend un gabarit de passage pour un « acteur » (le sujet principal)
// et un système de temps. Sert aux réécritures, dictées, chasses aux fautes et exercices d'accords.
//
// Balises d'un gabarit (le reste est du texte écrit tel quel) :
//   {S}            sujet : groupe nominal de l'acteur (ou pronom s'il n'en a pas)
//   {P}            pronom sujet de l'acteur (il, elles, je…)
//   {V:inf}        verbe de premier plan accordé avec l'acteur ; {V2:…} arrière-plan ; {V3:…} antériorité
//                  « se » ou « s' » devant l'infinitif : verbe pronominal ({V:s'asseoir})
//                  options après « | » : neg=pas|plus|jamais|rien, s=3s|3p|3sf|3pf (autre sujet), aux=avoir
//   {A:mot}        adjectif accordé avec l'acteur (formes dans ADJECTIFS)
//   {D:nom}        déterminant possessif de l'acteur + nom (NOMS)
//   {D:nom|dist}   … « dist » : avec un possesseur pluriel, « leurs cœurs » est aussi accepté
//   {R}            pronom réfléchi de l'acteur devant un infinitif (sans jamais se décourager)
//   {T}            pronom tonique (lui, elles…) ; {O} pronom complément d'objet direct (le, la, les…)
//   {I}            pronom complément d'objet indirect (lui, leur…)
//   {inf:verbe}    infinitif écrit tel quel (repéré pour les confusions -er / -é)
import { formeSimple, participePasse, accorderParticipe, auxiliaire, TEMPS } from './conjugaison.js';
import { ADJECTIFS, NOMS } from './lexique.js';

export const SYSTEMES = {
  present: { nom: 'présent', plans: { 1: 'present', 2: 'present', 3: 'passe-compose' } },
  passe: { nom: 'passé simple et imparfait', plans: { 1: 'passe-simple', 2: 'imparfait', 3: 'plus-que-parfait' } },
  pc: { nom: 'passé composé et imparfait', plans: { 1: 'passe-compose', 2: 'imparfait', 3: 'plus-que-parfait' } },
  futur: { nom: 'futur', plans: { 1: 'futur', 2: 'futur', 3: 'futur-anterieur' } }
};

const PRONOMS_SUJET = [['je'], ['tu'], ['il', 'elle'], ['nous'], ['vous'], ['ils', 'elles']];
const REFLECHIS = ['me', 'te', 'se', 'nous', 'vous', 'se'];
const TONIQUES = [['moi'], ['toi'], ['lui', 'elle'], ['nous'], ['vous'], ['eux', 'elles']];
const COD = [['me'], ['te'], ['le', 'la'], ['nous'], ['vous'], ['les']];
const COI = ['me', 'te', 'lui', 'nous', 'vous', 'leur'];
const POSS = {
  m: ['mon', 'ton', 'son', 'notre', 'votre', 'leur'],
  f: ['ma', 'ta', 'sa', 'notre', 'votre', 'leur'],
  p: ['mes', 'tes', 'ses', 'nos', 'vos', 'leurs']
};

// Mots qui s'élident devant une voyelle (ou un h muet)
const ELISIONS = { je: 'j\'', me: 'm\'', te: 't\'', se: 's\'', ne: 'n\'', le: 'l\'', la: 'l\'', que: 'qu\'', lorsque: 'lorsqu\'', puisque: 'puisqu\'', jusque: 'jusqu\'', de: 'd\'' };
const VOYELLE = /^[aâàäeéèêëiîïoôöuûùüyœæ]/i;
const H_MUET = /^h(?:abit|ésit|eure|istoire|iver|onneur|orizon|ôtel|umain|umeur|erbe|éro[iï])/i;
const commenceVoyelle = m => VOYELLE.test(m) || H_MUET.test(m);
const PONCT = /^[,.;:!?…]$/;

// ---------- Lecture d'un gabarit ----------

const cache = new Map();
export function lire(texte) {
  if (cache.has(texte)) return cache.get(texte);
  const jetons = [];
  const re = /\{([^}]+)\}/g;
  let dernier = 0, m;
  const litteral = s => {
    for (const w of s.match(/[^\s,.;:!?…]+|[,.;:!?…]/g) || []) jetons.push(PONCT.test(w) ? { k: 'ponct', t: w } : { k: 'lit', t: w });
  };
  while ((m = re.exec(texte))) {
    litteral(texte.slice(dernier, m.index));
    dernier = re.lastIndex;
    const [tete, ...opts] = m[1].split('|');
    const [type, valeur] = tete.split(':');
    const o = Object.fromEntries(opts.map(x => x.split('=')));
    if (['S', 'P', 'T', 'O', 'I', 'R'].includes(type)) jetons.push({ k: type });
    else if (type === 'V' || type === 'V2' || type === 'V3') {
      let inf = valeur.trim(), pron = false;
      if (/^se /.test(inf)) { pron = true; inf = inf.slice(3); }
      else if (/^s'/.test(inf)) { pron = true; inf = inf.slice(2); }
      jetons.push({ k: 'V', inf, pron, plan: type === 'V' ? 1 : Number(type[1]), neg: o.neg || null, autre: o.s || null, aux: o.aux || null });
    } else if (type === 'A') {
      if (!ADJECTIFS[valeur]) throw new Error(`adjectif absent du lexique : ${valeur}`);
      jetons.push({ k: 'A', mot: valeur });
    } else if (type === 'D') {
      if (!NOMS[valeur]) throw new Error(`nom absent du lexique : ${valeur}`);
      jetons.push({ k: 'D', nom: valeur, dist: 'dist' in o });
    } else if (type === 'inf') jetons.push({ k: 'inf', t: valeur });
    else throw new Error(`balise inconnue : ${m[0]}`);
  }
  litteral(texte.slice(dernier));
  cache.set(texte, jetons);
  return jetons;
}

// ---------- Acteur ----------
// { p: 0-5, genre: 'm'|'f', gn?: 'les jeunes filles' }

export const nombreDe = p => (p >= 3 ? 'p' : 's');
export function pronomSujet(a) {
  const l = PRONOMS_SUJET[a.p];
  return l.length > 1 && a.genre === 'f' ? l[1] : l[0];
}
// Description de l'acteur pour les explications : « elles » (3e personne du pluriel, féminin)
export function descriptionActeur(a) {
  const pers = ['1re personne du singulier', '2e personne du singulier', '3e personne du singulier', '1re personne du pluriel', '2e personne du pluriel', '3e personne du pluriel'][a.p];
  return `${pers}, ${a.genre === 'f' ? 'féminin' : 'masculin'}`;
}

function autreSujet(code) {
  // « 3s », « 3p », « 3sf », « 3pf »
  return { p: code[1] === 'p' ? 5 : 2, genre: code[2] === 'f' ? 'f' : 'm' };
}

function adjectif(mot, genre, nombre) {
  const f = ADJECTIFS[mot];
  return f[(genre === 'f' ? 1 : 0) + (nombre === 'p' ? 2 : 0)];
}

// ---------- Rendu ----------

/**
 * Rend un gabarit. Renvoie { segments, texte } ; chaque segment = { t, k, ti (rang du jeton), ... }.
 * options.distributif : avec un possesseur pluriel, met les noms « distributifs » au pluriel (leurs cœurs).
 */
export function rendre(gabarit, acteur, systeme = 'present', { distributif = false } = {}) {
  const jetons = lire(gabarit);
  const plans = SYSTEMES[systeme].plans;
  const nombre = nombreDe(acteur.p);
  const segs = [];
  const push = (t, k, ti, extra = {}) => segs.push({ t, k, ti, ...extra });

  jetons.forEach((j, ti) => {
    switch (j.k) {
      case 'lit': push(j.t, 'lit', ti); break;
      case 'ponct': push(j.t, 'ponct', ti); break;
      case 'inf': push(j.t, 'inf', ti); break;
      case 'S':
        if (acteur.gn) {
          const mots = acteur.gn.split(' ');
          mots.forEach((w, k) => push(w, 'S', ti, { dernier: k === mots.length - 1 }));
        } else push(pronomSujet(acteur), 'P', ti);
        break;
      case 'P': push(pronomSujet(acteur), 'P', ti); break;
      case 'T': { const l = TONIQUES[acteur.p]; push(l.length > 1 && acteur.genre === 'f' ? l[1] : l[0], 'T', ti); break; }
      case 'O': { const l = COD[acteur.p]; push(l.length > 1 && acteur.genre === 'f' ? l[1] : l[0], 'O', ti); break; }
      case 'I': push(COI[acteur.p], 'I', ti); break;
      case 'R': push(REFLECHIS[acteur.p], 'R', ti, { sujet: { p: acteur.p, genre: acteur.genre } }); break;
      case 'A': push(adjectif(j.mot, acteur.genre, nombre), 'A', ti, { mot: j.mot }); break;
      case 'D': {
        const n = NOMS[j.nom];
        const pluriel = n.g === 'p' || (distributif && j.dist && acteur.p >= 3);
        const nom = pluriel && n.g !== 'p' ? n.pl : j.nom;
        const g = pluriel ? 'p' : (n.g === 'f' && commenceVoyelle(nom) ? 'm' : n.g);
        push(POSS[g][acteur.p], 'D', ti, { nom: j.nom });
        push(nom, 'N', ti);
        break;
      }
      case 'V': {
        const suj = j.autre ? autreSujet(j.autre) : { p: acteur.p, genre: acteur.genre };
        const temps = plans[j.plan];
        const t = TEMPS[temps];
        const commun = { inf: j.inf, temps, sujet: suj, autre: !!j.autre, pron: j.pron };
        if (j.neg) push('ne', 'ne', ti);
        if (j.pron) push(REFLECHIS[suj.p], 'R', ti, commun);
        if (t.simple) {
          push(formeSimple(j.inf, temps, suj.p), 'V', ti, commun);
          if (j.neg) push(j.neg, 'neg', ti);
        } else {
          const aux = j.aux || auxiliaire(j.inf, { pronominal: j.pron });
          push(formeSimple(aux, t.aux, suj.p), 'aux', ti, { ...commun, aux });
          if (j.neg) push(j.neg, 'neg', ti);
          const pp = participePasse(j.inf);
          const accorde = aux === 'être';
          push(accorde ? accorderParticipe(pp, suj.genre, nombreDe(suj.p)) : pp, 'pp', ti, { ...commun, aux, pp, accorde });
        }
        break;
      }
      default: throw new Error(`jeton inconnu ${j.k}`);
    }
  });

  // Élisions : « je » + « assis » → « j'assis » ; « si » + « il » → « s'il »
  for (let i = 0; i < segs.length - 1; i++) {
    const s = segs[i], suivant = segs[i + 1];
    if (suivant.k === 'ponct') continue;
    const bas = s.t.toLowerCase();
    if (bas === 'si' && /^ils?$/i.test(suivant.t)) { s.t = s.t[0] + '\''; s.colle = true; continue; }
    if (ELISIONS[bas] && commenceVoyelle(suivant.t)) {
      s.t = (s.t[0] === s.t[0].toUpperCase() ? ELISIONS[bas][0].toUpperCase() + ELISIONS[bas].slice(1) : ELISIONS[bas]);
      s.colle = true;
    }
    if (/'$/.test(s.t)) s.colle = true;
  }

  // Majuscules en début de phrase
  let debut = true;
  for (const s of segs) {
    if (s.k === 'ponct') { if (/[.!?…]/.test(s.t)) debut = true; continue; }
    if (debut) { s.t = s.t[0].toUpperCase() + s.t.slice(1); debut = false; }
  }

  return { segments: segs, texte: assembler(segs) };
}

// Texte final : espaces, apostrophes collées, espace fine avant ; : ! ?
export function assembler(segs) {
  let txt = '';
  segs.forEach((s, i) => {
    const prec = segs[i - 1];
    if (i > 0) {
      if (s.k === 'ponct') txt += /[;:!?]/.test(s.t) ? ' ' : '';
      else if (!prec.colle) txt += ' ';
    }
    txt += s.t;
  });
  return txt;
}

/**
 * Mots affichables (boutons de la chasse aux fautes, dictée) : un segment élidé est collé au suivant,
 * la ponctuation est rattachée au mot qui précède.
 * Renvoie [{ t, ponct, segs: [indices] }]
 */
export function motsAffichables(segs) {
  const mots = [];
  let enCours = null;
  segs.forEach((s, i) => {
    if (s.k === 'ponct') {
      if (mots.length) mots[mots.length - 1].ponct += (/[;:!?]/.test(s.t) ? ' ' : '') + s.t;
      return;
    }
    if (enCours) { enCours.t += s.t; enCours.segs.push(i); }
    else { enCours = { t: s.t, ponct: '', segs: [i] }; }
    if (!s.colle) { mots.push(enCours); enCours = null; }
  });
  if (enCours) mots.push(enCours);
  return mots;
}

// Le passage contient-il des accords qui dépendent du genre de l'acteur ?
export function dependDuGenre(gabarit, acteur, systeme) {
  const a = rendre(gabarit, { ...acteur, genre: 'm' }, systeme).texte;
  const b = rendre(gabarit, { ...acteur, genre: 'f' }, systeme).texte;
  return a !== b;
}

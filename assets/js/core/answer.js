// Saisie et vérification des réponses, formatage des nombres à la française.
import { comparerTextes, texteSurligne, listeErreurs } from './texte.js';

const MOINS = '−'; // signe moins typographique « − »
const ESPACE_FINE = ' ';

// ---------- Formatage ----------

// Nombre à la française : virgule décimale, signe « − », espaces des milliers
export function fmt(x) {
  if (typeof x !== 'number' || !Number.isFinite(x)) return String(x);
  const propre = Number(x.toFixed(10)); // évite 0,30000000000000004
  const neg = propre < 0;
  const [ent, dec] = Math.abs(propre).toString().split('.');
  const entier = ent.length > 4 ? ent.replace(/\B(?=(\d{3})+(?!\d))/g, ESPACE_FINE) : ent;
  return (neg ? MOINS : '') + entier + (dec ? ',' + dec : '');
}

// Relatif dans un calcul : parenthèses autour des négatifs, ex. (−3)
export function fmtRel(x) {
  return x < 0 ? `(${fmt(x)})` : fmt(x);
}

export function fmtFraction(n, d) {
  if (d < 0) { n = -n; d = -d; }
  return d === 1 ? fmt(n) : `${fmt(n)}/${fmt(d)}`;
}

// Fraction empilée en HTML (numérateur et dénominateur : nombres ou texte, ex. « AM »).
// Le « / » caché garde un texte lisible (copie, lecteur d'écran, tests).
export function fracHtml(n, d) {
  const f = x => (typeof x === 'number' ? fmt(x) : x);
  return `<span class="frac"><span class="num">${f(n)}</span><span class="sep">/</span><span class="den">${f(d)}</span></span>`;
}

// Durée en secondes -> « 1 h 45 min », « 2 min 30 s »
export function fmtDuree(secondes) {
  let s = Math.round(secondes);
  const neg = s < 0;
  s = Math.abs(s);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const morceaux = [];
  if (h) morceaux.push(`${h} h`);
  if (m) morceaux.push(`${m} min`);
  if (r || morceaux.length === 0) morceaux.push(`${r} s`);
  return (neg ? MOINS : '') + morceaux.join(' ');
}

// ---------- Outils ----------

export function pgcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

// Nettoie une saisie : espaces, virgule, signe moins typographique
export function normaliser(saisie) {
  return String(saisie ?? '')
    .trim()
    .replace(/[−–—]/g, '-')      // −, –, — -> -
    .replace(/[\s   ]/g, '')     // tous les espaces
    .replace(/,/g, '.')
    .replace(/÷/g, '/');
}

function retirerUnite(s, unite) {
  if (!unite) return s;
  const u = normaliser(unite).toLowerCase();
  return s.toLowerCase().endsWith(u) ? s.slice(0, s.length - u.length) : s;
}

const RE_NOMBRE = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;
const RE_FRACTION = /^\(?([+-]?\d+)\)?\/\(?([+-]?\d+)\)?$/;

// Renvoie un nombre, ou null si la saisie n'est pas un nombre
export function lireNombre(saisie, unite) {
  const s = retirerUnite(normaliser(saisie), unite);
  if (RE_NOMBRE.test(s)) return Number(s);
  const f = lireFraction(s);
  if (f && f.d !== 0) return f.n / f.d;
  return null;
}

// Renvoie { n, d } ou null. Un entier est accepté (d = 1).
export function lireFraction(saisie) {
  const s = normaliser(saisie);
  const m = s.match(RE_FRACTION);
  if (m) {
    const n = Number(m[1]);
    const d = Number(m[2]);
    if (d === 0) return null;
    return { n, d };
  }
  if (/^[+-]?\d+$/.test(s)) return { n: Number(s), d: 1 };
  return null;
}

// Durée -> secondes. Accepte 1h45, 1 h 45 min, 105 min, 1,75 h, 1:45, 90 s.
// Un nombre seul est lu dans l'unité par défaut ('h', 'min' ou 's').
export function lireDuree(saisie, uniteParDefaut = 'min') {
  let s = normaliser(saisie).toLowerCase()
    .replace(/heures?/g, 'h')
    .replace(/minutes?|mn/g, 'min')
    .replace(/secondes?|sec/g, 's');
  if (!s) return null;
  const facteurs = { h: 3600, min: 60, s: 1 };

  if (RE_NOMBRE.test(s)) return Number(s) * facteurs[uniteParDefaut];

  let m = s.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
  if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3] || 0);

  m = s.match(/^(\d+)h(\d{1,2})$/); // 1h45
  if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60;

  m = s.match(/^(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)min)?(?:(\d+(?:\.\d+)?)s)?$/);
  if (m && (m[1] || m[2] || m[3])) {
    return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
  }
  return null;
}

// Point : (3 ; −2), 3;-2, A(3;-2). La virgule sert de séparateur seulement
// pour deux entiers, sinon c'est une virgule décimale.
export function lirePoint(saisie) {
  let s = String(saisie ?? '').trim().replace(/^[A-Za-z]\s*(?=\()/, '');
  s = s.replace(/^\(/, '').replace(/\)$/, '');
  let morceaux;
  if (s.includes(';')) morceaux = s.split(';');
  else if (/^\s*[+\-−]?\d+\s*,\s*[+\-−]?\d+\s*$/.test(s)) morceaux = s.split(',');
  else return null;
  if (morceaux.length !== 2) return null;
  const x = lireNombre(morceaux[0]);
  const y = lireNombre(morceaux[1]);
  return x === null || y === null ? null : { x, y };
}

export function normaliserTexte(s) {
  return String(s ?? '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[.!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------- Vérification ----------

const AIDE_SAISIE = {
  nombre: 'Écris un nombre, par exemple −12 ou 3,5.',
  fraction: 'Écris une fraction, par exemple 3/4 ou −5/2.',
  duree: 'Écris une durée, par exemple 1 h 45 min ou 105 min.',
  point: 'Écris des coordonnées, par exemple (3 ; −2).',
  qcm: 'Choisis une réponse.',
  'texte-court': 'Écris ta réponse.',
  'texte-long': 'Écris ton texte.',
  fautes: 'Touche au moins un mot.',
  ordre: 'Touche tous les éléments, dans l\'ordre.'
};

const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Texte court « strict » (orthographe) : les accents comptent, pas les majuscules ni le point final
export function normaliserStrict(s) {
  return String(s ?? '').trim().toLowerCase().replace(/[’']/g, '\'').replace(/\s+/g, ' ').replace(/[.!?;:]+$/g, '').trim();
}

// Lit la saisie selon le type d'exercice. Renvoie la valeur ou null.
export function lire(exo, saisie) {
  switch (exo.type) {
    case 'nombre': return lireNombre(saisie, exo.unite);
    case 'fraction': {
      const f = lireFraction(saisie);
      if (f) return f;
      const x = lireNombre(saisie); // 0,75 accepté pour 3/4
      return x === null ? null : { decimal: x };
    }
    case 'duree': return lireDuree(saisie, exo.uniteDuree || 'min');
    case 'point': return lirePoint(saisie);
    case 'qcm':
    case 'texte-court': {
      const t = String(saisie ?? '').trim();
      return t ? t : null;
    }
    case 'texte-long': {
      const t = String(saisie ?? '').trim();
      return t ? t : null;
    }
    case 'fautes': return lireFautes(exo, saisie);
    case 'ordre': return lireOrdre(exo, saisie);
    default: return null;
  }
}

// Chasse aux fautes : « 3,7 » (indices des mots touchés). Renvoie un tableau trié, ou null si rien n'est touché.
export function lireFautes(exo, saisie) {
  const s = String(saisie ?? '').trim();
  if (!/^\d+(\s*,\s*\d+)*$/.test(s)) return null;
  const indices = [...new Set(s.split(',').map(Number))].sort((x, y) => x - y);
  return indices.every(i => i < exo.mots.length) ? indices : null;
}

// Ordre : « 2,0,3,1 » (indices des éléments dans l'ordre choisi) ou « A → B → C » (libellés).
// Renvoie un tableau d'indices complet (une permutation), sinon null.
export function lireOrdre(exo, saisie) {
  const s = String(saisie ?? '').trim();
  const n = exo.items.length;
  let indices;
  if (/^\d+(\s*,\s*\d+)*$/.test(s)) indices = s.split(',').map(Number);
  else if (s.includes('→')) indices = s.split('→').map(x => exo.items.indexOf(x.trim()));
  else return null;
  const ok = indices.length === n && new Set(indices).size === n && indices.every(i => i >= 0 && i < n);
  return ok ? indices : null;
}

function egalite(exo, valeur) {
  const tol = (exo.tolerance || 0) + 1e-9;
  const r = exo.reponse;
  switch (exo.type) {
    case 'nombre': return Math.abs(valeur - r) <= tol;
    case 'fraction': {
      if ('decimal' in valeur) return Math.abs(valeur.decimal - r.n / r.d) <= 1e-9;
      return valeur.n * r.d === r.n * valeur.d;
    }
    case 'duree': return Math.abs(valeur - r) <= Math.max(0.5, exo.tolerance || 0);
    case 'point': return Math.abs(valeur.x - r.x) <= tol && Math.abs(valeur.y - r.y) <= tol;
    case 'qcm': return valeur === String(r);
    case 'texte-court': {
      const attendues = Array.isArray(r) ? r : [r];
      const norme = exo.strict ? normaliserStrict : normaliserTexte;
      return attendues.some(a => norme(a) === norme(valeur));
    }
    case 'texte-long': return meilleureComparaison(exo, valeur).erreurs === 0;
    case 'fautes': return valeur.length === r.length && valeur.every((v, k) => v === r[k]);
    case 'ordre': return valeur.every((v, k) => v === r[k]);
    default: return false;
  }
}

/**
 * Vérifie une saisie.
 * Renvoie { valide, correct, presque, message, erreur }
 *  - valide : la saisie a pu être lue (sinon on redemande, sans pénalité)
 *  - presque : juste mais pas sous la forme demandée (fraction non simplifiée)
 *  - erreur : message d'erreur probable fourni par le générateur
 */
// Texte long : comparaison avec la réponse et ses variantes acceptées (leur cœur / leurs cœurs)
function meilleureComparaison(exo, valeur) {
  const textes = [exo.reponse, ...(exo.variantes || [])];
  let meilleur = null;
  for (const t of textes) {
    const c = comparerTextes(t, valeur);
    if (!meilleur || c.erreurs < meilleur.c.erreurs) meilleur = { t, c };
  }
  return { ...meilleur.c, texte: meilleur.t, comparaison: meilleur.c };
}

function verifierTexteLong(exo, valeur) {
  const m = meilleureComparaison(exo, valeur);
  if (m.erreurs === 0) return { valide: true, correct: true, presque: false, valeur, erreurs: 0 };
  const items = listeErreurs(m.comparaison, escHtml);
  const erreur = `<strong>${m.erreurs} erreur${m.erreurs > 1 ? 's' : ''}</strong> : ${items.join(' · ')}`
    + `<div class="texte-corrige">${texteSurligne(m.texte, m.comparaison, escHtml)}</div>`;
  return { valide: true, correct: false, presque: m.erreurs === 1, valeur, erreur, erreurs: m.erreurs };
}

function verifierFautes(exo, valeur) {
  const r = exo.reponse;
  const trouvees = valeur.filter(i => r.includes(i));
  const fausses = valeur.filter(i => !r.includes(i));
  const manquees = r.filter(i => !valeur.includes(i));
  if (!fausses.length && !manquees.length) return { valide: true, correct: true, presque: false, valeur };
  const morceaux = [`Tu as trouvé <strong>${trouvees.length} faute${trouvees.length > 1 ? 's' : ''} sur ${r.length}</strong>.`];
  if (manquees.length) morceaux.push(`Oubliée${manquees.length > 1 ? 's' : ''} : ${manquees.map(i => `« ${escHtml(exo.mots[i])} »`).join(', ')}.`);
  if (fausses.length) morceaux.push(`${fausses.length > 1 ? 'Ces mots étaient justes' : 'Ce mot était juste'} : ${fausses.map(i => `« ${escHtml(exo.mots[i])} »`).join(', ')}.`);
  return { valide: true, correct: false, presque: !fausses.length && manquees.length === 1 && r.length > 1, valeur, erreur: morceaux.join(' ') };
}

export function verifier(exo, saisie) {
  const valeur = lire(exo, saisie);
  if (valeur === null) {
    return { valide: false, correct: false, message: AIDE_SAISIE[exo.type] || 'Réponse illisible.' };
  }
  if (exo.type === 'texte-long') return verifierTexteLong(exo, valeur);
  if (exo.type === 'fautes') return verifierFautes(exo, valeur);
  let correct = egalite(exo, valeur);

  if (correct && exo.type === 'fraction' && exo.simplifiee) {
    // Un nombre décimal n'est accepté que si la réponse est un entier (2 ou 2,0)
    if ('decimal' in valeur && exo.reponse.d !== 1) {
      return {
        valide: true, correct: false, presque: true, valeur,
        erreur: 'C\'est la bonne valeur, mais on attend une <strong>fraction</strong>, par exemple 3/4.'
      };
    }
    if (!('decimal' in valeur) && pgcd(valeur.n, valeur.d) !== 1) {
      return {
        valide: true, correct: false, presque: true, valeur,
        erreur: 'Ta fraction est égale à la bonne réponse, mais elle n\'est pas <strong>simplifiée</strong> : on peut encore diviser le numérateur et le dénominateur par un même nombre.'
      };
    }
  }

  let erreur = null;
  if (!correct && Array.isArray(exo.erreurs)) {
    for (const e of exo.erreurs) {
      try {
        if (e.test(valeur)) { erreur = e.message; break; }
      } catch { /* test d'erreur mal formé : ignoré */ }
    }
  }
  return { valide: true, correct, presque: false, valeur, erreur };
}

// Réponse attendue sous forme lisible (correction, tests)
export function formaterReponse(exo) {
  const r = exo.reponse;
  switch (exo.type) {
    case 'nombre': return fmt(r);
    case 'fraction': return fmtFraction(r.n, r.d);
    case 'duree': return fmtDuree(r);
    case 'point': return `(${fmt(r.x)} ; ${fmt(r.y)})`;
    case 'texte-court': return Array.isArray(r) ? r[0] : String(r);
    case 'ordre': return r.map(i => exo.items[i]).join(' → ');
    case 'texte-long': return r;
    case 'fautes': return r.map(i => `${exo.mots[i]} → ${exo.corrections[i]}`).join(' ; ');
    default: return String(r);
  }
}

// Saisie qui donne la bonne réponse (tests, et réaffichage)
export function saisieCorrecte(exo) {
  if (exo.type === 'fautes') return exo.reponse.join(',');
  if (exo.type === 'ordre') return exo.reponse.join(',');
  return formaterReponse(exo);
}

// Saisie de l'élève sous forme lisible (correction du contrôle blanc)
export function formaterSaisie(exo, saisie) {
  if (exo.type === 'ordre') {
    const indices = lireOrdre(exo, saisie);
    return indices ? indices.map(i => exo.items[i]).join(' → ') : saisie;
  }
  if (exo.type === 'fautes') {
    const indices = lireFautes(exo, saisie);
    return indices ? indices.map(i => exo.mots[i]).join(', ') : saisie;
  }
  return saisie;
}

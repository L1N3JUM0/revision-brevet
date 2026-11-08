// Conjugaison française (sans DOM) : présent, imparfait, passé simple, futur, conditionnel,
// subjonctif présent, passé composé, plus-que-parfait, futur antérieur.
// Les verbes irréguliers sont décrits par leurs formes réelles (tables), les verbes réguliers
// par des modèles. Les formes sont contrôlées par une table de référence (tests/francais.js).
//
// conjuguer(infinitif, temps, personne, { genre, nombre }) → forme sans pronom (« sommes parties »)
// personne : 0 je, 1 tu, 2 il/elle, 3 nous, 4 vous, 5 ils/elles

export const PERSONNES = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];

export const TEMPS = {
  'present': { nom: 'présent', mode: 'indicatif', simple: true },
  'imparfait': { nom: 'imparfait', mode: 'indicatif', simple: true },
  'passe-simple': { nom: 'passé simple', mode: 'indicatif', simple: true },
  'futur': { nom: 'futur simple', mode: 'indicatif', simple: true },
  'conditionnel': { nom: 'conditionnel présent', mode: 'conditionnel', simple: true },
  'subjonctif': { nom: 'subjonctif présent', mode: 'subjonctif', simple: true },
  'passe-compose': { nom: 'passé composé', mode: 'indicatif', aux: 'present' },
  'plus-que-parfait': { nom: 'plus-que-parfait', mode: 'indicatif', aux: 'imparfait' },
  'futur-anterieur': { nom: 'futur antérieur', mode: 'indicatif', aux: 'futur' }
};

const T = {
  pres: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
  imp: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
  fut: ['ai', 'as', 'a', 'ons', 'ez', 'ont'],
  subj: ['e', 'es', 'e', 'ions', 'iez', 'ent'],
  ps: {
    a: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
    i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
    u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'],
    in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent']
  }
};

const mots = s => s.split(' ');

// ---------- Verbes irréguliers : formes réelles ----------
// pres : 6 formes ; imp : radical de l'imparfait ; ps : [type, radical] ; fut : radical du futur ;
// subj : 6 formes (sinon dérivé : radical de « ils » au présent + e, es, e, ent ; imparfait pour nous, vous) ; pp.
const IRR = {
  'être': { pres: mots('suis es est sommes êtes sont'), imp: 'ét', ps: ['u', 'f'], fut: 'ser', subj: mots('sois sois soit soyons soyez soient'), pp: 'été' },
  'avoir': { pres: mots('ai as a avons avez ont'), imp: 'av', ps: ['u', 'e'], fut: 'aur', subj: mots('aie aies ait ayons ayez aient'), pp: 'eu' },
  'aller': { pres: mots('vais vas va allons allez vont'), imp: 'all', ps: ['a', 'all'], fut: 'ir', subj: mots('aille ailles aille allions alliez aillent'), pp: 'allé', aux: 'être' },
  'faire': { pres: mots('fais fais fait faisons faites font'), imp: 'fais', ps: ['i', 'f'], fut: 'fer', subj: mots('fasse fasses fasse fassions fassiez fassent'), pp: 'fait' },
  'dire': { pres: mots('dis dis dit disons dites disent'), imp: 'dis', ps: ['i', 'd'], fut: 'dir', pp: 'dit' },
  'venir': { pres: mots('viens viens vient venons venez viennent'), imp: 'ven', ps: ['in', 'v'], fut: 'viendr', pp: 'venu', aux: 'être' },
  'tenir': { pres: mots('tiens tiens tient tenons tenez tiennent'), imp: 'ten', ps: ['in', 't'], fut: 'tiendr', pp: 'tenu' },
  'prendre': { pres: mots('prends prends prend prenons prenez prennent'), imp: 'pren', ps: ['i', 'pr'], fut: 'prendr', pp: 'pris' },
  'mettre': { pres: mots('mets mets met mettons mettez mettent'), imp: 'mett', ps: ['i', 'm'], fut: 'mettr', pp: 'mis' },
  'battre': { pres: mots('bats bats bat battons battez battent'), imp: 'batt', ps: ['i', 'batt'], fut: 'battr', pp: 'battu' },
  'voir': { pres: mots('vois vois voit voyons voyez voient'), imp: 'voy', ps: ['i', 'v'], fut: 'verr', pp: 'vu' },
  'pouvoir': { pres: mots('peux peux peut pouvons pouvez peuvent'), imp: 'pouv', ps: ['u', 'p'], fut: 'pourr', subj: mots('puisse puisses puisse puissions puissiez puissent'), pp: 'pu' },
  'vouloir': { pres: mots('veux veux veut voulons voulez veulent'), imp: 'voul', ps: ['u', 'voul'], fut: 'voudr', subj: mots('veuille veuilles veuille voulions vouliez veuillent'), pp: 'voulu' },
  'devoir': { pres: mots('dois dois doit devons devez doivent'), imp: 'dev', ps: ['u', 'd'], fut: 'devr', pp: 'dû' },
  'savoir': { pres: mots('sais sais sait savons savez savent'), imp: 'sav', ps: ['u', 's'], fut: 'saur', subj: mots('sache saches sache sachions sachiez sachent'), pp: 'su' },
  'courir': { pres: mots('cours cours court courons courez courent'), imp: 'cour', ps: ['u', 'cour'], fut: 'courr', pp: 'couru' },
  'écrire': { pres: mots('écris écris écrit écrivons écrivez écrivent'), imp: 'écriv', ps: ['i', 'écriv'], fut: 'écrir', pp: 'écrit' },
  'lire': { pres: mots('lis lis lit lisons lisez lisent'), imp: 'lis', ps: ['u', 'l'], fut: 'lir', pp: 'lu' },
  'recevoir': { pres: mots('reçois reçois reçoit recevons recevez reçoivent'), imp: 'recev', ps: ['u', 'reç'], fut: 'recevr', pp: 'reçu' },
  'apercevoir': { pres: mots('aperçois aperçois aperçoit apercevons apercevez aperçoivent'), imp: 'apercev', ps: ['u', 'aperç'], fut: 'apercevr', pp: 'aperçu' },
  'croire': { pres: mots('crois crois croit croyons croyez croient'), imp: 'croy', ps: ['u', 'cr'], fut: 'croir', pp: 'cru' },
  'boire': { pres: mots('bois bois boit buvons buvez boivent'), imp: 'buv', ps: ['u', 'b'], fut: 'boir', pp: 'bu' },
  'vivre': { pres: mots('vis vis vit vivons vivez vivent'), imp: 'viv', ps: ['u', 'véc'], fut: 'vivr', pp: 'vécu' },
  'suivre': { pres: mots('suis suis suit suivons suivez suivent'), imp: 'suiv', ps: ['i', 'suiv'], fut: 'suivr', pp: 'suivi' },
  'mourir': { pres: mots('meurs meurs meurt mourons mourez meurent'), imp: 'mour', ps: ['u', 'mour'], fut: 'mourr', pp: 'mort', aux: 'être' },
  'naître': { pres: mots('nais nais naît naissons naissez naissent'), imp: 'naiss', ps: ['i', 'naqu'], fut: 'naîtr', pp: 'né', aux: 'être' },
  'asseoir': { pres: mots('assieds assieds assied asseyons asseyez asseyent'), imp: 'assey', ps: ['i', 'ass'], fut: 'assiér', pp: 'assis' },
  'rire': { pres: mots('ris ris rit rions riez rient'), imp: 'ri', ps: ['i', 'r'], fut: 'rir', pp: 'ri' },
  'plaire': { pres: mots('plais plais plaît plaisons plaisez plaisent'), imp: 'plais', ps: ['u', 'pl'], fut: 'plair', pp: 'plu' },
  'taire': { pres: mots('tais tais tait taisons taisez taisent'), imp: 'tais', ps: ['u', 't'], fut: 'tair', pp: 'tu' },
  'fuir': { pres: mots('fuis fuis fuit fuyons fuyez fuient'), imp: 'fuy', ps: ['i', 'fu'], fut: 'fuir', pp: 'fui' },
  'envoyer': { pres: mots('envoie envoies envoie envoyons envoyez envoient'), imp: 'envoy', ps: ['a', 'envoy'], fut: 'enverr', pp: 'envoyé' },
  'cueillir': { pres: mots('cueille cueilles cueille cueillons cueillez cueillent'), imp: 'cueill', ps: ['i', 'cueill'], fut: 'cueiller', pp: 'cueilli' },
  'vaincre': { pres: mots('vaincs vaincs vainc vainquons vainquez vainquent'), imp: 'vainqu', ps: ['i', 'vainqu'], fut: 'vaincr', pp: 'vaincu' }
};

// Verbes formés sur un autre (préfixe + verbe de base) : revenir = re + venir…
const DERIVES = {
  'revenir': ['re', 'venir'], 'devenir': ['de', 'venir'], 'souvenir': ['sou', 'venir'], 'parvenir': ['par', 'venir'], 'intervenir': ['inter', 'venir'],
  'retenir': ['re', 'tenir'], 'obtenir': ['ob', 'tenir'], 'appartenir': ['appar', 'tenir'], 'soutenir': ['sou', 'tenir'], 'contenir': ['con', 'tenir'], 'maintenir': ['main', 'tenir'],
  'apprendre': ['ap', 'prendre'], 'comprendre': ['com', 'prendre'], 'surprendre': ['sur', 'prendre'], 'reprendre': ['re', 'prendre'], 'entreprendre': ['entre', 'prendre'],
  'permettre': ['per', 'mettre'], 'promettre': ['pro', 'mettre'], 'remettre': ['re', 'mettre'], 'admettre': ['ad', 'mettre'], 'soumettre': ['sou', 'mettre'],
  'combattre': ['com', 'battre'], 'débattre': ['dé', 'battre'],
  'revoir': ['re', 'voir'], 'entrevoir': ['entre', 'voir'],
  'parcourir': ['par', 'courir'], 'secourir': ['se', 'courir'], 'accourir': ['ac', 'courir'],
  'décrire': ['d', 'écrire'], 'inscrire': ['ins', 'crire'], 'relire': ['re', 'lire'],
  'survivre': ['sur', 'vivre'], 'poursuivre': ['pour', 'suivre'],
  'sourire': ['sou', 'rire'], 'renaître': ['re', 'naître'],
  'accueillir': ['ac', 'cueillir'], 'recueillir': ['re', 'cueillir'],
  'convaincre': ['con', 'vaincre'],
  'enfuir': ['en', 'fuir']
};
// « inscrire » se conjugue comme « écrire » sans le « é » initial
IRR['crire'] = { pres: mots('cris cris crit crivons crivez crivent'), imp: 'criv', ps: ['i', 'criv'], fut: 'crir', pp: 'crit' };

// Auxiliaire « être » (verbes de mouvement ou de changement d'état), en emploi intransitif
const AUX_ETRE = new Set([
  'aller', 'venir', 'revenir', 'devenir', 'parvenir', 'intervenir', 'arriver', 'partir', 'repartir', 'entrer', 'rentrer', 'sortir',
  'monter', 'descendre', 'tomber', 'retomber', 'rester', 'naître', 'mourir', 'passer', 'retourner', 'apparaître', 'disparaître'
]);

// Modèles des autres verbes du 3e groupe (radical régulier)
// « partir » : je pars, nous partons ; « rendre » : je rends ; « craindre » : je crains, nous craignons ;
// « conduire » : je conduis, nous conduisons ; « ouvrir » : j'ouvre ; « connaître » : je connais.
const MODELES_3E = {
  tir: ['partir', 'repartir', 'sortir', 'sentir', 'ressentir', 'consentir', 'mentir', 'dormir', 'endormir', 'servir'],
  dre: ['rendre', 'attendre', 'entendre', 'descendre', 'répondre', 'perdre', 'vendre', 'défendre', 'tendre', 'étendre', 'fondre', 'confondre', 'mordre', 'tordre', 'répandre', 'suspendre', 'correspondre', 'interrompre', 'rompre', 'corrompre'],
  aindre: ['craindre', 'plaindre', 'peindre', 'éteindre', 'atteindre', 'teindre', 'feindre', 'joindre', 'rejoindre'],
  uire: ['conduire', 'construire', 'détruire', 'produire', 'traduire', 'réduire', 'instruire', 'introduire', 'séduire'],
  vrir: ['ouvrir', 'rouvrir', 'entrouvrir', 'couvrir', 'découvrir', 'recouvrir', 'offrir', 'souffrir'],
  aitre: ['connaître', 'reconnaître', 'paraître', 'apparaître', 'disparaître', 'comparaître']
};
const MODELE_DE = {};
for (const [m, liste] of Object.entries(MODELES_3E)) for (const v of liste) MODELE_DE[v] = m;

// Verbes en -eler / -eter qui doublent la consonne (j'appelle, je jette)
const DOUBLENT = new Set(['appeler', 'rappeler', 'épeler', 'renouveler', 'ficeler', 'jeter', 'rejeter', 'projeter', 'feuilleter']);

// Verbes du 2e groupe (finir) : liste fermée, pour ne pas confondre avec « partir », « courir »…
export const DEUXIEME_GROUPE = new Set([
  'finir', 'choisir', 'réussir', 'grandir', 'rougir', 'pâlir', 'blêmir', 'saisir', 'bondir', 'frémir', 'envahir', 'obéir',
  'réfléchir', 'ralentir', 'applaudir', 'atterrir', 'nourrir', 'remplir', 'trahir', 'vieillir', 'rugir', 'surgir', 'agir',
  'jaillir', 'unir', 'réunir', 'avertir', 'bâtir', 'guérir', 'punir', 'fournir', 'franchir', 'gravir', 'retentir', 'éblouir',
  'divertir', 'définir', 'établir', 'investir', 'ressaisir', 'resplendir', 'gémir', 'faiblir', 'noircir', 'blanchir', 'durcir'
]);

const VOYELLE = /^[aâàeéèêëiîïoôuûùyhœæ]/i;

// ---------- 1er groupe ----------

function radicalEr(inf) {
  return inf.slice(0, -2);
}

// Radical modifié devant une terminaison muette (e, es, ent ; futur et conditionnel)
function radicalMuet(inf, pourFutur) {
  const r = radicalEr(inf);
  if (DOUBLENT.has(inf)) return r + r.slice(-1);                     // appell-, jett-
  if (/[ou]y$/.test(r)) return r.slice(0, -1) + 'i';                  // nettoi-, essui-
  if (/e[^aeiouyéèêë]$/.test(r)) return r.replace(/e([^aeiouyéèêë])$/, 'è$1'); // lèv-, achèt-
  if (!pourFutur && /é[^aeiouyéèêë]+$/.test(r)) return r.replace(/é([^aeiouyéèêë]+)$/, 'è$1'); // préfèr-
  return r;
}

// Devant a ou o : commenç-, mange-
function radicalDevant(inf, terminaison) {
  const r = radicalEr(inf);
  if (/^[aâo]/.test(terminaison)) {
    if (r.endsWith('c')) return r.slice(0, -1) + 'ç';
    if (r.endsWith('g')) return r + 'e';
  }
  return r;
}

function premierGroupe(inf, temps, p) {
  const muette = p === 0 || p === 1 || p === 2 || p === 5;
  switch (temps) {
    case 'present': return (muette ? radicalMuet(inf) : radicalDevant(inf, T.pres[p])) + T.pres[p];
    case 'subjonctif': return (muette ? radicalMuet(inf) : radicalEr(inf)) + T.subj[p];
    case 'imparfait': return radicalDevant(inf, T.imp[p]) + T.imp[p];
    case 'passe-simple': return radicalDevant(inf, T.ps.a[p]) + T.ps.a[p];
    case 'futur': return radicalMuet(inf, true) + 'er' + T.fut[p];
    case 'conditionnel': return radicalMuet(inf, true) + 'er' + T.imp[p];
    default: return null;
  }
}

// ---------- Description d'un verbe (formes de base) ----------

function description(inf) {
  if (IRR[inf]) return IRR[inf];
  if (DERIVES[inf]) {
    const [pre, base] = DERIVES[inf];
    const b = description(base);
    const pf = x => pre + x;
    return {
      pres: b.pres.map(pf), imp: pf(b.imp), ps: [b.ps[0], pf(b.ps[1])], fut: pf(b.fut),
      subj: b.subj ? b.subj.map(pf) : null, pp: pf(b.pp), base
    };
  }
  if (DEUXIEME_GROUPE.has(inf)) {
    const r = inf.slice(0, -2);
    return { pres: [r + 'is', r + 'is', r + 'it', r + 'issons', r + 'issez', r + 'issent'], imp: r + 'iss', ps: ['i', r], fut: inf, pp: r + 'i' };
  }
  const m = MODELE_DE[inf];
  if (m === 'tir') {
    const r = inf.slice(0, -2), court = r.slice(0, -1);       // part-, par-
    return { pres: [court + 's', court + 's', court + 't', r + 'ons', r + 'ez', r + 'ent'], imp: r, ps: ['i', r], fut: inf, pp: r + 'i' };
  }
  if (m === 'dre') {
    const r = inf.slice(0, -2);                               // rend-, interromp-
    const p3 = r.endsWith('p') ? r + 't' : r;                 // il rompt
    return { pres: [r + 's', r + 's', p3, r + 'ons', r + 'ez', r + 'ent'], imp: r, ps: ['i', r], fut: r + 'r', pp: r + 'u' };
  }
  if (m === 'aindre') {
    const r = inf.slice(0, -4);                               // crai-, pei-, joi-
    return { pres: [r + 'ns', r + 'ns', r + 'nt', r + 'gnons', r + 'gnez', r + 'gnent'], imp: r + 'gn', ps: ['i', r + 'gn'], fut: r + 'ndr', pp: r + 'nt' };
  }
  if (m === 'uire') {
    const r = inf.slice(0, -2);                               // condui-
    return { pres: [r + 's', r + 's', r + 't', r + 'sons', r + 'sez', r + 'sent'], imp: r + 's', ps: ['i', r + 's'], fut: r + 'r', pp: r + 't' };
  }
  if (m === 'vrir') {
    const r = inf.slice(0, -2);                               // ouvr-, offr-
    return { pres: [r + 'e', r + 'es', r + 'e', r + 'ons', r + 'ez', r + 'ent'], imp: r, ps: ['i', r], fut: inf, pp: r.slice(0, -1) + 'ert' };
  }
  if (m === 'aitre') {
    const r = inf.slice(0, -5);                               // conn-, par-
    return { pres: [r + 'ais', r + 'ais', r + 'aît', r + 'aissons', r + 'aissez', r + 'aissent'], imp: r + 'aiss', ps: ['u', r], fut: r + 'aîtr', pp: r + 'u' };
  }
  return null;
}

export function estConnu(inf) {
  return inf.endsWith('er') && inf !== 'aller' ? true : !!description(inf);
}

export function groupe(inf) {
  if (inf.endsWith('er') && inf !== 'aller') return 1;
  if (DEUXIEME_GROUPE.has(inf)) return 2;
  return 3;
}

export function participePasse(inf) {
  if (inf.endsWith('er') && !IRR[inf]) return radicalEr(inf) + 'é';
  const d = description(inf);
  if (!d) throw new Error(`verbe inconnu : ${inf}`);
  return d.pp;
}

export function auxiliaire(inf, { pronominal = false } = {}) {
  if (pronominal || AUX_ETRE.has(inf)) return 'être';
  return 'avoir';
}

/**
 * Participe passé accordé : genre 'm' | 'f', nombre 's' | 'p'.
 * « assis » ne prend pas de s au masculin pluriel ; « dû » perd son accent (due, dus).
 */
export function accorderParticipe(pp, genre = 'm', nombre = 's') {
  let base = pp;
  if (pp === 'dû' && (genre === 'f' || nombre === 'p')) base = 'du';
  if (genre === 'f') return base + (nombre === 'p' ? 'es' : 'e');
  if (nombre === 'p' && !/[sx]$/.test(base)) return base + 's';
  return base;
}

// Temps simple
function simple(inf, temps, p) {
  if (inf.endsWith('er') && !IRR[inf] && !DERIVES[inf]) return premierGroupe(inf, temps, p);
  const d = description(inf);
  if (!d) throw new Error(`verbe inconnu : ${inf}`);
  switch (temps) {
    case 'present': return d.pres[p];
    case 'imparfait': return d.imp + T.imp[p];
    case 'passe-simple': {
      const [type, r] = d.ps;
      return r + T.ps[type][p];
    }
    case 'futur': return d.fut + T.fut[p];
    case 'conditionnel': return d.fut + T.imp[p];
    case 'subjonctif': {
      if (d.subj) return d.subj[p];
      if (p === 3 || p === 4) return d.imp + T.subj[p];   // nous venions, vous veniez
      const r = d.pres[5].replace(/ent$/, '');             // ils viennent → vienn-
      return r + T.subj[p];
    }
    default: throw new Error(`temps inconnu : ${temps}`);
  }
}

/**
 * Forme conjuguée (sans pronom sujet ni pronom réfléchi).
 * options : { genre, nombre } du sujet (accord du participe avec être), pronominal.
 */
export function conjuguer(inf, temps, p, { genre = 'm', nombre = null, pronominal = false } = {}) {
  const t = TEMPS[temps];
  if (!t) throw new Error(`temps inconnu : ${temps}`);
  if (t.simple) return simple(inf, temps, p);
  const aux = auxiliaire(inf, { pronominal });
  const formeAux = simple(aux, t.aux, p);
  let pp = participePasse(inf);
  if (aux === 'être') pp = accorderParticipe(pp, genre, nombre || (p >= 3 ? 'p' : 's'));
  return `${formeAux} ${pp}`;
}

// Le pronom sujet « je » s'élide devant une voyelle ou un h muet
export function commenceParVoyelle(mot) {
  return VOYELLE.test(mot);
}

// Forme d'un temps simple (sert aussi pour l'auxiliaire des temps composés)
export function formeSimple(inf, temps, p) {
  return simple(inf, temps, p);
}

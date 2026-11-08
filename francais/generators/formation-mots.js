// Français · La formation des mots : préfixe, radical, suffixe ; racines grecques et latines ; familles.
// Au brevet : « Identifiez et nommez les trois éléments qui composent le mot », puis inférer son sens.
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { gras, esc } from './outils.js';

// Décompositions vérifiées : [élément, rôle, sens]
export const MOTS = [
  { mot: 'impassible', parts: [['im', 'préfixe', 'négation (« ne pas »)'], ['pass', 'radical', 'éprouver, souffrir (latin pati, comme « passion »)'], ['ible', 'suffixe', '« qui peut »']], sens: 'qui ne laisse paraître aucune émotion', niveau: 3, ref: true },
  { mot: 'déracinante', parts: [['dé', 'préfixe', 'enlever, priver de'], ['racin', 'radical', 'racine'], ['ante', 'suffixe', '« qui fait l\'action » (adjectif)']], sens: 'qui arrache les racines, qui coupe de ses origines', niveau: 3, ref: true },
  { mot: 'incroyable', parts: [['in', 'préfixe', 'négation'], ['croy', 'radical', 'croire'], ['able', 'suffixe', '« qui peut être »']], sens: 'qu\'on ne peut pas croire', niveau: 1 },
  { mot: 'invisible', parts: [['in', 'préfixe', 'négation'], ['vis', 'radical', 'voir'], ['ible', 'suffixe', '« qui peut être »']], sens: 'qu\'on ne peut pas voir', niveau: 1 },
  { mot: 'illisible', parts: [['il', 'préfixe', 'négation'], ['lis', 'radical', 'lire'], ['ible', 'suffixe', '« qui peut être »']], sens: 'qu\'on ne peut pas lire', niveau: 1 },
  { mot: 'irréparable', parts: [['ir', 'préfixe', 'négation'], ['répar', 'radical', 'réparer'], ['able', 'suffixe', '« qui peut être »']], sens: 'qu\'on ne peut pas réparer', niveau: 2 },
  { mot: 'inoubliable', parts: [['in', 'préfixe', 'négation'], ['oubli', 'radical', 'oublier'], ['able', 'suffixe', '« qui peut être »']], sens: 'qu\'on ne peut pas oublier', niveau: 1 },
  { mot: 'inhabitable', parts: [['in', 'préfixe', 'négation'], ['habit', 'radical', 'habiter'], ['able', 'suffixe', '« qui peut être »']], sens: 'où l\'on ne peut pas habiter', niveau: 2 },
  { mot: 'déraciner', parts: [['dé', 'préfixe', 'enlever, priver de'], ['racin', 'radical', 'racine'], ['er', 'suffixe', 'verbe à l\'infinitif']], sens: 'arracher avec ses racines', niveau: 2 },
  { mot: 'désobéissance', parts: [['dés', 'préfixe', 'contraire'], ['obéiss', 'radical', 'obéir'], ['ance', 'suffixe', 'action ou état (nom)']], sens: 'fait de ne pas obéir', niveau: 2 },
  { mot: 'malheureux', parts: [['mal', 'préfixe', 'mal, contraire'], ['heur', 'radical', 'chance (ancien mot)'], ['eux', 'suffixe', 'qui a la qualité de (adjectif)']], sens: 'qui n\'est pas heureux', niveau: 2 },
  { mot: 'souterrain', parts: [['sou', 'préfixe', 'sous'], ['terr', 'radical', 'terre'], ['ain', 'suffixe', 'qui se rapporte à (adjectif)']], sens: 'qui est sous la terre', niveau: 2 },
  { mot: 'atterrir', parts: [['at', 'préfixe', 'vers (à)'], ['terr', 'radical', 'terre'], ['ir', 'suffixe', 'verbe à l\'infinitif']], sens: 'se poser à terre', niveau: 2 },
  { mot: 'enterrer', parts: [['en', 'préfixe', 'dans'], ['terr', 'radical', 'terre'], ['er', 'suffixe', 'verbe à l\'infinitif']], sens: 'mettre dans la terre', niveau: 2 },
  { mot: 'embarquer', parts: [['em', 'préfixe', 'dans'], ['barqu', 'radical', 'barque'], ['er', 'suffixe', 'verbe à l\'infinitif']], sens: 'monter à bord d\'un bateau', niveau: 2 },
  { mot: 'agrandir', parts: [['a', 'préfixe', 'vers, rendre'], ['grand', 'radical', 'grand'], ['ir', 'suffixe', 'verbe à l\'infinitif']], sens: 'rendre plus grand', niveau: 1 },
  { mot: 'relecture', parts: [['re', 'préfixe', 'de nouveau'], ['lect', 'radical', 'lire (latin legere)'], ['ure', 'suffixe', 'action (nom)']], sens: 'fait de lire de nouveau', niveau: 2 },
  { mot: 'imprévisible', parts: [['im', 'préfixe', 'négation'], ['prévis', 'radical', 'prévoir'], ['ible', 'suffixe', '« qui peut être »']], sens: 'qu\'on ne peut pas prévoir', niveau: 2 },
  { mot: 'tristesse', parts: [['trist', 'radical', 'triste'], ['esse', 'suffixe', 'qualité, état (nom)']], sens: 'état d\'une personne triste', niveau: 1 },
  { mot: 'lenteur', parts: [['lent', 'radical', 'lent'], ['eur', 'suffixe', 'qualité (nom)']], sens: 'fait d\'être lent', niveau: 1 },
  { mot: 'chanteur', parts: [['chant', 'radical', 'chanter'], ['eur', 'suffixe', 'celui qui fait l\'action']], sens: 'personne qui chante', niveau: 1 },
  { mot: 'jardinier', parts: [['jardin', 'radical', 'jardin'], ['ier', 'suffixe', 'métier']], sens: 'personne qui s\'occupe des jardins', niveau: 1 },
  { mot: 'pommier', parts: [['pomm', 'radical', 'pomme'], ['ier', 'suffixe', 'arbre']], sens: 'arbre qui donne des pommes', niveau: 1 },
  { mot: 'maisonnette', parts: [['maisonn', 'radical', 'maison'], ['ette', 'suffixe', 'petit (diminutif)']], sens: 'petite maison', niveau: 1 },
  { mot: 'jaunâtre', parts: [['jaun', 'radical', 'jaune'], ['âtre', 'suffixe', 'à peu près, avec une nuance péjorative']], sens: 'd\'un jaune pâle et peu agréable', niveau: 3 },
  { mot: 'vantard', parts: [['vant', 'radical', 'se vanter'], ['ard', 'suffixe', 'péjoratif']], sens: 'qui se vante trop', niveau: 3 },
  { mot: 'rapidement', parts: [['rapide', 'radical', 'rapide'], ['ment', 'suffixe', 'manière (adverbe)']], sens: 'de manière rapide', niveau: 1 },
  { mot: 'boulangerie', parts: [['boulang', 'radical', 'boulanger'], ['erie', 'suffixe', 'lieu, commerce']], sens: 'magasin du boulanger', niveau: 1 }
];

// Mots composés de racines grecques ou latines
export const RACINES = [
  { mot: 'géographie', parts: [['géo', 'terre'], ['graphie', 'écrire, décrire']], sens: 'description de la Terre' },
  { mot: 'biographie', parts: [['bio', 'vie'], ['graphie', 'écrire, décrire']], sens: 'récit de la vie de quelqu\'un' },
  { mot: 'autobiographie', parts: [['auto', 'soi-même'], ['bio', 'vie'], ['graphie', 'écrire']], sens: 'récit de sa propre vie' },
  { mot: 'chronologie', parts: [['chrono', 'temps'], ['logie', 'science, discours']], sens: 'ordre des événements dans le temps' },
  { mot: 'démocratie', parts: [['démo', 'peuple'], ['cratie', 'pouvoir']], sens: 'pouvoir du peuple' },
  { mot: 'philosophie', parts: [['philo', 'aimer'], ['sophie', 'sagesse']], sens: 'amour de la sagesse' },
  { mot: 'hippodrome', parts: [['hippo', 'cheval'], ['drome', 'course']], sens: 'lieu des courses de chevaux' },
  { mot: 'microscope', parts: [['micro', 'petit'], ['scope', 'observer']], sens: 'instrument pour observer ce qui est très petit' },
  { mot: 'téléphone', parts: [['télé', 'loin'], ['phone', 'voix, son']], sens: 'appareil pour parler à distance' },
  { mot: 'thermomètre', parts: [['thermo', 'chaleur'], ['mètre', 'mesure']], sens: 'instrument qui mesure la température' },
  { mot: 'polythéisme', parts: [['poly', 'plusieurs'], ['thé', 'dieu'], ['isme', 'doctrine']], sens: 'croyance en plusieurs dieux' },
  { mot: 'mythologie', parts: [['mytho', 'récit, légende'], ['logie', 'science, discours']], sens: 'ensemble des récits légendaires d\'un peuple' },
  { mot: 'photographie', parts: [['photo', 'lumière'], ['graphie', 'écrire, dessiner']], sens: 'image obtenue grâce à la lumière' }
];

// Familles de mots : intrus d'une autre origine (sens proche du son seulement)
export const FAMILLES = [
  { racine: 'terre', mots: ['terrain', 'atterrir', 'enterrer', 'souterrain', 'territoire'], intrus: ['terrible', 'terreur'], pourquoi: '« terrible » et « terreur » viennent du latin terror (la peur), pas de terra (la terre).' },
  { racine: 'voir', mots: ['vision', 'visible', 'prévoir', 'revoir', 'téléviseur'], intrus: ['voisin', 'voile'], pourquoi: '« voisin » vient de vicinus (proche) et « voile » de velum.' },
  { racine: 'lire', mots: ['lecture', 'lecteur', 'lisible', 'relire'], intrus: ['liste', 'lisse'], pourquoi: '« liste » et « lisse » n\'ont aucun rapport avec la lecture.' },
  { racine: 'chant', mots: ['chanteur', 'chanson', 'enchanter', 'chantonner'], intrus: ['chantier'], pourquoi: '« chantier » vient d\'un autre mot latin (cantherius, le support).' },
  { racine: 'mer', mots: ['marin', 'maritime', 'amerrir', 'marée'], intrus: ['mère', 'mairie'], pourquoi: '« mère » vient de mater, « mairie » de maire.' },
  { racine: 'cheval', mots: ['chevalier', 'chevaucher', 'chevaleresque', 'chevalin'], intrus: ['cheveu', 'chevet'], pourquoi: '« cheveu » vient de capillus, « chevet » de caput (la tête).' }
];

const pieces = m => m.parts.map(p => p[0]).join(' + ');

function exoElement(rng, ctx, niveau) {
  const liste = MOTS.filter(m => m.parts.length === 3 && m.niveau <= niveau);
  const m = rng.choix(liste);
  const role = rng.choix(['préfixe', 'radical', 'suffixe']);
  const bonne = m.parts.find(p => p[1] === role);
  const fausses = m.parts.filter(p => p !== bonne).map(p => p[0]);
  // Un découpage faux pour compléter les choix
  fausses.push(m.mot.slice(0, bonne[0].length + 1));
  return {
    cle: `form-elt:${m.mot}:${role}`,
    enonce: `<p><strong>Quel est le ${role} du mot « ${esc(m.mot)} » ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([...new Set([bonne[0], ...fausses])]),
    reponse: bonne[0],
    etapes: [`${esc(m.mot)} = ${m.parts.map(p => `${gras(esc(p[0]))} (${p[1]} : ${p[2]})`).join(' + ')}.`, `Sens : ${esc(m.sens)}.`],
    erreurs: []
  };
}

function exoDecomposer(rng, ctx, niveau) {
  const m = rng.choix(MOTS.filter(x => x.parts.length === 3 && x.niveau <= Math.max(2, niveau)));
  const bonne = m.parts.map(p => `${p[0]} (${p[1]})`).join(' + ');
  const [a, b, c] = m.parts.map(p => p[0]);
  const fausses = [
    `${a} (radical) + ${b} (préfixe) + ${c} (suffixe)`,
    `${a} (préfixe) + ${b} (suffixe) + ${c} (radical)`,
    `${a + b} (radical) + ${c} (suffixe)`
  ];
  return {
    cle: `form-dec:${m.mot}`,
    enonce: `<p><strong>Comment le mot « ${esc(m.mot)} » est-il formé ?</strong></p>${m.ref ? '<p class="doux petit">Question du sujet de référence du brevet 2027.</p>' : ''}`,
    type: 'qcm',
    choix: rng.melanger([bonne, ...fausses]),
    reponse: bonne,
    etapes: [`${esc(m.mot)} = ${m.parts.map(p => `${gras(esc(p[0]))} (${p[1]} : ${p[2]})`).join(' + ')}.`, `Sens : ${esc(m.sens)}.`],
    erreurs: []
  };
}

function exoSens(rng, ctx, niveau) {
  const tous = [...MOTS.filter(m => m.niveau <= niveau), ...(niveau >= 2 ? RACINES : [])];
  const m = rng.choix(tous);
  const fausses = rng.melanger(tous.filter(x => x.mot !== m.mot).map(x => x.sens)).slice(0, 3);
  const detail = m.parts[0].length === 3
    ? m.parts.map(p => `${gras(esc(p[0]))} (${p[2]})`).join(' + ')
    : m.parts.map(p => `${gras(esc(p[0]))} (${p[1]})`).join(' + ');
  return {
    cle: `form-sens:${m.mot}`,
    enonce: `<p><strong>En t'aidant de sa formation, que signifie « ${esc(m.mot)} » ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([m.sens, ...fausses]),
    reponse: m.sens,
    etapes: [`${esc(m.mot)} = ${detail}.`, `Donc : ${gras(esc(m.sens))}.`],
    erreurs: []
  };
}

function exoRacine(rng) {
  const m = rng.choix(RACINES);
  const p = rng.choix(m.parts);
  const sensTous = [...new Set(RACINES.flatMap(x => x.parts.map(q => q[1])))].filter(s => s !== p[1]);
  return {
    cle: `form-rac:${m.mot}:${p[0]}`,
    enonce: `<p><strong>Dans « ${esc(m.mot)} », que signifie l'élément « ${esc(p[0])} » ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([p[1], ...rng.melanger(sensTous).slice(0, 3)]),
    reponse: p[1],
    etapes: [`${esc(m.mot)} = ${m.parts.map(q => `${gras(esc(q[0]))} (${q[1]})`).join(' + ')} : ${esc(m.sens)}.`],
    erreurs: []
  };
}

function exoFamille(rng) {
  const f = rng.choix(FAMILLES);
  const intrus = rng.choix(f.intrus);
  const mots = rng.melanger(f.mots).slice(0, 3);
  return {
    cle: `form-fam:${f.racine}:${intrus}`,
    enonce: `<p><strong>Quel mot n'appartient pas à la famille de « ${esc(f.racine)} » ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([intrus, ...mots]),
    reponse: intrus,
    etapes: [`L'intrus est ${gras(esc(intrus))}. ${f.pourquoi}`, `Famille de « ${esc(f.racine)} » : ${f.mots.map(esc).join(', ')}.`],
    erreurs: []
  };
}

export const banque = {
  id: 'formation-mots',
  titre: 'La formation des mots',
  discipline: 'francais',
  resume: 'Préfixe, radical, suffixe, racines grecques et latines : comprendre un mot inconnu.',
  essentiel: [
    'Un mot peut être formé d\'un <strong>radical</strong> (le sens de base), d\'un <strong>préfixe</strong> (avant) et d\'un <strong>suffixe</strong> (après).',
    'Le <strong>préfixe</strong> change le sens : in-, im-, il-, ir- (contraire), dé- (enlever), re- (de nouveau), pré- (avant).',
    'Le <strong>suffixe</strong> change souvent la classe du mot : -ment (adverbe), -able / -ible (adjectif : « qui peut être »), -eur, -esse (nom).',
    'Au brevet : « Identifiez et nommez les trois éléments qui composent le mot », puis « expliquez son sens en vous aidant du contexte ».'
  ],
  cartes: [
    { titre: 'L\'exemple du sujet de référence', contenu: '<p class="passage">« Villefort, tout <u>impassible</u> qu\'il était d\'ordinaire… »</p><p><strong>im</strong> (préfixe : négation) + <strong>pass</strong> (radical : éprouver, comme dans « passion ») + <strong>ible</strong> (suffixe : « qui peut »).</p><p>Sens : qui ne montre aucune émotion. Le contexte le confirme : Villefort est d\'habitude froid et sévère.</p>' },
    { titre: 'Racines grecques à connaître', contenu: '<ul><li><strong>bio</strong> : vie · <strong>graphie</strong> : écrire · <strong>auto</strong> : soi-même</li><li><strong>chrono</strong> : temps · <strong>logie</strong> : science</li><li><strong>démo</strong> : peuple · <strong>cratie</strong> : pouvoir</li><li><strong>philo</strong> : aimer · <strong>hippo</strong> : cheval · <strong>poly</strong> : plusieurs</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Radical', definition: 'Partie d\'un mot qui porte son sens de base et que l\'on retrouve dans toute sa famille.' },
    { mot: 'Préfixe', definition: 'Élément placé avant le radical, qui en modifie le sens.' },
    { mot: 'Suffixe', definition: 'Élément placé après le radical, qui en modifie le sens ou la classe grammaticale.' },
    { mot: 'Famille de mots', definition: 'Ensemble des mots formés sur le même radical.' },
    { mot: 'Dérivation', definition: 'Formation d\'un mot nouveau par ajout d\'un préfixe ou d\'un suffixe.' },
    { mot: 'Composition', definition: 'Formation d\'un mot en assemblant deux mots ou deux racines (porte-monnaie, géographie).' }
  ],
  questions: [
    { q: 'Quel suffixe forme des adverbes de manière ?', bonne: '-ment', fausses: ['-able', '-eur', '-ette'], niveau: 1 },
    { q: 'Que signifie le préfixe « re- » dans « relire » ?', bonne: 'De nouveau', fausses: ['Avant', 'Contraire', 'Petit'], niveau: 1 },
    { q: 'Quel préfixe exprime le contraire dans « illégal » ?', bonne: 'il-', fausses: ['lé-', '-al', 'ill-'], niveau: 2 },
    { q: 'Le suffixe « -âtre » dans « rougeâtre » exprime :', bonne: 'une approximation, souvent péjorative', fausses: ['une grande intensité', 'un métier', 'un lieu'], niveau: 3 },
    { q: 'Quel mot est formé par composition et non par dérivation ?', bonne: 'porte-monnaie', fausses: ['chanteur', 'relire', 'rapidement'], niveau: 2 }
  ],
  calculs: {
    element: (rng, ctx, niveau) => exoElement(rng, ctx, niveau),
    decomposer: (rng, ctx, niveau) => exoDecomposer(rng, ctx, niveau),
    sens: (rng, ctx, niveau) => exoSens(rng, ctx, niveau),
    racine: rng => exoRacine(rng),
    famille: rng => exoFamille(rng)
  },
  modeles: {
    1: [['calc:element', 4], ['calc:sens', 3], ['calc:famille', 2], ['qcm', 1]],
    2: [['calc:element', 2], ['calc:decomposer', 2], ['calc:sens', 2], ['calc:racine', 2], ['calc:famille', 1], ['qcm', 1]],
    3: [['calc:decomposer', 4], ['calc:sens', 2], ['calc:racine', 2], ['calc:famille', 1], ['qcm', 1]]
  }
};

export default fabriquer(banque);

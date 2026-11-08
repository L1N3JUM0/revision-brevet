// Français · La phrase complexe : propositions indépendantes (juxtaposées, coordonnées),
// principales et subordonnées (relative, complétive, interrogative indirecte, circonstancielle).
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { lireGroupes, souligner } from '../langue/annotations.js';
import { remplir, gras, esc } from './outils.js';

export const TYPES = {
  I: 'Proposition indépendante',
  P: 'Proposition principale',
  SR: 'Subordonnée relative',
  SC: 'Subordonnée conjonctive complétive',
  SI: 'Subordonnée interrogative indirecte',
  SCT: 'Subordonnée circonstancielle de temps',
  SCC: 'Subordonnée circonstancielle de cause',
  SCB: 'Subordonnée circonstancielle de but',
  SCQ: 'Subordonnée circonstancielle de conséquence',
  SCN: 'Subordonnée circonstancielle de condition',
  SCO: 'Subordonnée circonstancielle de concession',
  SCP: 'Subordonnée circonstancielle de comparaison'
};
const AIDE = {
  I: 'elle ne dépend d\'aucune autre et aucune ne dépend d\'elle.',
  P: 'une subordonnée dépend d\'elle.',
  SR: 'introduite par un pronom relatif (qui, que, dont, où), elle complète un nom : l\'antécédent.',
  SC: 'introduite par la conjonction « que », elle est en général COD du verbe principal.',
  SI: 'introduite par si, qui, quand, comment, pourquoi… après un verbe comme « demander », elle rapporte une question.',
  SCT: 'elle indique quand se passe l\'action (quand, lorsque, dès que, pendant que, avant que…).',
  SCC: 'elle indique pourquoi (parce que, puisque, comme…).',
  SCB: 'elle indique dans quel but (pour que, afin que + subjonctif).',
  SCQ: 'elle indique la conséquence (si bien que, de sorte que, si… que…).',
  SCN: 'elle pose une condition (si, à condition que…).',
  SCO: 'elle exprime une opposition malgré laquelle l\'action a lieu (bien que, quoique + subjonctif).',
  SCP: 'elle établit une comparaison (comme, comme si, ainsi que…).'
};
const FONCTION_SUB = {
  SR: ant => `complément de l'antécédent « ${ant} »`,
  SC: () => 'COD du verbe de la principale',
  SI: () => 'COD du verbe de la principale',
  SCT: () => 'complément circonstanciel de temps', SCC: () => 'complément circonstanciel de cause', SCB: () => 'complément circonstanciel de but',
  SCQ: () => 'complément circonstanciel de conséquence', SCN: () => 'complément circonstanciel de condition',
  SCO: () => 'complément circonstanciel de concession', SCP: () => 'complément circonstanciel de comparaison'
};

// Les crochets délimitent chaque proposition ; ant : antécédent de la relative
export const PHRASES = [
  { texte: '[I:{X} ouvrit la fenêtre] [I:et le vent froid envahit la chambre].', themes: [] },
  { texte: '[I:Le ciel s\'assombrit] ; [I:l\'orage approche].', themes: [] },
  { texte: '[P:Le match [SR:que nous attendions] commence enfin].', ant: 'match', autres: ['nous', 'attendions', 'enfin'], themes: ['handball', 'foot', 'basket', 'sport'] },
  { texte: '[P:{X} pense [SC:que l\'équipe gagnera la finale]].', themes: ['handball', 'sport'] },
  { texte: '[SCT:Quand l\'arbitre siffla la fin du match], [P:les joueuses levèrent les bras].', themes: ['handball', 'sport'] },
  { texte: '[P:La cavalière ralentit [SCC:parce que sa jument boitait]].', themes: ['chevaux'] },
  { texte: '[P:Nous partirons tôt [SCB:pour que tu sois à l\'heure à la gare]].', themes: ['voyages'] },
  { texte: '[SCN:Si tu viens samedi], [P:nous irons au concert].', themes: ['musique'] },
  { texte: '[SCO:Bien que la mer soit agitée], [P:le paquebot poursuit sa route].', themes: ['voyages'] },
  { texte: '[P:Il courait si vite [SCQ:qu\'il dépassa tous ses adversaires]].', themes: ['sport', 'records'] },
  { texte: '[P:La chanteuse [SR:dont je t\'ai parlé] arrive demain].', ant: 'chanteuse', autres: ['je', 'demain', 'parlé'], themes: ['musique'] },
  { texte: '[P:Je connais la ville [SR:où ta mère est née]].', ant: 'ville', autres: ['mère', 'Je', 'née'], themes: ['famille', 'voyages'] },
  { texte: '[I:La gardienne plonge], [I:détourne le ballon] [I:et se relève aussitôt].', themes: ['handball'] },
  { texte: '[I:Il était tard], [I:mais personne ne voulait dormir].', themes: ['famille'] },
  { texte: '[P:Le professeur demande [SI:si tout le monde a compris]].', themes: [] },
  { texte: '[P:Ulysse comprit [SC:que les dieux l\'avaient abandonné]].', themes: ['grece'] },
  { texte: '[I:Antigone refuse d\'obéir à Créon], [I:car elle veut enterrer son frère].', themes: ['grece'] },
  { texte: '[SCT:Dès que la cloche sonna], [P:les élèves sortirent en courant].', themes: [] },
  { texte: '[P:Le livre [SR:que mon frère m\'a prêté] est passionnant].', ant: 'livre', autres: ['frère', 'passionnant', 'prêté'], themes: ['mangas'] },
  { texte: '[P:Le navire avançait lentement [SCC:comme la mer était forte]].', themes: ['voyages'] },
  { texte: '[P:Le jeune homme était pâle [SCP:comme s\'il avait vu un fantôme]].', themes: [] },
  { texte: '[I:Le soleil se couchait] ; [I:la plage se vidait peu à peu].', themes: ['voyages'] },
  { texte: '[P:Dantès pensait à Mercédès, [SR:qu\'il devait épouser le lendemain]].', ant: 'Mercédès', autres: ['Dantès', 'lendemain', 'il'], themes: [] },
  { texte: '[P:Nous resterons à l\'intérieur [SCT:tant que la pluie tombera]].', themes: [] },
  { texte: '[P:Les astronautes savent [SC:que la mission sera longue]].', themes: ['espace'] },
  { texte: '[P:Le pilote [SR:qui a remporté la course] salue le public].', ant: 'pilote', autres: ['course', 'public', 'remporté'], themes: ['voitures'] },
  { texte: '[I:Le joueur sauvegarde sa partie], [I:puis il éteint la console].', themes: ['jeux-video'], liens: { 1: 'juxtaposées (« puis » est un adverbe, pas une conjonction de coordination)' } },
  { texte: '[P:Je me demande [SI:pourquoi le magasin est fermé]].', themes: ['commerce'] },
  { texte: '[P:{X} s\'entraîne chaque jour [SCB:afin que son équipe soit prête]].', themes: ['handball', 'sport'] }
];

// Souligne une proposition en laissant de côté les subordonnées qu'elle contient
function soulignerSans(texte, g, enfants) {
  if (!enfants.length) return souligner(texte, g, esc);
  let html = esc(texte.slice(0, g.debut)), pos = g.debut;
  for (const e of enfants.sort((a, b) => a.debut - b.debut)) {
    if (e.debut > pos) html += `<u><strong>${esc(texte.slice(pos, e.debut))}</strong></u>`;
    html += esc(texte.slice(e.debut, e.fin));
    pos = e.fin;
  }
  if (pos < g.fin) html += `<u><strong>${esc(texte.slice(pos, g.fin))}</strong></u>`;
  return html + esc(texte.slice(g.fin));
}

const COORDINATION = /^(et|mais|ou|donc|or|ni|car)\b/i;

// Phrase avec ses crochets (comme la réponse attendue au brevet)
const crochets = (p, ctx) => esc(remplir(p.texte, ctx).replace(/\[[A-Z]+:/g, '['));

function lire(p, ctx) {
  const { texte, groupes } = lireGroupes(remplir(p.texte, ctx));
  return { texte, groupes };
}

function exoNombre(rng, ctx) {
  const p = choisirSelonTheme(rng, ctx, PHRASES);
  const { texte, groupes } = lire(p, ctx);
  const n = groupes.length;
  return {
    cle: `prop-nb:${p.texte}`,
    enonce: `<p><strong>Combien de propositions cette phrase contient-elle ?</strong></p><p class="passage">${esc(texte)}</p>`,
    type: 'qcm',
    choix: ['1', '2', '3', '4'],
    reponse: String(n),
    etapes: [
      `Une proposition = un verbe conjugué (avec son sujet, même sous-entendu). Ici, ${gras(String(n))} verbe${n > 1 ? 's' : ''} conjugué${n > 1 ? 's' : ''}.`,
      crochets(p, ctx)
    ],
    erreurs: []
  };
}

function exoType(rng, ctx, niveau) {
  for (let essai = 0; essai < 30; essai++) {
    const p = choisirSelonTheme(rng, ctx, PHRASES);
    const { texte, groupes } = lire(p, ctx);
    const choixPossibles = groupes.filter(g => niveau > 1 || ['I', 'P', 'SR', 'SC'].includes(g.code));
    if (!choixPossibles.length || groupes.length < 2) continue;
    const g = rng.choix(choixPossibles);
    const bonne = TYPES[g.code];
    const proches = g.code.startsWith('SC') && g.code.length === 3
      ? Object.keys(TYPES).filter(c => c.startsWith('SC') && c.length === 3)
      : ['I', 'P', 'SR', 'SC', 'SI', 'SCT'];
    const fausses = proches.filter(c => c !== g.code).map(c => TYPES[c]);
    // Crochets imbriqués : on souligne la proposition sans la subordonnée qu'elle contient
    const enfants = groupes.filter(h => h !== g && h.debut >= g.debut && h.fin <= g.fin);
    return {
      cle: `prop-type:${p.texte}:${g.debut}`,
      enonce: `<p><strong>Quelle est la nature de la proposition soulignée ?</strong></p><p class="passage">${soulignerSans(texte, g, enfants)}</p>`,
      type: 'qcm',
      choix: rng.melanger([bonne, ...rng.melanger(fausses).slice(0, 3)]),
      reponse: bonne,
      etapes: [
        `${gras(esc(bonne))} : ${AIDE[g.code]}`,
        ...(FONCTION_SUB[g.code] ? [`Fonction : ${FONCTION_SUB[g.code](p.ant || '')}.`] : [])
      ],
      erreurs: []
    };
  }
  return exoNombre(rng, ctx);
}

// Juxtaposées, coordonnées ou subordonnée ?
function exoLien(rng, ctx) {
  const p = choisirSelonTheme(rng, ctx, PHRASES);
  const { texte, groupes } = lire(p, ctx);
  const tete = groupes.filter(g => !groupes.some(h => h !== g && h.debut <= g.debut && h.fin >= g.fin));
  let bonne, explication;
  if (groupes.some(g => g.code.startsWith('S'))) {
    bonne = 'Une principale et une subordonnée';
    explication = 'Une proposition dépend de l\'autre : elle est introduite par un mot subordonnant (qui, que, quand, parce que, si…).';
  } else {
    const coord = tete.slice(1).some(g => COORDINATION.test(g.texte));
    const jux = tete.slice(1).some(g => !COORDINATION.test(g.texte));
    if (coord && jux) {
      bonne = 'Juxtaposées et coordonnées';
      explication = 'Certaines propositions sont séparées par une virgule (juxtaposées), une autre est reliée par une conjonction de coordination (coordonnée).';
    } else if (coord) {
      bonne = 'Coordonnées';
      explication = 'Les propositions sont reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car).';
    } else {
      bonne = 'Juxtaposées';
      explication = `Les propositions sont séparées par une ponctuation (virgule, point-virgule, deux-points), sans mot de liaison${p.liens ? ' ; « puis » est un adverbe, pas une conjonction de coordination' : ''}.`;
    }
  }
  return {
    cle: `prop-lien:${p.texte}`,
    enonce: `<p><strong>Comment les propositions de cette phrase sont-elles reliées ?</strong></p><p class="passage">${esc(texte)}</p>`,
    type: 'qcm',
    choix: ['Juxtaposées', 'Coordonnées', 'Juxtaposées et coordonnées', 'Une principale et une subordonnée'],
    reponse: bonne,
    etapes: [`${gras(bonne)} : ${explication}`, crochets(p, ctx)],
    erreurs: []
  };
}

function exoAntecedent(rng, ctx) {
  const avecRel = PHRASES.filter(p => p.ant);
  const p = choisirSelonTheme(rng, ctx, avecRel);
  const { texte, groupes } = lire(p, ctx);
  const rel = groupes.find(g => g.code === 'SR');
  const fausses = p.autres;
  return {
    cle: `prop-ant:${p.texte}`,
    enonce: `<p class="passage">${souligner(texte, rel, esc)}</p><p><strong>Quel est l'antécédent du pronom relatif qui ouvre la proposition soulignée ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([p.ant, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: p.ant,
    etapes: [`L'antécédent est le nom que le pronom relatif reprend : ${gras(esc(p.ant))}.`, `La relative est ${FONCTION_SUB.SR(p.ant)}.`],
    erreurs: []
  };
}

export const banque = {
  id: 'propositions',
  titre: 'La phrase complexe',
  discipline: 'francais',
  resume: 'Délimiter les propositions, reconnaître juxtaposées, coordonnées et subordonnées (nature et fonction).',
  essentiel: [
    'Une <strong>proposition</strong> = un verbe conjugué et ses compléments. Autant de verbes conjugués, autant de propositions.',
    '<strong>Juxtaposées</strong> : séparées par une ponctuation (, ; :). <strong>Coordonnées</strong> : reliées par mais, ou, et, donc, or, ni, car.',
    'Une <strong>subordonnée</strong> dépend d\'une <strong>principale</strong>. Elle est introduite par un pronom relatif (qui, que, dont, où) ou une conjonction (que, quand, parce que, si…).',
    'Au brevet : « Recopiez la phrase en mettant entre crochets chacune des propositions », puis « identifiez les propositions juxtaposées » ou « précisez la nature et la fonction de la subordonnée ».'
  ],
  cartes: [
    { titre: 'Les trois subordonnées principales', contenu: '<ul><li><strong>Relative</strong> (qui, que, dont, où) : complément de l\'antécédent. Le livre [que je lis].</li><li><strong>Conjonctive complétive</strong> (que) : COD du verbe. Je pense [que tu as raison].</li><li><strong>Circonstancielle</strong> (quand, parce que, pour que, si, bien que…) : complément circonstanciel (temps, cause, but, conséquence, condition, concession, comparaison).</li></ul>' },
    { titre: 'Méthode : délimiter les propositions', contenu: '<ol><li>Souligne les <strong>verbes conjugués</strong> (pas les infinitifs ni les participes seuls).</li><li>Pour chacun, trouve son sujet et ses compléments.</li><li>Place les crochets. Une relative peut être <strong>à l\'intérieur</strong> de la principale : [Le match [que nous attendions] commence].</li></ol>' }
  ],
  vocabulaire: [
    { mot: 'Proposition', definition: 'Partie de phrase organisée autour d\'un verbe conjugué.' },
    { mot: 'Antécédent', definition: 'Nom ou pronom repris par le pronom relatif qui ouvre la subordonnée relative.' },
    { mot: 'Juxtaposition', definition: 'Fait de placer côte à côte deux propositions, séparées seulement par une ponctuation.' },
    { mot: 'Coordination', definition: 'Fait de relier deux propositions de même niveau par une conjonction (mais, ou, et, donc, or, ni, car).' },
    { mot: 'Subordination', definition: 'Fait de rattacher une proposition à une autre, dont elle dépend, par un mot subordonnant.' }
  ],
  questions: [
    { q: 'Quelle liste ne contient que des conjonctions de coordination ?', bonne: 'mais, ou, et, donc, or, ni, car', fausses: ['quand, si, que, comme', 'qui, que, dont, où', 'puis, ensuite, enfin, alors'], niveau: 1 },
    { q: 'Quel mot introduit une subordonnée relative ?', bonne: 'dont', fausses: ['parce que', 'mais', 'lorsque'], niveau: 1 },
    { q: '« Bien que » introduit une subordonnée circonstancielle de :', bonne: 'concession', fausses: ['cause', 'but', 'temps'], niveau: 2 },
    { q: 'Quel mode suit « pour que » ?', bonne: 'Le subjonctif', fausses: ['L\'indicatif', 'L\'impératif', 'L\'infinitif'], niveau: 3 },
    { q: 'Dans « Je pense que tu as raison », quelle est la fonction de « que tu as raison » ?', bonne: 'COD du verbe « pense »', fausses: ['Complément de l\'antécédent', 'Sujet du verbe « pense »', 'Complément circonstanciel de cause'], niveau: 3 }
  ],
  calculs: {
    nombre: (rng, ctx) => exoNombre(rng, ctx),
    type: (rng, ctx, niveau) => exoType(rng, ctx, niveau),
    lien: (rng, ctx) => exoLien(rng, ctx),
    antecedent: (rng, ctx) => exoAntecedent(rng, ctx)
  },
  modeles: {
    1: [['calc:nombre', 3], ['calc:lien', 3], ['calc:type', 2], ['qcm', 2]],
    2: [['calc:nombre', 2], ['calc:lien', 2], ['calc:type', 4], ['calc:antecedent', 1], ['qcm', 1]],
    3: [['calc:lien', 2], ['calc:type', 5], ['calc:antecedent', 2], ['qcm', 1]]
  }
};

export default fabriquer(banque);

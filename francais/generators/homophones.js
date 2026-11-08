// Français · Homophones grammaticaux (a/à, et/est, ces/ses/c'est/s'est…)
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { PAIRES, PHRASES } from '../langue/homophones.js';
import { remplir, gras, esc, majuscule } from './outils.js';

const NIVEAU_PAIRES = {
  1: ['a-à', 'et-est', 'son-sont', 'on-ont', 'ou-où'],
  2: ['a-à', 'et-est', 'son-sont', 'on-ont', 'ou-où', 'ces-ses-cest-sest', 'ce-se', 'la-là-la', 'peu-peut', 'leur-leurs', 'er-é'],
  3: Object.keys(PAIRES)
};

// Remplacement qui prouve la bonne réponse (astuce du « avait »)
const PREUVES = {
  'a': 'avait', 'est': 'était', 'sont': 'étaient', 'ont': 'avaient', 'peut': 'pouvait', 'peux': 'pouvais',
  'son': 'mon', 'ses': 'mes', 'c\'est': 'c\'était', 'quand': 'lorsque', 'on': 'il'
};

// Règle d'un mot de la paire (pour -er / -é : d'après la terminaison)
function regleDe(paire, mot) {
  const p = PAIRES[paire];
  const bas = mot.toLowerCase();
  if (p.regles[bas]) return p.regles[bas];
  if (paire === 'er-é') {
    if (/er$/.test(bas)) return p.regles.er;
    if (/ez$/.test(bas)) return p.regles.ez;
    if (/ait$/.test(bas)) return p.regles.ait;
    return p.regles['é'];
  }
  return '';
}

function phraseAvec(phrase, mot) {
  return phrase.replace(/\[[^\]]+\]/, mot);
}

function exoTrou(rng, ctx, niveau) {
  const paires = NIVEAU_PAIRES[niveau];
  const phrase = choisirSelonTheme(rng, ctx, PHRASES.filter(x => paires.includes(x.paire)));
  const texte = remplir(phrase.texte, ctx);
  const bonne = texte.match(/\[([^\]]+)\]/)[1];
  const enTete = texte.startsWith('[');
  let choix = (phrase.choix || PAIRES[phrase.paire].mots).slice();
  if (enTete) choix = choix.map(majuscule);
  if (!choix.includes(bonne)) choix.push(bonne);
  const trou = texte.replace(/\[[^\]]+\]/, '<span class="trou">……</span>');
  const preuve = PREUVES[bonne.toLowerCase()];
  const etapes = [`${gras(esc(bonne))} : ${regleDe(phrase.paire, bonne)}`];
  if (preuve) etapes.push(`Vérifie : « ${esc(phraseAvec(texte, enTete ? majuscule(preuve) : preuve))} » : la phrase a encore du sens, c'est donc bien « ${esc(bonne)} ».`);
  etapes.push(`La phrase : « ${esc(phraseAvec(texte, bonne))} »`);
  return {
    cle: `homo:${phrase.texte}`,
    enonce: `<p><strong>Complète avec le bon mot.</strong></p><p class="passage">${trou}</p>`,
    type: 'qcm',
    choix: rng.melanger([...new Set(choix)]),
    reponse: bonne,
    etapes,
    erreurs: choix.filter(c => c !== bonne).map(c => ({ test: r => r === c, message: `« ${esc(c)} » ne va pas ici. ${regleDe(phrase.paire, c)}` }))
  };
}

// Type brevet : justifier son choix par une manipulation
function exoJustifier(rng, ctx) {
  const avecPreuve = PHRASES.filter(x => {
    const m = x.texte.match(/\[([^\]]+)\]/)[1].toLowerCase();
    return PREUVES[m] && !x.choix;
  });
  const phrase = choisirSelonTheme(rng, ctx, avecPreuve);
  const texte = remplir(phrase.texte, ctx);
  const bonne = texte.match(/\[([^\]]+)\]/)[1];
  const preuve = PREUVES[bonne.toLowerCase()];
  const fausses = [...new Set(Object.values(PREUVES).filter(x => x !== preuve))];
  const choix = rng.melanger([preuve, ...rng.melanger(fausses).slice(0, 3)]).map(c => `Remplacer par « ${c} »`);
  return {
    cle: `homo-justif:${phrase.texte}`,
    enonce: `<p class="passage">${esc(phraseAvec(texte, bonne))}</p><p><strong>Quelle manipulation prouve qu'il faut écrire « ${esc(bonne)} » ?</strong></p>`,
    type: 'qcm',
    choix,
    reponse: `Remplacer par « ${preuve} »`,
    etapes: [`On remplace « ${esc(bonne)} » par « ${esc(preuve)} » : « ${esc(phraseAvec(texte, preuve))} ».`, regleDe(phrase.paire, bonne)],
    erreurs: []
  };
}

export const banque = {
  id: 'homophones',
  titre: 'Les homophones',
  discipline: 'francais',
  resume: 'a / à, et / est, ces / ses / c\'est / s\'est… : l\'astuce de remplacement pour ne plus hésiter.',
  essentiel: [
    'Des <strong>homophones</strong> se prononcent pareil mais s\'écrivent différemment (a / à). Ce sont les fautes les plus fréquentes en dictée.',
    'L\'astuce : <strong>remplacer</strong> le mot par un autre. Si la phrase garde son sens, c\'est le bon.',
    '<strong>a</strong> → « avait » · <strong>est</strong> → « était » · <strong>sont</strong> → « étaient » · <strong>ont</strong> → « avaient ».',
    '<strong>son</strong>, <strong>ses</strong> → « mon », « mes » (possession) · <strong>ces</strong> → « ces …-là » (on montre).',
    '<strong>-er</strong> ou <strong>-é</strong> ? Remplace par « vendre » ou « vendu » : « il a vendu » → « il a rangé ».'
  ],
  cartes: [
    { titre: 'c\'est, s\'est, ces, ses', contenu: '<ul><li><strong>c\'est</strong> = cela est (« c\'était »).</li><li><strong>s\'est</strong> + participe passé : verbe pronominal (« il s\'est levé » → « je me suis levé »).</li><li><strong>ces</strong> : on montre (« ces baskets-là »).</li><li><strong>ses</strong> : possession (« ses affaires » → « mes affaires »).</li></ul>' },
    { titre: 'Le piège classique', contenu: '<p>« Il a <strong>commencé</strong> à <strong>pleuvoir</strong>. »</p><p>Après « a » : participe passé (<em>il a vendu</em> → commencé). Après « à » : infinitif (<em>à vendre</em> → pleuvoir).</p>' }
  ],
  vocabulaire: [
    { mot: 'Homophones', definition: 'Mots qui se prononcent de la même façon mais s\'écrivent différemment.' },
    { mot: 'Préposition', definition: 'Mot invariable qui introduit un complément (à, de, dans, pour, sans…).' },
    { mot: 'Déterminant possessif', definition: 'Mot placé devant le nom qui indique à qui appartient la chose (son, ses, leur…).' },
    { mot: 'Déterminant démonstratif', definition: 'Mot placé devant le nom pour le montrer (ce, cet, cette, ces).' },
    { mot: 'Verbe pronominal', definition: 'Verbe conjugué avec un pronom réfléchi de la même personne que le sujet (se lever, s\'asseoir).' }
  ],
  questions: [
    { q: 'Par quel mot remplace-t-on « a » pour vérifier que c\'est le verbe avoir ?', bonne: 'avait', fausses: ['était', 'à', 'avec'], niveau: 1 },
    { q: 'Par quel mot remplace-t-on « est » pour vérifier que c\'est le verbe être ?', bonne: 'était', fausses: ['et puis', 'avait', 'été'], niveau: 1 },
    { q: 'Comment vérifier qu\'il faut écrire « ont » ?', bonne: 'On le remplace par « avaient »', fausses: ['On le remplace par « il »', 'On le remplace par « étaient »', 'On le remplace par « ou bien »'], niveau: 1 },
    { q: 'Quel mot est un pronom réfléchi ?', bonne: 'se', fausses: ['ce', 'ces', 'ses'], niveau: 2 },
    { q: '« Elles ont … leur chambre. » Que faut-il écrire ?', bonne: 'rangé', fausses: ['ranger', 'rangez', 'rangés'], niveau: 2, explication: 'Après l\'auxiliaire avoir : participe passé (« elles ont vendu »). Pas d\'accord avec le sujet.' },
    { q: 'Devant un verbe, « leur » prend-il un « s » ?', bonne: 'Jamais', fausses: ['Toujours', 'Quand le sujet est au pluriel', 'Quand le verbe est au pluriel'], niveau: 3, explication: 'Devant un verbe, « leur » est un pronom personnel (= à eux) : il est invariable.' },
    { q: 'Dans « Il s\'est blessé », que signifie « s\'est » ?', bonne: 'Le pronom « se » et l\'auxiliaire être', fausses: ['« cela est »', 'Le déterminant « ses »', 'Le verbe avoir'], niveau: 3 },
    { q: 'Quelle phrase est correctement écrite ?', bonne: 'Ils sont partis à la plage.', fausses: ['Ils son partis à la plage.', 'Ils sont partis a la plage.', 'Ils sont partie à la plage.'], niveau: 2 }
  ],
  calculs: {
    trou: (rng, ctx, niveau) => exoTrou(rng, ctx, niveau),
    justifier: (rng, ctx) => exoJustifier(rng, ctx)
  },
  modeles: {
    1: [['calc:trou', 8], ['qcm', 2]],
    2: [['calc:trou', 7], ['qcm', 2], ['vocMot', 1]],
    3: [['calc:trou', 5], ['calc:justifier', 3], ['qcm', 2]]
  }
};

export default fabriquer(banque);

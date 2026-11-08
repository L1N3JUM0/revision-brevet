// Français · La rédaction d'imagination : analyser le sujet, respecter le genre (lettre, récit, journal),
// insérer description et dialogue, maîtriser les temps. Mode « redige » : préparer un sujet pas à pas.
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { SUJETS_IMAGINATION } from '../donnees/sujets-imagination.js';
import { gras, esc } from './outils.js';


function exoGenre(rng, ctx) {
  const s = choisirSelonTheme(rng, ctx, SUJETS_IMAGINATION);
  const bonne = s.genre;
  const choix = rng.melanger([bonne, ...rng.melanger(['Lettre', 'Récit autobiographique', 'Journal intime', 'Récit d\'anticipation', 'Dialogue de théâtre'].filter(g => g !== bonne && !(bonne.startsWith('Récit') && g.startsWith('Récit')))).slice(0, 3)]);
  return {
    cle: `imag-genre:${s.id}`,
    enonce: `<p class="passage">${esc(s.sujet)}</p><p><strong>Quel genre de texte ce sujet demande-t-il ?</strong></p>`,
    type: 'qcm',
    choix,
    reponse: bonne,
    etapes: [`${gras(esc(bonne))}.`, esc(s.analyse)],
    erreurs: []
  };
}

function exoEtape(rng, ctx) {
  const s = choisirSelonTheme(rng, ctx, SUJETS_IMAGINATION);
  let melange;
  do { melange = rng.melanger(s.plan.map((_, i) => i)); } while (melange.every((x, k) => x === k));
  return {
    cle: `imag-plan:${s.id}`,
    enonce: `<p class="passage">${esc(s.sujet)}</p><p><strong>Remets dans l'ordre les étapes d'un plan possible.</strong></p>`,
    type: 'ordre',
    consigneOrdre: 'Touche les étapes <strong>dans l\'ordre</strong> du texte.',
    items: melange.map(i => s.plan[i]),
    reponse: s.plan.map((_, k) => melange.indexOf(k)),
    etapes: [s.plan.map((e, k) => `${k + 1}. ${esc(e)}`).join('<br>')],
    erreurs: []
  };
}

export const banque = {
  id: 'imagination',
  titre: 'La rédaction d\'imagination',
  discipline: 'francais',
  resume: 'Lettre, récit, suite de texte : respecter la situation, construire le récit, insérer description et dialogue (au moins 35 lignes).',
  essentiel: [
    'Au brevet, le sujet d\'imagination vaut <strong>40 points</strong> et fait <strong>au moins 35 lignes</strong> (ou 20 vers si l\'on écrit en vers).',
    'Analyse le sujet : <strong>qui</strong> parle ? <strong>à qui</strong> ? <strong>quand</strong> et <strong>où</strong> ? Quel <strong>genre</strong> (lettre, récit, journal) ? Quel <strong>registre</strong> (lyrique, pathétique, dramatique…) ?',
    'Le texte doit <strong>s\'appuyer sur le texte du sujet</strong> : mêmes personnages, même époque, même situation.',
    'Construis un récit en étapes : situation, événement, péripéties, fin. Varie <strong>narration</strong>, <strong>description</strong> et <strong>dialogue</strong>.',
    'Maîtrise les temps : <strong>passé simple</strong> (actions) et <strong>imparfait</strong> (description) dans un récit au passé.'
  ],
  cartes: [
    { titre: 'La lettre', contenu: '<ul><li>En haut : <strong>lieu et date</strong>.</li><li><strong>Formule d\'appel</strong> : « Ma chère Mercédès, ».</li><li>Corps de la lettre : « je » s\'adresse à « tu » ou « vous ».</li><li><strong>Formule finale</strong> (« Je t\'embrasse de tout mon cœur ») et <strong>signature</strong>.</li></ul>' },
    { titre: 'Le dialogue', contenu: '<ul><li>On ouvre les <strong>guillemets</strong> au début du dialogue.</li><li>Chaque changement de personnage : retour à la ligne et <strong>tiret</strong>.</li><li>Des <strong>verbes de parole</strong> variés : murmura, s\'écria, répliqua, demanda.</li><li>On ferme les guillemets à la fin.</li></ul>' },
    { titre: 'Enrichir son récit', contenu: '<ul><li>Les <strong>cinq sens</strong> dans les descriptions.</li><li>Des <strong>figures de style</strong> : comparaison, personnification, gradation.</li><li>Les <strong>pensées</strong> et <strong>émotions</strong> du personnage.</li><li>Des connecteurs de temps : soudain, aussitôt, peu après, enfin.</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Narration', definition: 'Partie du texte qui raconte les actions, souvent au passé simple.' },
    { mot: 'Description', definition: 'Partie du texte qui présente un lieu, un personnage ou un objet, souvent à l\'imparfait.' },
    { mot: 'Péripétie', definition: 'Événement qui fait rebondir l\'histoire.' },
    { mot: 'Situation d\'énonciation', definition: 'Qui parle, à qui, où et quand : les éléments à respecter dans le texte.' },
    { mot: 'Verbe de parole', definition: 'Verbe qui introduit des paroles rapportées : dire, répondre, murmurer, s\'écrier.' }
  ],
  questions: [
    { q: 'Dans un récit au passé, quel temps utilise-t-on pour une description ?', bonne: 'L\'imparfait', fausses: ['Le passé simple', 'Le futur', 'Le subjonctif'], niveau: 1 },
    { q: 'Que doit contenir le début d\'une lettre ?', bonne: 'Le lieu, la date et une formule d\'appel', fausses: ['La signature', 'Un titre en majuscules', 'Un résumé de la lettre'], niveau: 1 },
    { q: 'Dans un dialogue, que fait-on à chaque changement de personnage ?', bonne: 'On revient à la ligne avec un tiret', fausses: ['On ferme les guillemets', 'On écrit le nom en majuscules', 'On met un point-virgule'], niveau: 1 },
    { q: 'Le sujet dit « Racontez à la première personne ». Quel pronom emploie le narrateur ?', bonne: 'je', fausses: ['il', 'on', 'vous'], niveau: 1 },
    { q: 'Un texte qui exprime l\'amour et les sentiments intimes relève du registre :', bonne: 'lyrique', fausses: ['comique', 'épique', 'didactique'], niveau: 2 },
    { q: 'Combien de lignes, au moins, pour le sujet d\'imagination du brevet (en prose) ?', bonne: '35 lignes', fausses: ['15 lignes', '25 lignes', '60 lignes'], niveau: 1 },
    { q: 'Quel verbe de parole exprime une émotion forte ?', bonne: 's\'écria', fausses: ['dit', 'fit', 'continua'], niveau: 2 },
    { q: 'Le sujet demande une suite de texte. Que faut-il respecter ?', bonne: 'Les personnages, l\'époque et le point de vue du texte', fausses: ['Seulement le titre', 'Rien : on peut tout inventer', 'Uniquement le nombre de paragraphes'], niveau: 2 },
    { q: 'Quelle phrase utilise correctement le passé simple pour une action soudaine ?', bonne: 'Soudain, la porte s\'ouvrit.', fausses: ['Soudain, la porte s\'ouvrait.', 'Soudain, la porte s\'ouvra.', 'Soudain, la porte s\'ouvrira.'], niveau: 3 }
  ],
  calculs: {
    genre: (rng, ctx) => exoGenre(rng, ctx),
    etapes: (rng, ctx) => exoEtape(rng, ctx)
  },
  modeles: {
    1: [['calc:genre', 3], ['qcm', 5], ['calc:etapes', 2]],
    2: [['calc:genre', 2], ['qcm', 5], ['calc:etapes', 3]],
    3: [['calc:genre', 2], ['qcm', 4], ['calc:etapes', 4]]
  }
};

export default fabriquer(banque);

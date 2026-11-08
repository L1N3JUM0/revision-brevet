// Français · La rédaction de réflexion : comprendre le sujet, construire un plan, trouver des exemples,
// rédiger introduction, paragraphe et conclusion. Mode « redige » : préparer un sujet pas à pas.
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { SUJETS } from '../donnees/sujets-reflexion.js';
import { gras, esc } from './outils.js';

const PLAN_DIAL = 'Un plan dialectique : oui… / mais… / (dépassement)';
const PLAN_THEM = 'Un plan thématique : plusieurs raisons ou aspects';

function exoTypePlan(rng, ctx) {
  const s = choisirSelonTheme(rng, ctx, SUJETS);
  const bonne = s.type === 'totale' ? PLAN_DIAL : PLAN_THEM;
  return {
    cle: `refl-plan:${s.id}`,
    enonce: `<p class="passage">${esc(s.sujet)}</p><p><strong>Quel type de plan convient le mieux à ce sujet ?</strong></p>`,
    type: 'qcm',
    choix: [PLAN_DIAL, PLAN_THEM, 'Un résumé de l\'œuvre étudiée', 'Une liste d\'exemples sans parties'],
    reponse: bonne,
    etapes: [
      s.type === 'totale'
        ? 'La question appelle une réponse par <strong>oui ou non</strong> (question totale) : on examine le « oui », puis le « mais », et on peut finir par une partie qui nuance.'
        : 'La question demande <strong>pourquoi</strong> ou <strong>à quoi</strong> : on organise plusieurs raisons ou aspects, du plus simple au plus fort.',
      `Plan possible : ${s.plan.map((p, k) => `${k + 1}. ${esc(p.titre)}`).join(' ; ')}.`
    ],
    erreurs: []
  };
}

function exoExemple(rng, ctx) {
  const s = choisirSelonTheme(rng, ctx, SUJETS);
  const k = rng.int(0, s.plan.length - 1);
  const arg = rng.choix(s.plan[k].arguments);
  // Leurres : des exemples d'autres sujets d'une autre entrée du programme (pas de piège ambigu)
  const autres = SUJETS.filter(x => x.entree !== s.entree).flatMap(x => x.plan.flatMap(p => p.arguments.map(a => a.exemple)));
  return {
    cle: `refl-ex:${s.id}:${arg.idee.slice(0, 25)}`,
    enonce: `<p class="doux petit">Sujet : ${esc(s.sujet)}</p><p class="passage">Argument : ${esc(arg.idee)}</p><p><strong>Quel exemple illustre le mieux cet argument ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([arg.exemple, ...rng.melanger([...new Set(autres)]).slice(0, 3)]),
    reponse: arg.exemple,
    etapes: [`${gras('Exemple')} : ${esc(arg.exemple)}`, 'Un bon exemple est précis (titre, auteur, personnage, situation) et il est <strong>expliqué</strong> : dis toujours en quoi il prouve ton argument.'],
    erreurs: []
  };
}

function exoPartie(rng, ctx) {
  const s = choisirSelonTheme(rng, ctx, SUJETS.filter(x => x.type === 'totale'));
  const k = rng.int(0, s.plan.length - 1);
  const arg = rng.choix(s.plan[k].arguments);
  return {
    cle: `refl-partie:${s.id}:${arg.idee.slice(0, 25)}`,
    enonce: `<p class="doux petit">Sujet : ${esc(s.sujet)}</p><p class="passage">${esc(arg.idee)}</p><p><strong>Dans quelle partie du plan placer cet argument ?</strong></p>`,
    type: 'qcm',
    choix: s.plan.map(p => p.titre),
    reponse: s.plan[k].titre,
    etapes: [`Partie ${k + 1} : ${gras(esc(s.plan[k].titre))}.`, `Exemple : ${esc(arg.exemple)}`],
    erreurs: []
  };
}

export const banque = {
  id: 'reflexion',
  titre: 'La rédaction de réflexion',
  discipline: 'francais',
  resume: 'Comprendre le sujet, faire un plan, trouver des exemples, rédiger l\'introduction et la conclusion (au moins 30 lignes).',
  essentiel: [
    'Au brevet, le sujet de réflexion vaut <strong>40 points</strong> et fait <strong>au moins 30 lignes</strong> : une question, à laquelle tu réponds avec des arguments et des exemples.',
    '<strong>Au brouillon (20 min)</strong> : souligne les mots-clés, reformule la question, cherche des idées pour et contre, puis classe-les en 2 ou 3 parties.',
    'Question <strong>fermée</strong> (« Faut-il… ? ») → plan <strong>dialectique</strong> (oui / mais / nuance). Question <strong>ouverte</strong> (« Pourquoi… ? ») → plan <strong>thématique</strong>.',
    'Chaque paragraphe : <strong>argument</strong> → <strong>exemple</strong> précis (œuvre, film, chanson, expérience) → <strong>explication</strong> → petite phrase de bilan.',
    'Les exemples peuvent venir de tes <strong>lectures</strong>, de ta <strong>culture</strong> (cinéma, musique…) et de ton <strong>expérience</strong>. Varie-les.'
  ],
  cartes: [
    { titre: 'L\'introduction (4 étapes)', contenu: '<ol><li><strong>Amorce</strong> : une idée générale, une citation, un fait d\'actualité.</li><li><strong>Présentation du sujet</strong>.</li><li><strong>Problématique</strong> : la question reformulée.</li><li><strong>Annonce du plan</strong> : « Nous verrons d\'abord…, puis…, enfin… ».</li></ol>' },
    { titre: 'Les connecteurs logiques', contenu: '<ul><li>Ajouter : d\'abord, ensuite, de plus, enfin.</li><li>Illustrer : par exemple, ainsi, comme le montre…</li><li>Expliquer : en effet, car, puisque.</li><li>Opposer : cependant, pourtant, néanmoins, mais.</li><li>Concéder : certes… mais…</li><li>Conclure : donc, en définitive, en conclusion.</li></ul>' },
    { titre: 'La conclusion (2 étapes)', contenu: '<ol><li><strong>Bilan</strong> : la réponse à la question, en reprenant les grandes idées.</li><li><strong>Ouverture</strong> : une question plus large ou un lien avec un autre sujet.</li></ol><p class="doux petit">Pas de nouvel argument dans la conclusion.</p>' }
  ],
  vocabulaire: [
    { mot: 'Problématique', definition: 'Question que pose le sujet, reformulée avec précision au début du devoir.' },
    { mot: 'Argument', definition: 'Idée qui sert à soutenir une réponse à la question posée.' },
    { mot: 'Exemple', definition: 'Fait précis (œuvre, personnage, événement) qui illustre un argument.' },
    { mot: 'Plan dialectique', definition: 'Organisation en thèse, antithèse puis nuance, pour répondre à une question fermée.' },
    { mot: 'Plan thématique', definition: 'Organisation en plusieurs aspects ou raisons, pour répondre à une question ouverte.' },
    { mot: 'Concession', definition: 'Fait de reconnaître une partie de l\'avis contraire avant de le dépasser (certes… mais…).' }
  ],
  questions: [
    { q: 'Quel connecteur introduit une opposition ?', bonne: 'cependant', fausses: ['de plus', 'par exemple', 'en effet'], niveau: 1 },
    { q: 'Quel connecteur introduit une explication ?', bonne: 'en effet', fausses: ['cependant', 'enfin', 'pourtant'], niveau: 1 },
    { q: 'Que contient une conclusion ?', bonne: 'Un bilan puis une ouverture', fausses: ['Un nouvel argument', 'La recopie de l\'introduction', 'Seulement une citation'], niveau: 1 },
    { q: 'Combien de lignes, au moins, pour le sujet de réflexion du brevet ?', bonne: '30 lignes', fausses: ['10 lignes', '20 lignes', '50 lignes'], niveau: 1 },
    { q: 'Quel est le meilleur exemple dans une rédaction ?', bonne: 'Un exemple précis et expliqué (titre, auteur, situation)', fausses: ['« Comme dans un livre que j\'ai lu »', 'Une simple liste de titres', 'Un exemple inventé sans rapport avec le sujet'], niveau: 2 },
    { q: '« Certes, le rire divertit, mais il fait aussi réfléchir. » Quel mouvement de pensée ?', bonne: 'Une concession', fausses: ['Une cause', 'Une conséquence', 'Une définition'], niveau: 2 },
    { q: 'Dans une rédaction de réflexion, peut-on employer « je » ?', bonne: 'Oui, surtout pour donner son avis et son expérience, avec un ton mesuré', fausses: ['Jamais', 'Seulement dans l\'introduction', 'Seulement dans les exemples inventés'], niveau: 3, explication: 'Le sujet de référence demande « Selon vous… » : l\'engagement personnel est attendu, mais argumenté.' }
  ],
  sequences: [
    { titre: 'Introduction', consigne: 'Remets les étapes de l\'introduction dans l\'ordre.', etapes: ['L\'amorce', 'La présentation du sujet', 'La problématique', 'L\'annonce du plan'] },
    { titre: 'Paragraphe argumenté', consigne: 'Remets les étapes d\'un paragraphe argumenté dans l\'ordre.', etapes: ['L\'argument', 'L\'exemple précis', 'L\'explication de l\'exemple', 'La phrase de bilan'] },
    { titre: 'Méthode du jour J', consigne: 'Remets dans l\'ordre le travail de la rédaction au brevet.', etapes: ['Analyser le sujet et ses mots-clés', 'Chercher des idées et des exemples au brouillon', 'Faire le plan', 'Rédiger l\'introduction et la conclusion au brouillon', 'Rédiger au propre', 'Relire l\'orthographe'] }
  ],
  calculs: {
    typePlan: (rng, ctx) => exoTypePlan(rng, ctx),
    exemple: (rng, ctx) => exoExemple(rng, ctx),
    partie: (rng, ctx) => exoPartie(rng, ctx)
  },
  modeles: {
    1: [['calc:typePlan', 3], ['calc:exemple', 3], ['qcm', 3], ['sequence', 1]],
    2: [['calc:typePlan', 2], ['calc:exemple', 3], ['calc:partie', 2], ['qcm', 2], ['sequence', 1]],
    3: [['calc:exemple', 4], ['calc:partie', 3], ['qcm', 2], ['sequence', 1]]
  }
};

export default fabriquer(banque);

// Français · Comprendre et interpréter un texte : la méthode des réponses rédigées (citer, analyser,
// interpréter), le texte et l'image. Mode « redige » : trois textes complets avec réponses modèles.
import { fabriquer } from '../../sciences/generators/fabrique.js';

export const banque = {
  id: 'comprendre',
  titre: 'Comprendre un texte',
  discipline: 'francais',
  resume: 'Répondre aux questions du brevet : réponses intégralement rédigées, citations intégrées, interprétation, texte et image.',
  essentiel: [
    'Au brevet, la partie compréhension vaut <strong>32 points</strong> : 6 questions sur un texte littéraire et une image. « Toutes vos réponses doivent être <strong>intégralement rédigées</strong>. »',
    'Une bonne réponse suit la méthode <strong>idée → citation → analyse</strong> : j\'affirme, je prouve avec le texte, j\'explique.',
    'La citation est <strong>courte</strong>, entre <strong>guillemets</strong>, et <strong>intégrée</strong> à ta phrase. Les coupures se notent […].',
    'Quand on demande « deux éléments de réponse », donne-en <strong>deux</strong>, chacun justifié par une citation.',
    'Question <strong>texte et image</strong> : décris l\'image (genre, couleurs, personnages, composition), puis relie-la précisément au texte avec au moins deux arguments.'
  ],
  cartes: [
    { titre: 'Une réponse modèle', contenu: '<p class="doux petit">Question : comment peut-on qualifier l\'attitude de Dantès ?</p><p class="redaction">Dantès se montre d\'abord <strong>calme</strong> (idée) : il répond « d\'une voix calme et sonore » (citation). Cette sérénité montre qu\'il n\'a rien à cacher (analyse).</p>' },
    { titre: 'Les verbes de consigne', contenu: '<ul><li><strong>Relevez</strong> : recopier des mots du texte, entre guillemets.</li><li><strong>Justifiez</strong> : prouver avec des citations.</li><li><strong>Expliquez</strong> : dire avec ses mots le sens et l\'effet.</li><li><strong>Analysez</strong> : étudier comment c\'est écrit (figures, temps, vocabulaire) et pourquoi.</li><li><strong>Interprétez</strong> : donner son avis argumenté sur le sens du texte.</li></ul>' },
    { titre: 'Analyser une image', contenu: '<ul><li>La <strong>nature</strong> : tableau, caricature, photographie, affiche (auteur, date).</li><li>Ce que l\'on <strong>voit</strong> : premier plan, arrière-plan, personnages, couleurs, lumière.</li><li>L\'<strong>intention</strong> : faire rire, dénoncer, émouvoir.</li><li>Le <strong>lien</strong> avec le texte : points communs et différences.</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Citation', definition: 'Extrait exact du texte, recopié entre guillemets pour prouver une idée.' },
    { mot: 'Interprétation', definition: 'Explication personnelle et argumentée du sens d\'un texte.' },
    { mot: 'Caricature', definition: 'Dessin qui exagère les traits d\'une personne pour s\'en moquer ou dénoncer.' },
    { mot: 'Protagoniste', definition: 'Personnage principal d\'une scène ou d\'une histoire.' },
    { mot: 'Narrateur', definition: 'Voix qui raconte l\'histoire (à ne pas confondre avec l\'auteur).' }
  ],
  questions: [
    { q: 'Quelle réponse intègre correctement une citation ?', bonne: 'Dantès reste poli : il salue son juge « avec une politesse aisée ».', fausses: ['Dantès reste poli. « Avec une politesse aisée. »', 'Dantès reste poli avec une politesse aisée ligne 17.', '« Le jeune homme était toujours pâle mais calme et souriant ; il salua son juge avec une politesse aisée »'], niveau: 1, explication: 'La citation est courte, entre guillemets, et intégrée dans une phrase qui l\'explique.' },
    { q: 'Que signifie « Toutes vos réponses doivent être intégralement rédigées » ?', bonne: 'Répondre par des phrases complètes et construites', fausses: ['Répondre par des mots-clés', 'Recopier le texte', 'Faire des listes à tirets'], niveau: 1 },
    { q: 'La question demande « deux éléments de réponse justifiés par une citation ». Que faire ?', bonne: 'Donner deux idées, chacune prouvée par une citation', fausses: ['Donner une idée et deux citations', 'Recopier deux phrases du texte', 'Donner deux idées sans citation'], niveau: 1 },
    { q: 'Comment signaler qu\'on a coupé une partie de la citation ?', bonne: 'Avec des crochets […]', fausses: ['Avec des parenthèses (…)', 'Avec un tiret —', 'On ne le signale pas'], niveau: 2 },
    { q: 'Dans une question d\'interprétation, que valorisent les correcteurs ?', bonne: 'Une réponse nuancée, appuyée sur des analyses précises', fausses: ['Une réponse très courte', 'Le résumé complet du texte', 'Une réponse sans citation pour être plus personnelle'], niveau: 2 },
    { q: 'Quel verbe de consigne demande d\'étudier les procédés d\'écriture et leur effet ?', bonne: 'Analysez', fausses: ['Relevez', 'Recopiez', 'Résumez'], niveau: 2 },
    { q: 'Le sujet de référence associe le texte de Dumas à une caricature de Daumier (Les Gens de justice). Que cherche à montrer une caricature ?', bonne: 'Elle exagère les traits pour se moquer ou dénoncer', fausses: ['Elle reproduit fidèlement la réalité', 'Elle illustre un conte pour enfants', 'Elle décore un livre'], niveau: 3 },
    { q: 'Pour comparer un texte et une image, quelle démarche est la bonne ?', bonne: 'Décrire l\'image, puis relier chaque détail à un passage précis du texte', fausses: ['Décrire seulement l\'image', 'Résumer seulement le texte', 'Dire si l\'image est belle'], niveau: 3 }
  ],
  vraiFaux: [
    { texte: 'Une citation doit toujours être expliquée.', vrai: true, explication: 'Une citation seule ne prouve rien : il faut dire ce qu\'elle montre.' },
    { texte: 'On peut répondre à une question du brevet par une simple liste de mots.', vrai: false, explication: 'Les réponses doivent être intégralement rédigées.' },
    { texte: 'Le narrateur est toujours l\'auteur du texte.', vrai: false, explication: 'Le narrateur est la voix qui raconte ; il ne se confond avec l\'auteur que dans l\'autobiographie.' }
  ],
  sequences: [
    { titre: 'Réponse rédigée', consigne: 'Remets dans l\'ordre les étapes d\'une réponse rédigée.', etapes: ['Reprendre la question dans une phrase de réponse', 'Donner l\'idée principale', 'La prouver par une citation entre guillemets', 'Expliquer ce que montre la citation'] }
  ]
};

export default fabriquer(banque);

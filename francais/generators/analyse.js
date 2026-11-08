// Français · Les outils d'analyse : genres, registres, narrateur et point de vue, discours rapporté, versification.
import { fabriquer } from '../../sciences/generators/fabrique.js';

export const banque = {
  id: 'analyse',
  titre: 'Les outils d\'analyse',
  discipline: 'francais',
  resume: 'Genres, registres, narrateur et point de vue, paroles rapportées, versification : le vocabulaire pour analyser un texte.',
  essentiel: [
    'Le <strong>genre</strong> : roman, nouvelle, théâtre, poésie, autobiographie, conte, fable…',
    'Le <strong>registre</strong> : l\'effet que le texte veut produire (lyrique : émotion personnelle ; pathétique : pitié ; comique : rire ; épique : admiration…).',
    'Le <strong>point de vue</strong> (ou focalisation) : interne (on voit par les yeux d\'un personnage), externe (comme une caméra), omniscient (le narrateur sait tout).',
    'Les <strong>paroles rapportées</strong> : discours direct (guillemets, tirets), indirect (« il dit que… »), indirect libre (sans verbe de parole ni guillemets).',
    'En poésie : le <strong>vers</strong>, la <strong>strophe</strong> (quatrain, tercet), la <strong>rime</strong> (plates AABB, croisées ABAB, embrassées ABBA), le <strong>sonnet</strong> (2 quatrains + 2 tercets).'
  ],
  cartes: [
    { titre: 'Les registres', contenu: '<ul><li><strong>Lyrique</strong> : expression des sentiments personnels (je, exclamations).</li><li><strong>Pathétique</strong> : susciter la pitié, la compassion.</li><li><strong>Tragique</strong> : un personnage écrasé par un destin inévitable.</li><li><strong>Épique</strong> : exploits, combats, héros plus grands que nature.</li><li><strong>Comique</strong> : faire rire. <strong>Satirique</strong> : se moquer pour dénoncer.</li><li><strong>Fantastique</strong> : hésitation entre explication rationnelle et surnaturelle.</li><li><strong>Polémique</strong> : attaquer vivement une idée ou une personne.</li></ul>' },
    { titre: 'Compter les syllabes d\'un vers', contenu: '<ul><li>Le « e » muet se prononce devant une consonne, pas devant une voyelle ni en fin de vers.</li><li><strong>Alexandrin</strong> : 12 syllabes · <strong>décasyllabe</strong> : 10 · <strong>octosyllabe</strong> : 8.</li><li>« De/main/, dès/ l\'au/be, à/ l\'heu/re où/ blan/chit/ la/ cam/pagne » : 12 syllabes.</li></ul>' },
    { titre: 'Le narrateur', contenu: '<ul><li><strong>Narrateur interne</strong> : il est un personnage de l\'histoire (il dit « je »).</li><li><strong>Narrateur externe</strong> : il raconte de l\'extérieur (il, elle).</li><li>Ne confonds pas l\'<strong>auteur</strong> (la personne réelle qui écrit) et le <strong>narrateur</strong> (la voix qui raconte). Dans une autobiographie, ils sont la même personne.</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Autobiographie', definition: 'Récit qu\'une personne réelle fait de sa propre vie (auteur = narrateur = personnage principal).' },
    { mot: 'Nouvelle', definition: 'Récit bref, avec peu de personnages, souvent une chute inattendue.' },
    { mot: 'Apologue', definition: 'Court récit qui illustre une morale ou une leçon (fable, conte philosophique).' },
    { mot: 'Tirade', definition: 'Longue réplique d\'un personnage de théâtre.' },
    { mot: 'Didascalie', definition: 'Indication de mise en scène écrite par l\'auteur de théâtre (souvent en italique).' },
    { mot: 'Quatrain', definition: 'Strophe de quatre vers.' },
    { mot: 'Tercet', definition: 'Strophe de trois vers.' },
    { mot: 'Enjambement', definition: 'Phrase qui se poursuit sur le vers suivant sans pause.' },
    { mot: 'Focalisation', definition: 'Point de vue à partir duquel l\'histoire est racontée (interne, externe, omnisciente).' },
    { mot: 'Dystopie', definition: 'Récit d\'anticipation qui décrit une société future cauchemardesque.' },
    { mot: 'Satire', definition: 'Texte qui se moque des défauts d\'une personne ou d\'une société pour les dénoncer.' }
  ],
  questions: [
    { q: 'Un texte qui exprime les sentiments personnels du poète relève du registre :', bonne: 'lyrique', fausses: ['épique', 'comique', 'polémique'], niveau: 1 },
    { q: 'Un récit de combats héroïques, avec des exploits plus grands que nature, relève du registre :', bonne: 'épique', fausses: ['lyrique', 'pathétique', 'didactique'], niveau: 1 },
    { q: 'Un texte qui cherche à susciter la pitié du lecteur relève du registre :', bonne: 'pathétique', fausses: ['comique', 'épique', 'fantastique'], niveau: 1 },
    { q: 'Combien de vers compte un sonnet ?', bonne: '14', fausses: ['12', '10', '16'], niveau: 1 },
    { q: 'Comment s\'organise un sonnet ?', bonne: 'Deux quatrains puis deux tercets', fausses: ['Trois quatrains puis un distique', 'Quatre tercets', 'Deux tercets puis deux quatrains'], niveau: 2 },
    { q: 'Combien de syllabes compte un alexandrin ?', bonne: '12', fausses: ['8', '10', '14'], niveau: 1 },
    { q: 'Des rimes disposées ABAB sont des rimes :', bonne: 'croisées', fausses: ['plates', 'embrassées', 'suivies'], niveau: 1 },
    { q: 'Des rimes disposées ABBA sont des rimes :', bonne: 'embrassées', fausses: ['croisées', 'plates', 'alternées'], niveau: 1 },
    { q: '« campagne / attends / montagne / longtemps » (Hugo, « Demain, dès l\'aube ») : quelles rimes ?', bonne: 'Croisées (ABAB)', fausses: ['Plates (AABB)', 'Embrassées (ABBA)', 'Il n\'y a pas de rimes'], niveau: 2 },
    { q: 'Dans « Il lui dit qu\'il partirait le lendemain », les paroles sont rapportées au :', bonne: 'discours indirect', fausses: ['discours direct', 'discours indirect libre', 'discours narrativisé'], niveau: 2 },
    { q: 'Quel indice signale le discours direct ?', bonne: 'Des guillemets ou des tirets', fausses: ['La conjonction « que »', 'L\'absence de ponctuation', 'L\'emploi du conditionnel'], niveau: 1 },
    { q: 'Le lecteur découvre l\'histoire par les yeux et les pensées d\'un seul personnage : c\'est une focalisation…', bonne: 'interne', fausses: ['externe', 'omnisciente', 'zéro'], niveau: 2 },
    { q: 'Le narrateur connaît les pensées de tous les personnages, leur passé et leur avenir : c\'est un point de vue…', bonne: 'omniscient', fausses: ['interne', 'externe', 'lyrique'], niveau: 2 },
    { q: 'Dans une autobiographie, qui est le narrateur ?', bonne: 'L\'auteur lui-même, qui raconte sa vie', fausses: ['Un personnage inventé', 'Un témoin extérieur', 'Le lecteur'], niveau: 1 },
    { q: 'Qu\'est-ce qu\'un pacte autobiographique ?', bonne: 'L\'engagement de l\'auteur à dire la vérité sur sa vie', fausses: ['Un contrat avec l\'éditeur', 'Une promesse de fin heureuse', 'La dédicace du livre'], niveau: 3 },
    { q: 'Le registre qui fait hésiter le lecteur entre une explication rationnelle et surnaturelle est :', bonne: 'le fantastique', fausses: ['le merveilleux', 'l\'épique', 'le tragique'], niveau: 2 },
    { q: 'Un personnage de tragédie est écrasé par un destin auquel il ne peut échapper : c\'est le registre…', bonne: 'tragique', fausses: ['pathétique', 'comique', 'satirique'], niveau: 3, explication: 'Dans Antigone d\'Anouilh, le Prologue annonce dès le début que l\'héroïne va mourir : c\'est le tragique.' },
    { q: 'Une fable, un conte philosophique comme Candide, sont des :', bonne: 'apologues', fausses: ['autobiographies', 'tragédies', 'sonnets'], niveau: 3 },
    { q: 'Une phrase qui déborde sur le vers suivant forme :', bonne: 'un enjambement', fausses: ['une rime', 'une césure', 'une strophe'], niveau: 2 },
    { q: 'Au théâtre, comment appelle-t-on une réplique qu\'un personnage dit pour lui seul, que les autres n\'entendent pas ?', bonne: 'Un aparté', fausses: ['Une tirade', 'Une didascalie', 'Un dialogue'], niveau: 3 },
    { q: 'Quel est le temps habituel d\'un récit au passé pour les actions de premier plan ?', bonne: 'Le passé simple', fausses: ['L\'imparfait', 'Le conditionnel', 'Le présent de vérité générale'], niveau: 1 },
    { q: 'Un poème sans rimes régulières ni nombre fixe de syllabes est écrit en :', bonne: 'vers libres', fausses: ['alexandrins', 'prose rimée', 'sonnet'], niveau: 2, explication: 'Le poème de Supervielle du sujet de référence est en vers libres.' }
  ],
  vraiFaux: [
    { texte: 'Le narrateur et l\'auteur d\'un roman sont toujours la même personne.', vrai: false, explication: 'Le narrateur est la voix qui raconte ; l\'auteur, la personne réelle. Ils ne se confondent que dans l\'autobiographie.' },
    { texte: 'Le « e » muet ne se compte pas en fin de vers.', vrai: true, explication: 'En fin de vers, le « e » muet ne se prononce jamais.' },
    { texte: 'Une didascalie est prononcée par les comédiens.', vrai: false, explication: 'C\'est une indication de mise en scène : elle n\'est pas dite sur scène.' },
    { texte: 'Le discours indirect libre n\'utilise ni guillemets ni verbe introducteur.', vrai: true, explication: 'Les paroles ou pensées se mêlent au récit, sans « il dit que » ni guillemets.' },
    { texte: 'Le registre satirique se moque pour dénoncer.', vrai: true, explication: 'La satire ridiculise les travers d\'une personne ou d\'une société.' }
  ],
  classements: [
    { question: 'À quel genre appartient cette œuvre ?', groupes: [
      { nom: 'Théâtre', items: ['Antigone (Anouilh)', 'Rhinocéros (Ionesco)', 'Le Cid (Corneille)'] },
      { nom: 'Roman ou récit', items: ['Le Comte de Monte-Cristo (Dumas)', 'La Promesse de l\'aube (Gary)', '1984 (Orwell)'] },
      { nom: 'Poésie', items: ['Les Contemplations (Hugo)', 'Paroles (Prévert)', 'Alcools (Apollinaire)'] }
    ] },
    { question: 'Quel est le registre dominant ?', groupes: [
      { nom: 'Lyrique', items: ['Un poème où le poète pleure sa fille disparue', 'Une lettre d\'amour enflammée'] },
      { nom: 'Épique', items: ['Le récit d\'une bataille où un héros affronte seul cent ennemis', 'Ulysse terrassant le Cyclope'] },
      { nom: 'Comique', items: ['Un valet qui se cache sous la table et éternue', 'Un quiproquo entre deux jumeaux'] }
    ] }
  ],
  sequences: [
    { titre: 'Le sonnet', consigne: 'Remets les strophes d\'un sonnet dans l\'ordre.', etapes: ['Premier quatrain (4 vers)', 'Second quatrain (4 vers)', 'Premier tercet (3 vers)', 'Second tercet (3 vers)'] }
  ]
};

export default fabriquer(banque);

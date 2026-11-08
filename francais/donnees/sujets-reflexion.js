// Sujets de réflexion (rédaction, 40 points, au moins 30 lignes) avec plan détaillé et modèles rédigés.
// Format des sujets de référence 2027 : une question, des exemples tirés des œuvres lues,
// de la culture et de l'expérience personnelle (cinéma, musique…).
// totale : question fermée (oui / non) → plan dialectique ; ouverte (pourquoi, à quoi…) → plan thématique.

export const SUJETS = [
  {
    id: 'premieres-impressions', reference: true, entree: 'raconter', themes: [],
    sujet: 'Selon vous, lorsque l\'on rencontre quelqu\'un, faut-il se fier à ses premières impressions ?',
    type: 'totale',
    mots: [['première impression', 'premières impressions'], ['rencontre', 'rencontrer'], ['se fier', 'confiance', 'fier']],
    reformulation: 'Le sujet demande si l\'on peut faire confiance à ce que l\'on ressent au premier regard sur une personne. Une première impression est l\'idée immédiate que l\'on se fait de quelqu\'un ; se fier, c\'est lui faire confiance pour juger.',
    plan: [
      { titre: 'Oui, les premières impressions disent souvent quelque chose de vrai', arguments: [
        { idee: 'Notre intuition repère vite des signes réels : le regard, l\'attitude, la politesse.', exemple: 'Dans Le Comte de Monte-Cristo, Villefort lit tout de suite l\'innocence de Dantès sur son visage, et il a raison.' },
        { idee: 'Elles nous protègent parfois d\'une personne malveillante.', exemple: 'Un malaise ressenti face à un inconnu sur un réseau social peut éviter un vrai danger.' }
      ] },
      { titre: 'Mais elles peuvent nous tromper', arguments: [
        { idee: 'Elles reposent sur les apparences et les préjugés.', exemple: 'Dans Frankenstein, la créature est rejetée à cause de sa laideur alors qu\'elle est d\'abord douce et généreuse.' },
        { idee: 'Une personne timide ou stressée peut donner une mauvaise image d\'elle-même.', exemple: 'Un nouvel élève silencieux le premier jour peut devenir un ami fidèle.' }
      ] },
      { titre: 'Il faut donc les vérifier avec le temps', arguments: [
        { idee: 'Une impression est un point de départ, pas un jugement définitif.', exemple: 'Dans Orgueil et préjugés de Jane Austen, Elizabeth déteste Darcy au premier bal, avant de découvrir sa vraie valeur.' }
      ] }
    ],
    intro: 'On dit souvent qu\'« on n\'a jamais une deuxième chance de faire une bonne première impression ». Pourtant, ce que l\'on ressent au premier regard sur une personne est-il fiable ? Faut-il se fier à ses premières impressions lorsque l\'on rencontre quelqu\'un ? Nous verrons d\'abord qu\'elles disent souvent quelque chose de vrai, puis qu\'elles peuvent nous tromper, avant de montrer qu\'il faut les vérifier avec le temps.',
    paragraphe: 'Tout d\'abord, nos premières impressions reposent souvent sur des signes réels. En effet, le regard, l\'attitude ou la politesse d\'une personne nous renseignent rapidement sur son caractère. Ainsi, dans Le Comte de Monte-Cristo d\'Alexandre Dumas, le magistrat Villefort reconnaît immédiatement « l\'intelligence », « le courage » et « la franchise » sur le visage de Dantès. Son impression est juste, puisque le jeune marin est innocent. Cet exemple montre que l\'intuition peut être un guide précieux, à condition de l\'écouter.',
    conclusion: 'En définitive, les premières impressions ne sont ni toujours vraies ni toujours fausses. Elles peuvent nous alerter, mais elles reposent aussi sur des apparences trompeuses. Il faut donc les considérer comme un point de départ et prendre le temps de connaître vraiment l\'autre. Cette réflexion invite peut-être à se demander comment, nous aussi, nous sommes perçus par les autres.',
    oeuvres: ['monte-cristo', 'frankenstein']
  },
  {
    id: 'voyager', reference: true, entree: 'poesie', themes: ['voyages'],
    sujet: 'La poésie, et plus généralement la littérature et les arts, permettent-ils de voyager ?',
    type: 'totale',
    mots: [['voyager', 'voyage'], ['poésie', 'poème', 'poète'], ['littérature', 'livre', 'arts', 'art']],
    reformulation: 'Le sujet demande si les œuvres (poèmes, romans, films, tableaux, musique) peuvent nous faire voyager. Le mot « voyager » peut se comprendre au sens propre (découvrir des lieux) et au sens figuré (voyager dans le temps, dans l\'imaginaire, dans l\'esprit d\'un autre).',
    plan: [
      { titre: 'Oui, les œuvres nous font découvrir des lieux lointains', arguments: [
        { idee: 'Les descriptions et les images transportent le lecteur.', exemple: 'Dans Débarcadères, Supervielle fait sentir la monotonie et la menace de l\'océan pendant une traversée.' },
        { idee: 'Les romans d\'aventures font le tour du monde.', exemple: 'Jules Verne, Le Tour du monde en quatre-vingts jours : le lecteur traverse les continents avec Phileas Fogg.' }
      ] },
      { titre: 'Elles nous font aussi voyager dans le temps et dans l\'imaginaire', arguments: [
        { idee: 'On découvre d\'autres époques.', exemple: 'Le Comte de Monte-Cristo plonge le lecteur dans la France de 1815.' },
        { idee: 'On voyage dans l\'esprit d\'un autre, dans des mondes inventés.', exemple: 'La Planète des singes emmène sur une planète imaginaire ; un manga ou un film fait vivre d\'autres vies.' }
      ] },
      { titre: 'Mais ce voyage ne remplace pas l\'expérience réelle', arguments: [
        { idee: 'Rien ne remplace les sensations du vrai voyage, mais l\'art donne envie de partir.', exemple: 'Baudelaire, « L\'Invitation au voyage », rêve d\'un pays idéal : le poème fait naître le désir du départ.' }
      ] }
    ],
    intro: 'Un lecteur peut traverser l\'océan sans quitter sa chambre. Mais lire un poème ou regarder un film, est-ce vraiment voyager ? La poésie, et plus généralement la littérature et les arts, permettent-ils de voyager ? Nous montrerons d\'abord qu\'ils nous font découvrir des lieux lointains, puis qu\'ils nous emmènent dans le temps et l\'imaginaire, avant de nous demander s\'ils peuvent remplacer un vrai voyage.',
    paragraphe: 'D\'abord, les œuvres nous font découvrir des lieux que nous ne connaissons pas. En effet, grâce aux descriptions et aux images, le lecteur voit, entend et ressent un paysage. Par exemple, dans le poème de Supervielle extrait de Débarcadères, le navire « s\'enfonce dans l\'eau pénible » et l\'horizon reste « monocorde » : on ressent la longueur et la monotonie de la traversée. Ainsi, le poème nous fait vivre le voyage de l\'intérieur, comme si nous étions à bord.',
    conclusion: 'Pour conclure, la littérature et les arts sont de véritables moyens de voyager, dans l\'espace comme dans le temps et l\'imaginaire. Ils ne remplacent pas toujours l\'expérience réelle, mais ils l\'enrichissent et donnent envie de partir. Finalement, chaque lecture est peut-être déjà un voyage vers les autres.',
    oeuvres: ['fleurs-mal', 'planete-singes']
  },
  {
    id: 'raconter-vie', entree: 'raconter', themes: ['famille'],
    sujet: 'Pourquoi raconter sa vie ?',
    type: 'ouverte',
    mots: [['raconter', 'récit', 'écrire'], ['vie', 'souvenir', 'souvenirs'], ['autobiographie', 'soi']],
    reformulation: 'Le sujet demande quelles raisons poussent une personne à écrire le récit de sa propre vie, comme dans une autobiographie, un journal ou des mémoires.',
    plan: [
      { titre: 'Pour mieux se connaître', arguments: [
        { idee: 'Écrire aide à comprendre qui l\'on est et d\'où l\'on vient.', exemple: 'Montaigne, Essais : « Je suis moi-même la matière de mon livre ».' },
        { idee: 'On peut aussi avouer ses fautes et chercher la vérité sur soi.', exemple: 'Rousseau, Les Confessions : l\'épisode du ruban volé.' }
      ] },
      { titre: 'Pour témoigner', arguments: [
        { idee: 'Raconter sa vie permet de transmettre une expérience historique.', exemple: 'Joseph Joffo, Un sac de billes : un enfant juif sous l\'Occupation.' },
        { idee: 'Le témoignage combat l\'oubli.', exemple: 'Le Journal d\'Anne Frank, publié par son père en 1947.' }
      ] },
      { titre: 'Pour rendre hommage et garder vivants ceux qu\'on a perdus', arguments: [
        { idee: 'Écrire, c\'est faire revivre les absents.', exemple: 'Romain Gary, La Promesse de l\'aube, hommage à sa mère ; Perec, W ou le souvenir d\'enfance, écrit pour ses parents disparus.' }
      ] }
    ],
    intro: 'Journal intime, autobiographie, vidéos où l\'on raconte sa journée : jamais on n\'a autant parlé de soi. Mais quelles raisons poussent quelqu\'un à raconter sa vie ? Nous verrons qu\'on le fait pour mieux se connaître, pour témoigner, et enfin pour rendre hommage à ceux que l\'on a aimés.',
    paragraphe: 'Tout d\'abord, raconter sa vie permet de témoigner d\'événements historiques. En effet, un récit personnel rend l\'Histoire plus concrète et plus émouvante qu\'un manuel. Par exemple, dans Un sac de billes, Joseph Joffo raconte comment, à dix ans, il a fui avec son frère à travers la France occupée pour échapper aux nazis. Grâce à son regard d\'enfant, le lecteur comprend de l\'intérieur la peur et le courage des familles juives persécutées. Ainsi, le récit de soi devient un devoir de mémoire.',
    conclusion: 'En conclusion, on raconte sa vie pour se comprendre, pour témoigner et pour rendre hommage. Ces raisons se mêlent souvent dans une même œuvre. L\'écriture de soi n\'est donc pas seulement un regard sur soi-même : elle est aussi un cadeau fait aux autres.',
    oeuvres: ['confessions', 'sac-billes', 'anne-frank', 'promesse-aube', 'w']
  },
  {
    id: 'rire-denoncer', entree: 'denoncer', themes: [],
    sujet: 'Le rire est-il une arme efficace pour dénoncer ?',
    type: 'totale',
    mots: [['rire', 'humour', 'comique'], ['dénoncer', 'critiquer', 'dénonciation'], ['arme', 'efficace']],
    reformulation: 'Le sujet demande si faire rire (humour, ironie, caricature, satire) permet vraiment de critiquer une injustice et de faire réagir le lecteur ou le spectateur.',
    plan: [
      { titre: 'Oui, le rire attire et ridiculise', arguments: [
        { idee: 'Le rire rend la critique agréable à lire et touche un large public.', exemple: 'Voltaire, Candide : les aventures absurdes du héros font rire tout en dénonçant la guerre et le fanatisme.' },
        { idee: 'Il ridiculise les puissants, qui perdent leur prestige.', exemple: 'Orwell, La Ferme des animaux : les cochons qui marchent sur deux pattes caricaturent les dictateurs.' }
      ] },
      { titre: 'Mais le rire a ses limites', arguments: [
        { idee: 'On peut rire sans réfléchir, et oublier le message.', exemple: 'Une caricature peut amuser sans faire changer d\'avis.' },
        { idee: 'Certains sujets graves demandent l\'émotion plutôt que le rire.', exemple: 'Hugo choisit le pathétique dans Le Dernier Jour d\'un condamné pour combattre la peine de mort.' }
      ] },
      { titre: 'Le rire est efficace quand il fait réfléchir', arguments: [
        { idee: 'Un rire qui inquiète pousse à s\'interroger.', exemple: 'Ionesco, Rhinocéros : l\'absurdité de la transformation fait sourire, puis fait peur.' }
      ] }
    ],
    intro: 'Molière affirmait que le devoir de la comédie est de « corriger les hommes en les divertissant ». Mais peut-on vraiment changer les choses en faisant rire ? Le rire est-il une arme efficace pour dénoncer ? Nous verrons d\'abord qu\'il attire le public et ridiculise les puissants, puis qu\'il a ses limites, avant de montrer qu\'il est le plus efficace lorsqu\'il fait réfléchir.',
    paragraphe: 'D\'abord, le rire rend la critique agréable et accessible à tous. En effet, un lecteur qui s\'amuse continue à lire et reçoit le message sans s\'en rendre compte. Ainsi, dans Candide, Voltaire raconte avec ironie les malheurs absurdes de son héros, enrôlé de force dans une guerre où l\'on massacre « selon les lois du droit public ». Le lecteur rit, mais il comprend aussi l\'horreur de la guerre. Le rire devient donc une arme discrète mais redoutable.',
    conclusion: 'En définitive, le rire est une arme efficace pour dénoncer, car il attire le public et affaiblit les puissants. Il ne suffit pourtant pas toujours, et certains combats demandent l\'émotion. Le meilleur rire est sans doute celui qui, après avoir amusé, nous laisse réfléchir.',
    oeuvres: ['candide', 'ferme-animaux', 'rhinoceros']
  },
  {
    id: 'changer-monde', entree: 'denoncer', themes: [],
    sujet: 'La littérature peut-elle changer le monde ?',
    type: 'totale',
    mots: [['littérature', 'livre', 'livres', 'écrivain'], ['changer', 'changement', 'transformer'], ['monde', 'société']],
    reformulation: 'Le sujet demande si les livres ont un pouvoir réel sur la société : peuvent-ils faire évoluer les idées, les lois, les comportements ?',
    plan: [
      { titre: 'Oui, la littérature fait évoluer les idées et les lois', arguments: [
        { idee: 'Les écrivains engagés alertent l\'opinion.', exemple: 'Hugo combat la peine de mort dans Le Dernier Jour d\'un condamné (1829) ; elle est abolie en France en 1981.' },
        { idee: 'Un texte peut défendre un innocent.', exemple: 'Zola, « J\'accuse… ! » (1898), pour le capitaine Dreyfus.' }
      ] },
      { titre: 'Mais son pouvoir est limité', arguments: [
        { idee: 'Les livres n\'empêchent pas les guerres ni les dictatures.', exemple: 'Inconnu à cette adresse alerte dès 1938 sur le nazisme, sans pouvoir l\'arrêter.' },
        { idee: 'Les changements sont lents et dépendent des lecteurs.', exemple: 'Matin brun montre des citoyens qui ne réagissent pas.' }
      ] },
      { titre: 'Elle change d\'abord le lecteur, et ainsi le monde', arguments: [
        { idee: 'En faisant réfléchir chacun, elle prépare les changements.', exemple: 'Le Journal d\'Anne Frank, lu par des millions d\'élèves, entretient la mémoire de la Shoah.' }
      ] }
    ],
    intro: 'Un livre ne peut pas arrêter une armée. Pourtant, certains textes ont fait trembler les puissants. La littérature peut-elle vraiment changer le monde ? Nous verrons qu\'elle fait évoluer les idées et les lois, mais que son pouvoir reste limité, avant de montrer qu\'elle change d\'abord le lecteur.',
    paragraphe: 'Tout d\'abord, la littérature peut faire évoluer les lois. En effet, un écrivain célèbre attire l\'attention du public sur une injustice que beaucoup préféraient ignorer. Par exemple, dans Le Dernier Jour d\'un condamné, Victor Hugo fait vivre au lecteur les dernières semaines d\'un homme qui va être exécuté. Le lecteur partage son angoisse et comprend la cruauté de la peine de mort, qui sera abolie en France en 1981. Ainsi, un roman peut participer à un long combat pour la justice.',
    conclusion: 'En conclusion, la littérature ne change pas le monde d\'un seul coup, mais elle y contribue en faisant évoluer les idées. Son pouvoir passe par chaque lecteur qu\'elle fait réfléchir. Lire, c\'est donc déjà commencer à changer le monde.',
    oeuvres: ['dernier-jour', 'inconnu', 'matin-brun', 'anne-frank']
  },
  {
    id: 'dire-non', entree: 'cite', themes: ['grece'],
    sujet: 'Faut-il savoir dire non ?',
    type: 'totale',
    mots: [['dire non', 'refuser', 'refus'], ['obéir', 'désobéir', 'obéissance'], ['injustice', 'injuste']],
    reformulation: 'Le sujet demande s\'il est important d\'être capable de refuser, de désobéir ou de s\'opposer, et dans quelles situations.',
    plan: [
      { titre: 'Oui, dire non est nécessaire face à l\'injustice', arguments: [
        { idee: 'Refuser une loi injuste, c\'est défendre ses valeurs.', exemple: 'Antigone (Anouilh) désobéit à Créon pour enterrer son frère.' },
        { idee: 'Résister au conformisme protège sa liberté.', exemple: 'Bérenger, dans Rhinocéros : « Je ne capitule pas ! »' }
      ] },
      { titre: 'Mais dire non n\'est pas toujours juste', arguments: [
        { idee: 'Une société a besoin de règles et de compromis.', exemple: 'Créon explique à Antigone qu\'il faut bien que quelqu\'un dirige.' },
        { idee: 'Dire non par caprice ou par orgueil n\'est pas du courage.', exemple: 'Refuser une règle de vie commune au collège sans raison.' }
      ] },
      { titre: 'Il faut savoir dire non à temps, au nom de valeurs', arguments: [
        { idee: 'Plus on attend, plus il est difficile de refuser.', exemple: 'Dans Matin brun, le narrateur comprend trop tard qu\'il aurait dû dire non dès la première loi.' }
      ] }
    ],
    intro: 'Dès l\'enfance, on apprend à obéir. Pourtant, l\'Histoire admire ceux qui ont su refuser. Faut-il savoir dire non ? Nous verrons que le refus est nécessaire face à l\'injustice, mais qu\'il n\'est pas toujours juste, avant de montrer qu\'il faut savoir dire non à temps et au nom de valeurs.',
    paragraphe: 'Tout d\'abord, savoir dire non est nécessaire face à une loi injuste. En effet, obéir à une règle cruelle, c\'est devenir complice de l\'injustice. Ainsi, dans Antigone de Jean Anouilh, l\'héroïne refuse l\'ordre du roi Créon qui interdit d\'enterrer son frère Polynice. Elle sait qu\'elle risque la mort, mais elle préfère rester fidèle à ses valeurs. Jouée à Paris en 1944, sous l\'Occupation, la pièce rappelait aux spectateurs la force de la Résistance.',
    conclusion: 'En définitive, savoir dire non est une qualité précieuse, à condition de refuser au nom de valeurs et non par caprice. Matin brun montre qu\'il faut oser le faire à temps. Savoir dire non, c\'est finalement savoir à quoi l\'on dit oui.',
    oeuvres: ['antigone', 'rhinoceros', 'matin-brun']
  },
  {
    id: 'poesie-utile', entree: 'poesie', themes: ['musique'],
    sujet: 'À quoi sert la poésie ?',
    type: 'ouverte',
    mots: [['poésie', 'poème', 'poète'], ['émotion', 'émotions', 'sentiments'], ['monde', 'regard', 'engager']],
    reformulation: 'Le sujet demande quels sont les rôles de la poésie : ce qu\'elle apporte au poète et au lecteur. On peut penser à l\'expression des émotions, à un nouveau regard sur le monde ou à l\'engagement.',
    plan: [
      { titre: 'Exprimer ses émotions', arguments: [
        { idee: 'Le poème met des mots sur la douleur ou l\'amour.', exemple: 'Hugo, « Demain, dès l\'aube » : le deuil de sa fille Léopoldine.' }
      ] },
      { titre: 'Regarder le monde autrement', arguments: [
        { idee: 'Les images poétiques font voir le réel d\'un œil neuf.', exemple: 'Baudelaire compare le poète à l\'albatros ; Prévert transforme le quotidien en poème.' }
      ] },
      { titre: 'S\'engager et résister', arguments: [
        { idee: 'La poésie peut être une arme.', exemple: 'Éluard, « Liberté » (1942), parachuté au-dessus de la France occupée.' }
      ] }
    ],
    intro: 'On imagine parfois la poésie comme un exercice démodé, réservé aux livres d\'école. Pourtant, les chansons que nous écoutons sont souvent des poèmes. À quoi sert donc la poésie ? Nous verrons qu\'elle permet d\'exprimer ses émotions, de regarder le monde autrement et même de s\'engager.',
    paragraphe: 'D\'abord, la poésie permet d\'exprimer des émotions que l\'on n\'arrive pas à dire autrement. En effet, le rythme et les images donnent une forme à la douleur. Par exemple, dans « Demain, dès l\'aube », Victor Hugo marche vers la tombe de sa fille Léopoldine, « les yeux fixés sur [ses] pensées ». Le lecteur découvre seulement à la fin qu\'il s\'agit d\'un deuil. Ainsi, le poème transforme une souffrance personnelle en une émotion partagée.',
    conclusion: 'En conclusion, la poésie sert à exprimer, à voir et à agir. Elle accompagne les moments les plus intimes comme les combats collectifs. Loin d\'être inutile, elle nous aide à mieux vivre, comme le prouvent les chansons que nous aimons.',
    oeuvres: ['contemplations', 'fleurs-mal', 'paroles', 'resistance']
  },
  {
    id: 'progres', entree: 'progres', themes: ['espace'],
    sujet: 'Le progrès scientifique est-il toujours un bienfait ?',
    type: 'totale',
    mots: [['progrès', 'science', 'scientifique'], ['bienfait', 'avantage', 'utile'], ['danger', 'dangers', 'menace']],
    reformulation: 'Le sujet demande si les découvertes scientifiques et techniques améliorent toujours la vie des êtres humains, ou si elles peuvent aussi être dangereuses.',
    plan: [
      { titre: 'Le progrès améliore notre vie', arguments: [
        { idee: 'La médecine soigne et allonge la vie.', exemple: 'Les vaccins ont fait reculer de nombreuses maladies.' },
        { idee: 'Les techniques rapprochent les hommes et font rêver.', exemple: 'Jules Verne imaginait sous-marins et voyages autour du monde, devenus réalité.' }
      ] },
      { titre: 'Mais il peut devenir dangereux', arguments: [
        { idee: 'Un savant peut perdre le contrôle de sa création.', exemple: 'Frankenstein : Victor abandonne la créature qu\'il a fabriquée.' },
        { idee: 'La technologie peut servir à surveiller et contrôler.', exemple: '1984 d\'Orwell : les télécrans surveillent chaque citoyen.' }
      ] },
      { titre: 'Tout dépend de l\'usage qu\'on en fait', arguments: [
        { idee: 'Le progrès doit être guidé par la morale.', exemple: 'Rabelais : « Science sans conscience n\'est que ruine de l\'âme ».' }
      ] }
    ],
    intro: 'Smartphones, vaccins, fusées : le progrès scientifique transforme nos vies à toute vitesse. Mais ces découvertes sont-elles toujours positives ? Le progrès scientifique est-il toujours un bienfait ? Nous verrons qu\'il améliore notre vie, mais qu\'il peut devenir dangereux, avant de montrer que tout dépend de l\'usage qu\'on en fait.',
    paragraphe: 'Cependant, le progrès peut devenir dangereux lorsque le savant oublie ses responsabilités. En effet, une invention échappe parfois à son créateur. Ainsi, dans Frankenstein de Mary Shelley, le jeune savant Victor réussit à donner vie à un être fabriqué, mais, horrifié par sa laideur, il l\'abandonne. Rejetée de tous, la créature se venge en tuant ses proches. Ce roman montre que la science sans responsabilité peut conduire au désastre.',
    conclusion: 'En définitive, le progrès scientifique n\'est ni bon ni mauvais en lui-même : il améliore la vie, mais il peut aussi menacer l\'être humain. Comme l\'écrivait déjà Rabelais, « Science sans conscience n\'est que ruine de l\'âme ». C\'est donc à nous de décider comment l\'utiliser.',
    oeuvres: ['frankenstein', '1984', 'fahrenheit', 'planete-singes']
  },
  {
    id: 'sport-ensemble', entree: 'cite', themes: ['handball', 'sport', 'foot', 'basket'],
    sujet: 'Le sport collectif apprend-il à vivre ensemble ?',
    type: 'totale',
    mots: [['sport', 'équipe', 'collectif'], ['vivre ensemble', 'ensemble', 'solidarité'], ['respect', 'règles', 'règle']],
    reformulation: 'Le sujet demande si pratiquer un sport d\'équipe (handball, football, basket…) apprend à respecter les autres, à coopérer et à vivre en société.',
    plan: [
      { titre: 'Oui, le sport collectif apprend la solidarité et le respect', arguments: [
        { idee: 'On gagne ensemble ou on perd ensemble.', exemple: 'La devise des Trois Mousquetaires de Dumas : « Tous pour un, un pour tous ! »' },
        { idee: 'On apprend à respecter les règles, l\'arbitre et l\'adversaire.', exemple: 'Au handball, on se serre la main après le match, même après une défaite.' }
      ] },
      { titre: 'Mais il peut aussi diviser', arguments: [
        { idee: 'La compétition crée des rivalités et parfois de la violence.', exemple: 'Les violences de certains supporters dans les stades.' },
        { idee: 'Il peut exclure ceux qui sont moins forts.', exemple: 'L\'élève toujours choisi en dernier en EPS.' }
      ] },
      { titre: 'Tout dépend de l\'esprit dans lequel on le pratique', arguments: [
        { idee: 'Le fair-play et l\'éducation font la différence.', exemple: 'Le film Invictus (Clint Eastwood, 2009) : Nelson Mandela utilise la Coupe du monde de rugby de 1995 pour réconcilier l\'Afrique du Sud.' }
      ] }
    ],
    intro: 'Chaque week-end, des millions de jeunes enfilent un maillot et rejoignent leur équipe. Mais un match apprend-il autre chose que des tactiques ? Le sport collectif apprend-il à vivre ensemble ? Nous verrons qu\'il enseigne la solidarité et le respect, mais qu\'il peut aussi diviser, avant de montrer que tout dépend de l\'esprit dans lequel on le pratique.',
    paragraphe: 'Tout d\'abord, le sport collectif apprend la solidarité. En effet, dans une équipe, personne ne peut gagner seul : chacun dépend des autres et doit les aider. Par exemple, au handball, une gardienne qui arrête un tir permet aussitôt à ses coéquipières de lancer une contre-attaque. Comme le disent les héros des Trois Mousquetaires d\'Alexandre Dumas, « Tous pour un, un pour tous ! ». Ainsi, le terrain devient une école de l\'entraide.',
    conclusion: 'En conclusion, le sport collectif peut être une véritable école du vivre-ensemble, car il enseigne la solidarité et le respect. Il peut cependant diviser lorsque la compétition l\'emporte. C\'est donc l\'esprit du jeu, plus que le score, qui apprend à vivre ensemble.',
    oeuvres: []
  },
  {
    id: 'ecrans-livres', entree: 'progres', themes: ['jeux-video', 'mangas'],
    sujet: 'Les écrans peuvent-ils remplacer les livres ?',
    type: 'totale',
    mots: [['écran', 'écrans', 'numérique'], ['livre', 'livres', 'lecture'], ['remplacer', 'remplacement']],
    reformulation: 'Le sujet demande si les écrans (téléphones, tablettes, ordinateurs, télévision) peuvent jouer le même rôle que les livres : apprendre, imaginer, réfléchir.',
    plan: [
      { titre: 'Les écrans offrent beaucoup d\'avantages', arguments: [
        { idee: 'Ils donnent accès à des milliers de textes, partout.', exemple: 'Une liseuse contient une bibliothèque entière ; des sites proposent les classiques gratuitement.' },
        { idee: 'Ils mêlent texte, image et son.', exemple: 'Les mangas numériques, les adaptations en film ou en série.' }
      ] },
      { titre: 'Mais le livre garde des qualités uniques', arguments: [
        { idee: 'Il favorise la concentration et l\'imagination.', exemple: 'Dans Fahrenheit 451, une société hypnotisée par les écrans géants a oublié de penser.' },
        { idee: 'Il échappe aux notifications et à la distraction.', exemple: 'Lire un roman d\'une traite, sans être interrompu.' }
      ] },
      { titre: 'Écrans et livres sont complémentaires', arguments: [
        { idee: 'L\'important est de lire, quel que soit le support.', exemple: 'Un film peut donner envie de lire le roman, comme La Planète des singes.' }
      ] }
    ],
    intro: 'Nous passons chaque jour des heures devant nos écrans, et certains prédisent la fin du livre papier. Mais un écran peut-il vraiment jouer le même rôle qu\'un livre ? Les écrans peuvent-ils remplacer les livres ? Nous verrons qu\'ils offrent de nombreux avantages, mais que le livre garde des qualités uniques, avant de montrer qu\'ils sont complémentaires.',
    paragraphe: 'Cependant, le livre garde des qualités que les écrans ont du mal à offrir. En effet, il favorise la concentration et laisse l\'imagination créer ses propres images. Ray Bradbury l\'avait compris dès 1953 : dans Fahrenheit 451, les livres sont brûlés et les habitants passent leurs journées devant des écrans géants, incapables de réfléchir. Le héros, Guy Montag, retrouve sa liberté en découvrant la lecture. Ce roman montre que les livres protègent notre capacité à penser.',
    conclusion: 'En définitive, les écrans ne remplacent pas les livres, mais ils peuvent les compléter. Ils facilitent l\'accès aux textes, tandis que le livre aide à se concentrer et à imaginer. L\'essentiel est de continuer à lire, sur papier ou sur écran.',
    oeuvres: ['fahrenheit', '1984']
  },
  {
    id: 'amitie', entree: 'cite', themes: ['famille'],
    sujet: 'L\'amitié peut-elle résister à tout ?',
    type: 'totale',
    mots: [['amitié', 'ami', 'amis'], ['résister', 'durer', 'fidélité'], ['trahison', 'trahir', 'épreuve', 'épreuves']],
    reformulation: 'Le sujet demande si une amitié peut survivre à toutes les épreuves : la distance, les disputes, les désaccords, les trahisons.',
    plan: [
      { titre: 'Une vraie amitié peut surmonter de nombreuses épreuves', arguments: [
        { idee: 'La fidélité aide à traverser les dangers.', exemple: 'Les Trois Mousquetaires de Dumas restent unis malgré les combats.' },
        { idee: 'Elle résiste à la distance et au temps.', exemple: 'Des amis d\'enfance qui se retrouvent après des années.' }
      ] },
      { titre: 'Mais certaines épreuves la détruisent', arguments: [
        { idee: 'La jalousie peut pousser à trahir.', exemple: 'Dans Le Comte de Monte-Cristo, Fernand et Danglars dénoncent Dantès par jalousie.' },
        { idee: 'Une idéologie peut séparer les amis.', exemple: 'Dans Inconnu à cette adresse, Martin rompt avec son ami juif Max en devenant nazi.' }
      ] },
      { titre: 'Une amitié solide repose sur des valeurs communes', arguments: [
        { idee: 'Quand les valeurs sont partagées, l\'amitié résiste.', exemple: 'La Rose et le Réséda d\'Aragon : croyants et non-croyants unis contre l\'occupant.' }
      ] }
    ],
    intro: 'On dit que les vrais amis se reconnaissent dans les moments difficiles. Mais une amitié peut-elle survivre à toutes les épreuves ? L\'amitié peut-elle résister à tout ? Nous verrons qu\'une vraie amitié surmonte de nombreuses épreuves, mais que certaines la détruisent, avant de montrer qu\'elle repose sur des valeurs communes.',
    paragraphe: 'Cependant, certaines épreuves peuvent détruire même une amitié ancienne. En effet, lorsque l\'un des deux amis adopte des idées de haine, le lien se brise. Ainsi, dans Inconnu à cette adresse de Kathrine Kressmann Taylor, Martin et Max sont comme des frères, jusqu\'à ce que Martin, rentré en Allemagne, adhère au nazisme. Il rompt alors avec son ami juif et refuse même de sauver sa sœur. Ce récit montre qu\'une idéologie peut tuer l\'amitié.',
    conclusion: 'En conclusion, l\'amitié peut résister à beaucoup d\'épreuves, mais pas à toutes : la jalousie ou la haine peuvent la détruire. Elle tient lorsque les amis partagent les mêmes valeurs. Une amitié solide se construit donc chaque jour, par la confiance et la fidélité.',
    oeuvres: ['inconnu', 'monte-cristo']
  }
];

export const trouverSujet = id => SUJETS.find(s => s.id === id) || null;

// Plan en texte (corrigé de la question « trouver des arguments »)
export function planEnTexte(s) {
  return s.plan.map((p, k) => `${['Première', 'Deuxième', 'Troisième'][k]} partie : ${p.titre}. ${p.arguments.map(a => `${a.idee} Exemple : ${a.exemple}`).join(' ')}`).join('\n\n');
}

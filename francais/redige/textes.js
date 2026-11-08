// « Comprendre un texte » (mode « redige ») : un texte littéraire, des questions de compréhension
// et d'interprétation comme au brevet, des réponses modèles intégralement rédigées.
// Textes du domaine public, recopiés exactement (Dumas : texte du sujet de référence 2027).

const p = t => `<p>${t}</p>`;
const vers = strophes => strophes.map(s => `<p class="vers">${s.join('<br>')}</p>`).join('');

const CHECK_COURTE = ['J\'ai répondu par des phrases complètes.', 'J\'ai cité le texte entre guillemets.', 'J\'ai expliqué la citation au lieu de seulement la recopier.'];
const CHECK_LONGUE = ['J\'ai donné une réponse claire à la question.', 'J\'ai appuyé chaque idée sur une citation précise.', 'J\'ai employé le vocabulaire de l\'analyse (figure de style, registre, narrateur…).', 'J\'ai relié mes idées avec des connecteurs (d\'abord, de plus, cependant, ainsi).'];

export const TEXTES = [
  {
    id: 'dumas',
    titre: 'Le Comte de Monte-Cristo (sujet de référence 2027)',
    intro: 'L\'action se déroule en 1815. Le jeune magistrat Villefort, substitut du procureur, est chargé d\'interroger Edmond Dantès, marin âgé de dix-neuf ans, qui vient d\'être arrêté car il est accusé de participer à un complot politique.',
    document: {
      titre: 'Alexandre Dumas, Le Comte de Monte-Cristo',
      html: [
        'Villefort traversa l’antichambre, jeta un regard oblique sur Dantès, et, après avoir pris une liasse que lui remit un agent, disparut en disant :',
        '— Qu’on amène le prisonnier.',
        'Si rapide qu’eût été ce regard, il avait suffi à Villefort pour se faire une idée de l’homme qu’il allait avoir à interroger : il avait reconnu l’intelligence dans ce front large et ouvert, le courage dans cet œil fixe et ce sourcil froncé, et la franchise dans ces lèvres épaisses et à demi ouvertes, qui laissaient voir une double rangée de dents blanches comme l’ivoire.',
        'La première impression avait été favorable à Dantès ; mais Villefort avait entendu dire si souvent, comme un mot de profonde politique, qu’il fallait se défier de son premier mouvement, attendu que c’était le bon, qu’il appliqua la maxime à l’impression, sans tenir compte de la différence qu’il y a entre les deux mots.',
        'Il étouffa donc les bons instincts qui voulaient envahir son cœur pour livrer de là assaut à son esprit, arrangea devant la glace sa figure des grands jours et s’assit, sombre et menaçant, devant son bureau.',
        'Un instant après lui, Dantès entra.',
        'Le jeune homme était toujours pâle mais calme et souriant ; il salua son juge avec une politesse aisée, puis chercha des yeux un siège, comme s’il eût été dans le salon de l’armateur Morrel.',
        'Ce fut alors seulement qu’il rencontra ce regard terne de Villefort, ce regard particulier aux hommes de palais<sup>1</sup>, qui ne veulent pas qu’on lise dans leur pensée, et qui font de leur œil un verre dépoli<sup>2</sup>. Ce regard lui apprit qu’il était devant la justice, figure aux sombres façons.',
        '— Qui êtes-vous et comment vous nommez-vous, demanda Villefort en feuilletant ces notes que l’agent lui avait remises en entrant, et qui depuis une heure étaient déjà devenues volumineuses, tant la corruption des espionnages s’attache vite à ce corps malheureux qu’on nomme les prévenus<sup>3</sup>.',
        '— Je m’appelle Edmond Dantès, Monsieur, répondit le jeune homme d’une voix calme et sonore ; je suis second à bord du navire le Pharaon, qui appartient à MM. Morrel et fils.',
        '— Votre âge ? continua Villefort.',
        '— Dix-neuf ans, répondit Dantès.',
        '— Que faisiez-vous au moment où vous avez été arrêté ?',
        '— J’assistais au repas de mes propres fiançailles, Monsieur, dit Dantès d’une voix légèrement émue, tant le contraste était douloureux de ces moments de joie avec la lugubre cérémonie qui s’accomplissait, tant le visage sombre de M. de Villefort faisait briller de toute sa lumière la rayonnante figure de Mercédès<sup>4</sup>.',
        '— Vous assistiez au repas de vos fiançailles ? dit le substitut en tressaillant malgré lui.',
        '— Oui, Monsieur, je suis sur le point d’épouser une femme que j’aime depuis trois ans.',
        'Villefort, tout impassible qu’il était d’ordinaire, fut cependant frappé de cette coïncidence, et cette voix émue de Dantès surpris au milieu de son bonheur alla éveiller une fibre sympathique au fond de son âme : lui aussi se mariait, lui aussi était heureux, et on venait troubler son bonheur pour qu’il contribuât à détruire la joie d’un homme qui, comme lui, touchait déjà au bonheur.'
      ].map(p).join('') + '<p class="doux petit">1. Les hommes qui travaillent au Palais de justice. 2. Le verre dépoli n’a pas la transparence naturelle du verre. 3. Les accusés. 4. Mercédès est le prénom de la fiancée d’Edmond Dantès.</p>',
      source: 'Alexandre Dumas, Le Comte de Monte-Cristo (1844-1846). Texte du sujet de référence de français du brevet 2027.'
    },
    questions: [
      { partie: 'Compréhension globale', phrases: [2, 6], checklist: CHECK_COURTE, consigne: 'Présentez les deux protagonistes en évoquant brièvement leurs émotions dans la scène ; rédigez une ou deux phrases pour chaque personnage. La mention justifiée de deux émotions par personnage est attendue.', mots: [['calme'], ['ému', 'émue', 'trouble', 'troublé'], ['sévère', 'sombre', 'menaçant'], ['sympathie', 'empathie', 'pitié']],
        corrige: 'Edmond Dantès est un jeune marin de dix-neuf ans, arrêté le jour de ses fiançailles. Il reste calme et souriant, mais il est aussi troublé et ému lorsqu\'il évoque son bonheur interrompu.\n\nVillefort est un jeune magistrat chargé de l\'interroger. Il se montre sévère et menaçant, mais il ressent malgré lui de la sympathie pour Dantès, car lui aussi est sur le point de se marier.' },
      { partie: 'Compréhension locale', phrases: [3, null], checklist: CHECK_LONGUE, consigne: 'Du début jusqu\'à « devant son bureau », sur quoi se pose successivement le regard de Villefort ? Analysez l\'effet produit sur lui par ce qu\'il voit. Deux éléments de réponse sont attendus, associés chacun à une analyse.', mots: [['Dantès'], ['glace', 'miroir', 'reflet'], ['juge', 'magistrat'], ['impression']],
        corrige: 'Le regard de Villefort se pose d\'abord sur Dantès : en un instant, il reconnaît « l\'intelligence », « le courage » et « la franchise » sur son visage, si bien que « la première impression » lui est « favorable ». Pourtant, il se méfie de ce premier mouvement et « étouffa donc les bons instincts » qui l\'attiraient vers le jeune homme.\n\nSon regard se pose ensuite sur son propre reflet : devant « la glace », il arrange « sa figure des grands jours ». Ce miroir le rappelle à son rôle de juge, et il s\'assoit « sombre et menaçant ». Il passe ainsi de la spontanéité à la méfiance.' },
      { partie: 'Compréhension locale', phrases: [2, null], checklist: CHECK_COURTE, consigne: 'Pendant l\'interrogatoire, comment peut-on qualifier l\'attitude de Dantès ? Deux éléments de réponse sont attendus, justifiés chacun par une citation du texte.', mots: [['calme'], ['poli', 'politesse'], ['sincère', 'franc', 'franchise', 'simple', 'simplicité'], ['innocence', 'innocent']],
        corrige: 'Pendant l\'interrogatoire, Dantès se montre d\'abord calme et poli : il répond « d\'une voix calme et sonore » et appelle le juge « Monsieur ». Il est aussi sincère, car il répond simplement à chaque question, sans rien cacher : « J\'assistais au repas de mes propres fiançailles ». Cette attitude franche fait deviner au lecteur son innocence.' },
      { partie: 'Le contraste', phrases: [2, null], checklist: CHECK_LONGUE, consigne: 'De quel « contraste […] douloureux » le narrateur parle-t-il ? Expliquez avec vos propres mots, puis relevez les mots et expressions qui traduisent cette idée de contraste.', mots: [['bonheur', 'joie'], ['malheur', 'arrestation'], ['antithèse', 'antithèses', 'oppose', 'opposition'], ['lumière', 'rayonnante']],
        corrige: 'Le narrateur parle du contraste entre le bonheur de Dantès, qui fêtait ses fiançailles, et le malheur injuste de son arrestation. Ce contraste est traduit par des antithèses : les « moments de joie » s\'opposent à la « lugubre cérémonie », et le « visage sombre » de Villefort s\'oppose à « la rayonnante figure de Mercédès », qui brille « de toute sa lumière ». Ces oppositions entre l\'ombre et la lumière soulignent la brutalité du changement.' },
      { partie: 'Interprétation', phrases: [4, null], checklist: CHECK_LONGUE, consigne: 'Dans l\'ensemble du passage, le narrateur insiste-t-il sur la proximité ou sur la distance entre les deux personnages ? Justifiez votre réponse en vous appuyant sur l\'analyse d\'au moins trois éléments précis du texte.', mots: [['distance', 'oppose', 'opposition'], ['proximité', 'ressemblent', 'ressemblance'], ['juge'], ['lui aussi']],
        corrige: 'Le narrateur insiste d\'abord sur la distance entre les deux personnages. En effet, leurs rôles les opposent : l\'un est le juge, l\'autre est l\'accusé, et Villefort adopte un regard « terne », « sombre et menaçant ». De plus, ce regard « particulier aux hommes de palais » fait de son œil « un verre dépoli » qui empêche Dantès de lire ses pensées. Pourtant, le narrateur révèle à la fin une proximité inattendue : Villefort, « lui aussi », se marie et est « heureux ». La répétition de « lui aussi » et l\'expression « comme lui » montrent que les deux hommes se ressemblent, ce qui rend l\'injustice à venir encore plus cruelle.' },
      { partie: 'Grammaire', phrases: [1, 3], checklist: CHECK_COURTE, consigne: '« il avait reconnu l\'intelligence dans ce front large et ouvert, le courage dans cet œil fixe […], et la franchise dans ces lèvres […] » : quelle est la fonction des groupes nominaux « l\'intelligence », « le courage » et « la franchise » ? Justifiez par une manipulation.', mots: [['COD', 'complément d\'objet direct'], ['pronom', 'remplacer', 'remplaçant', 'remplace']],
        corrige: 'Les trois groupes nominaux sont COD (compléments d\'objet direct) du verbe « avait reconnu ». On peut le vérifier en remplaçant chacun par un pronom : « il l\'avait reconnue ».' },
      { partie: 'Vocabulaire', phrases: [1, 3], checklist: CHECK_COURTE, consigne: '« Villefort, tout impassible qu\'il était d\'ordinaire » : identifiez et nommez les trois éléments qui composent le mot « impassible », puis expliquez son sens.', mots: [['préfixe'], ['radical'], ['suffixe'], ['émotion', 'émotions']],
        corrige: 'Le mot « impassible » est formé du préfixe « im- » (la négation), du radical « pass » (éprouver, comme dans « passion ») et du suffixe « -ible » (« qui peut »). Il désigne une personne qui ne montre aucune émotion, ce que confirme le contexte : d\'habitude, Villefort reste froid et sévère.' },
      { partie: 'Réécriture', phrases: [1, 2], checklist: ['J\'ai accordé tous les verbes avec « Elles ».', 'J\'ai changé les déterminants possessifs (son → leur).', 'J\'ai accordé les adjectifs (sombres, menaçantes).'], consigne: 'Réécrivez le passage suivant en remplaçant « Il » par « Elles ». Faites toutes les modifications nécessaires.<br><span class="passage" style="display:block">Il étouffa donc les bons instincts qui voulaient envahir son cœur pour livrer de là assaut à son esprit, arrangea devant la glace sa figure des grands jours et s’assit, sombre et menaçant, devant son bureau.</span>', mots: [['étouffèrent'], ['arrangèrent'], ['assirent'], ['menaçantes']],
        corrige: 'Elles étouffèrent donc les bons instincts qui voulaient envahir leur cœur pour livrer de là assaut à leur esprit, arrangèrent devant la glace leur figure des grands jours et s\'assirent, sombres et menaçantes, devant leur bureau.' }
    ]
  },
  {
    id: 'hugo',
    titre: '« Demain, dès l\'aube… » (Victor Hugo)',
    intro: 'Victor Hugo a perdu sa fille Léopoldine, noyée en 1843 à Villequier, en Normandie. Ce poème est daté du 3 septembre 1847, veille de l\'anniversaire de sa mort.',
    document: {
      titre: 'Victor Hugo, « Demain, dès l\'aube… »',
      html: vers([
        ['Demain, dès l’aube, à l’heure où blanchit la campagne,', 'Je partirai. Vois-tu, je sais que tu m’attends.', 'J’irai par la forêt, j’irai par la montagne.', 'Je ne puis demeurer loin de toi plus longtemps.'],
        ['Je marcherai les yeux fixés sur mes pensées,', 'Sans rien voir au dehors, sans entendre aucun bruit,', 'Seul, inconnu, le dos courbé, les mains croisées,', 'Triste, et le jour pour moi sera comme la nuit.'],
        ['Je ne regarderai ni l’or du soir qui tombe,', 'Ni les voiles au loin descendant vers Harfleur,', 'Et quand j’arriverai, je mettrai sur ta tombe', 'Un bouquet de houx vert et de bruyère en fleur.']
      ]),
      source: 'Victor Hugo, Les Contemplations (1856), livre IV, « Pauca meae ».'
    },
    questions: [
      { partie: 'Compréhension globale', phrases: [2, 5], checklist: CHECK_COURTE, consigne: 'Qui parle, à qui, et où le poète se rend-il ? Que découvre-t-on à la fin du poème ?', mots: [['tombe'], ['tu', 'tutoie'], ['morte', 'mort', 'deuil']],
        corrige: 'Le poète parle à la première personne et s\'adresse à quelqu\'un qu\'il tutoie : « Vois-tu, je sais que tu m\'attends ». Il annonce un long voyage à pied, par la forêt et la montagne. On découvre seulement au dernier vers que la personne attendue est morte, puisqu\'il dépose un bouquet « sur ta tombe ». Il s\'agit de sa fille Léopoldine.' },
      { partie: 'Compréhension locale', phrases: [2, null], checklist: CHECK_LONGUE, consigne: 'Montrez que le poète est indifférent au monde qui l\'entoure dans les strophes 2 et 3. Appuyez-vous sur au moins deux citations.', mots: [['pensées'], ['rien voir', 'aucun bruit'], ['or du soir', 'voiles']],
        corrige: 'Le poète marche « les yeux fixés sur [ses] pensées », « sans rien voir au dehors, sans entendre aucun bruit » : il est enfermé dans sa douleur. Il refuse même la beauté du paysage, car il ne regardera « ni l\'or du soir qui tombe, / Ni les voiles au loin ». Le monde extérieur n\'existe plus pour lui, puisque « le jour pour [lui] sera comme la nuit ».' },
      { partie: 'Figures de style', phrases: [1, 3], checklist: CHECK_COURTE, consigne: 'Relevez et expliquez une figure de style de la deuxième strophe.', mots: [['comparaison', 'énumération', 'antithèse'], ['comme'], ['douleur', 'deuil', 'tristesse']],
        corrige: 'La comparaison « le jour pour moi sera comme la nuit » (outil « comme ») montre que la douleur du poète efface toute lumière : même le jour est sombre pour lui. On peut aussi relever l\'énumération « Seul, inconnu, le dos courbé, les mains croisées », qui peint un homme accablé par le deuil.' },
      { partie: 'Versification et registre', phrases: [2, 4], checklist: CHECK_COURTE, consigne: 'Décrivez la forme du poème (strophes, vers, rimes), puis indiquez son registre en le justifiant.', mots: [['quatrain', 'quatrains'], ['alexandrin', 'alexandrins', 'douze'], ['croisées'], ['lyrique']],
        corrige: 'Le poème est composé de trois quatrains en alexandrins, des vers de douze syllabes. Les rimes sont croisées (ABAB), comme « campagne / attends / montagne / longtemps ». Il relève du registre lyrique, car le poète exprime ses sentiments personnels à la première personne.' },
      { partie: 'Interprétation', phrases: [4, null], checklist: CHECK_LONGUE, consigne: 'Que pensez-vous du geste final du poète ? Développez une réponse personnelle d\'au moins quatre phrases.', mots: [['bouquet'], ['houx', 'bruyère'], ['souvenir', 'amour', 'vie']],
        corrige: 'Le geste final est simple, mais très émouvant. Le poète dépose « un bouquet de houx vert et de bruyère en fleur » sur la tombe de sa fille. Ces plantes, l\'une toujours verte et l\'autre en fleur, apportent de la vie et de la couleur dans un poème très sombre. J\'y vois une façon de montrer que l\'amour du père résiste à la mort. Ainsi, le souvenir de Léopoldine reste vivant grâce au poème lui-même.' }
    ]
  },
  {
    id: 'rimbaud',
    titre: '« Le Dormeur du val » (Arthur Rimbaud)',
    intro: 'Arthur Rimbaud a seize ans lorsqu\'il écrit ce sonnet, en octobre 1870, pendant la guerre entre la France et la Prusse.',
    document: {
      titre: 'Arthur Rimbaud, « Le Dormeur du val »',
      html: vers([
        ['C’est un trou de verdure où chante une rivière', 'Accrochant follement aux herbes des haillons', 'D’argent ; où le soleil, de la montagne fière,', 'Luit : c’est un petit val qui mousse de rayons.'],
        ['Un soldat jeune, bouche ouverte, tête nue,', 'Et la nuque baignant dans le frais cresson bleu,', 'Dort ; il est étendu dans l’herbe, sous la nue,', 'Pâle dans son lit vert où la lumière pleut.'],
        ['Les pieds dans les glaïeuls, il dort. Souriant comme', 'Sourirait un enfant malade, il fait un somme :', 'Nature, berce-le chaudement : il a froid.'],
        ['Les parfums ne font pas frissonner sa narine ;', 'Il dort dans le soleil, la main sur sa poitrine', 'Tranquille. Il a deux trous rouges au côté droit.']
      ]),
      source: 'Arthur Rimbaud, « Le Dormeur du val », octobre 1870 (Poésies).'
    },
    questions: [
      { partie: 'Compréhension globale', phrases: [2, 5], checklist: CHECK_COURTE, consigne: 'Que décrit ce poème ? Que découvre le lecteur au dernier vers ?', mots: [['soldat'], ['mort'], ['trous rouges', 'deux trous']],
        corrige: 'Le poème décrit un jeune soldat allongé dans un petit val lumineux, au bord d\'une rivière. Il semble dormir paisiblement dans la nature. Au dernier vers, le lecteur découvre qu\'il a « deux trous rouges au côté droit » : il est mort, tué par balles.' },
      { partie: 'Compréhension locale', phrases: [2, null], checklist: CHECK_LONGUE, consigne: 'Montrez que la nature est présentée comme vivante et accueillante dans la première strophe.', mots: [['chante'], ['personnification', 'vivante', 'vivant'], ['lumière', 'rayons', 'soleil']],
        corrige: 'Dans la première strophe, la nature est vivante : la rivière « chante », elle accroche « follement » aux herbes des « haillons / D\'argent », et le val « mousse de rayons ». Ces personnifications et ces images lumineuses présentent un lieu joyeux et paisible. Le décor semble protéger le soldat.' },
      { partie: 'Les indices', phrases: [2, null], checklist: CHECK_LONGUE, consigne: 'Relevez les indices qui annoncent la mort du soldat avant le dernier vers.', mots: [['pâle'], ['malade'], ['froid'], ['narine', 'frissonner']],
        corrige: 'Plusieurs indices annoncent la mort : le soldat est « pâle », il dort « bouche ouverte », il sourit « comme / Sourirait un enfant malade » et il « a froid » malgré le soleil. De plus, « les parfums ne font pas frissonner sa narine » : il ne respire plus. Ces détails préparent la chute du dernier vers.' },
      { partie: 'La forme', phrases: [2, 4], checklist: CHECK_COURTE, consigne: 'Quelle est la forme de ce poème ? Quel est l\'effet produit par le dernier vers ?', mots: [['sonnet'], ['quatrains', 'tercets'], ['chute'], ['guerre']],
        corrige: 'C\'est un sonnet : deux quatrains et deux tercets en alexandrins. Le dernier vers forme une chute, qui révèle brutalement la mort du soldat. Cet effet de surprise rend la dénonciation de la guerre encore plus forte.' },
      { partie: 'Interprétation', phrases: [4, null], checklist: CHECK_LONGUE, consigne: 'En quoi ce poème dénonce-t-il la guerre ? Répondez en au moins quatre phrases.', mots: [['guerre'], ['antithèse', 'oppose', 'opposition', 'contraste'], ['jeune'], ['nature']],
        corrige: 'Rimbaud dénonce la guerre sans jamais la nommer. En effet, il oppose la beauté d\'une nature pleine de vie à la mort d\'un « soldat jeune ». Ce contraste rend cette mort encore plus injuste et choquante. De plus, la chute finale surprend le lecteur et l\'oblige à penser à la violence de la guerre. Écrit pendant la guerre de 1870, le poème rend ainsi hommage aux jeunes victimes des combats.' }
    ]
  }
];

export default {
  libelle: 'Lire et comprendre un texte',
  variantes: TEXTES.length,
  generer(rng) {
    const t = rng.choix(TEXTES);
    return {
      cle: `texte:${t.id}`,
      titre: t.titre,
      intro: `${t.intro} Toutes les réponses doivent être intégralement rédigées.`,
      documents: [t.document],
      questions: t.questions.map(q => ({ ...q, type: 'redige' }))
    };
  }
};

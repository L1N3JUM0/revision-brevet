// Sujets d'imagination (rédaction, 40 points, au moins 35 lignes en prose) : analyse du sujet, plan, début modèle.

export const SUJETS_IMAGINATION = [
  {
    id: 'lettre-dantes', reference: true, themes: [], genre: 'Lettre',
    sujet: 'Edmond Dantès, toujours emprisonné, trouve le moyen d\'écrire une lettre à sa fiancée Mercédès ; il lui raconte ce qu\'il vit depuis son arrestation, et notamment l\'entrevue avec le juge ; il explique ses inquiétudes mais aussi son espoir de la retrouver bientôt.',
    mots: [['Mercédès'], ['prison', 'cachot', 'cellule'], ['Villefort', 'juge', 'substitut'], ['espoir', 'espère', 'espérer']],
    analyse: 'C\'est Edmond Dantès qui écrit, à la première personne, à sa fiancée Mercédès, pendant sa détention en 1815. Le genre est la lettre, avec un registre lyrique (l\'amour), pathétique (la souffrance) et dramatique (les dangers redoutés). Je dois raconter l\'arrestation et l\'interrogatoire par Villefort, exprimer mes inquiétudes, puis mon espoir.',
    plan: ['Lieu, date et formule d\'appel (« Ma chère Mercédès »)', 'Le récit de l\'arrestation pendant le repas de fiançailles', 'L\'interrogatoire par Villefort : son regard, ses questions, l\'impression de Dantès', 'La vie en prison et les inquiétudes', 'L\'espoir de la retrouver, la formule finale et la signature'],
    debut: 'Château d\'If, mars 1815\n\nMa chère Mercédès,\n\nJe t\'écris à la lueur d\'une pauvre chandelle qu\'un gardien a bien voulu me laisser, et ma main tremble encore. Te souviens-tu de notre repas de fiançailles ? Nous riions, mon père levait son verre, et je croyais tenir le bonheur entre mes mains. Soudain, des soldats sont entrés et m\'ont arrêté devant toi, sans un mot d\'explication. Le soir même, on m\'a conduit devant un jeune magistrat, M. de Villefort. Son regard était froid comme une lame, mais j\'ai cru y lire, un instant, une lueur de pitié. Je lui ai répondu avec franchise, car je n\'ai rien à cacher.',
    outils: ['Formule d\'appel, lieu et date en haut, signature à la fin.', 'Passé composé et imparfait pour raconter, présent pour ce que je ressens maintenant, futur pour l\'espoir.', 'Lexique des sentiments : angoisse, désespoir, tendresse, espérance.'],
    checklist: ['Ma lettre a un lieu, une date, une formule d\'appel et une signature.', 'Je raconte l\'arrestation et l\'entrevue avec le juge, fidèlement au texte.', 'J\'exprime mes inquiétudes et mon espoir.', 'J\'emploie « je » et je m\'adresse à Mercédès (« tu »).']
  },
  {
    id: 'tempete', reference: true, themes: ['voyages'], genre: 'Récit (en prose ou en vers)',
    sujet: 'Vous voyagez sur le paquebot évoqué dans le poème de Supervielle et, pendant quelques heures, la mer se déchaîne. Racontez cette expérience en vers ou en prose, en vous appuyant sur votre lecture du texte.',
    mots: [['tempête', 'orage'], ['vague', 'vagues', 'mer', 'océan'], ['paquebot', 'navire', 'bateau', 'pont']],
    analyse: 'Je suis un passager du paquebot et je raconte à la première personne une tempête de quelques heures. C\'est un récit (35 lignes en prose ou 20 vers), avec une description frappante de la mer, et mes sensations et émotions. Les registres attendus sont dramatique, épique (la démesure de la mer) et pathétique.',
    plan: ['Le calme monotone du voyage (comme dans le poème)', 'Les premiers signes : le ciel s\'assombrit, la houle se creuse', 'Le cœur de la tempête : le navire secoué, les passagers terrifiés', 'Le retour au calme et ce que la tempête m\'a appris'],
    debut: 'Depuis dix jours, l\'horizon restait le même, plat et gris, comme une ligne tracée à la règle. Ce soir-là pourtant, le ciel se couvrit d\'un coup de lourds nuages couleur de plomb. Le vent se mit à siffler dans les cordages, et la mer, si paresseuse jusque-là, se gonfla de longues vagues sombres. Bientôt, le paquebot se mit à grincer comme une vieille porte. Je m\'agrippai au bastingage, le cœur battant, tandis que les embruns glacés me fouettaient le visage. Autour de moi, les passagers couraient vers l\'escalier en criant, et la musique du salon s\'était tue.',
    outils: ['Passé simple pour les actions soudaines, imparfait pour la description.', 'Les cinq sens : le grondement, le goût du sel, le froid, les couleurs.', 'Figures : comparaisons, personnification de la mer, gradation, hyperbole.'],
    checklist: ['Je décris la tempête avec des détails précis (sens, couleurs, bruits).', 'Je raconte mes sensations et mes émotions.', 'Mon récit progresse : calme, montée du danger, sommet, retour au calme.', 'Je réutilise des images du poème (la mer, l\'horizon, le navire).']
  },
  {
    id: 'match', themes: ['handball', 'sport', 'foot', 'basket'], genre: 'Récit à la première personne',
    sujet: 'Racontez la dernière minute d\'un match décisif, vécue de l\'intérieur par une joueuse ou un joueur. Votre récit mêlera narration, description et un court dialogue.',
    mots: [['match', 'terrain'], ['ballon', 'but', 'tir'], ['public', 'tribunes', 'supporters']],
    analyse: 'Je raconte à la première personne, en focalisation interne, la dernière minute d\'un match important. Le récit doit mêler narration, description (le terrain, le public) et un dialogue bien ponctué. Le registre est dramatique, voire épique.',
    plan: ['La situation : le score, la tension, le temps qui reste', 'L\'action décisive, au ralenti', 'Un court échange avec une coéquipière ou l\'entraîneur (dialogue)', 'Le coup de sifflet final et les émotions'],
    debut: 'Il restait quarante secondes. Le tableau d\'affichage clignotait : 24 partout. Dans les tribunes, le bruit était si fort que je n\'entendais plus mes propres pensées. Je sentais mon cœur cogner jusque dans mes tempes et mes mains collaient à cause de la résine. Notre capitaine leva le poing pour annoncer la combinaison que nous avions répétée cent fois à l\'entraînement. Je pris une grande inspiration. Le ballon passa de main en main, de plus en plus vite, puis il arriva dans les miennes.',
    outils: ['Dialogue : guillemets ou tirets, verbes de parole variés (lança, murmura, hurla).', 'Phrases courtes pour accélérer le rythme.', 'Focalisation interne : ce que je vois, entends, ressens.'],
    checklist: ['Je raconte à la première personne, avec mes sensations.', 'J\'insère un passage descriptif et un dialogue correctement ponctué.', 'Le rythme accélère au moment décisif.', 'Mon récit a une fin claire.']
  },
  {
    id: 'livre-cache', themes: ['mangas', 'jeux-video', 'espace'], genre: 'Récit d\'anticipation',
    sujet: 'En 2080, les livres ont disparu, remplacés par les écrans. Un adolescent découvre un livre caché dans un grenier. Racontez cette découverte et ce qu\'elle change pour lui.',
    mots: [['livre', 'pages', 'lecture'], ['écran', 'écrans'], ['2080', 'futur', 'avenir']],
    analyse: 'Je raconte, à la première ou à la troisième personne, l\'histoire d\'un adolescent du futur qui découvre un livre. C\'est un récit d\'anticipation : il faut imaginer le monde de 2080 de façon cohérente et montrer comment la lecture le transforme. On peut s\'inspirer de Fahrenheit 451.',
    plan: ['Le monde de 2080 : écrans partout, plus de livres', 'La découverte du livre dans le grenier', 'La première lecture : étonnement, difficulté, émerveillement', 'Ce qui change pour le héros (et un éventuel danger)'],
    debut: 'En 2080, personne ne lisait plus. Les murs de notre appartement étaient des écrans, et une voix douce nous racontait le monde du matin au soir. Ce dimanche-là, en fouillant le grenier de ma grand-mère, je trouvai sous une couverture un objet étrange, lourd, recouvert de cuir. À l\'intérieur, des centaines de feuilles couvertes de petits signes noirs. Je les touchai du bout des doigts : elles sentaient la poussière et le temps. Je compris qu\'il s\'agissait d\'un livre, l\'un de ces objets interdits dont parlaient les vieux.',
    outils: ['Imparfait pour décrire le monde futur, passé simple pour les événements.', 'Vocabulaire de la technologie et des sensations (toucher, odeur du papier).', 'Une fin ouverte ou une chute.'],
    checklist: ['Le monde futur est décrit de façon cohérente.', 'La découverte est racontée avec des détails sensibles.', 'On comprend ce que le livre change pour le héros.', 'Les temps du récit sont maîtrisés.']
  },
  {
    id: 'souvenir', themes: ['famille'], genre: 'Récit autobiographique',
    sujet: 'Racontez un souvenir d\'enfance qui vous a marqué, puis expliquez ce qu\'il vous a appris. Vous vous inspirerez des autobiographies étudiées.',
    mots: [['souvenir', 'souviens', 'mémoire'], ['enfance', 'enfant', 'petit', 'petite'], ['appris', 'compris', 'leçon']],
    analyse: 'Je parle de moi, à la première personne : c\'est un récit autobiographique. Je dois raconter un souvenir précis (lieu, moment, personnes), avec le regard de l\'enfant que j\'étais, puis prendre du recul avec le regard de l\'adulte que je deviens pour dire ce que ce souvenir m\'a appris.',
    plan: ['Le cadre du souvenir : âge, lieu, personnes', 'Le récit du moment marquant', 'Les émotions de l\'enfant', 'Le regard d\'aujourd\'hui : ce que ce souvenir m\'a appris'],
    debut: 'J\'avais sept ans, et c\'était le premier été où mes parents m\'avaient laissé partir seul chez mes grands-parents. Je me souviens encore de l\'odeur des figues mûres dans le jardin et du grincement de la vieille balançoire. Un matin, mon grand-père m\'a tendu une canne à pêche en souriant : « Aujourd\'hui, c\'est toi qui nous rapportes le dîner. » J\'étais si fier que j\'en tremblais. Nous avons marché jusqu\'à la rivière dans la fraîcheur du matin, et j\'ai attendu, immobile, pendant des heures.',
    outils: ['Passé composé et imparfait (ou passé simple) pour raconter, présent pour le regard d\'aujourd\'hui.', 'Expressions de la mémoire : je me souviens, il me semble, je revois.', 'Le double regard : l\'enfant d\'hier, l\'adolescent d\'aujourd\'hui.'],
    checklist: ['Je raconte un souvenir précis, avec des détails (lieu, sensations).', 'J\'exprime ce que je ressentais enfant.', 'J\'explique ce que ce souvenir m\'a appris.', 'Je reste sincère, comme dans une autobiographie.']
  },
  {
    id: 'lettre-antigone', themes: ['grece'], genre: 'Lettre',
    sujet: 'La veille de sa mort, Antigone écrit une lettre à Hémon, son fiancé. Elle lui explique pourquoi elle a désobéi à Créon et ce qu\'elle ressent. Rédigez cette lettre.',
    mots: [['Hémon'], ['Créon', 'roi'], ['Polynice', 'frère'], ['désobéi', 'désobéir', 'refus', 'refusé']],
    analyse: 'C\'est Antigone qui écrit à Hémon, la veille de sa mort. Le genre est la lettre, à la première personne, avec un registre tragique et lyrique. Elle doit justifier sa désobéissance (enterrer son frère Polynice malgré l\'interdiction de Créon) et exprimer ses sentiments pour Hémon.',
    plan: ['Formule d\'appel et situation (la prison, la nuit)', 'Le récit de sa désobéissance', 'Les raisons de son refus', 'Ses sentiments pour Hémon et ses adieux'],
    debut: 'Mon chéri,\n\nOn m\'a enfermée dans une petite pièce froide, et un garde m\'a laissé ce morceau de papier. Demain, je vais mourir. Je voulais que tu saches pourquoi. Je suis sortie deux fois, la nuit, avec la petite pelle de notre enfance, pour recouvrir de terre le corps de Polynice. Ton père avait interdit qu\'on l\'enterre, mais je ne pouvais pas laisser mon frère pourrir au soleil, livré aux chiens et aux corbeaux. Je sais que tu m\'en veux peut-être. Pourtant, il fallait que quelqu\'un dise non.',
    outils: ['Lexique du destin, du devoir, de l\'amour.', 'Phrases courtes et sincères, comme l\'Antigone d\'Anouilh.', 'Présent pour la situation, passé composé pour les actes, futur pour la mort annoncée.'],
    checklist: ['Ma lettre respecte la situation de la pièce.', 'Antigone explique clairement ses raisons.', 'Elle exprime ses sentiments pour Hémon.', 'Le ton est tragique et émouvant.']
  },
  {
    id: 'premiere-impression', themes: [], genre: 'Récit',
    sujet: 'Racontez une rencontre au cours de laquelle votre première impression sur quelqu\'un s\'est révélée fausse.',
    mots: [['première impression', 'premier regard', 'impression'], ['rencontre', 'rencontré'], ['fausse', 'trompé', 'erreur']],
    analyse: 'Je raconte à la première personne une rencontre réelle ou inventée. La structure est imposée : une première impression négative (ou positive), puis la découverte de la vraie personnalité. Le récit doit montrer l\'évolution du regard.',
    plan: ['La rencontre et la première impression', 'Les premiers moments, qui semblent confirmer cette impression', 'L\'événement qui change tout', 'Le nouveau regard et la leçon tirée'],
    debut: 'Le jour de la rentrée, une nouvelle élève est entrée dans la classe au milieu du cours de maths. Elle a traversé la salle sans saluer personne, s\'est assise au fond, a croisé les bras et n\'a plus bougé. Son regard noir semblait dire « laissez-moi tranquille ». Avec mes amies, nous avons tout de suite décidé qu\'elle était prétentieuse. Pendant une semaine, personne ne lui a adressé la parole. Puis, un mercredi, à l\'entraînement de handball, je l\'ai vue arriver dans le gymnase avec un sac trop grand pour elle.',
    outils: ['Contraste entre le « avant » et le « après » (connecteurs : d\'abord, pourtant, finalement).', 'Portrait physique et moral.', 'Une phrase de bilan à la fin.'],
    checklist: ['La première impression est clairement exprimée.', 'Un événement fait évoluer le regard.', 'Le portrait du personnage est précis.', 'La fin tire une leçon de la rencontre.']
  }
];

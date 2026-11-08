// Fiches des œuvres souvent étudiées en 3e (aucune liste nationale : choix de l'enseignant).
// Résumés courts, faits sûrs uniquement. intrigue : étapes dans l'ordre (exercice « remettre dans l'ordre »).
// reflexion : sujets de rédaction où l'œuvre fournit un bon exemple.

export const OEUVRES = [
  {
    id: 'monte-cristo', titre: 'Le Comte de Monte-Cristo', auteur: 'dumas', annee: 1844, genre: 'Roman d\'aventures (publié en feuilleton, 1844-1846)', entree: 'denoncer', themes: [],
    accroche: 'Le texte du sujet de référence du brevet 2027 : l\'interrogatoire de Dantès par Villefort.',
    resume: [
      'Marseille, 1815. Edmond Dantès, jeune marin de dix-neuf ans, va devenir capitaine et épouser Mercédès.',
      'Jaloux, Danglars et Fernand le dénoncent comme bonapartiste. Le substitut Villefort, qui veut protéger sa carrière, le fait enfermer sans procès au château d\'If.',
      'En prison, l\'abbé Faria l\'instruit et lui révèle l\'existence d\'un trésor caché sur l\'île de Monte-Cristo.',
      'Après quatorze ans de captivité, Dantès s\'évade en prenant la place du corps de Faria, puis découvre le trésor.',
      'Devenu le riche et mystérieux comte de Monte-Cristo, il se venge de ceux qui l\'ont trahi, mais finit par douter de son droit à punir.'
    ],
    intrigue: ['Dantès est arrêté le jour de ses fiançailles', 'Villefort l\'envoie au château d\'If', 'L\'abbé Faria lui révèle le secret du trésor', 'Dantès s\'évade et découvre le trésor', 'Le comte de Monte-Cristo se venge à Paris'],
    personnages: [
      { nom: 'Edmond Dantès', role: 'jeune marin innocent, devenu le comte de Monte-Cristo' },
      { nom: 'Mercédès', role: 'sa fiancée, qui finit par épouser Fernand' },
      { nom: 'Villefort', role: 'magistrat ambitieux qui sacrifie Dantès à sa carrière' },
      { nom: 'Danglars et Fernand', role: 'les jaloux qui écrivent la lettre de dénonciation' },
      { nom: 'L\'abbé Faria', role: 'compagnon de prison, savant et père spirituel de Dantès' }
    ],
    themesOeuvre: ['l\'injustice', 'la vengeance', 'la justice des hommes', 'la patience'],
    reflexion: ['Faut-il se fier à ses premières impressions ?', 'La vengeance peut-elle réparer une injustice ?'],
    aRetenir: 'Le roman se termine sur une leçon : « toute la sagesse humaine sera dans ces deux mots : Attendre et espérer ! »'
  },
  {
    id: 'antigone', titre: 'Antigone', auteur: 'anouilh', annee: 1944, genre: 'Théâtre (tragédie moderne, en un acte)', entree: 'cite', themes: ['grece'],
    accroche: 'Écrite pendant l\'Occupation, jouée à Paris en février 1944 : une héroïne qui dit non.',
    resume: [
      'Anouilh reprend le mythe grec de Sophocle. À Thèbes, les deux frères d\'Antigone, Étéocle et Polynice, se sont entretués.',
      'Le roi Créon, leur oncle, offre des funérailles à Étéocle mais interdit d\'enterrer Polynice, traité en traître.',
      'Antigone désobéit : elle recouvre de terre le corps de son frère. Elle est arrêtée par les gardes.',
      'Créon tente de la sauver et lui explique qu\'il faut bien que quelqu\'un dirige ; elle refuse ce « bonheur » fait de compromis.',
      'Antigone est emmurée et se pend ; son fiancé Hémon, fils de Créon, se tue, puis la reine Eurydice. Créon reste seul… et part au conseil.'
    ],
    intrigue: ['Le Prologue présente les personnages', 'Antigone recouvre de terre le corps de Polynice', 'Les gardes l\'arrêtent', 'Créon tente de la convaincre de renoncer', 'Antigone est conduite à la mort'],
    personnages: [
      { nom: 'Antigone', role: 'jeune fille qui refuse l\'injustice et le compromis' },
      { nom: 'Créon', role: 'roi de Thèbes, oncle d\'Antigone, qui défend l\'ordre et la raison d\'État' },
      { nom: 'Ismène', role: 'sœur d\'Antigone, belle et prudente' },
      { nom: 'Hémon', role: 'fils de Créon et fiancé d\'Antigone' },
      { nom: 'Le Prologue (le Chœur)', role: 'il présente les personnages et commente l\'action' }
    ],
    themesOeuvre: ['la désobéissance', 'le pouvoir', 'la résistance', 'l\'intransigeance de la jeunesse', 'le tragique'],
    reflexion: ['Faut-il savoir dire non ?', 'Peut-on désobéir à une loi injuste ?', 'Le théâtre permet-il de réfléchir à notre société ?'],
    aRetenir: 'Dès le début, le Prologue annonce qu\'Antigone va mourir : c\'est le tragique (on connaît la fin, mais on la redoute).'
  },
  {
    id: 'candide', titre: 'Candide ou l\'Optimisme', auteur: 'voltaire', annee: 1759, genre: 'Conte philosophique', entree: 'denoncer', themes: [],
    accroche: 'Un jeune homme naïf parcourt le monde et découvre que tout ne va pas « au mieux ».',
    resume: [
      'Candide vit en Westphalie, au château du baron de Thunder-ten-tronckh. Son précepteur Pangloss lui enseigne que tout est au mieux dans le meilleur des mondes.',
      'Chassé du château pour avoir embrassé Cunégonde, la fille du baron, il est enrôlé de force dans une guerre atroce.',
      'Il traverse les catastrophes : tremblement de terre de Lisbonne, Inquisition, esclavage (le « nègre de Surinam »), et découvre le pays idéal de l\'Eldorado.',
      'Il retrouve enfin Cunégonde, vieillie, et s\'installe près de Constantinople avec ses compagnons.',
      'Conclusion : plutôt que de philosopher, « il faut cultiver notre jardin ».'
    ],
    intrigue: ['Candide est chassé du château', 'Il est enrôlé de force à la guerre', 'Il découvre l\'Eldorado', 'Il rencontre l\'esclave de Surinam', 'Il cultive son jardin près de Constantinople'],
    personnages: [
      { nom: 'Candide', role: 'jeune homme naïf qui apprend par l\'expérience' },
      { nom: 'Pangloss', role: 'philosophe ridicule pour qui tout est au mieux' },
      { nom: 'Cunégonde', role: 'la jeune femme qu\'aime Candide' },
      { nom: 'Martin', role: 'compagnon pessimiste, opposé à Pangloss' }
    ],
    themesOeuvre: ['la guerre', 'l\'esclavage', 'le fanatisme religieux', 'l\'optimisme naïf', 'l\'ironie'],
    reflexion: ['Le rire est-il une arme efficace pour dénoncer ?', 'La littérature peut-elle changer le monde ?'],
    aRetenir: 'Voltaire dénonce par l\'ironie : il fait semblant d\'approuver ce qu\'il critique.'
  },
  {
    id: 'dernier-jour', titre: 'Le Dernier Jour d\'un condamné', auteur: 'hugo', annee: 1829, genre: 'Roman (récit à la première personne)', entree: 'denoncer', themes: [],
    accroche: 'Un plaidoyer contre la peine de mort, écrit comme le journal d\'un condamné.',
    resume: [
      'Un homme condamné à mort écrit ses pensées pendant les semaines puis les heures qui précèdent son exécution.',
      'On ne connaît ni son nom ni son crime : Hugo veut que le lecteur pense à tous les condamnés.',
      'Il décrit la prison de Bicêtre, le ferrement des forçats, la Conciergerie, son angoisse et ses espoirs de grâce.',
      'Sa petite fille Marie vient le voir mais ne le reconnaît pas.',
      'Le récit s\'arrête à l\'heure de l\'exécution. Dans sa préface de 1832, Hugo demande l\'abolition de la peine de mort.'
    ],
    intrigue: ['Le narrateur apprend sa condamnation', 'Il est enfermé à Bicêtre', 'Il est transféré à la Conciergerie', 'Sa fille Marie ne le reconnaît pas', 'L\'heure de l\'exécution arrive'],
    personnages: [
      { nom: 'Le condamné', role: 'narrateur anonyme, dont on ignore le crime' },
      { nom: 'Marie', role: 'sa fille de trois ans' }
    ],
    themesOeuvre: ['la peine de mort', 'l\'angoisse', 'la justice', 'la dignité humaine'],
    reflexion: ['La littérature peut-elle changer le monde ?', 'Pourquoi un écrivain s\'engage-t-il ?'],
    aRetenir: 'La peine de mort a été abolie en France en 1981 : Hugo l\'avait combattue toute sa vie.'
  },
  {
    id: 'ferme-animaux', titre: 'La Ferme des animaux', auteur: 'orwell', annee: 1945, genre: 'Fable politique (apologue)', entree: 'denoncer', themes: ['animaux'],
    accroche: 'Les animaux chassent le fermier… et les cochons prennent le pouvoir.',
    resume: [
      'Dans une ferme anglaise, les animaux se révoltent contre le fermier Jones, qui les exploite, et le chassent.',
      'Ils écrivent sept commandements, dont « Tous les animaux sont égaux ».',
      'Les cochons, plus instruits, prennent peu à peu le pouvoir. Napoléon chasse son rival Boule de Neige et règne par la peur.',
      'Le dévoué cheval Malabar (Boxer) travaille jusqu\'à l\'épuisement ; les cochons le vendent à l\'équarrisseur.',
      'À la fin, les cochons marchent sur deux pattes et ressemblent aux hommes : on ne les distingue plus.'
    ],
    intrigue: ['Les animaux chassent le fermier Jones', 'Ils écrivent les sept commandements', 'Napoléon chasse Boule de Neige', 'Malabar est vendu à l\'équarrisseur', 'Les cochons ressemblent aux hommes'],
    personnages: [
      { nom: 'Napoléon', role: 'cochon devenu dictateur (Staline)' },
      { nom: 'Boule de Neige', role: 'cochon rival, chassé de la ferme (Trotski)' },
      { nom: 'Malabar (Boxer)', role: 'cheval travailleur et naïf, symbole du peuple exploité' }
    ],
    themesOeuvre: ['le totalitarisme', 'la propagande', 'la trahison d\'une révolution', 'la manipulation du langage'],
    reflexion: ['Le rire et l\'image animale sont-ils efficaces pour dénoncer ?', 'Faut-il se méfier du pouvoir ?'],
    aRetenir: 'Un apologue : sous l\'histoire d\'animaux, Orwell dénonce la dictature de Staline en URSS.'
  },
  {
    id: '1984', titre: '1984', auteur: 'orwell', annee: 1949, genre: 'Roman d\'anticipation (dystopie)', entree: 'progres', themes: [],
    accroche: '« Big Brother vous regarde » : une société où tout le monde est surveillé.',
    resume: [
      'Dans l\'Océania, le Parti contrôle tout. Le visage de Big Brother est partout et des télécrans surveillent chaque habitant.',
      'Winston Smith travaille au ministère de la Vérité : il réécrit le passé pour qu\'il soit conforme à ce que dit le Parti.',
      'Il tombe amoureux de Julia et rêve de révolte, ce qui est interdit.',
      'Trahi, il est arrêté par la Police de la pensée et torturé par O\'Brien jusqu\'à ce qu\'il renonce à tout.',
      'Le roman se termine sur une phrase terrible : Winston aime Big Brother.'
    ],
    intrigue: ['Winston réécrit le passé au ministère de la Vérité', 'Il tombe amoureux de Julia', 'Il est arrêté par la Police de la pensée', 'O\'Brien le torture', 'Winston finit par aimer Big Brother'],
    personnages: [
      { nom: 'Winston Smith', role: 'employé du Parti qui tente de penser librement' },
      { nom: 'Julia', role: 'jeune femme rebelle qu\'il aime' },
      { nom: 'O\'Brien', role: 'membre du Parti intérieur qui le piège' }
    ],
    themesOeuvre: ['la surveillance', 'la manipulation de la vérité', 'la novlangue', 'la liberté de penser'],
    reflexion: ['Les récits d\'anticipation nous mettent-ils en garde ?', 'Le progrès technique menace-t-il notre liberté ?'],
    aRetenir: 'La novlangue appauvrit le vocabulaire pour qu\'on ne puisse plus penser contre le Parti.'
  },
  {
    id: 'rhinoceros', titre: 'Rhinocéros', auteur: 'ionesco', annee: 1959, genre: 'Théâtre (théâtre de l\'absurde)', entree: 'denoncer', themes: ['animaux'],
    accroche: 'Une ville entière se transforme en rhinocéros… sauf un homme.',
    resume: [
      'Dans une petite ville, un rhinocéros traverse la place. Puis un autre. Les habitants discutent… et commencent à se transformer en rhinocéros.',
      'Bérenger, un homme ordinaire, voit ses collègues, puis son ami Jean, devenir des rhinocéros.',
      'La « rhinocérite » gagne tout le monde, même Daisy, la femme qu\'il aime.',
      'Bérenger reste le dernier humain et refuse de céder : « Je ne capitule pas ! »'
    ],
    intrigue: ['Un rhinocéros traverse la place de la ville', 'Les collègues de Bérenger se transforment', 'Jean devient rhinocéros devant Bérenger', 'Daisy rejoint les rhinocéros', 'Bérenger reste le dernier homme'],
    personnages: [
      { nom: 'Bérenger', role: 'homme ordinaire, le seul à résister' },
      { nom: 'Jean', role: 'son ami, sûr de lui, qui se transforme' },
      { nom: 'Daisy', role: 'collègue que Bérenger aime, qui finit par céder' }
    ],
    themesOeuvre: ['le conformisme', 'le totalitarisme', 'la résistance individuelle', 'l\'absurde'],
    reflexion: ['Faut-il suivre le groupe ?', 'Faut-il savoir dire non ?'],
    aRetenir: 'Ionesco pensait à la montée du nazisme : la « rhinocérite » représente l\'adhésion collective à une idéologie.'
  },
  {
    id: 'inconnu', titre: 'Inconnu à cette adresse', auteur: 'kressmann', annee: 1938, genre: 'Récit épistolaire (nouvelle en lettres)', entree: 'cite', themes: [],
    accroche: 'Deux amis, une correspondance, et le nazisme qui détruit tout.',
    resume: [
      'Martin Schulse et Max Eisenstein, deux amis marchands d\'art à San Francisco, s\'écrivent quand Martin rentre en Allemagne en 1932.',
      'Max est juif. Martin, d\'abord chaleureux, se laisse séduire par Hitler et rompt avec son ami.',
      'Griselle, la sœur de Max, actrice en Allemagne, demande refuge à Martin, qui le lui refuse : elle est tuée.',
      'Max se venge par ses lettres : il écrit à Martin des messages qui le font soupçonner par la censure nazie.',
      'La dernière lettre de Max revient avec la mention « Inconnu à cette adresse ».'
    ],
    intrigue: ['Martin rentre en Allemagne', 'Martin adhère aux idées nazies et rompt avec Max', 'Griselle est tuée après le refus de Martin', 'Max envoie des lettres compromettantes', 'La dernière lettre revient « Inconnu à cette adresse »'],
    personnages: [
      { nom: 'Max Eisenstein', role: 'marchand d\'art juif resté à San Francisco' },
      { nom: 'Martin Schulse', role: 'son ami, rentré à Munich, qui devient nazi' },
      { nom: 'Griselle', role: 'sœur de Max, actrice' }
    ],
    themesOeuvre: ['l\'amitié trahie', 'l\'antisémitisme', 'la montée du nazisme', 'la vengeance'],
    reflexion: ['L\'amitié peut-elle résister à tout ?', 'La littérature peut-elle alerter sur les dangers d\'une époque ?'],
    aRetenir: 'Publié aux États-Unis en 1938, avant la Seconde Guerre mondiale : le texte alertait déjà sur le nazisme.'
  },
  {
    id: 'matin-brun', titre: 'Matin brun', auteur: 'pavloff', annee: 1998, genre: 'Nouvelle', entree: 'denoncer', themes: ['animaux'],
    accroche: 'D\'abord on interdit les chats qui ne sont pas bruns. Puis…',
    resume: [
      'Le narrateur et son ami Charlie discutent tranquillement : l\'État brun vient d\'interdire les chiens et les chats qui ne sont pas bruns.',
      'Ils obéissent sans protester. Puis le journal qui critiquait la loi est interdit, les livres aussi.',
      'Une nouvelle loi punit ceux qui ont eu, dans le passé, un animal non brun. Charlie est arrêté.',
      'Le narrateur comprend trop tard qu\'il aurait fallu dire non dès le début. On frappe à sa porte.'
    ],
    intrigue: ['L\'État brun interdit les animaux qui ne sont pas bruns', 'Le journal qui critiquait la loi disparaît', 'Une loi punit ceux qui ont eu un animal non brun', 'Charlie est arrêté', 'On frappe à la porte du narrateur'],
    personnages: [
      { nom: 'Le narrateur', role: 'homme ordinaire qui accepte tout sans réagir' },
      { nom: 'Charlie', role: 'son ami, arrêté par la milice' }
    ],
    themesOeuvre: ['la lâcheté', 'l\'indifférence', 'la montée d\'un régime autoritaire', 'la responsabilité de chacun'],
    reflexion: ['Faut-il savoir dire non ?', 'Une nouvelle courte peut-elle faire réfléchir autant qu\'un long roman ?'],
    aRetenir: 'Un apologue moderne : le brun rappelle les « chemises brunes » des nazis, mais l\'histoire vaut pour toute dictature.'
  },
  {
    id: 'sac-billes', titre: 'Un sac de billes', auteur: 'joffo', annee: 1973, genre: 'Récit autobiographique', entree: 'raconter', themes: ['famille'],
    accroche: 'Deux frères juifs traversent la France occupée pour échapper aux nazis.',
    resume: [
      'Paris, sous l\'Occupation. Joseph, dix ans, et son frère Maurice sont juifs ; leur père, coiffeur, les envoie seuls vers la zone libre.',
      'Joseph échange son étoile jaune contre un sac de billes : c\'est l\'origine du titre.',
      'Les deux enfants passent la ligne de démarcation, vivent à Menton et à Nice, se cachent, mentent, travaillent.',
      'Arrêtés par la Gestapo à Nice, ils réussissent à convaincre qu\'ils ne sont pas juifs.',
      'À la Libération, ils retrouvent leur mère et leurs frères ; leur père, déporté, n\'est pas revenu.'
    ],
    intrigue: ['Joseph échange son étoile jaune contre des billes', 'Les deux frères passent la ligne de démarcation', 'Ils vivent à Menton et à Nice', 'Ils sont arrêtés par la Gestapo', 'Ils retrouvent leur famille à la Libération'],
    personnages: [
      { nom: 'Joseph', role: 'le narrateur, dix ans au début du récit' },
      { nom: 'Maurice', role: 'son grand frère, qui le protège' },
      { nom: 'Le père', role: 'coiffeur parisien, qui les envoie loin pour les sauver' }
    ],
    themesOeuvre: ['l\'enfance volée', 'la fraternité', 'la Shoah', 'le courage'],
    reflexion: ['Pourquoi raconter sa vie ?', 'Faut-il témoigner pour ne pas oublier ?'],
    aRetenir: 'Un témoignage écrit trente ans après les faits, avec le regard d\'un enfant.'
  },
  {
    id: 'anne-frank', titre: 'Journal (Anne Frank)', auteur: 'frank', annee: 1947, genre: 'Journal intime (publié après la mort de l\'autrice)', entree: 'raconter', themes: ['famille'],
    accroche: 'Deux ans cachée dans « l\'Annexe » à Amsterdam : le journal d\'une adolescente.',
    resume: [
      'Pour ses treize ans, le 12 juin 1942, Anne Frank reçoit un journal. Elle écrit ses lettres à une amie imaginaire, Kitty.',
      'Juive, menacée de déportation, sa famille se cache en juillet 1942 dans l\'« Annexe », des pièces secrètes à Amsterdam.',
      'Huit personnes y vivent pendant plus de deux ans, sans pouvoir sortir. Anne raconte la peur, les disputes, ses rêves d\'écrivaine.',
      'Le 4 août 1944, la cachette est découverte. Anne meurt au camp de Bergen-Belsen au début de 1945.',
      'Son père, Otto Frank, seul survivant, publie le journal en 1947.'
    ],
    intrigue: ['Anne reçoit son journal pour ses treize ans', 'La famille se cache dans l\'Annexe', 'Anne raconte la vie cachée et ses rêves', 'La cachette est découverte', 'Otto Frank publie le journal'],
    personnages: [
      { nom: 'Anne Frank', role: 'adolescente qui rêve de devenir écrivaine' },
      { nom: 'Kitty', role: 'l\'amie imaginaire à qui elle écrit' },
      { nom: 'Otto Frank', role: 'son père, seul survivant de l\'Annexe' }
    ],
    themesOeuvre: ['l\'adolescence', 'la Shoah', 'l\'enfermement', 'l\'écriture comme refuge'],
    reflexion: ['Pourquoi écrire sur soi ?', 'Faut-il témoigner pour ne pas oublier ?'],
    aRetenir: 'Un journal intime n\'est pas écrit pour être publié : c\'est ce qui le rend si sincère.'
  },
  {
    id: 'w', titre: 'W ou le souvenir d\'enfance', auteur: 'perec', annee: 1975, genre: 'Autobiographie (avec un récit de fiction en alternance)', entree: 'raconter', themes: ['sport'],
    accroche: '« Je n\'ai pas de souvenirs d\'enfance » : écrire avec les trous de la mémoire.',
    resume: [
      'Le livre alterne deux récits : l\'enfance de Georges Perec et une fiction sur l\'île de W, près de la Terre de Feu.',
      'Perec a perdu son père, soldat tué en 1940, puis sa mère, déportée à Auschwitz en 1943. Il a très peu de souvenirs.',
      'Il reconstitue son enfance à partir de photos, de documents, de souvenirs incertains qu\'il corrige.',
      'Sur l\'île de W, la vie est entièrement organisée autour du sport et de la compétition.',
      'Peu à peu, W se révèle être une image des camps de concentration : les deux récits se rejoignent.'
    ],
    intrigue: ['Perec annonce qu\'il n\'a pas de souvenirs d\'enfance', 'Il reconstitue son enfance avec des photos', 'Il découvre l\'île de W, vouée au sport', 'W se révèle être une image des camps'],
    personnages: [
      { nom: 'Georges Perec', role: 'auteur et narrateur de la partie autobiographique' },
      { nom: 'Gaspard Winckler', role: 'narrateur de la partie fictive' }
    ],
    themesOeuvre: ['la mémoire', 'l\'absence des parents', 'la Shoah', 'l\'écriture de soi'],
    reflexion: ['Peut-on tout raconter de sa vie ?', 'Pourquoi raconter sa vie ?'],
    aRetenir: 'Perec montre que l\'autobiographie peut aussi dire le manque : les blancs du livre sont ceux de sa mémoire.'
  },
  {
    id: 'promesse-aube', titre: 'La Promesse de l\'aube', auteur: 'gary', annee: 1960, genre: 'Roman autobiographique', entree: 'raconter', themes: ['famille'],
    accroche: 'Une mère qui croit en son fils plus que tout au monde.',
    resume: [
      'Romain Gary raconte son enfance à Vilnius, puis à Varsovie et à Nice, avec sa mère, Nina, qui l\'élève seule.',
      'Elle lui prédit un destin extraordinaire : il sera un grand écrivain, un héros, un diplomate.',
      'Pour ne pas la décevoir, il devient aviateur et rejoint la France libre pendant la Seconde Guerre mondiale.',
      'Pendant la guerre, il reçoit d\'elle des lettres pleines d\'encouragements.',
      'À son retour, il apprend qu\'elle est morte depuis longtemps : elle avait écrit des centaines de lettres à l\'avance pour le soutenir.'
    ],
    intrigue: ['Enfance à Vilnius avec sa mère', 'Installation à Nice', 'Engagement dans l\'aviation de la France libre', 'Retour après la guerre et découverte du secret des lettres'],
    personnages: [
      { nom: 'Romain Gary', role: 'narrateur, enfant puis aviateur' },
      { nom: 'Nina', role: 'sa mère, ambitieuse et passionnée' }
    ],
    themesOeuvre: ['l\'amour maternel', 'l\'ambition', 'l\'humour', 'la guerre'],
    reflexion: ['Pourquoi raconter sa vie ?', 'Peut-on rire de choses graves ?'],
    aRetenir: 'Le récit mêle humour et émotion : Gary sourit de sa mère tout en lui rendant hommage.'
  },
  {
    id: 'confessions', titre: 'Les Confessions', auteur: 'rousseau', annee: 1782, genre: 'Autobiographie (rédigée de 1765 à 1770, publiée après sa mort)', entree: 'raconter', themes: [],
    accroche: 'La première grande autobiographie : « un homme dans toute la vérité de la nature ».',
    resume: [
      'Rousseau veut se montrer tel qu\'il est, avec ses qualités et ses fautes, pour être jugé honnêtement.',
      'Il raconte son enfance à Genève, sa mère morte à sa naissance et son père qui lui fait lire des romans.',
      'Épisode du peigne cassé : accusé à tort chez le pasteur Lambercier, il découvre l\'injustice.',
      'Épisode du ruban volé : il accuse une jeune servante, Marion, d\'un vol qu\'il a commis. Il en garde un remords toute sa vie.',
      'Il raconte aussi sa vie d\'errance et sa relation avec Mme de Warens.'
    ],
    intrigue: ['Enfance à Genève', 'L\'épisode du peigne cassé', 'L\'épisode du ruban volé', 'La vie auprès de Mme de Warens'],
    personnages: [
      { nom: 'Jean-Jacques Rousseau', role: 'auteur, narrateur et personnage' },
      { nom: 'Marion', role: 'jeune servante qu\'il accuse injustement' },
      { nom: 'Mme de Warens', role: 'sa protectrice' }
    ],
    themesOeuvre: ['la sincérité', 'l\'injustice', 'la culpabilité', 'l\'enfance'],
    reflexion: ['Peut-on tout dire de soi ?', 'Pourquoi raconter sa vie ?'],
    aRetenir: 'Le préambule fonde le « pacte autobiographique » : l\'auteur promet de dire la vérité.'
  },
  {
    id: 'silence-mer', titre: 'Le Silence de la mer', auteur: 'vercors', annee: 1942, genre: 'Nouvelle (publiée clandestinement)', entree: 'cite', themes: ['musique'],
    accroche: 'Face à l\'occupant, une seule arme : le silence.',
    resume: [
      'En 1941, un officier allemand, Werner von Ebrennac, est logé chez un vieil homme (le narrateur) et sa nièce.',
      'Chaque soir, l\'officier, cultivé et musicien, leur parle de la France qu\'il admire et de son rêve d\'union entre les deux pays.',
      'L\'oncle et la nièce ne lui répondent jamais : leur silence est une forme de résistance.',
      'À Paris, l\'officier découvre que les nazis veulent détruire la culture française. Désespéré, il demande à partir au front.',
      'Avant son départ, la nièce lui dit un seul mot : « Adieu ».'
    ],
    intrigue: ['L\'officier s\'installe chez le narrateur', 'Chaque soir, il parle seul devant ses hôtes silencieux', 'À Paris, il découvre les projets des nazis', 'Il annonce son départ pour le front', 'La nièce lui dit « Adieu »'],
    personnages: [
      { nom: 'Werner von Ebrennac', role: 'officier allemand, musicien, idéaliste' },
      { nom: 'Le narrateur', role: 'vieil homme français' },
      { nom: 'La nièce', role: 'jeune femme qui garde le silence' }
    ],
    themesOeuvre: ['la résistance', 'le silence', 'la culture', 'l\'occupation'],
    reflexion: ['Peut-on résister sans violence ?', 'La littérature peut-elle être une arme ?'],
    aRetenir: 'Publié en 1942 par les Éditions de Minuit, une maison d\'édition clandestine de la Résistance.'
  },
  {
    id: 'levi', titre: 'Si c\'est un homme', auteur: 'levi', annee: 1947, genre: 'Témoignage', entree: 'cite', themes: [],
    accroche: 'Le témoignage d\'un survivant d\'Auschwitz.',
    resume: [
      'Primo Levi, jeune chimiste juif italien et résistant, est arrêté puis déporté à Auschwitz en 1944.',
      'Il décrit la déshumanisation du camp : les numéros tatoués, la faim, le froid, le travail forcé.',
      'Il analyse comment le système nazi cherche à détruire en chaque prisonnier ce qui fait de lui un homme.',
      'Dans le chapitre « Le chant d\'Ulysse », il récite Dante à un camarade : la culture devient un moyen de rester humain.',
      'Libéré par l\'Armée rouge en janvier 1945, il écrit pour témoigner.'
    ],
    intrigue: ['Primo Levi est arrêté et déporté', 'Il découvre la vie du camp', 'Il récite Dante à un camarade', 'Le camp est libéré'],
    personnages: [{ nom: 'Primo Levi', role: 'narrateur et témoin' }],
    themesOeuvre: ['la déshumanisation', 'le devoir de mémoire', 'la dignité', 'la culture'],
    reflexion: ['Faut-il témoigner pour ne pas oublier ?', 'Pourquoi lire des récits de guerre ?'],
    aRetenir: 'Levi écrit pour comprendre et pour que le monde sache : c\'est le devoir de mémoire.'
  },
  {
    id: 'contemplations', titre: 'Les Contemplations', auteur: 'hugo', annee: 1856, genre: 'Recueil de poèmes', entree: 'poesie', themes: ['famille'],
    accroche: 'Le recueil du deuil : Hugo pleure sa fille Léopoldine.',
    resume: [
      'Recueil en deux parties, « Autrefois » et « Aujourd\'hui », séparées par la mort de Léopoldine, fille de Hugo, noyée en 1843.',
      'On y trouve des souvenirs heureux, des poèmes d\'amour, des réflexions sur la nature et sur Dieu.',
      '« Demain, dès l\'aube » : le poète marche vers la tombe de sa fille.',
      '« Melancholia » dénonce le travail des enfants dans les usines.'
    ],
    personnages: [{ nom: 'Léopoldine', role: 'fille de Victor Hugo, morte à dix-neuf ans' }],
    themesOeuvre: ['le deuil', 'la mémoire', 'la nature', 'la dénonciation de la misère'],
    reflexion: ['À quoi sert la poésie ?', 'La poésie aide-t-elle à surmonter la douleur ?'],
    aRetenir: 'Lyrisme : le poète exprime ses sentiments personnels, mais touche tous les lecteurs.'
  },
  {
    id: 'fleurs-mal', titre: 'Les Fleurs du mal', auteur: 'baudelaire', annee: 1857, genre: 'Recueil de poèmes', entree: 'poesie', themes: ['voyages'],
    accroche: 'Tirer la beauté du mal et de la laideur.',
    resume: [
      'Baudelaire organise son recueil comme un parcours : le poète, partagé entre le « Spleen » (l\'ennui, l\'angoisse) et l\'« Idéal » (la beauté), cherche une issue.',
      'Le recueil fait scandale : en 1857, Baudelaire est condamné et six poèmes sont interdits.',
      '« L\'Albatros » : le poète, maladroit parmi les hommes, ressemble à l\'oiseau des mers capturé par les marins.',
      '« L\'Invitation au voyage » rêve d\'un pays où « tout n\'est qu\'ordre et beauté ».'
    ],
    personnages: [],
    themesOeuvre: ['le spleen', 'la beauté', 'le voyage', 'la condition du poète'],
    reflexion: ['La poésie permet-elle de voyager ?', 'Le poète voit-il le monde autrement ?'],
    aRetenir: '« L\'Albatros » a été ajouté dans la deuxième édition (1861).'
  },
  {
    id: 'paroles', titre: 'Paroles', auteur: 'prevert', annee: 1946, genre: 'Recueil de poèmes', entree: 'poesie', themes: [],
    accroche: 'Une poésie simple, orale, drôle et engagée.',
    resume: [
      'Prévert écrit dans une langue de tous les jours, avec des jeux de mots, des listes, des répétitions.',
      '« Barbara » évoque une rencontre amoureuse à Brest, puis la ville détruite par la guerre.',
      '« Le Cancre » prend le parti de l\'élève rêveur contre le professeur.',
      'Le recueil s\'en prend à la guerre, à l\'école autoritaire, aux injustices sociales.'
    ],
    personnages: [],
    themesOeuvre: ['la guerre', 'l\'amour', 'la liberté', 'l\'enfance'],
    reflexion: ['La poésie peut-elle être simple ?', 'À quoi sert la poésie ?'],
    aRetenir: 'Prévert écrit souvent sans ponctuation, en vers libres.'
  },
  {
    id: 'resistance', titre: 'Poèmes de la Résistance (groupement)', auteur: 'eluard', annee: 1942, genre: 'Poésie engagée', entree: 'cite', themes: [],
    accroche: 'Écrire pour résister : Éluard, Aragon, Desnos sous l\'Occupation.',
    resume: [
      'Pendant l\'Occupation, des poètes écrivent pour soutenir la Résistance. Leurs textes circulent clandestinement, parfois parachutés par les avions alliés.',
      'Paul Éluard, « Liberté » (1942) : une longue liste de lieux où le poète écrit le nom de la liberté.',
      'Louis Aragon, « La Rose et le Réséda » (1943) : l\'union de résistants croyants et non croyants face à l\'ennemi.',
      'Après la guerre, Aragon rend hommage au groupe Manouchian dans « L\'Affiche rouge » (1955).'
    ],
    personnages: [],
    themesOeuvre: ['la liberté', 'l\'engagement', 'la fraternité', 'la mémoire'],
    reflexion: ['La poésie peut-elle être une arme ?', 'Un écrivain doit-il s\'engager ?'],
    aRetenir: 'L\'anaphore (« Sur… ») donne au poème d\'Éluard la force d\'une prière.'
  },
  {
    id: 'frankenstein', titre: 'Frankenstein ou le Prométhée moderne', auteur: 'shelley', annee: 1818, genre: 'Roman (fantastique et science-fiction)', entree: 'progres', themes: ['grece'],
    accroche: 'Un savant crée la vie… et abandonne sa créature.',
    resume: [
      'Le récit est raconté par un explorateur, Walton, qui recueille dans les glaces le jeune savant Victor Frankenstein.',
      'Victor a réussi à donner vie à un être fabriqué à partir de morceaux de cadavres. Horrifié par sa laideur, il l\'abandonne.',
      'La créature, rejetée par tous, apprend seule à parler et à lire. Malheureuse, elle se venge en tuant les proches de Victor.',
      'Victor la poursuit jusque dans les glaces de l\'Arctique, où il meurt. La créature disparaît dans la nuit polaire.'
    ],
    intrigue: ['Walton recueille Victor dans les glaces', 'Victor donne vie à sa créature', 'La créature, rejetée, se venge', 'Victor la poursuit jusque dans l\'Arctique'],
    personnages: [
      { nom: 'Victor Frankenstein', role: 'jeune savant, le créateur' },
      { nom: 'La créature', role: 'être sans nom, rejeté à cause de son apparence' },
      { nom: 'Robert Walton', role: 'explorateur qui recueille le récit' }
    ],
    themesOeuvre: ['les limites de la science', 'la responsabilité du créateur', 'le rejet de l\'autre'],
    reflexion: ['Le progrès scientifique est-il toujours un bienfait ?', 'Faut-il se fier aux apparences ?'],
    aRetenir: 'Frankenstein est le nom du savant, pas de la créature ! Le sous-titre fait référence au mythe grec de Prométhée.'
  },
  {
    id: 'fahrenheit', titre: 'Fahrenheit 451', auteur: 'bradbury', annee: 1953, genre: 'Roman d\'anticipation (dystopie)', entree: 'progres', themes: [],
    accroche: 'Une société où les pompiers brûlent les livres.',
    resume: [
      'Dans le futur, les livres sont interdits. Les pompiers ne combattent plus le feu : ils brûlent les livres. 451 degrés Fahrenheit, c\'est la température à laquelle le papier s\'enflamme.',
      'Guy Montag est pompier. Sa femme Mildred passe ses journées devant des écrans géants.',
      'Sa jeune voisine Clarisse le fait douter. Montag commence à voler et à lire des livres.',
      'Dénoncé, il doit fuir. Il rejoint des « hommes-livres » qui apprennent chacun un livre par cœur pour le sauver.'
    ],
    intrigue: ['Montag brûle des livres avec les pompiers', 'Clarisse le fait douter', 'Il commence à lire en cachette', 'Il est dénoncé et doit fuir', 'Il rejoint les hommes-livres'],
    personnages: [
      { nom: 'Guy Montag', role: 'pompier qui découvre les livres' },
      { nom: 'Clarisse', role: 'jeune fille curieuse qui l\'éveille' },
      { nom: 'Beatty', role: 'capitaine des pompiers' }
    ],
    themesOeuvre: ['la censure', 'le pouvoir des livres', 'les écrans', 'la mémoire'],
    reflexion: ['Les récits d\'anticipation nous mettent-ils en garde ?', 'Les écrans peuvent-ils remplacer les livres ?'],
    aRetenir: 'Écrit en 1953, le roman imaginait déjà une société hypnotisée par les écrans.'
  },
  {
    id: 'planete-singes', titre: 'La Planète des singes', auteur: 'boulle', annee: 1963, genre: 'Roman de science-fiction', entree: 'progres', themes: ['espace', 'animaux'],
    accroche: 'Sur une planète lointaine, les singes sont civilisés… et les humains sont des bêtes.',
    resume: [
      'Le journaliste Ulysse Mérou voyage vers l\'étoile Bételgeuse et atterrit sur la planète Soror.',
      'Les humains y vivent nus, sans langage, comme des animaux. Les singes, eux, ont une société, des savants et des lois.',
      'Capturé, Ulysse prouve son intelligence à la chimpanzé Zira et à son fiancé Cornélius. Le savant Zaïus refuse d\'y croire.',
      'Il rentre sur Terre avec Nova… et découvre que des singes y ont pris le pouvoir.',
      'Le récit était un manuscrit trouvé dans une bouteille par deux voyageurs, Jinn et Phyllis, qui sont eux-mêmes des singes.'
    ],
    intrigue: ['Ulysse atterrit sur la planète Soror', 'Il est capturé par les singes', 'Il prouve son intelligence à Zira', 'Il revient sur une Terre gouvernée par des singes'],
    personnages: [
      { nom: 'Ulysse Mérou', role: 'journaliste, narrateur' },
      { nom: 'Zira et Cornélius', role: 'chimpanzés savants, alliés d\'Ulysse' },
      { nom: 'Zaïus', role: 'orang-outan, savant attaché aux dogmes' },
      { nom: 'Nova', role: 'jeune femme de Soror' }
    ],
    themesOeuvre: ['le progrès et la décadence', 'la place de l\'homme', 'l\'orgueil humain'],
    reflexion: ['Le progrès scientifique est-il toujours un bienfait ?', 'La science-fiction nous parle-t-elle de notre monde ?'],
    aRetenir: 'Le roman inverse les rôles pour nous faire réfléchir à la façon dont l\'homme traite les animaux.'
  }
];

export const trouverOeuvre = id => OEUVRES.find(o => o.id === id) || null;

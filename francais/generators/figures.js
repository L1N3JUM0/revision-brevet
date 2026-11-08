// Français · Les figures de style : reconnaître, distinguer (comparaison / métaphore…), interpréter l'effet.
// Exemples littéraires cités exactement (source indiquée) et phrases inventées sur les thèmes du profil.
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { gras, esc } from './outils.js';

export const FIGURES = {
  comparaison: { nom: 'Comparaison', def: 'rapproche deux éléments avec un <strong>outil de comparaison</strong> (comme, tel, semblable à, pareil à, ressembler…).', effet: 'rendre une image plus concrète et frappante', proches: ['métaphore', 'personnification', 'hyperbole'] },
  metaphore: { nom: 'Métaphore', def: 'rapproche deux éléments <strong>sans outil de comparaison</strong> : l\'un est présenté comme l\'autre.', effet: 'créer une image forte et inattendue', proches: ['comparaison', 'personnification', 'périphrase'] },
  personnification: { nom: 'Personnification', def: 'donne à une chose, un animal ou une idée des caractéristiques <strong>humaines</strong>.', effet: 'rendre la chose vivante, proche de nous', proches: ['métaphore', 'comparaison', 'hyperbole'] },
  hyperbole: { nom: 'Hyperbole', def: '<strong>exagère</strong> pour frapper l\'esprit.', effet: 'insister, amplifier une émotion', proches: ['litote', 'gradation', 'euphémisme'] },
  litote: { nom: 'Litote', def: 'dit <strong>moins</strong> pour faire entendre <strong>plus</strong> (souvent avec une négation).', effet: 'suggérer avec retenue une idée forte', proches: ['euphémisme', 'hyperbole', 'antithèse'] },
  euphemisme: { nom: 'Euphémisme', def: '<strong>atténue</strong> une réalité dure ou choquante.', effet: 'adoucir une idée pénible', proches: ['litote', 'périphrase', 'hyperbole'] },
  antithese: { nom: 'Antithèse', def: 'oppose deux mots ou deux idées <strong>contraires</strong> dans une même phrase.', effet: 'souligner un contraste', proches: ['oxymore', 'chiasme', 'gradation'] },
  oxymore: { nom: 'Oxymore', def: 'associe <strong>directement</strong> deux mots de sens contraire (un nom et son adjectif, par exemple).', effet: 'créer une image paradoxale, surprenante', proches: ['antithèse', 'métaphore', 'chiasme'] },
  anaphore: { nom: 'Anaphore', def: '<strong>répète</strong> un mot ou un groupe en début de vers ou de phrase.', effet: 'insister, créer un rythme, un effet d\'incantation', proches: ['gradation', 'énumération', 'allitération'] },
  gradation: { nom: 'Gradation', def: 'enchaîne des termes d\'intensité <strong>croissante</strong> (ou décroissante).', effet: 'faire monter la tension, l\'émotion', proches: ['énumération', 'anaphore', 'hyperbole'] },
  enumeration: { nom: 'Énumération', def: 'liste plusieurs éléments à la suite.', effet: 'donner une impression d\'abondance ou de précision', proches: ['gradation', 'anaphore', 'hyperbole'] },
  periphrase: { nom: 'Périphrase', def: 'remplace un mot par une <strong>expression</strong> qui le décrit (la Ville Lumière = Paris).', effet: 'éviter une répétition, mettre en valeur une qualité', proches: ['métaphore', 'euphémisme', 'métonymie'] },
  allitération: { nom: 'Allitération', def: 'répète un même <strong>son consonne</strong>.', effet: 'faire entendre ce qui est décrit (harmonie imitative)', proches: ['assonance', 'anaphore', 'énumération'] },
  assonance: { nom: 'Assonance', def: 'répète un même <strong>son voyelle</strong>.', effet: 'créer une musique, une atmosphère', proches: ['allitération', 'anaphore', 'gradation'] },
  chiasme: { nom: 'Chiasme', def: 'reprend deux éléments en <strong>ordre inversé</strong> (A B / B A).', effet: 'frapper l\'esprit par la symétrie', proches: ['antithèse', 'oxymore', 'anaphore'] },
  metonymie: { nom: 'Métonymie', def: 'désigne une chose par un élément qui lui est lié (le contenant pour le contenu : boire un verre).', effet: 'raccourcir, rendre l\'expression plus vive', proches: ['périphrase', 'métaphore', 'euphémisme'] }
};
const MASCULIN = ['euphemisme', 'oxymore', 'chiasme'];
const PAR_NOM = Object.fromEntries(Object.entries(FIGURES).map(([k, f]) => [f.nom.toLowerCase(), k]));

const NIVEAUX = {
  1: ['comparaison', 'metaphore', 'personnification', 'hyperbole', 'enumeration', 'anaphore'],
  2: ['comparaison', 'metaphore', 'personnification', 'hyperbole', 'enumeration', 'anaphore', 'antithese', 'gradation', 'periphrase', 'litote', 'euphemisme'],
  3: Object.keys(FIGURES)
};

// source : exemple littéraire, cité exactement
export const EXEMPLES = [
  { f: 'comparaison', texte: 'Le Poète est semblable au prince des nuées', source: 'Baudelaire, « L\'Albatros », Les Fleurs du mal (1861)', detail: 'Le poète (comparé) est rapproché du « prince des nuées », l\'albatros (comparant), par l\'outil « semblable à ».' },
  { f: 'comparaison', texte: 'Souriant comme / Sourirait un enfant malade, il fait un somme', source: 'Rimbaud, « Le Dormeur du val » (1870)', detail: 'Le soldat est comparé à « un enfant malade » (outil : « comme ») : la comparaison annonce discrètement sa mort.' },
  { f: 'comparaison', texte: 'Comme un bœuf bavant au labour / le navire s\'enfonce dans l\'eau pénible', source: 'Supervielle, Débarcadères (1922), sujet de référence du brevet', detail: 'Le navire est comparé à un bœuf qui laboure : il avance lourdement, avec effort.' },
  { f: 'comparaison', texte: 'La terre est bleue comme une orange', source: 'Éluard, L\'Amour la poésie (1929)', detail: 'Malgré l\'outil « comme », le rapprochement est volontairement surprenant : c\'est une image poétique.' },
  { f: 'metaphore', texte: 'Ma jeunesse ne fut qu\'un ténébreux orage', source: 'Baudelaire, « L\'Ennemi », Les Fleurs du mal (1857)', detail: 'La jeunesse est directement assimilée à un orage, sans outil de comparaison.' },
  { f: 'personnification', texte: 'Nature, berce-le chaudement : il a froid.', source: 'Rimbaud, « Le Dormeur du val » (1870)', detail: 'La Nature est interpellée comme une mère qui pourrait bercer le soldat.' },
  { f: 'personnification', texte: 'la vague palpe durement la proue de fer, / éprouve sa force, s\'accroche', source: 'Supervielle, Débarcadères (1922), sujet de référence du brevet', detail: 'La vague « palpe », « éprouve », « s\'accroche » : elle agit comme une personne qui lutte.' },
  { f: 'antithese', texte: 'le contraste était douloureux de ces moments de joie avec la lugubre cérémonie qui s\'accomplissait', source: 'Dumas, Le Comte de Monte-Cristo (1844), sujet de référence du brevet', detail: '« moments de joie » s\'oppose à « lugubre cérémonie » : le bonheur des fiançailles et le malheur de l\'arrestation.' },
  { f: 'oxymore', texte: 'Cette obscure clarté qui tombe des étoiles', source: 'Corneille, Le Cid (1637)', detail: '« obscure » et « clarté » sont de sens contraire et directement associés.' },
  { f: 'anaphore', texte: 'Sur mes cahiers d\'écolier / Sur mon pupitre et les arbres / Sur le sable sur la neige / J\'écris ton nom', source: 'Éluard, « Liberté », Poésie et vérité (1942)', detail: '« Sur » est répété en début de vers : le poème devient une litanie pour la liberté.' },
  { f: 'gradation', texte: 'Va, cours, vole, et nous venge.', source: 'Corneille, Le Cid (1637)', detail: '« va », « cours », « vole » : des verbes de plus en plus rapides, l\'urgence monte.' },
  { f: 'gradation', texte: 'C\'est un roc ! … c\'est un pic ! … c\'est un cap ! / Que dis-je, c\'est un cap ? … C\'est une péninsule !', source: 'Rostand, Cyrano de Bergerac (1897)', detail: 'roc, pic, cap, péninsule : le nez de Cyrano grandit à chaque mot.' },
  { f: 'litote', texte: 'Va, je ne te hais point.', source: 'Corneille, Le Cid (1637)', detail: 'Chimène dit « je ne te hais point » pour faire entendre « je t\'aime ».' },
  { f: 'allitération', texte: 'Pour qui sont ces serpents qui sifflent sur vos têtes ?', source: 'Racine, Andromaque (1667)', detail: 'Répétition du son [s] : on entend le sifflement des serpents.' },
  { f: 'assonance', texte: 'Les sanglots longs / Des violons / De l\'automne', source: 'Verlaine, « Chanson d\'automne », Poèmes saturniens (1866)', detail: 'Répétition des sons voyelles nasales [ɔ̃] et [ɑ̃] (on, an) : une musique lente et mélancolique.' },
  { f: 'chiasme', texte: 'Il faut manger pour vivre et non pas vivre pour manger.', source: 'Molière, L\'Avare (1668)', detail: 'manger / vivre puis vivre / manger : structure A B / B A.' },
  // Phrases inventées, sur les thèmes du profil
  { f: 'comparaison', texte: 'La gardienne bondit comme une panthère.', themes: ['handball'], detail: 'La gardienne (comparé) est rapprochée d\'une panthère (comparant) par l\'outil « comme ».' },
  { f: 'comparaison', texte: 'Ce cheval file comme le vent.', themes: ['chevaux'], detail: 'Outil de comparaison : « comme ». Le cheval est aussi rapide que le vent.' },
  { f: 'comparaison', texte: 'Sa voix est douce comme du miel.', themes: ['musique'], detail: 'Outil « comme » : la voix est rapprochée du miel.' },
  { f: 'comparaison', texte: 'Le stade gronde tel un orage.', themes: ['foot', 'sport'], detail: 'Outil de comparaison : « tel ».' },
  { f: 'metaphore', texte: 'Cette gardienne est un mur.', themes: ['handball'], detail: 'Pas d\'outil de comparaison : la gardienne est directement présentée comme un mur infranchissable.' },
  { f: 'metaphore', texte: 'Le stade est un volcan prêt à exploser.', themes: ['foot', 'basket', 'sport'], detail: 'Le stade est assimilé à un volcan, sans outil de comparaison.' },
  { f: 'metaphore', texte: 'Ce défilé était un feu d\'artifice de couleurs.', themes: ['mode'], detail: 'Le défilé est directement assimilé à un feu d\'artifice.' },
  { f: 'metaphore', texte: 'La fusée, flèche d\'acier, perce les nuages.', themes: ['espace'], detail: 'La fusée est appelée « flèche d\'acier » sans outil de comparaison.' },
  { f: 'personnification', texte: 'Le ballon refuse obstinément d\'entrer dans le but.', themes: ['handball', 'foot'], detail: 'Le ballon « refuse » : on lui prête une volonté humaine.' },
  { f: 'personnification', texte: 'La guitare pleure sous ses doigts.', themes: ['musique'], detail: 'La guitare « pleure » comme une personne.' },
  { f: 'personnification', texte: 'Le vent murmure des secrets aux oliviers.', themes: ['grece', 'voyages'], detail: 'Le vent « murmure des secrets » : il parle comme un humain.' },
  { f: 'personnification', texte: 'La vieille voiture tousse et crache avant de démarrer.', themes: ['voitures'], detail: 'La voiture « tousse » et « crache » comme une personne malade.' },
  { f: 'hyperbole', texte: 'J\'ai attendu ce match pendant des siècles !', themes: ['handball', 'foot', 'basket', 'sport'], detail: 'Exagération évidente : l\'attente a paru interminable.' },
  { f: 'hyperbole', texte: 'Il y avait un milliard de personnes à ce concert !', themes: ['musique'], detail: 'Exagération du nombre de spectateurs.' },
  { f: 'hyperbole', texte: 'Je meurs de faim après l\'entraînement !', themes: ['sport', 'handball'], detail: 'Exagération : on a seulement très faim.' },
  { f: 'hyperbole', texte: 'Ce sac coûte une fortune !', themes: ['mode', 'commerce'], detail: 'Exagération du prix.' },
  { f: 'antithese', texte: 'Hier vainqueurs, aujourd\'hui vaincus.', themes: ['sport', 'foot', 'handball'], detail: '« vainqueurs » s\'oppose à « vaincus », « hier » à « aujourd\'hui ».' },
  { f: 'antithese', texte: 'Petite par la taille, elle était immense par le talent.', themes: ['musique', 'sport'], detail: '« petite » s\'oppose à « immense ».' },
  { f: 'oxymore', texte: 'Un silence assourdissant envahit la salle après le but.', themes: ['handball', 'foot'], detail: '« silence » et « assourdissant » sont contraires et associés directement.' },
  { f: 'oxymore', texte: 'Ce film est une merveilleuse catastrophe.', themes: [], detail: '« merveilleuse » et « catastrophe » s\'opposent et sont associés directement.' },
  { f: 'litote', texte: 'Ton gâteau ? Ce n\'est pas mauvais du tout !', themes: ['cuisine'], detail: 'On dit « pas mauvais » pour faire entendre « très bon ».' },
  { f: 'litote', texte: 'Elle n\'est pas la plus lente de l\'équipe.', themes: ['sport', 'handball'], detail: 'On dit moins (« pas la plus lente ») pour faire entendre plus (« elle est très rapide »).' },
  { f: 'euphemisme', texte: 'Son grand-père nous a quittés l\'hiver dernier.', themes: ['famille'], detail: '« nous a quittés » adoucit l\'idée de la mort.' },
  { f: 'euphemisme', texte: 'Notre équipe a connu quelques difficultés : nous avons perdu 35 à 12.', themes: ['handball'], detail: '« quelques difficultés » atténue une lourde défaite.' },
  { f: 'periphrase', texte: 'La Ville Lumière accueille chaque année des millions de touristes.', themes: ['voyages'], detail: '« La Ville Lumière » désigne Paris.' },
  { f: 'periphrase', texte: 'Le roi des dieux lança la foudre sur les Titans.', themes: ['grece'], detail: '« Le roi des dieux » désigne Zeus.' },
  { f: 'periphrase', texte: 'Les fans du ballon rond ont envahi la place.', themes: ['foot'], detail: '« le ballon rond » désigne le football.' },
  { f: 'periphrase', texte: 'L\'astre du jour se lève sur la mer Égée.', themes: ['grece', 'voyages'], detail: '« L\'astre du jour » désigne le Soleil.' },
  { f: 'gradation', texte: 'Elle court, elle bondit, elle vole vers le but !', themes: ['handball', 'sport'], detail: 'court, bondit, vole : l\'intensité augmente.' },
  { f: 'gradation', texte: 'C\'est bien, c\'est beau, c\'est sublime !', themes: ['mode', 'musique'], detail: 'Les adjectifs sont de plus en plus forts.' },
  { f: 'anaphore', texte: 'Je veux gagner, je veux progresser, je veux tout donner.', themes: ['sport', 'handball'], detail: '« Je veux » est répété en tête de chaque groupe.' },
  { f: 'anaphore', texte: 'Ma ville, ses ruelles ; ma ville, ses cafés ; ma ville, son port.', themes: ['voyages'], detail: '« Ma ville » est répété en début de chaque groupe.' },
  { f: 'enumeration', texte: 'Dans son sac, il y avait des crampons, une gourde, un maillot, une serviette et un ballon.', themes: ['foot', 'sport'], detail: 'Une liste d\'objets, sans intensité croissante.' },
  { f: 'enumeration', texte: 'Sur l\'étal : des tomates, des olives, de la feta, des figues et du miel.', themes: ['cuisine', 'grece'], detail: 'Une liste qui donne une impression d\'abondance.' },
  { f: 'allitération', texte: 'Le ballon rebondit, roule, ricoche et repart.', themes: ['handball', 'foot', 'basket'], detail: 'Répétition du son [r] : on entend les rebonds.' },
  { f: 'allitération', texte: 'Le vent siffle sans cesse sur le sable.', themes: ['voyages'], detail: 'Répétition du son [s] : on entend le vent.' },
  { f: 'assonance', texte: 'La lune brune flotte sur la dune.', themes: [], detail: 'Répétition du son voyelle [y] (u).' },
  { f: 'chiasme', texte: 'Tous pour un, un pour tous !', source: 'Dumas, Les Trois Mousquetaires (1844)', detail: 'tous / un puis un / tous : structure A B / B A.' },
  { f: 'metonymie', texte: 'Tout le stade s\'est levé pour applaudir.', themes: ['foot', 'handball', 'sport'], detail: '« le stade » (le lieu) désigne les spectateurs qui s\'y trouvent.' },
  { f: 'metonymie', texte: 'Viens boire un verre à la maison.', themes: ['famille'], detail: 'Le contenant (« un verre ») désigne le contenu (la boisson).' }
];

function exoReconnaitre(rng, ctx, niveau) {
  const permises = NIVEAUX[niveau];
  const ex = choisirSelonTheme(rng, ctx, EXEMPLES.filter(e => permises.includes(e.f)));
  const f = FIGURES[ex.f];
  const proches = f.proches.map(n => FIGURES[PAR_NOM[n]]?.nom || n).filter(n => n !== f.nom);
  const choix = rng.melanger([f.nom, ...proches.slice(0, 3)]);
  return {
    cle: `fig:${ex.texte}`,
    enonce: `<p><strong>Quelle figure de style reconnais-tu ?</strong></p><p class="citation vers">${esc(ex.texte.replace(/ \/ /g, '\n'))}${ex.source ? `<span class="ref">${esc(ex.source)}</span>` : ''}</p>`,
    type: 'qcm',
    choix,
    reponse: f.nom,
    etapes: [`${gras(f.nom)} : figure qui ${f.def}`, esc(ex.detail), `Effet : ${f.effet}.`],
    erreurs: choix.filter(c => c !== f.nom).map(c => {
      const autre = FIGURES[PAR_NOM[c.toLowerCase()]];
      return { test: r => r === c, message: autre ? `${esc(c)} : figure qui ${autre.def}` : '' };
    })
  };
}

// Comparaison ou métaphore ? (le piège le plus fréquent)
function exoCompMeta(rng, ctx) {
  const ex = choisirSelonTheme(rng, ctx, EXEMPLES.filter(e => e.f === 'comparaison' || e.f === 'metaphore'));
  const f = FIGURES[ex.f];
  return {
    cle: `fig-cm:${ex.texte}`,
    enonce: `<p><strong>Comparaison ou métaphore ?</strong></p><p class="citation vers">${esc(ex.texte.replace(/ \/ /g, '\n'))}${ex.source ? `<span class="ref">${esc(ex.source)}</span>` : ''}</p>`,
    type: 'qcm',
    choix: ['Comparaison', 'Métaphore'],
    reponse: f.nom,
    etapes: [ex.f === 'comparaison' ? 'Il y a un <strong>outil de comparaison</strong> : c\'est une comparaison.' : 'Il n\'y a <strong>pas d\'outil de comparaison</strong> : c\'est une métaphore.', esc(ex.detail)],
    erreurs: []
  };
}

function exoEffet(rng, ctx) {
  const ex = choisirSelonTheme(rng, ctx, EXEMPLES);
  const f = FIGURES[ex.f];
  const autres = [...new Set(Object.values(FIGURES).map(x => x.effet))].filter(e => e !== f.effet);
  return {
    cle: `fig-effet:${ex.texte}`,
    enonce: `<p class="citation vers">${esc(ex.texte.replace(/ \/ /g, '\n'))}${ex.source ? `<span class="ref">${esc(ex.source)}</span>` : ''}</p><p><strong>Cette phrase contient ${MASCULIN.includes(ex.f) ? 'un' : 'une'} ${f.nom.toLowerCase()}. Quel est son effet principal ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([f.effet, ...rng.melanger(autres).slice(0, 3)]),
    reponse: f.effet,
    etapes: [`${gras(f.nom)} : ${f.effet}.`, esc(ex.detail), 'Au brevet, on ne se contente pas de nommer la figure : on explique toujours son effet.'],
    erreurs: []
  };
}

export const banque = {
  id: 'figures',
  titre: 'Les figures de style',
  discipline: 'francais',
  resume: 'Comparaison, métaphore, personnification, antithèse, anaphore… les reconnaître et expliquer leur effet.',
  essentiel: [
    'Une figure de style est une façon <strong>particulière</strong> d\'écrire pour produire un effet sur le lecteur.',
    '<strong>Comparaison</strong> : avec un outil (comme, tel, semblable à). <strong>Métaphore</strong> : sans outil.',
    '<strong>Personnification</strong> : une chose agit comme une personne. <strong>Hyperbole</strong> : exagération.',
    '<strong>Antithèse</strong> : deux idées opposées. <strong>Oxymore</strong> : deux mots contraires collés (une obscure clarté).',
    'Au brevet, la règle d\'or : <strong>nommer</strong> la figure, <strong>citer</strong> le passage, <strong>expliquer l\'effet</strong>.'
  ],
  cartes: [
    { titre: 'Les figures d\'insistance', contenu: '<ul><li><strong>Anaphore</strong> : répétition en début de vers ou de phrase.</li><li><strong>Gradation</strong> : termes de plus en plus forts.</li><li><strong>Énumération</strong> : une liste.</li><li><strong>Allitération</strong> (consonnes) et <strong>assonance</strong> (voyelles) : répétition de sons.</li></ul>' },
    { titre: 'Les figures d\'atténuation', contenu: '<ul><li><strong>Litote</strong> : dire moins pour suggérer plus (« Va, je ne te hais point »).</li><li><strong>Euphémisme</strong> : adoucir une réalité dure (« il nous a quittés »).</li><li><strong>Périphrase</strong> : une expression à la place d\'un mot (« l\'astre du jour »).</li></ul>' },
    { titre: 'Modèle de réponse', contenu: '<p class="redaction">Le narrateur oppose les « moments de joie » à la « lugubre cérémonie » : cette <strong>antithèse</strong> souligne le contraste douloureux entre le bonheur des fiançailles de Dantès et le malheur injuste de son arrestation.</p>' }
  ],
  vocabulaire: [
    { mot: 'Comparé', definition: 'Élément que l\'on compare (dans « fort comme un lion », la personne forte).' },
    { mot: 'Comparant', definition: 'Élément auquel on compare (le lion, dans « fort comme un lion »).' },
    { mot: 'Outil de comparaison', definition: 'Mot qui relie le comparé et le comparant : comme, tel, ainsi que, semblable à, pareil à.' },
    { mot: 'Harmonie imitative', definition: 'Effet produit par la répétition de sons qui imitent ce que décrit le texte.' }
  ],
  questions: [
    { q: 'Quelle est la différence entre une comparaison et une métaphore ?', bonne: 'La comparaison utilise un outil (comme, tel…)', fausses: ['La métaphore utilise toujours « comme »', 'La comparaison est toujours en vers', 'Il n\'y a aucune différence'], niveau: 1 },
    { q: 'L\'allitération est la répétition :', bonne: 'd\'un son consonne', fausses: ['d\'un son voyelle', 'd\'un mot en début de vers', 'd\'une idée contraire'], niveau: 2 },
    { q: 'Quelle expression est un oxymore ?', bonne: 'un soleil noir', fausses: ['un soleil brûlant', 'le soleil se couche', 'rouge comme le soleil'], niveau: 2 },
    { q: '« Il nous a quittés » pour « il est mort » est :', bonne: 'un euphémisme', fausses: ['une hyperbole', 'une anaphore', 'un oxymore'], niveau: 2 },
    { q: 'Quel est l\'outil de comparaison dans « Le Poète est semblable au prince des nuées » ?', bonne: 'semblable à', fausses: ['le Poète', 'prince', 'des nuées'], niveau: 1 }
  ],
  calculs: {
    reconnaitre: (rng, ctx, niveau) => exoReconnaitre(rng, ctx, niveau),
    compMeta: (rng, ctx) => exoCompMeta(rng, ctx),
    effet: (rng, ctx) => exoEffet(rng, ctx)
  },
  modeles: {
    1: [['calc:reconnaitre', 5], ['calc:compMeta', 3], ['qcm', 2]],
    2: [['calc:reconnaitre', 6], ['calc:compMeta', 1], ['calc:effet', 2], ['qcm', 1]],
    3: [['calc:reconnaitre', 6], ['calc:effet', 3], ['qcm', 1]]
  }
};

export default fabriquer(banque);

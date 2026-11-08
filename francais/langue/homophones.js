// Homophones grammaticaux : règles, astuces de remplacement et phrases d'entraînement.
// Phrases : {X} = prénom du contexte, {e} = « e » si le personnage est une fille, {il} = il ou elle,
// [mot] = le trou ; choix : propositions propres à la phrase (sinon les mots de la paire).

export const PAIRES = {
  'a-à': { mots: ['a', 'à'], regles: {
    'a': '« a » est le verbe <strong>avoir</strong> : on peut le remplacer par « avait ».',
    'à': '« à » est une <strong>préposition</strong> : on ne peut pas dire « avait ».'
  } },
  'et-est': { mots: ['et', 'est'], regles: {
    'et': '« et » relie deux mots ou deux groupes : on peut dire « et puis ».',
    'est': '« est » est le verbe <strong>être</strong> : on peut le remplacer par « était ».'
  } },
  'son-sont': { mots: ['son', 'sont'], regles: {
    'son': '« son » est un déterminant possessif : on peut dire « mon » ou « ton ».',
    'sont': '« sont » est le verbe <strong>être</strong> : on peut le remplacer par « étaient ».'
  } },
  'on-ont': { mots: ['on', 'ont'], regles: {
    'on': '« on » est un pronom sujet : on peut le remplacer par « il ».',
    'ont': '« ont » est le verbe <strong>avoir</strong> : on peut le remplacer par « avaient ».'
  } },
  'ou-où': { mots: ['ou', 'où'], regles: {
    'ou': '« ou » marque un choix : on peut dire « ou bien ».',
    'où': '« où » indique le lieu ou le moment : on ne peut pas dire « ou bien ».'
  } },
  'ces-ses-cest-sest': { mots: ['ces', 'ses', 'c\'est', 's\'est'], regles: {
    'ces': '« ces » est un déterminant démonstratif : on peut dire « ces … -là ».',
    'ses': '« ses » est un déterminant possessif : on peut dire « les siens », « mes », « tes ».',
    'c\'est': '« c\'est » = « cela est » : on peut dire « c\'était ».',
    's\'est': '« s\'est » précède un participe passé (verbe pronominal) : on peut dire « je me suis ».'
  } },
  'ce-se': { mots: ['ce', 'se'], regles: {
    'ce': '« ce » est un déterminant ou un pronom démonstratif : on peut dire « ce …-là » ou « cela ».',
    'se': '« se » est un pronom réfléchi, devant un verbe : on peut dire « je me ».'
  } },
  'la-là-la': { mots: ['la', 'là', 'l\'a'], regles: {
    'la': '« la » est un déterminant ou un pronom : on peut dire « une » ou le remplacer par « le ».',
    'là': '« là » indique un lieu : on peut dire « ici ».',
    'l\'a': '« l\'a » = « le » ou « la » + le verbe avoir : on peut dire « l\'avait ».'
  } },
  'peu-peut': { mots: ['peu', 'peut', 'peux'], regles: {
    'peu': '« peu » est un adverbe (le contraire de « beaucoup »).',
    'peut': '« peut » est le verbe <strong>pouvoir</strong> avec « il », « elle » ou « on » : on peut dire « pouvait ».',
    'peux': '« peux » est le verbe <strong>pouvoir</strong> avec « je » ou « tu ».'
  } },
  'leur-leurs': { mots: ['leur', 'leurs'], regles: {
    'leur': 'Devant un verbe, « leur » est un pronom (= « à eux ») : il ne prend jamais de « s ». Devant un nom singulier, c\'est un déterminant sans « s ».',
    'leurs': '« leurs » est un déterminant devant un nom au <strong>pluriel</strong>.'
  } },
  'er-é': { mots: ['er', 'é', 'ez', 'ait'], regles: {
    'er': 'Après une préposition ou un autre verbe, on met l\'<strong>infinitif</strong> : on peut le remplacer par « vendre ».',
    'é': 'Après « avoir » ou « être », on met le <strong>participe passé</strong> : on peut le remplacer par « vendu ».',
    'ez': '« -ez » est la terminaison du verbe avec « vous ».',
    'ait': '« -ait » est l\'imparfait avec « il », « elle » ou « on ».'
  } },
  'quel-quelle-quelle': { mots: ['quel', 'quelle', 'qu\'elle'], regles: {
    'quel': '« quel » est un déterminant, accordé avec un nom masculin singulier.',
    'quelle': '« quelle » est un déterminant, accordé avec un nom féminin singulier.',
    'qu\'elle': '« qu\'elle » = « que » + « elle » : on peut dire « qu\'il ».'
  } },
  'sans-sen': { mots: ['sans', 's\'en'], regles: {
    'sans': '« sans » est une préposition, le contraire de « avec ».',
    's\'en': '« s\'en » = « se » + « en », devant un verbe : on peut dire « je m\'en ».'
  } },
  'ni-ny': { mots: ['ni', 'n\'y'], regles: {
    'ni': '« ni » relie deux éléments dans une négation (ni… ni…).',
    'n\'y': '« n\'y » = « ne » + « y » : on peut dire « il n\'y va pas → il ne va pas là-bas ».'
  } },
  'quand-quant-quen': { mots: ['quand', 'quant', 'qu\'en'], regles: {
    'quand': '« quand » marque le temps : on peut dire « lorsque ».',
    'quant': '« quant » s\'emploie dans « quant à » : on peut dire « en ce qui concerne ».',
    'qu\'en': '« qu\'en » = « que » + « en ».'
  } },
  'pres-pret': { mots: ['près', 'prêt', 'prête'], regles: {
    'près': '« près » (de) signifie « à côté de », il est invariable.',
    'prêt': '« prêt » est un adjectif (= préparé), il s\'accorde : prête, prêts, prêtes.',
    'prête': '« prête » est l\'adjectif « prêt » au féminin.'
  } },
  'plutot': { mots: ['plutôt', 'plus tôt'], regles: {
    'plutôt': '« plutôt » marque une préférence (= de préférence).',
    'plus tôt': '« plus tôt » est le contraire de « plus tard ».'
  } }
};

export const PHRASES = [
  // a / à
  { paire: 'a-à', texte: '{X} [a] rendez-vous à la piscine à dix heures.', themes: ['sport'] },
  { paire: 'a-à', texte: 'Le match commence [à] vingt heures.', themes: ['handball', 'foot', 'basket'] },
  { paire: 'a-à', texte: '{X} [a] réussi son galop 4 du premier coup.', themes: ['chevaux'] },
  { paire: 'a-à', texte: 'Ma cousine habite [à] Thessalonique, au nord de la Grèce.', themes: ['grece', 'voyages'] },
  { paire: 'a-à', texte: 'Le chanteur [a] annulé son concert à cause de la pluie.', themes: ['musique'] },
  { paire: 'a-à', texte: 'On a offert un roman [à] {X} pour son anniversaire.', themes: ['famille'] },
  // et / est
  { paire: 'et-est', texte: '{X} [est] arrivé{e} en retard au collège.', themes: [] },
  { paire: 'et-est', texte: 'La gardienne plonge [et] arrête le penalty.', themes: ['handball'] },
  { paire: 'et-est', texte: 'Cette veste [est] trop chère pour mon budget.', themes: ['mode', 'commerce'] },
  { paire: 'et-est', texte: 'La jument [est] fatiguée après la longue balade.', themes: ['chevaux'] },
  { paire: 'et-est', texte: 'Il pleut [et] le vent souffle très fort.', themes: [] },
  // son / sont
  { paire: 'son-sont', texte: 'Les joueuses [sont] prêtes pour la finale.', themes: ['handball', 'sport'] },
  { paire: 'son-sont', texte: '{X} a perdu [son] carnet de croquis.', themes: ['mode'] },
  { paire: 'son-sont', texte: 'Les chevaux [sont] rentrés à l\'écurie avant l\'orage.', themes: ['chevaux'] },
  { paire: 'son-sont', texte: 'Le guitariste accorde [son] instrument avant de jouer.', themes: ['musique'] },
  { paire: 'son-sont', texte: 'Mes amis [sont] partis en vacances en Crète.', themes: ['voyages', 'grece'] },
  // on / ont
  { paire: 'on-ont', texte: 'Les supporters [ont] chanté pendant tout le match.', themes: ['foot', 'handball'] },
  { paire: 'on-ont', texte: '[On] dit que ce manga sera adapté en série.', themes: ['mangas'] },
  { paire: 'on-ont', texte: 'Mes parents [ont] acheté une nouvelle voiture.', themes: ['voitures', 'famille'] },
  { paire: 'on-ont', texte: 'Ce soir, [on] mange une pizza chez {X}.', themes: ['cuisine', 'famille'] },
  { paire: 'on-ont', texte: 'Les astronautes [ont] observé la Terre depuis la station.', themes: ['espace'] },
  // ou / où
  { paire: 'ou-où', texte: 'Tu préfères le handball [ou] le basket ?', themes: ['handball', 'basket'] },
  { paire: 'ou-où', texte: 'La ville [où] je suis né{e} est au bord de la mer.', themes: ['voyages'] },
  { paire: 'ou-où', texte: '{X} se demande [où] {il} a rangé ses clés.', themes: [] },
  { paire: 'ou-où', texte: 'Je prendrai une crêpe [ou] une gaufre.', themes: ['cuisine'] },
  { paire: 'ou-où', texte: 'Delphes est le lieu [où] la Pythie rendait ses oracles.', themes: ['grece'] },
  // ces / ses / c'est / s'est
  { paire: 'ces-ses-cest-sest', texte: '{X} range [ses] affaires dans son sac.', themes: [] },
  { paire: 'ces-ses-cest-sest', texte: '[C\'est] la meilleure équipe du championnat.', themes: ['handball', 'foot', 'basket', 'sport'] },
  { paire: 'ces-ses-cest-sest', texte: 'La cavalière [s\'est] entraînée tout l\'été.', themes: ['chevaux'] },
  { paire: 'ces-ses-cest-sest', texte: 'Regarde [ces] baskets dans la vitrine !', themes: ['mode', 'commerce'] },
  { paire: 'ces-ses-cest-sest', texte: '{X} [s\'est] levé{e} à six heures pour voir le lever du soleil.', themes: [] },
  { paire: 'ces-ses-cest-sest', texte: '[C\'est] Zeus qui règne sur l\'Olympe.', themes: ['grece'] },
  // ce / se
  { paire: 'ce-se', texte: 'Les joueurs [se] serrent la main après le match.', themes: ['sport', 'handball', 'foot'] },
  { paire: 'ce-se', texte: '[Ce] livre raconte une histoire vraie.', themes: [] },
  { paire: 'ce-se', texte: '{X} [se] prépare pour le concert de ce soir.', themes: ['musique'] },
  { paire: 'ce-se', texte: 'Je n\'ai pas compris [ce] qu\'il voulait dire.', themes: [] },
  // la / là / l'a
  { paire: 'la-là-la', texte: 'Pose ton sac [là], près de la porte.', themes: [] },
  { paire: 'la-là-la', texte: 'Ce gâteau, {X} [l\'a] préparé tout seul{e}.', themes: ['cuisine'] },
  { paire: 'la-là-la', texte: 'La capitaine lève [la] coupe sous les applaudissements.', themes: ['handball', 'sport'] },
  { paire: 'la-là-la', texte: 'Cette jument, {X} [l\'a] montée pour la première fois hier.', themes: ['chevaux'] },
  // peu / peut / peux
  { paire: 'peu-peut', texte: 'Il reste [peu] de places pour le concert.', themes: ['musique'] },
  { paire: 'peu-peut', texte: '{X} [peut] courir dix kilomètres sans s\'arrêter.', themes: ['sport'] },
  { paire: 'peu-peut', texte: 'Est-ce que je [peux] emprunter ton chargeur ?', themes: ['jeux-video'] },
  { paire: 'peu-peut', texte: 'Ce plat est un [peu] trop salé.', themes: ['cuisine'] },
  // leur / leurs
  { paire: 'leur-leurs', texte: 'Les joueuses saluent [leurs] supporters.', themes: ['handball', 'sport'] },
  { paire: 'leur-leurs', texte: 'L\'entraîneur [leur] explique la tactique.', themes: ['handball', 'foot', 'basket'] },
  { paire: 'leur-leurs', texte: 'Mes cousins ont vendu [leur] vieille voiture.', themes: ['voitures', 'famille'] },
  { paire: 'leur-leurs', texte: 'Les héros grecs affrontent [leurs] ennemis avec courage.', themes: ['grece'] },
  { paire: 'leur-leurs', texte: 'Je [leur] ai envoyé un message pour les prévenir.', themes: [] },
  // -er / -é / -ez / -ait
  { paire: 'er-é', texte: '{X} a [rangé] sa chambre avant de sortir.', themes: [], choix: ['ranger', 'rangé', 'rangez', 'rangeait'] },
  { paire: 'er-é', texte: 'Il faut [arriver] à l\'heure à l\'entraînement.', themes: ['sport', 'handball'], choix: ['arriver', 'arrivé', 'arrivez', 'arrivait'] },
  { paire: 'er-é', texte: 'Vous [chantez] vraiment bien !', themes: ['musique'], choix: ['chanter', 'chanté', 'chantez', 'chantait'] },
  { paire: 'er-é', texte: 'Elle est [allée] acheter du pain.', themes: ['cuisine', 'commerce'], choix: ['aller', 'allée', 'allez', 'allait'] },
  { paire: 'er-é', texte: 'Autrefois, mon grand-père [jouait] au rugby.', themes: ['sport', 'famille'], choix: ['jouer', 'joué', 'jouez', 'jouait'] },
  { paire: 'er-é', texte: 'Nous allons [visiter] Athènes cet été.', themes: ['grece', 'voyages'], choix: ['visiter', 'visité', 'visitez', 'visitait'] },
  // quel / quelle / qu'elle
  { paire: 'quel-quelle-quelle', texte: '[Quelle] belle victoire !', themes: ['sport', 'handball'] },
  { paire: 'quel-quelle-quelle', texte: 'Ma sœur dit [qu\'elle] viendra au match.', themes: ['famille'] },
  { paire: 'quel-quelle-quelle', texte: '[Quel] est ton personnage préféré ?', themes: ['mangas', 'jeux-video'] },
  // sans / s'en
  { paire: 'sans-sen', texte: '{X} est parti{e} [sans] son parapluie.', themes: [] },
  { paire: 'sans-sen', texte: 'Le gardien [s\'en] veut d\'avoir laissé passer ce but.', themes: ['handball', 'foot'] },
  // ni / n'y
  { paire: 'ni-ny', texte: 'Je n\'aime [ni] les épinards ni les endives.', themes: ['cuisine'] },
  { paire: 'ni-ny', texte: '{X} [n\'y] croit plus : le train est déjà parti.', themes: ['voyages'] },
  // quand / quant / qu'en
  { paire: 'quand-quant-quen', texte: '[Quand] le soleil se couche, la plage se vide.', themes: ['voyages'] },
  { paire: 'quand-quant-quen', texte: '[Quant] à moi, je préfère rester ici.', themes: [] },
  // près / prêt
  { paire: 'pres-pret', texte: 'L\'écurie se trouve [près] du lac.', themes: ['chevaux'] },
  { paire: 'pres-pret', texte: 'La cavalière est [prête] pour son premier concours.', themes: ['chevaux', 'sport'] },
  { paire: 'pres-pret', texte: 'Le repas est [prêt] : à table !', themes: ['cuisine', 'famille'] },
  // plutôt / plus tôt
  { paire: 'plutot', texte: 'Je prendrai [plutôt] le train que l\'avion.', themes: ['voyages'] },
  { paire: 'plutot', texte: 'Demain, l\'entraînement commence une heure [plus tôt].', themes: ['sport', 'handball'] }
];

// Homophones que l'on peut glisser dans un texte pour une chasse aux fautes : mot juste → mot faux
export const PIEGES = {
  'à': ['a', 'a-à', 'à'], 'a': ['à', 'a-à', 'a'],
  'et': ['est', 'et-est', 'et'], 'est': ['et', 'et-est', 'est'],
  'son': ['sont', 'son-sont', 'son'], 'sont': ['son', 'son-sont', 'sont'],
  'on': ['ont', 'on-ont', 'on'], 'ont': ['on', 'on-ont', 'ont'],
  'ou': ['où', 'ou-où', 'ou'], 'où': ['ou', 'ou-où', 'où'],
  'ces': ['ses', 'ces-ses-cest-sest', 'ces'], 'ses': ['ces', 'ces-ses-cest-sest', 'ses'],
  'c\'est': ['s\'est', 'ces-ses-cest-sest', 'c\'est'], 's\'est': ['c\'est', 'ces-ses-cest-sest', 's\'est'],
  'ce': ['se', 'ce-se', 'ce'], 'se': ['ce', 'ce-se', 'se'],
  'la': ['là', 'la-là-la', 'la'], 'là': ['la', 'la-là-la', 'là'],
  'peu': ['peut', 'peu-peut', 'peu'],
  'leur': ['leurs', 'leur-leurs', 'leur'], 'leurs': ['leur', 'leur-leurs', 'leurs'],
  'sans': ['s\'en', 'sans-sen', 'sans'],
  'quand': ['quant', 'quand-quant-quen', 'quand'],
  'près': ['prêt', 'pres-pret', 'près']
};

// Règle à afficher pour le mot juste
export function regle(mot) {
  const p = PIEGES[mot.toLowerCase()];
  if (!p) return null;
  return PAIRES[p[1]].regles[p[2]] || null;
}

// Banque de passages (« scènes ») pour la réécriture, la dictée, la chasse aux fautes et les accords.
// Chaque scène est un gabarit (voir phrases.js) : les accords et les conjugaisons sont calculés,
// jamais écrits à la main. Les décors suivent les thèmes du profil (choisirSelonTheme).
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';

// Groupes nominaux possibles pour l'acteur : [texte, genre, nombre]
export const FAMILLES = {
  jeune: [['le jeune homme', 'm', 's'], ['la jeune femme', 'f', 's'], ['les jeunes gens', 'm', 'p'], ['les jeunes filles', 'f', 'p']],
  juge: [['le juge', 'm', 's'], ['la juge', 'f', 's'], ['les juges', 'm', 'p']],
  joueur: [['le joueur', 'm', 's'], ['la joueuse', 'f', 's'], ['les joueurs', 'm', 'p'], ['les joueuses', 'f', 'p']],
  gardien: [['le gardien', 'm', 's'], ['la gardienne', 'f', 's'], ['les gardiens', 'm', 'p'], ['les gardiennes', 'f', 'p']],
  cavalier: [['le cavalier', 'm', 's'], ['la cavalière', 'f', 's'], ['les cavaliers', 'm', 'p'], ['les cavalières', 'f', 'p']],
  musicien: [['le musicien', 'm', 's'], ['la musicienne', 'f', 's'], ['les musiciens', 'm', 'p'], ['les musiciennes', 'f', 'p']],
  voyageur: [['le voyageur', 'm', 's'], ['la voyageuse', 'f', 's'], ['les voyageurs', 'm', 'p'], ['les voyageuses', 'f', 'p']],
  marin: [['le marin', 'm', 's'], ['la navigatrice', 'f', 's'], ['les marins', 'm', 'p'], ['les navigatrices', 'f', 'p']],
  cuisinier: [['le cuisinier', 'm', 's'], ['la cuisinière', 'f', 's'], ['les cuisiniers', 'm', 'p'], ['les cuisinières', 'f', 'p']],
  vendeur: [['le vendeur', 'm', 's'], ['la vendeuse', 'f', 's'], ['les vendeurs', 'm', 'p'], ['les vendeuses', 'f', 'p']],
  createur: [['le créateur', 'm', 's'], ['la créatrice', 'f', 's'], ['les créateurs', 'm', 'p'], ['les créatrices', 'f', 'p']],
  pilote: [['le pilote', 'm', 's'], ['la pilote', 'f', 's'], ['les pilotes', 'm', 'p']],
  coureur: [['le coureur', 'm', 's'], ['la coureuse', 'f', 's'], ['les coureurs', 'm', 'p'], ['les coureuses', 'f', 'p']],
  astronaute: [['le commandant', 'm', 's'], ['la commandante', 'f', 's'], ['les astronautes', 'm', 'p']],
  heros: [['Ulysse', 'm', 's'], ['Antigone', 'f', 's'], ['les guerriers', 'm', 'p'], ['les prêtresses', 'f', 'p']]
};

// gn : la scène exige un groupe nominal (pas de pronom seul) ; futur : la scène se lit aussi au futur ;
// systemes : temps possibles (par défaut présent, passé simple + imparfait, passé composé + imparfait)
export const SCENES = [
  { id: 'glace', themes: [], systemes: ['present', 'passe', 'futur'], familles: ['juge', 'jeune'], texte: '{S} {V:étouffer} donc les bons instincts qui {V2:vouloir|s=3p} envahir {D:cœur|dist}, {V:arranger} devant la glace {D:figure|dist} des grands jours et {V:s\'asseoir}, {A:sombre} et {A:menaçant}, devant {D:bureau|dist}.' },
  { id: 'terrain', futur: true, themes: ['handball', 'sport'], familles: ['joueur', 'gardien'], texte: '{S} {V:entrer} sur le terrain, {A:concentré} et {A:silencieux}. {P} {V:regarder} un instant les tribunes, puis {V:serrer} les poings et {V:se placer} au centre de la défense.' },
  { id: 'arret', futur: true, themes: ['handball'], familles: ['gardien'], texte: 'Lorsque l\'ailière {V:tirer|s=3sf}, {S} {V:plonger} sur {D:gauche} et {V:détourner} le ballon du bout des doigts. {P} {V:se relever} aussitôt, {A:fier} et {A:essoufflé}, sous les applaudissements de {D:équipe}.' },
  { id: 'galop', futur: true, themes: ['chevaux', 'animaux'], familles: ['cavalier'], prenoms: true, texte: 'Avant l\'aube, {S} {V:seller} {D:jument|dist} et {V:quitter} l\'écurie sans bruit. {P} {V:traverser} la prairie au galop, {V:franchir} le ruisseau et {V:s\'arrêter} enfin au sommet de la colline, {A:heureux} et {A:essoufflé}.' },
  { id: 'pont', themes: ['voyages'], familles: ['voyageur', 'marin'], prenoms: true, texte: 'Depuis dix jours, {S} {V2:contempler} la mer immense. Chaque matin, {P} {V2:monter} sur le pont, {V2:s\'accouder} au bastingage et {V2:guetter} une escale qui {V2:apparaître|s=3sf|neg=jamais}.' },
  { id: 'acropole', futur: true, themes: ['grece', 'voyages'], familles: ['voyageur'], prenoms: true, texte: 'Dès {D:arrivée} à Athènes, {S} {V:déposer} {D:valise|dist} à l\'hôtel et {V:partir} vers l\'Acropole. {P} {V2:être} {A:impatient} de découvrir enfin le Parthénon.' },
  { id: 'scene', futur: true, themes: ['musique'], familles: ['musicien'], prenoms: true, texte: '{S} {V:prendre} {D:guitare|dist}, {V:s\'asseoir} au bord de la scène et {V:fermer} les yeux. Dans la salle, personne ne {V2:parler|s=3s} : tout le monde {V2:attendre|s=3s} la première note.' },
  { id: 'gateau', themes: ['cuisine', 'famille'], familles: ['cuisinier'], prenoms: true, texte: '{S} {V:sortir|aux=avoir} le gâteau du four et le {V:poser} sur la table. {P} {V2:être} {A:fier} de {D:recette|dist}, mais {P} {V2:craindre} un peu le verdict de {D:famille}.' },
  { id: 'course', futur: true, themes: ['sport', 'records'], familles: ['coureur'], prenoms: true, texte: '{S} {V:s\'élancer} dès le coup de pistolet. Dans le dernier virage, {P} {V:dépasser} {D:adversaires} un à un, {V:franchir} la ligne en tête et {V:lever} les bras vers le ciel.' },
  { id: 'console', futur: true, themes: ['jeux-video'], familles: ['joueur'], prenoms: true, texte: '{S} {V:allumer} la console et {V:choisir} {D:personnage|dist}. Pendant des heures, {P} {V2:explorer} des cités oubliées et {V2:affronter} des créatures étranges sans jamais {R} décourager.' },
  { id: 'fusee', futur: true, themes: ['espace'], familles: ['astronaute'], prenoms: true, texte: 'Lorsque la fusée {V:décoller|s=3sf}, {S} {V:sentir} {D:cœur|dist} battre plus fort. Par le hublot, {P} {V:apercevoir} la Terre, bleue et fragile, et {V:rester} longtemps {A:silencieux}.' },
  { id: 'manga', themes: ['mangas'], familles: ['jeune'], prenoms: true, texte: '{S} {V:ouvrir} le dernier tome et {V:lire} les premières pages d\'une traite. {P} {V2:connaître} déjà chaque personnage, mais l\'histoire {V2:réussir|s=3sf} encore à {O} surprendre.' },
  { id: 'boutique', futur: true, themes: ['commerce'], familles: ['vendeur'], prenoms: true, texte: '{S} {V:ouvrir} la boutique à neuf heures. {P} {V:ranger} les vêtements, {V:accueillir} les premiers clients et {V:vendre} trois robes avant midi.' },
  { id: 'defile', themes: ['mode'], familles: ['createur'], prenoms: true, texte: '{S} {V:dessiner} toute la nuit. Au petit matin, {P} {V:épingler} {D:croquis} sur le mur, {V:hésiter} longtemps, puis {V:choisir} enfin le modèle du défilé.' },
  { id: 'sifflet', themes: ['foot', 'sport'], familles: ['joueur'], prenoms: true, texte: 'Au coup de sifflet final, {S} {V:tomber} à genoux sur la pelouse. {P} {V3:donner} toutes {D:forces} dans ce match, et {D:maillot} {V2:être|s=3s} trempé de sueur.' },
  { id: 'panier', themes: ['basket', 'sport'], familles: ['joueur'], prenoms: true, texte: 'À trois secondes de la fin, {S} {V:dribbler} jusqu\'à la raquette, {V:feinter} {D:défenseur|dist} et {V:marquer} le panier de la victoire.' },
  { id: 'circuit', futur: true, themes: ['voitures'], familles: ['pilote'], prenoms: true, texte: '{S} {V:attacher} {D:casque|dist}, {V:vérifier} les rétroviseurs et {V:démarrer} lentement. Sur le circuit, {P} {V2:se sentir} enfin {A:libre}.' },
  { id: 'chaton', themes: ['animaux', 'famille'], familles: ['jeune'], prenoms: true, texte: 'Un soir de pluie, {S} {V:découvrir} un chaton abandonné sous un banc. {P} le {V:ramener} à la maison, le {V:sécher} avec soin et {V:décider} de le garder.' },
  { id: 'port', themes: ['grece', 'voyages'], familles: ['heros', 'voyageur'], texte: '{S} {V:descendre} vers le port, {V:monter} à bord du navire et {V:regarder} longtemps les côtes de la Grèce s\'effacer à l\'horizon.' },
  { id: 'temple', themes: ['grece'], familles: ['heros'], prenoms: true, texte: 'Devant le temple d\'Athéna, {S} {V:s\'agenouiller} en silence et {V:déposer} une offrande sur l\'autel. {P} {V2:espérer} un signe de la déesse avant le départ.' },
  { id: 'tempete', themes: ['voyages'], familles: ['marin', 'voyageur'], gn: true, texte: 'La tempête {V2:hurler|s=3sf} depuis des heures. {S}, {A:épuisé} mais {A:courageux}, {V2:s\'accrocher} au mât et {V2:attendre} le lever du jour.' },
  { id: 'reveil', themes: ['famille'], familles: ['jeune'], prenoms: true, texte: 'Ce matin-là, {S} {V:se réveiller} avant tout le monde. {P} {V:ouvrir} la fenêtre, {V:respirer} longuement l\'air frais et {V:sourire} : les vacances {V3:commencer|s=3pf}.' },
  { id: 'retrouvailles', themes: ['famille'], familles: ['jeune'], prenoms: true, texte: 'Dès que {S} {V:apercevoir} {D:amis} à la sortie du collège, {P} {V:courir} vers eux en riant. {P} {V:s\'asseoir} avec eux sur un banc et {V:raconter} {D:week-end|dist}.' },
  { id: 'concert', themes: ['musique'], familles: ['jeune'], prenoms: true, texte: 'Les lumières de la salle {V:s\'éteindre|s=3pf} d\'un coup. {S} {V:retenir} {D:souffle|dist}, puis {V:se mettre} à chanter avec la foule.' },
  { id: 'livre', themes: [], familles: ['jeune'], prenoms: true, texte: '{S} {V:refermer} le livre avec regret. {P} {V3:vivre} mille aventures en quelques heures, et {P} {V2:avoir} déjà envie de recommencer.' },
  { id: 'lettre', themes: ['famille'], familles: ['jeune'], prenoms: true, texte: '{S} {V:s\'installer} près de la fenêtre et {V:écrire} une longue lettre à {D:grand-mère}. {P} lui {V:raconter} {D:voyage|dist}, {D:découvertes} et {D:projets}.' },
  { id: 'olympie', themes: ['grece', 'sport'], familles: ['coureur'], prenoms: true, texte: 'À Olympie, {S} {V:courir} pieds nus dans le stade antique. {P} {V2:imaginer} les athlètes d\'autrefois et la foule qui les {V2:acclamer|s=3sf}.' },
  { id: 'defaite', futur: true, themes: ['handball', 'sport'], familles: ['joueur'], prenoms: true, texte: 'Malgré la défaite, {S} {V:baisser|neg=pas} les bras. {P} {V:encourager} {D:partenaires} et {V:promettre} de prendre {D:revanche} au match retour.' }
];

/**
 * Acteurs possibles pour une scène : groupes nominaux de ses familles, prénoms du contexte,
 * pronoms (il, elle, ils, elles, je, nous…). Renvoie [{ p, genre, gn?, libelle }].
 */
export function acteursDe(scene, ctx, { pronoms = true, personnes = [0, 1, 2, 3, 4, 5] } = {}) {
  const liste = [];
  for (const f of scene.familles) {
    for (const [gn, genre, n] of FAMILLES[f]) liste.push({ p: n === 'p' ? 5 : 2, genre, gn, libelle: gn });
  }
  if (scene.prenoms && ctx?.prenom) {
    liste.push({ p: 2, genre: ctx.genre === 'f' ? 'f' : 'm', gn: ctx.prenom, libelle: ctx.prenom });
    if (ctx.ami) {
      const genre = ctx.genre === 'f' && ctx.amiGenre === 'f' ? 'f' : 'm';
      const gn = `${ctx.prenom} et ${ctx.ami}`;
      liste.push({ p: 5, genre, gn, libelle: gn });
    }
  }
  if (pronoms && !scene.gn) {
    for (const p of personnes) {
      for (const genre of ['m', 'f']) liste.push({ p, genre });
    }
  }
  return liste;
}

export function systemesDe(scene) {
  return scene.systemes || ['present', 'passe', 'pc', ...(scene.futur ? ['futur'] : [])];
}

export function tirerScene(rng, ctx, filtre = () => true) {
  const ok = SCENES.filter(filtre);
  return choisirSelonTheme(rng, ctx, ok);
}

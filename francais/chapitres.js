// Registre des chapitres de français (programme de 3e, brevet 2027 : voir docs/attendus-2027.md).
// charger() : entraînement (exercices générés) ; redige() : exercice rédigé (texte, rédaction) avec redigeInfo.

export const MATIERE = { id: 'francais', titre: 'Français', emoji: '📚' };

const LIRE = { libelle: 'Lire et comprendre un texte', emoji: '🔍', description: 'Un texte complet, des questions type brevet, des réponses modèles' };
const REFLEXION = { libelle: 'Préparer une rédaction', emoji: '💭', description: 'Analyse du sujet, plan, introduction, paragraphe, conclusion' };
const IMAGINATION = { libelle: 'Préparer un sujet d\'imagination', emoji: '🪄', description: 'Analyse du sujet, plan, début du texte avec un modèle' };

export const CHAPITRES = [
  { id: 'homophones', titre: 'Les homophones', emoji: '🔤', theme: 1, charger: () => import('./generators/homophones.js') },
  { id: 'accords', titre: 'Les accords', emoji: '🔗', theme: 1, charger: () => import('./generators/accords.js') },
  { id: 'conjugaison', titre: 'La conjugaison', emoji: '⏳', theme: 1, charger: () => import('./generators/conjugaison.js') },
  { id: 'grammaire', titre: 'Natures et fonctions', emoji: '🧩', theme: 1, charger: () => import('./generators/grammaire.js') },
  { id: 'propositions', titre: 'La phrase complexe', emoji: '🧱', theme: 1, charger: () => import('./generators/propositions.js') },
  { id: 'formation-mots', titre: 'La formation des mots', emoji: '🌱', theme: 1, charger: () => import('./generators/formation-mots.js') },
  { id: 'reecriture', titre: 'La réécriture', emoji: '✍️', theme: 2, charger: () => import('./generators/reecriture.js') },
  { id: 'dictee', titre: 'Dictée et chasse aux fautes', emoji: '🎧', theme: 2, charger: () => import('./generators/dictee.js') },
  { id: 'comprendre', titre: 'Comprendre un texte', emoji: '🔍', theme: 3, charger: () => import('./generators/comprendre.js'), redige: () => import('./redige/textes.js'), redigeInfo: LIRE },
  { id: 'figures', titre: 'Les figures de style', emoji: '🎭', theme: 3, charger: () => import('./generators/figures.js') },
  { id: 'analyse', titre: 'Les outils d\'analyse', emoji: '🧭', theme: 3, charger: () => import('./generators/analyse.js') },
  { id: 'reflexion', titre: 'La rédaction de réflexion', emoji: '💭', theme: 4, charger: () => import('./generators/reflexion.js'), redige: () => import('./redige/reflexion.js'), redigeInfo: REFLEXION },
  { id: 'imagination', titre: 'La rédaction d\'imagination', emoji: '🪄', theme: 4, charger: () => import('./generators/imagination.js'), redige: () => import('./redige/imagination.js'), redigeInfo: IMAGINATION },
  { id: 'oeuvres', titre: 'Les œuvres à connaître', emoji: '📖', theme: 5, charger: () => import('./generators/oeuvres.js') },
  { id: 'auteurs', titre: 'Les auteurs majeurs', emoji: '🖋️', theme: 5, charger: () => import('./generators/auteurs.js') },
  { id: 'citations', titre: 'Les citations à connaître', emoji: '💬', theme: 5, charger: () => import('./generators/citations.js') }
];

export const THEMES = {
  1: 'Grammaire et orthographe (18 points au brevet)',
  2: 'Réécriture et dictée (20 points)',
  3: 'Lire et analyser (32 points)',
  4: 'Écrire : la rédaction (40 points)',
  5: 'Culture littéraire'
};

export function trouverChapitre(id) {
  return CHAPITRES.find(c => c.id === id) || null;
}

export async function chargerTous() {
  const mods = await Promise.all(CHAPITRES.map(c => c.charger()));
  return mods.map(m => m.default);
}

export async function chargerBanques() {
  const mods = await Promise.all(CHAPITRES.map(c => c.charger()));
  return mods.map(m => m.banque);
}

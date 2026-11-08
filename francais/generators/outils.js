// Outils communs aux générateurs de français.
export { gras, esc } from '../../sciences/generators/fabrique.js';

export const majuscule = s => (s ? s[0].toUpperCase() + s.slice(1) : s);

// Remplit une phrase d'entraînement : {X} prénom, {e} accord féminin, {il} pronom
export function remplir(texte, ctx) {
  const fille = ctx?.genre === 'f';
  return texte
    .replace(/\{X\}/g, ctx?.prenom || 'Camille')
    .replace(/\{e\}/g, fille ? 'e' : '')
    .replace(/\{il\}/g, fille ? 'elle' : 'il');
}

// Mélange des choix en gardant la bonne réponse et sans doublon
export function choixQcm(rng, bonne, fausses, n = 4) {
  const autres = [...new Set(fausses.filter(f => f !== bonne))];
  return rng.melanger([bonne, ...rng.melanger(autres).slice(0, n - 1)]);
}

export const NOMS_PERSONNES = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
export const PERSONNES_LONGUES = ['1re personne du singulier', '2e personne du singulier', '3e personne du singulier', '1re personne du pluriel', '2e personne du pluriel', '3e personne du pluriel'];

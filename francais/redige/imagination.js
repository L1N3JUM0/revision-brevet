// Préparer un sujet d'imagination (mode « redige ») : analyse du sujet, plan, puis début du texte,
// avec un modèle et une autoévaluation (critères des grilles officielles).
import { SUJETS_IMAGINATION } from '../donnees/sujets-imagination.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CHECK_ANALYSE = ['J\'ai dit qui parle et à qui.', 'J\'ai précisé le moment et le lieu.', 'J\'ai nommé le genre et le registre attendus.'];
const CHECK_PLAN = ['Mon plan a au moins quatre étapes.', 'Il respecte toutes les consignes du sujet.', 'Mon texte avance vers une fin.'];

export default {
  libelle: 'Préparer un sujet d\'imagination',
  variantes: SUJETS_IMAGINATION.length,
  generer(rng, ctx) {
    // Parfois un sujet sur les thèmes du profil, sinon n'importe lequel (pour varier)
    const s = ctx?.themes && rng.bool(0.4) ? choisirSelonTheme(rng, ctx, SUJETS_IMAGINATION) : rng.choix(SUJETS_IMAGINATION);
    return {
      cle: `imag:${s.id}`,
      titre: `Sujet d'imagination${s.reference ? ' (sujet de référence 2027)' : ''}`,
      intro: 'Au brevet : au moins 35 lignes en prose. Prépare le sujet, puis écris le début de ton texte.',
      enTete: `<p class="passage">${esc(s.sujet)}</p><details class="replie"><summary>Ma boîte à outils</summary><ul>${s.outils.map(o => `<li>${esc(o)}</li>`).join('')}</ul></details>`,
      documents: [],
      questions: [
        { partie: 'Analyser le sujet', type: 'redige', phrases: [2, 4], mots: s.mots, checklist: CHECK_ANALYSE, corrige: s.analyse, consigne: 'Qui parle ? À qui ? Quand et où ? Quel genre de texte et quel registre ? Réponds en quelques phrases.' },
        { partie: 'Le plan', type: 'redige', phrases: [3, null], checklist: CHECK_PLAN, corrige: s.plan.map((p, k) => `Étape ${k + 1} : ${p}.`).join('\n\n'), consigne: 'Écris le plan de ton texte en quatre ou cinq étapes (une phrase par étape).' },
        { partie: 'Le début du texte', type: 'redige', lignes: 8, checklist: s.checklist, corrige: s.debut, consigne: 'Rédige le début de ton texte (au moins 8 lignes). Ensuite, sur une feuille, continue jusqu\'à 35 lignes.' }
      ]
    };
  }
};

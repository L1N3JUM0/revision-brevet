// Préparer une rédaction de réflexion (mode « redige ») : on ne peut pas corriger une rédaction
// automatiquement, alors on la prépare étape par étape, avec un corrigé modèle et une autoévaluation.
import { SUJETS, planEnTexte } from '../donnees/sujets-reflexion.js';
import { trouverOeuvre } from '../donnees/oeuvres.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CHECK_ANALYSE = ['J\'ai reformulé la question avec mes mots.', 'J\'ai défini les mots-clés du sujet.', 'J\'ai repéré si la question est fermée (oui / non) ou ouverte.'];
const CHECK_PLAN = ['J\'ai au moins deux arguments différents.', 'Chaque argument a un exemple précis (titre, auteur, situation).', 'Mes exemples sont variés (lecture, film, chanson, expérience).', 'Mes parties sont dans un ordre logique.'];
const CHECK_INTRO = ['Mon amorce est une idée générale, une citation ou un fait.', 'Je pose la question du sujet (problématique).', 'J\'annonce mon plan (« Nous verrons d\'abord…, puis… »).'];
const CHECK_PARAGRAPHE = ['Je commence par l\'argument, avec un connecteur (Tout d\'abord, De plus, Cependant…).', 'Je donne un exemple précis.', 'J\'explique en quoi l\'exemple prouve l\'argument.', 'Je termine par une phrase de bilan.'];
const CHECK_CONCLUSION = ['Je réponds clairement à la question.', 'Je reprends mes grandes idées sans les recopier.', 'Je termine par une ouverture.'];

export default {
  libelle: 'Préparer une rédaction',
  variantes: SUJETS.length,
  generer(rng, ctx) {
    // Parfois un sujet sur les thèmes du profil, sinon n'importe lequel (pour varier)
    const s = ctx?.themes && rng.bool(0.4) ? choisirSelonTheme(rng, ctx, SUJETS) : rng.choix(SUJETS);
    const oeuvres = (s.oeuvres || []).map(trouverOeuvre).filter(Boolean);
    const aide = oeuvres.length
      ? `<details class="replie"><summary>Des œuvres utiles</summary><ul>${oeuvres.map(o => `<li><em>${esc(o.titre)}</em> (${o.annee}) : ${esc(o.accroche)}</li>`).join('')}</ul><p class="doux petit"><a href="bibliotheque.html">Toutes les fiches dans la bibliothèque</a></p></details>`
      : '';
    const motsSujet = s.mots;
    return {
      cle: `refl:${s.id}`,
      titre: `Sujet de réflexion${s.reference ? ' (sujet de référence 2027)' : ''}`,
      intro: 'Au brevet : au moins 30 lignes, avec des exemples tirés de tes lectures, de ta culture et de ton expérience. Prépare-le étape par étape.',
      enTete: `<p class="passage">${esc(s.sujet)}</p>${aide}`,
      documents: [],
      questions: [
        { partie: 'Analyser le sujet', type: 'redige', phrases: [1, 3], mots: motsSujet, checklist: CHECK_ANALYSE, corrige: s.reformulation, consigne: 'Reformule la question avec tes propres mots et définis les mots-clés du sujet.' },
        { partie: 'Chercher des arguments', type: 'redige', phrases: [2, null], checklist: CHECK_PLAN, corrige: planEnTexte(s), consigne: 'Propose au moins deux arguments, chacun avec un exemple précis. Indique l\'ordre de tes parties.' },
        { partie: 'L\'introduction', type: 'redige', phrases: [3, 6], mots: motsSujet, checklist: CHECK_INTRO, corrige: s.intro, consigne: 'Rédige l\'introduction : amorce, présentation du sujet, problématique, annonce du plan.' },
        { partie: 'Un paragraphe argumenté', type: 'redige', phrases: [4, null], checklist: CHECK_PARAGRAPHE, corrige: s.paragraphe, consigne: 'Rédige un paragraphe complet de ton développement : argument, exemple précis, explication, phrase de bilan.' },
        { partie: 'La conclusion', type: 'redige', phrases: [2, 5], checklist: CHECK_CONCLUSION, corrige: s.conclusion, consigne: 'Rédige la conclusion : bilan, puis ouverture.' }
      ]
    };
  }
};

// Français · La conjugaison : conjuguer, reconnaître un temps, retrouver l'infinitif, valeurs des temps.
// Les formes viennent de langue/conjugaison.js (tables des verbes irréguliers, contrôlées par les tests).
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { conjuguer, TEMPS, groupe, auxiliaire } from '../langue/conjugaison.js';
import { normaliserStrict } from '../../assets/js/core/answer.js';
import { gras, esc } from './outils.js';

const VERBES = {
  1: ['être', 'avoir', 'aller', 'faire', 'chanter', 'jouer', 'parler', 'regarder', 'marcher', 'manger', 'commencer', 'finir', 'choisir', 'grandir'],
  2: ['venir', 'prendre', 'voir', 'pouvoir', 'vouloir', 'dire', 'partir', 'mettre', 'lire', 'écrire', 'appeler', 'lever', 'réussir', 'tenir', 'devenir'],
  3: ['recevoir', 'croire', 'courir', 'mourir', 'naître', 'vivre', 'connaître', 'craindre', 'peindre', 'conduire', 'ouvrir', 'savoir', 'devoir', 'boire', 'rire', 'suivre', 'apercevoir', 'jeter', 'envoyer']
};
const TEMPS_NIVEAU = {
  1: ['present', 'imparfait', 'futur'],
  2: ['present', 'imparfait', 'futur', 'passe-simple', 'passe-compose', 'conditionnel'],
  3: ['passe-simple', 'subjonctif', 'conditionnel', 'plus-que-parfait', 'passe-compose', 'futur-anterieur']
};
const PRONOMS = [['je'], ['tu'], ['il', 'elle'], ['nous'], ['vous'], ['ils', 'elles']];
const au = nom => (/^[aeiouéè]/.test(nom) ? `à l'${nom}` : `au ${nom}`);

function pool(niveau) {
  return [...VERBES[1], ...(niveau >= 2 ? VERBES[2] : []), ...(niveau >= 3 ? VERBES[3] : [])];
}

function tirer(rng, niveau) {
  const tps = rng.choix(TEMPS_NIVEAU[niveau]);
  // Niveau 3 : surtout les verbes irréguliers
  const verbes = niveau === 3 && rng.bool(0.7) ? [...VERBES[2], ...VERBES[3]] : pool(niveau);
  const inf = rng.choix(verbes);
  const compose = !TEMPS[tps].simple;
  // Temps composé avec être : 3e personne seulement (le genre est alors visible)
  const p = compose && auxiliaire(inf) === 'être' ? rng.choix([2, 5]) : rng.int(0, 5);
  const genre = rng.bool() ? 'f' : 'm';
  const pron = PRONOMS[p].length > 1 && genre === 'f' ? PRONOMS[p][1] : PRONOMS[p][0];
  const forme = conjuguer(inf, tps, p, { genre });
  return { tps, inf, p, genre, pron, forme };
}

const avecPronom = (pron, forme) => (pron === 'je' && /^[aeiouyéèêh]/.test(forme) ? `j'${forme}` : `${pron} ${forme}`);
// Saisie sans le pronom sujet (« ils prirent » → « prirent »)
const sansPronom = r => normaliserStrict(r).replace(/^(que |qu')?(je |j'|tu |il |elle |nous |vous |ils |elles )/, '');

function exoConjuguer(rng, ctx, niveau) {
  const { tps, inf, p, genre, pron, forme } = tirer(rng, niveau);
  const subj = tps === 'subjonctif';
  const prefixe = subj ? (/^[aeiouy]/.test(pron) ? 'qu\'' : 'que ') : '';
  const reponses = [forme, avecPronom(pron, forme), ...(subj ? [`${prefixe}${avecPronom(pron, forme)}`] : [])];
  // Erreurs fréquentes : une autre personne, un autre temps
  const erreurs = [];
  const vus = new Set(reponses.map(normaliserStrict));
  for (let q = 0; q < 6; q++) {
    const f = conjuguer(inf, tps, q, { genre });
    if (!vus.has(normaliserStrict(f))) { vus.add(normaliserStrict(f)); erreurs.push({ test: r => typeof r === 'string' && sansPronom(r) === normaliserStrict(f), message: `« ${esc(f)} » est la forme de « ${PRONOMS[q][0]} » : ici le sujet est « ${pron} ».` }); }
  }
  for (const t of Object.keys(TEMPS)) {
    if (t === tps) continue;
    const f = conjuguer(inf, t, p, { genre });
    if (!vus.has(normaliserStrict(f))) { vus.add(normaliserStrict(f)); erreurs.push({ test: r => typeof r === 'string' && sansPronom(r) === normaliserStrict(f), message: `« ${esc(f)} », c'est ${au(TEMPS[t].nom)}.` }); }
  }
  const etapes = [`« ${esc(inf)} » (${groupe(inf)}${groupe(inf) === 1 ? 'er' : 'e'} groupe) ${au(TEMPS[tps].nom)} avec « ${pron} » : ${gras(esc(`${prefixe}${avecPronom(pron, forme)}`))}.`];
  if (!TEMPS[tps].simple) {
    const aux = auxiliaire(inf);
    etapes.push(`Temps composé : auxiliaire <strong>${aux}</strong> ${au(TEMPS[TEMPS[tps].aux].nom)} + participe passé${aux === 'être' ? ', accordé avec le sujet' : ''}.`);
  }
  etapes.push(`Toute la conjugaison : ${[0, 1, 2, 3, 4, 5].map(q => esc(avecPronom(PRONOMS[q][0], conjuguer(inf, tps, q, { genre: 'm' })))).join(', ')}.`);
  return {
    cle: `conj:${inf}:${tps}:${p}:${TEMPS[tps].simple ? '' : genre}`,
    enonce: `<p><strong>Conjugue le verbe « ${esc(inf)} » ${au(TEMPS[tps].nom)}, avec « ${subj ? prefixe : ''}${pron} ».</strong></p>${subj ? '<p class="doux petit">Par exemple : « Il faut que tu … »</p>' : ''}`,
    type: 'texte-court',
    strict: true,
    reponse: reponses,
    etapes,
    erreurs
  };
}

function exoTemps(rng, ctx, niveau) {
  for (let essai = 0; essai < 20; essai++) {
    const { tps, inf, pron, forme } = tirer(rng, niveau);
    // La forme doit appartenir à un seul temps (« je finis » est présent ET passé simple)
    const ambigu = Object.keys(TEMPS).some(t => t !== tps && [0, 1, 2, 3, 4, 5].some(q => conjuguer(inf, t, q, { genre: 'm' }) === forme || conjuguer(inf, t, q, { genre: 'f' }) === forme));
    if (ambigu) continue;
    const bonne = TEMPS[tps].nom;
    const fausses = Object.values(TEMPS).map(t => t.nom).filter(n => n !== bonne);
    const prefixe = tps === 'subjonctif' ? (/^[aeiouy]/.test(pron) ? 'qu\'' : 'que ') : '';
    return {
      cle: `temps:${inf}:${tps}:${pron}`,
      enonce: `<p><strong>À quel temps est conjugué ce verbe ?</strong></p><p class="passage">${esc(prefixe + avecPronom(pron, forme))}</p>`,
      type: 'qcm',
      choix: rng.melanger([bonne, ...rng.melanger(fausses).slice(0, 3)]),
      reponse: bonne,
      etapes: [`« ${esc(prefixe + avecPronom(pron, forme))} » : verbe « ${esc(inf)} » ${au(bonne)}${tps === 'subjonctif' ? '' : ' de l\'indicatif'}.`.replace('conditionnel présent de l\'indicatif', 'conditionnel présent')],
      erreurs: []
    };
  }
  return exoConjuguer(rng, ctx, niveau);
}

function exoInfinitif(rng, ctx, niveau) {
  const verbes = [...VERBES[2], ...VERBES[3]];
  const inf = rng.choix(verbes);
  const tps = rng.choix(['passe-simple', 'present', 'futur', 'subjonctif']);
  const p = rng.choix([2, 5, 3]);
  const pron = PRONOMS[p][0];
  const forme = conjuguer(inf, tps, p);
  const fausses = rng.melanger(verbes.filter(v => v !== inf)).slice(0, 3);
  const prefixe = tps === 'subjonctif' ? (/^[aeiouy]/.test(pron) ? 'qu\'' : 'que ') : '';
  return {
    cle: `inf:${inf}:${tps}:${p}`,
    enonce: `<p><strong>Quel est l'infinitif de ce verbe ?</strong></p><p class="passage">${esc(prefixe + avecPronom(pron, forme))}</p>`,
    type: 'qcm',
    choix: rng.melanger([inf, ...fausses]),
    reponse: inf,
    etapes: [`« ${esc(prefixe + avecPronom(pron, forme))} » : verbe ${gras(esc(inf))}, ${au(TEMPS[tps].nom)}.`],
    erreurs: []
  };
}

export const banque = {
  id: 'conjugaison',
  titre: 'La conjugaison',
  discipline: 'francais',
  resume: 'Présent, imparfait, passé simple, futur, conditionnel, subjonctif, temps composés : conjuguer et reconnaître.',
  essentiel: [
    'Un verbe conjugué a une <strong>personne</strong> (je, tu, il…), un <strong>temps</strong> (présent, passé simple…) et un <strong>mode</strong> (indicatif, subjonctif, conditionnel, impératif).',
    '<strong>Imparfait</strong> : -ais, -ais, -ait, -ions, -iez, -aient (pour tous les verbes).',
    '<strong>Passé simple</strong> : -ai, -as, -a, -âmes, -âtes, -èrent (1er groupe) ; -is / -us / -ins pour les autres (il prit, il fut, il vint).',
    '<strong>Futur</strong> : radical + -ai, -as, -a, -ons, -ez, -ont. <strong>Conditionnel</strong> : même radical + terminaisons de l\'imparfait (je viendrais).',
    '<strong>Temps composés</strong> : auxiliaire être ou avoir + participe passé (passé composé : il a vu ; plus-que-parfait : il avait vu).'
  ],
  cartes: [
    { titre: 'Les valeurs des temps du récit', contenu: '<ul><li><strong>Passé simple</strong> : actions de premier plan, qui font avancer l\'histoire (Il entra, salua, s\'assit).</li><li><strong>Imparfait</strong> : arrière-plan, descriptions, habitudes (Le ciel était gris. Chaque soir, il lisait.).</li><li><strong>Plus-que-parfait</strong> : action antérieure à une autre action passée.</li><li><strong>Présent de narration</strong> : rend un récit passé plus vivant.</li><li><strong>Présent de vérité générale</strong> : ce qui est toujours vrai (La Terre tourne autour du Soleil).</li></ul>' },
    { titre: 'Les pièges', contenu: '<ul><li>« je finis », « je pris » : jamais de « t » avec je.</li><li>Futur ou conditionnel ? « je viendrai » (futur) / « je viendrais » (conditionnel) : remplace par « il » → viendra / viendrait.</li><li>« nous commençons », « nous mangeons » : ç et ge devant a et o.</li><li>« appeler » : j\'appelle ; « jeter » : je jette ; « lever » : je lève.</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Mode', definition: 'Manière de présenter l\'action : indicatif (réel), subjonctif (souhait, doute), conditionnel (hypothèse), impératif (ordre).' },
    { mot: 'Radical', definition: 'Partie du verbe qui porte son sens, à laquelle on ajoute les terminaisons (chant- dans chanter).' },
    { mot: 'Terminaison', definition: 'Fin du verbe qui change selon la personne, le temps et le mode.' },
    { mot: 'Temps composé', definition: 'Temps formé d\'un auxiliaire (être ou avoir) suivi du participe passé.' },
    { mot: 'Infinitif', definition: 'Forme non conjuguée du verbe, qui sert à le nommer (chanter, finir, prendre).' }
  ],
  questions: [
    { q: 'Dans un récit au passé, quel temps exprime les actions de premier plan ?', bonne: 'Le passé simple', fausses: ['L\'imparfait', 'Le présent de vérité générale', 'Le conditionnel'], niveau: 1 },
    { q: '« Chaque été, nous partions en Grèce. » Quelle est la valeur de l\'imparfait ?', bonne: 'Une habitude dans le passé', fausses: ['Une action soudaine', 'Une vérité générale', 'Un ordre'], niveau: 2 },
    { q: '« L\'eau bout à 100 °C. » Quelle est la valeur du présent ?', bonne: 'Vérité générale', fausses: ['Présent de narration', 'Futur proche', 'Habitude passée'], niveau: 2 },
    { q: '« Si j\'avais le temps, je viendrais. » « viendrais » est au :', bonne: 'conditionnel présent', fausses: ['futur simple', 'imparfait', 'subjonctif présent'], niveau: 2 },
    { q: '« Il faut que tu … tes devoirs. » (faire)', bonne: 'fasses', fausses: ['fais', 'feras', 'faisais'], niveau: 3 },
    { q: 'Quelle forme est au passé simple ?', bonne: 'ils vinrent', fausses: ['ils venaient', 'ils viendront', 'ils viennent'], niveau: 2 },
    { q: 'Le plus-que-parfait se forme avec :', bonne: 'l\'auxiliaire à l\'imparfait + le participe passé', fausses: ['l\'auxiliaire au présent + le participe passé', 'l\'auxiliaire au futur + le participe passé', 'le verbe à l\'imparfait + « déjà »'], niveau: 3 },
    { q: 'Quel est le mode de « Range ta chambre ! » ?', bonne: 'L\'impératif', fausses: ['L\'indicatif', 'Le subjonctif', 'Le conditionnel'], niveau: 1 }
  ],
  calculs: {
    conjuguer: (rng, ctx, niveau) => exoConjuguer(rng, ctx, niveau),
    temps: (rng, ctx, niveau) => exoTemps(rng, ctx, niveau),
    infinitif: (rng, ctx, niveau) => exoInfinitif(rng, ctx, niveau)
  },
  modeles: {
    1: [['calc:conjuguer', 5], ['calc:temps', 3], ['qcm', 2]],
    2: [['calc:conjuguer', 5], ['calc:temps', 2], ['calc:infinitif', 1], ['qcm', 2]],
    3: [['calc:conjuguer', 5], ['calc:temps', 2], ['calc:infinitif', 2], ['qcm', 1]]
  }
};

export default fabriquer(banque);

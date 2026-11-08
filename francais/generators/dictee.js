// Français · Dictée (10 points au brevet) : chasse aux fautes (relire), dictée lue à voix haute.
// Les textes sont produits par le moteur de phrases (scènes) : les fautes glissées sont connues
// et expliquées une par une. Niveau 3 : aussi la dictée du sujet de référence (Dumas).
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { rendre, motsAffichables, pronomSujet } from '../langue/phrases.js';
import { SCENES, acteursDe, systemesDe } from '../langue/scenes.js';
import { formeSimple, accorderParticipe, TEMPS } from '../langue/conjugaison.js';
import { ADJECTIFS } from '../langue/lexique.js';
import { PIEGES, regle } from '../langue/homophones.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { gras, esc, majuscule } from './outils.js';

const memeCasse = (modele, mot) => (modele[0] === modele[0].toUpperCase() ? majuscule(mot) : mot);
const sujetDe = (s, acteur) => (s.autre ? 'son sujet' : `« ${esc(acteur.gn || pronomSujet(acteur))} »`);

// Formes fautives possibles pour un mot affichable (segments du moteur) : [{ faux, regle }]
function pieges(mot, segs, acteur) {
  const liste = [];
  const s = segs[mot.segs[mot.segs.length - 1]]; // le mot principal (après une élision)
  const bas = mot.t.toLowerCase();
  // Homophones (a / à, et / est, ces / ses, son / sont, leur / leurs…)
  // (pas sur un mot en majuscule : « A trois secondes » se discute, les capitales s'accentuent mal à la main)
  if (PIEGES[bas] && mot.segs.length <= 2 && mot.t[0] === mot.t[0].toLowerCase()) {
    liste.push({ faux: memeCasse(mot.t, PIEGES[bas][0]), regle: regle(bas), type: 'homophone' });
  }
  if (s.k === 'V' && !s.autre) {
    // Accord sujet-verbe : une autre personne du même temps
    const p = s.sujet.p;
    const autres = [...new Set([0, 1, 2, 5].filter(q => q !== p).map(q => formeSimple(s.inf, s.temps, q)))]
      .filter(f => f !== s.t.toLowerCase());
    if (autres.length) {
      const prefixe = mot.t.slice(0, mot.t.length - s.t.length);
      const f = autres[0];
      liste.push({ faux: prefixe + memeCasse(s.t, f), regle: `Le verbe s'accorde avec ${sujetDe(s, acteur)} (${TEMPS[s.temps].nom}) : « ${esc(s.t)} ».`, type: 'verbe' });
    }
  }
  if (s.k === 'pp') {
    if (s.accorde) {
      const formes = [['m', 's'], ['f', 's'], ['m', 'p'], ['f', 'p']].map(([g, n]) => accorderParticipe(s.pp, g, n));
      const f = formes.find(x => x !== s.t);
      if (f) liste.push({ faux: f, regle: `Avec l'auxiliaire être, le participe passé s'accorde avec le sujet ${sujetDe(s, acteur)} : « ${esc(s.t)} ».`, type: 'participe' });
    } else {
      if (/é$/.test(s.t)) liste.push({ faux: s.t.replace(/é$/, 'er'), regle: `Après l'auxiliaire avoir, on écrit le participe passé (« il a vendu » → « ${esc(s.t)} »), pas l'infinitif.`, type: 'participe' });
      else if (!/[sx]$/.test(s.t)) liste.push({ faux: s.t + 's', regle: `Avec l'auxiliaire avoir, le participe passé ne s'accorde pas avec le sujet : « ${esc(s.t)} ».`, type: 'participe' });
    }
  }
  if (s.k === 'A') {
    const f = ADJECTIFS[s.mot].find(x => x !== s.t);
    if (f) liste.push({ faux: f, regle: `L'adjectif s'accorde avec le nom ou le pronom qu'il qualifie (${esc(acteur.gn || pronomSujet(acteur))}) : « ${esc(s.t)} ».`, type: 'adjectif' });
  }
  if (s.k === 'inf' && /er$/.test(s.t)) {
    liste.push({ faux: s.t.replace(/er$/, 'é'), regle: `Après une préposition, on écrit l'infinitif (« sans vendre » → « ${esc(s.t)} »).`, type: 'infinitif' });
  }
  return liste;
}

function texteScene(rng, ctx, niveau) {
  const scene = choisirSelonTheme(rng, ctx, SCENES);
  const acteur = rng.choix(acteursDe(scene, ctx, { personnes: [0, 2, 3, 5] }));
  const systemes = systemesDe(scene).filter(s => niveau > 1 || s !== 'pc');
  const sys = rng.choix(systemes);
  return { scene, acteur, sys, rendu: rendre(scene.texte, acteur, sys) };
}

// ---------- Chasse aux fautes ----------

export function exoFautes(rng, ctx, niveau) {
  for (let essai = 0; essai < 30; essai++) {
    const { scene, acteur, sys, rendu } = texteScene(rng, ctx, niveau);
    const mots = motsAffichables(rendu.segments);
    const candidats = [];
    mots.forEach((m, i) => {
      for (const p of pieges(m, rendu.segments, acteur)) {
        if (p.faux && p.faux.toLowerCase() !== m.t.toLowerCase()) candidats.push({ i, ...p });
      }
    });
    const nb = { 1: [1, 2], 2: [2, 3], 3: [3, 4] }[niveau];
    const voulu = rng.int(nb[0], nb[1]);
    // Au plus une faute par mot, des types variés
    const choisis = [];
    for (const c of rng.melanger(candidats)) {
      if (choisis.length >= voulu) break;
      if (choisis.some(x => x.i === c.i)) continue;
      if (choisis.filter(x => x.type === c.type).length >= 2) continue;
      choisis.push(c);
    }
    if (choisis.length < nb[0]) continue;
    choisis.sort((x, y) => x.i - y.i);
    const affiches = mots.map(m => m.t);
    const corrections = {};
    for (const c of choisis) { corrections[c.i] = mots[c.i].t; affiches[c.i] = c.faux; }
    const n = choisis.length;
    return {
      cle: `fautes:${scene.id}:${acteur.gn || pronomSujet(acteur)}:${sys}:${choisis.map(c => `${c.i}${c.faux}`).join(',')}`,
      enonce: `<p><strong>Ce texte contient ${n} faute${n > 1 ? 's' : ''}. Touche ${n > 1 ? 'les mots fautifs' : 'le mot fautif'}.</strong></p>`,
      consigneFautes: 'Relis comme au brevet : vérifie chaque verbe, chaque accord, chaque homophone.',
      type: 'fautes',
      mots: affiches,
      ponct: mots.map(m => m.ponct),
      reponse: choisis.map(c => c.i),
      corrections,
      etapes: [
        ...choisis.map(c => `<span class="changement"><s>${esc(c.faux)}</s> → <strong>${esc(mots[c.i].t)}</strong></span> : ${c.regle}`),
        `Le texte corrigé : « ${esc(rendu.texte)} »`
      ],
      donnees: { scene: scene.id, sys }
    };
  }
  throw new Error('chasse aux fautes : aucun texte possible');
}

// ---------- Dictée lue à voix haute ----------

const DITE = { ',': ' virgule', '.': ' point', ';': ' point-virgule', ':': ' deux-points', '!': ' point d\'exclamation', '?': ' point d\'interrogation' };

// Groupes de souffle : coupe aux signes de ponctuation, puis avant « et », « mais », « qui »… (8 mots au plus)
const COUPURES = new Set(['et', 'mais', 'puis', 'qui', 'que', 'sans', 'dans', 'sur', 'vers', 'avant', 'pendant', 'avec', 'sous', 'devant', 'au', 'à']);
function couper(mots) {
  if (mots.length <= 8) return [mots.join(' ')];
  const milieu = mots.length / 2;
  let meilleur = Math.round(milieu);
  let ecart = Infinity;
  mots.forEach((m, k) => {
    if (k >= 2 && k <= mots.length - 2 && COUPURES.has(m.toLowerCase()) && Math.abs(k - milieu) < ecart) { meilleur = k; ecart = Math.abs(k - milieu); }
  });
  return [...couper(mots.slice(0, meilleur)), ...couper(mots.slice(meilleur))];
}

export function groupesDictee(texte) {
  const morceaux = texte.match(/[^,.;:!?]+[,.;:!?]?/g) || [texte];
  const groupes = [];
  for (const m of morceaux) {
    const signe = /[,.;:!?]$/.test(m) ? m.slice(-1) : '';
    const corps = (signe ? m.slice(0, -1) : m).replace(/\u202f/g, ' ').trim();
    if (!corps) continue;
    const tranches = couper(corps.split(/\s+/));
    tranches.forEach((t, k) => {
      const fin = k === tranches.length - 1 ? signe : '';
      groupes.push({ ecrit: t + fin, dit: t + (fin ? DITE[fin] : '') });
    });
  }
  return groupes;
}

// Mots « au tableau » : noms propres qui ne sont pas en début de phrase
function motsAuTableau(segs) {
  const liste = [];
  let debut = true;
  for (const s of segs) {
    if (s.k === 'ponct') { if (/[.!?]/.test(s.t)) debut = true; continue; }
    if (!debut && /^[A-ZÀÂÉÈÊÎÔÛÇ]/.test(s.t) && !liste.includes(s.t)) liste.push(s.t);
    debut = false;
  }
  return liste;
}

// Points d'attention de la correction : verbes, participes et adjectifs du texte
function pointsDAttention(segs, acteur) {
  const points = [];
  for (const s of segs) {
    if (points.length >= 6) break;
    if (s.k === 'V' && !s.autre) points.push(`${gras(esc(s.t))} : ${TEMPS[s.temps].nom} de « ${esc(s.inf)} », accordé avec ${sujetDe(s, acteur)}.`);
    else if (s.k === 'pp' && s.accorde) points.push(`${gras(esc(s.t))} : participe passé avec être, accordé avec le sujet.`);
    else if (s.k === 'pp') points.push(`${gras(esc(s.t))} : participe passé avec avoir, sans accord avec le sujet.`);
    else if (s.k === 'A') points.push(`${gras(esc(s.t))} : adjectif accordé avec ${esc(acteur.gn || pronomSujet(acteur))}.`);
  }
  return points;
}

// Dictée du sujet de référence 2027 (Alexandre Dumas, Le Comte de Monte-Cristo, domaine public)
const DICTEE_REFERENCE = {
  texte: 'À mesure que Dantès parlait, Villefort regardait son visage à la fois si doux et si ouvert, et se sentait revenir à la mémoire les paroles de Renée, qui, sans le connaître, lui avait demandé son indulgence pour le prévenu. Avec l\'habitude qu\'avait déjà le substitut du crime et des criminels, il voyait, à chaque parole de Dantès, surgir la preuve de son innocence.',
  tableau: ['Dantès', 'Villefort', 'Renée'],
  source: 'Alexandre Dumas, <em>Le Comte de Monte-Cristo</em> (1844), début de la dictée du sujet de référence du brevet 2027.',
  points: [
    '<strong>parlait</strong>, <strong>regardait</strong>, <strong>voyait</strong> : imparfait, 3e personne du singulier (-ait).',
    '<strong>lui avait demandé</strong> : plus-que-parfait avec avoir, participe passé sans accord.',
    '<strong>se sentait revenir</strong> : après un verbe conjugué, l\'infinitif (-ir).',
    '<strong>sans le connaître</strong> : « connaître » garde son accent circonflexe devant le t.',
    '<strong>qu\'avait déjà le substitut</strong> : sujet inversé (« le substitut avait l\'habitude »).'
  ]
};

export function exoDictee(rng, ctx, niveau) {
  if (niveau === 3 && rng.bool(0.25)) {
    const d = DICTEE_REFERENCE;
    return {
      cle: 'dictee:reference-dumas',
      enonce: `<p><strong>Dictée type brevet.</strong> Écoute, puis écris le texte.</p><p class="doux petit">${d.source}</p>`,
      type: 'texte-long',
      lignes: 8,
      placeholder: 'Écris la dictée ici…',
      dictee: { groupes: groupesDictee(d.texte), texte: d.texte, tableau: d.tableau },
      reponse: d.texte,
      etapes: [...d.points, `Le texte : « ${esc(d.texte)} »`]
    };
  }
  const { scene, acteur, sys, rendu } = texteScene(rng, ctx, niveau);
  return {
    cle: `dictee:${scene.id}:${acteur.gn || pronomSujet(acteur)}${acteur.genre}:${sys}`,
    enonce: `<p><strong>Écoute la dictée, puis écris le texte.</strong></p><p class="doux petit">${{ present: 'Texte au présent.', passe: 'Texte au passé simple et à l\'imparfait.', pc: 'Texte au passé composé et à l\'imparfait.', futur: 'Texte au futur.' }[sys]}</p>`,
    type: 'texte-long',
    lignes: 5,
    placeholder: 'Écris la dictée ici…',
    dictee: { groupes: groupesDictee(rendu.texte), texte: rendu.texte, tableau: motsAuTableau(rendu.segments) },
    reponse: rendu.texte,
    etapes: [...pointsDAttention(rendu.segments, acteur), `Le texte : « ${esc(rendu.texte)} »`],
    donnees: { scene: scene.id, sys }
  };
}

export const banque = {
  id: 'dictee',
  titre: 'Dictée et chasse aux fautes',
  discipline: 'francais',
  resume: 'Relire comme un correcteur : accords, verbes, homophones. Puis une dictée lue à voix haute.',
  essentiel: [
    'Au brevet, la dictée vaut <strong>10 points</strong> : un texte de 8 à 10 lignes, tiré de l\'œuvre étudiée. Les noms propres et les mots rares sont écrits au tableau.',
    'Garde <strong>5 minutes</strong> pour relire, en plusieurs passages : d\'abord les verbes (qui est le sujet ?), puis les accords dans les groupes nominaux, puis les homophones.',
    'Pour chaque verbe : <strong>trouve le sujet</strong> (« Qui est-ce qui… ? ») et vérifie la terminaison.',
    'Pour chaque participe passé : <strong>être</strong> → accord avec le sujet ; <strong>avoir</strong> → pas d\'accord avec le sujet.',
    '<strong>a / à, et / est, son / sont, ces / ses, -er / -é</strong> : fais l\'astuce du remplacement (avait, était, vendre / vendu).'
  ],
  cartes: [
    { titre: 'Ma méthode de relecture', contenu: '<ol><li><strong>Les verbes</strong> : je souligne chaque verbe et je relie au sujet.</li><li><strong>Les groupes nominaux</strong> : déterminant, nom et adjectifs ont le même genre et le même nombre.</li><li><strong>Les participes passés</strong> : être ou avoir ?</li><li><strong>Les homophones</strong> : je remplace pour vérifier.</li><li><strong>Les accents et la ponctuation</strong>, en dernier.</li></ol>' },
    { titre: 'Les terminaisons à connaître', contenu: '<ul><li>Imparfait : -ais, -ais, -ait, -ions, -iez, <strong>-aient</strong>.</li><li>Passé simple (1er groupe) : -ai, -as, -a, -âmes, -âtes, <strong>-èrent</strong>.</li><li>Passé simple (autres) : -is / -us / -ins… : il <strong>prit</strong>, il <strong>fut</strong>, il <strong>vint</strong>.</li><li>Après « je » : jamais de « t » à la fin (je finis, je pris).</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Accord sujet-verbe', definition: 'Le verbe prend la personne et le nombre de son sujet.' },
    { mot: 'Groupe nominal', definition: 'Groupe de mots organisé autour d\'un nom : déterminant, nom, adjectifs et compléments.' },
    { mot: 'Participe passé', definition: 'Forme du verbe employée avec un auxiliaire pour former un temps composé (vendu, fini, parti).' },
    { mot: 'Homophones', definition: 'Mots qui se prononcent pareil mais s\'écrivent différemment (a et à).' }
  ],
  questions: [
    { q: 'Dans une dictée, que vérifie-t-on en premier en relisant ?', bonne: 'Les accords des verbes avec leur sujet', fausses: ['Les accents', 'La ponctuation', 'Les majuscules des noms propres'], niveau: 1 },
    { q: '« Les joueuses sont … sur le terrain. » Quelle forme est juste ?', bonne: 'entrées', fausses: ['entré', 'entrés', 'entrer'], niveau: 1 },
    { q: '« Elles ont … toute la nuit. » Quelle forme est juste ?', bonne: 'dansé', fausses: ['dansées', 'danser', 'dansés'], niveau: 2 },
    { q: 'Quelle est la terminaison de l\'imparfait avec « ils » ?', bonne: '-aient', fausses: ['-ait', '-ais', '-èrent'], niveau: 1 },
    { q: '« Je … mon sac. » (finir, passé simple) Quelle forme est juste ?', bonne: 'finis', fausses: ['finit', 'finie', 'finîs'], niveau: 3 },
    { q: 'Au brevet, combien de lignes compte en général la dictée ?', bonne: 'De 8 à 10 lignes', fausses: ['De 2 à 3 lignes', 'Une page entière', 'Une trentaine de lignes'], niveau: 2 }
  ],
  calculs: {
    fautes: (rng, ctx, niveau) => exoFautes(rng, ctx, niveau),
    dictee: (rng, ctx, niveau) => exoDictee(rng, ctx, niveau)
  },
  modeles: {
    1: [['calc:fautes', 6], ['calc:dictee', 2], ['qcm', 2]],
    2: [['calc:fautes', 6], ['calc:dictee', 3], ['qcm', 1]],
    3: [['calc:fautes', 5], ['calc:dictee', 4], ['qcm', 1]]
  },
  controler(exo) {
    if (exo.type === 'fautes') {
      for (const i of exo.reponse) if (exo.mots[i] === exo.corrections[i]) return 'faute identique au mot juste';
      if (Object.keys(exo.corrections).length !== exo.reponse.length) return 'corrections incomplètes';
    }
    if (exo.type === 'texte-long' && exo.dictee && exo.dictee.groupes.map(g => g.ecrit).join(' ').replace(/\s+/g, ' ') !== exo.reponse.replace(/ /g, ' ').replace(/\s+([,.;:!?])/g, '$1').replace(/\s+/g, ' ')) {
      return 'les groupes de la dictée ne redonnent pas le texte';
    }
    return null;
  }
};

export default fabriquer(banque);

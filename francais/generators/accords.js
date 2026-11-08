// Français · Les accords : sujet-verbe, adjectif, participe passé (être / avoir).
// Les phrases viennent du moteur de scènes : la bonne forme et les mauvaises sont calculées.
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { rendre, assembler, pronomSujet } from '../langue/phrases.js';
import { SCENES, acteursDe, systemesDe } from '../langue/scenes.js';
import { formeSimple, accorderParticipe, TEMPS } from '../langue/conjugaison.js';
import { ADJECTIFS } from '../langue/lexique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { gras, esc } from './outils.js';

const genreNombre = a => `${a.genre === 'f' ? 'féminin' : 'masculin'} ${a.p >= 3 ? 'pluriel' : 'singulier'}`;
const nomActeur = a => a.gn || pronomSujet(a);

function exoAccord(rng, ctx, niveau) {
  const kinds = { 1: ['V', 'A'], 2: ['V', 'A', 'ppE'], 3: ['V', 'A', 'ppE', 'ppA'] }[niveau];
  for (let essai = 0; essai < 40; essai++) {
    const scene = choisirSelonTheme(rng, ctx, SCENES);
    const acteur = rng.choix(acteursDe(scene, ctx, { personnes: [0, 2, 3, 5] }));
    const voulu = rng.choix(kinds);
    const systemes = systemesDe(scene).filter(s => (voulu.startsWith('pp') ? s === 'pc' : niveau > 1 || s !== 'pc'));
    if (!systemes.length) continue;
    const sys = rng.choix(systemes);
    const rendu = rendre(scene.texte, acteur, sys);
    const segs = rendu.segments;
    const cibles = segs.map((s, i) => [s, i]).filter(([s]) => {
      if (voulu === 'V') return s.k === 'V' && !s.autre;
      if (voulu === 'A') return s.k === 'A';
      if (voulu === 'ppE') return s.k === 'pp' && s.accorde && !s.autre;
      return s.k === 'pp' && !s.accorde && !s.autre;
    });
    if (!cibles.length) continue;
    const [s, i] = rng.choix(cibles);
    const bonne = s.t;
    let fausses, regle;
    if (s.k === 'A') {
      fausses = ADJECTIFS[s.mot].filter(x => x !== bonne);
      regle = `L'adjectif « ${esc(s.mot)} » s'accorde avec « ${esc(nomActeur(acteur))} » (${genreNombre(acteur)}) : ${gras(esc(bonne))}.`;
    } else if (s.k === 'V') {
      fausses = [0, 1, 2, 3, 4, 5].map(p => formeSimple(s.inf, s.temps, p));
      regle = `Le sujet est « ${esc(nomActeur(acteur))} » (${['1re', '2e', '3e', '1re', '2e', '3e'][acteur.p]} personne du ${acteur.p >= 3 ? 'pluriel' : 'singulier'}) : le verbe « ${esc(s.inf)} » au ${TEMPS[s.temps].nom} s'écrit ${gras(esc(bonne))}.`;
    } else {
      fausses = [['m', 's'], ['f', 's'], ['m', 'p'], ['f', 'p']].map(([g, n]) => accorderParticipe(s.pp, g, n));
      if (/é$/.test(s.pp)) fausses.push(s.pp.replace(/é$/, 'er'));
      regle = s.accorde
        ? `Avec l'auxiliaire <strong>être</strong>, le participe passé s'accorde avec le sujet « ${esc(nomActeur(acteur))} » (${genreNombre(acteur)}) : ${gras(esc(bonne))}.`
        : `Avec l'auxiliaire <strong>avoir</strong>, le participe passé ne s'accorde pas avec le sujet : ${gras(esc(bonne))}.`;
    }
    fausses = [...new Set(fausses)].filter(x => x !== bonne);
    if (fausses.length < 2) continue;
    const choix = rng.melanger([bonne, ...rng.melanger(fausses).slice(0, 3)]);
    const avant = assembler(segs.slice(0, i)), apres = assembler(segs.slice(i + 1));
    const lien = i > 0 && !segs[i - 1].colle ? ' ' : '';
    const phrase = `${esc(avant)}${lien}<span class="trou">……</span>${segs[i + 1] && segs[i + 1].k !== 'ponct' ? ' ' : ''}${esc(apres)}`;
    return {
      cle: `accord:${scene.id}:${nomActeur(acteur)}${acteur.genre}:${sys}:${i}`,
      enonce: `<p><strong>Choisis la forme correcte.</strong></p><p class="passage">${phrase}</p>`,
      type: 'qcm',
      choix,
      reponse: bonne,
      etapes: [regle, `La phrase : « ${esc(rendu.texte)} »`],
      erreurs: s.k === 'pp' && !s.accorde
        ? fausses.filter(f => /e?s?$/.test(f) && f !== bonne && !/er$/.test(f)).map(f => ({ test: r => r === f, message: 'Avec <strong>avoir</strong>, on n\'accorde pas le participe passé avec le sujet.' }))
        : []
    };
  }
  throw new Error('accords : aucune phrase possible');
}

export const banque = {
  id: 'accords',
  titre: 'Les accords',
  discipline: 'francais',
  resume: 'Le verbe avec son sujet, l\'adjectif avec son nom, le participe passé avec être ou avoir.',
  essentiel: [
    'Le <strong>verbe</strong> s\'accorde avec son <strong>sujet</strong> : pour le trouver, demande « Qui est-ce qui … ? » ou encadre-le par « c\'est … qui ».',
    'L\'<strong>adjectif</strong> s\'accorde en genre et en nombre avec le nom (ou le pronom) qu\'il qualifie : des joueuses <strong>concentrées</strong>.',
    'Participe passé avec <strong>être</strong> : accord avec le sujet (elles sont <strong>parties</strong>).',
    'Participe passé avec <strong>avoir</strong> : pas d\'accord avec le sujet (elles ont <strong>gagné</strong>). Il s\'accorde seulement avec un COD placé avant (la coupe qu\'elles ont <strong>gagnée</strong>).',
    'Verbe pronominal (se lever, s\'asseoir) : il se conjugue avec être, le participe s\'accorde en général avec le sujet (elles se sont <strong>assises</strong>).'
  ],
  cartes: [
    { titre: 'Le piège du sujet éloigné', contenu: '<p class="passage">Les bons instincts qui voulaient envahir son cœur…</p><p>Le sujet de « voulaient » est « qui », mis pour « les bons instincts » (pluriel) : <strong>voulaient</strong>.</p><p class="doux">Cherche toujours le sujet, même s\'il est loin ou après le verbe.</p>' }
  ],
  vocabulaire: [
    { mot: 'Sujet', definition: 'Mot ou groupe de mots qui commande l\'accord du verbe ; on le trouve avec « c\'est … qui ».' },
    { mot: 'Adjectif qualificatif', definition: 'Mot qui précise une qualité d\'un nom et prend son genre et son nombre.' },
    { mot: 'Auxiliaire', definition: 'Verbe être ou avoir qui sert à former les temps composés.' },
    { mot: 'COD', definition: 'Complément d\'objet direct : il répond à la question « quoi ? » ou « qui ? » posée juste après le verbe.' }
  ],
  questions: [
    { q: 'Comment trouver le sujet d\'un verbe ?', bonne: 'L\'encadrer par « c\'est … qui »', fausses: ['Chercher le premier mot de la phrase', 'Chercher le nom le plus proche du verbe', 'Poser la question « où ? »'], niveau: 1 },
    { q: '« La victoire qu\'elles ont … » (remporter) : quelle forme est juste ?', bonne: 'remportée', fausses: ['remporté', 'remportées', 'remporter'], niveau: 3, explication: 'Le COD « qu\' » (= la victoire, féminin singulier) est placé avant l\'auxiliaire avoir : le participe s\'accorde avec lui.' },
    { q: '« Mes amies se sont … » (amuser) : quelle forme est juste ?', bonne: 'amusées', fausses: ['amusé', 'amusés', 'amuser'], niveau: 2 },
    { q: '« Ce sont mes cousins qui … gagné. » : quelle forme est juste ?', bonne: 'ont', fausses: ['a', 'avons', 'on'], niveau: 2, explication: '« qui » reprend « mes cousins » (pluriel).' },
    { q: '« Des robes … » (bleu clair) : comment l\'écrire ?', bonne: 'bleu clair', fausses: ['bleues claires', 'bleus clairs', 'bleues clair'], niveau: 3, explication: 'Un adjectif de couleur composé reste invariable.' }
  ],
  calculs: { accord: (rng, ctx, niveau) => exoAccord(rng, ctx, niveau) },
  modeles: {
    1: [['calc:accord', 8], ['qcm', 2]],
    2: [['calc:accord', 8], ['qcm', 2]],
    3: [['calc:accord', 8], ['qcm', 2]]
  }
};

export default fabriquer(banque);

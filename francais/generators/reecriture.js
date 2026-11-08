// Français · La réécriture (10 points au brevet) : changer le sujet, le nombre, le genre ou le temps
// d'un passage, en faisant « toutes les modifications nécessaires ».
// Le passage et sa réécriture sont calculés par le même moteur (langue/phrases.js) : la correction
// liste chaque modification avec sa règle.
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { rendre, assembler, SYSTEMES, pronomSujet, dependDuGenre } from '../langue/phrases.js';
import { SCENES, acteursDe, systemesDe } from '../langue/scenes.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { TEMPS } from '../langue/conjugaison.js';
import { gras, esc } from './outils.js';

const CONSIGNE_TEMPS = {
  present: 'au <strong>présent</strong> de l\'indicatif',
  passe: 'au <strong>passé</strong> : passé simple pour les actions, imparfait pour les descriptions',
  pc: 'au <strong>passé composé</strong> (les descriptions restent à l\'imparfait)',
  futur: 'au <strong>futur simple</strong>'
};

const PERS = ['1re personne du singulier', '2e personne du singulier', '3e personne du singulier', '1re personne du pluriel', '2e personne du pluriel', '3e personne du pluriel'];
const libelle = a => a.gn || pronomSujet(a);
const genreNombre = a => `${a.genre === 'f' ? 'féminin' : 'masculin'} ${a.p >= 3 ? 'pluriel' : 'singulier'}`;

// Précision pour « je » et « nous » quand des accords dépendent du genre
function precision(a) {
  if (a.gn || a.p === 2 || a.p === 5 || a.neutre) return '';
  if (a.p === 0) return a.genre === 'f' ? ' (une fille)' : ' (un garçon)';
  if (a.p === 3) return a.genre === 'f' ? ' (un groupe de filles)' : ' (un groupe de garçons, ou un groupe mixte)';
  return '';
}

// Texte des segments d'un même jeton (pour comparer l'original et la réécriture)
function parJeton(rendu) {
  const m = new Map();
  rendu.segments.forEach(s => { if (!m.has(s.ti)) m.set(s.ti, []); m.get(s.ti).push(s); });
  return m;
}

// Explication d'une modification
function explication(segsB, b, sysA, sysB) {
  const principal = segsB.find(s => ['V', 'aux', 'pp', 'A', 'D', 'P', 'S', 'T', 'O', 'I', 'R'].includes(s.k)) || segsB[0];
  const sujetTxt = s => (s.autre ? 'son sujet' : `le sujet « ${esc(libelle(b))} »`);
  switch (principal.k) {
    case 'S': return 'c\'est le remplacement demandé.';
    case 'P': return `le pronom sujet reprend « ${esc(libelle(b))} » (${PERS[b.p]}${b.p === 2 || b.p === 5 ? `, ${b.genre === 'f' ? 'féminin' : 'masculin'}` : ''}).`;
    case 'A': return `l'adjectif s'accorde avec « ${esc(libelle(b))} » (${genreNombre(b)}).`;
    case 'D': return `le déterminant possessif change avec le possesseur (« ${esc(libelle(b))} »).`;
    case 'T': case 'O': case 'I': return `ce pronom désigne « ${esc(libelle(b))} » : il change lui aussi.`;
    case 'R': if (!segsB.some(s => s.k === 'V' || s.k === 'aux')) return `le pronom réfléchi change avec la personne (« ${esc(libelle(b))} »).`;
    // falls through
    default: {
      const v = segsB.find(s => s.k === 'V' || s.k === 'aux' || s.k === 'pp');
      if (!v) return 'il faut adapter ce mot.';
      const t = TEMPS[v.temps];
      const au = /^[aeiouéè]/.test(t.nom) ? 'à l\'' : 'au ';
      const morceaux = [`verbe « ${esc((v.pron ? (/^[aeéêiou]/.test(v.inf) ? 's\'' : 'se ') : '') + v.inf)} » ${au}${t.nom}`];
      morceaux.push(`accordé avec ${sujetTxt(v)}`);
      const pp = segsB.find(s => s.k === 'pp');
      if (pp && pp.accorde) morceaux.push(`avec l'auxiliaire être, le participe passé s'accorde avec le sujet (${genreNombre(v.autre ? { genre: v.sujet.genre, p: v.sujet.p } : b)})`);
      else if (pp) morceaux.push('avec l\'auxiliaire avoir, le participe passé ne s\'accorde pas avec le sujet');
      if (segsB.some(s => s.k === 'R')) morceaux.push('le pronom réfléchi suit la personne');
      return morceaux.join(' ; ') + '.';
    }
  }
}

// Acteur cible : même famille ou même type, avec un nombre ou un genre différent
function acteurCible(rng, a, acteurs, niveau) {
  let candidats;
  if (a.gn) {
    candidats = acteurs.filter(x => x.gn && x.gn !== a.gn && (niveau === 1 ? x.p !== a.p && x.genre === a.genre : x.p !== a.p));
    if (!candidats.length) candidats = acteurs.filter(x => x.gn && x.gn !== a.gn);
  } else if (niveau === 1) {
    // il → ils, elle → elles (et l'inverse)
    candidats = acteurs.filter(x => !x.gn && (x.p === 2 || x.p === 5) && x.p !== a.p && x.genre === a.genre);
  } else {
    candidats = acteurs.filter(x => !x.gn && (x.p !== a.p || x.genre !== a.genre) && !(a.p === 2 && x.p === 2) && !(a.p === 5 && x.p === 5));
  }
  return candidats.length ? rng.choix(candidats) : null;
}

function consignePersonne(a, b) {
  return `en remplaçant « ${esc(libelle(a))} »${precision(a)} par « ${esc(libelle(b))} »${precision(b)}`;
}

export function exoReecriture(rng, ctx, niveau) {
  for (let essai = 0; essai < 30; essai++) {
    const scene = choisirSelonTheme(rng, ctx, SCENES.filter(s => niveau > 1 || !s.gn));
    const systemes = systemesDe(scene);
    const type = niveau === 1 ? 'personne' : rng.pondere([['personne', 4], ['temps', 3], ...(niveau === 3 ? [['double', 2]] : [])]);
    const personnes = niveau === 1 ? [2, 5] : [0, 2, 3, 5];
    const acteurs = acteursDe(scene, ctx, { personnes });
    let a = rng.choix(niveau === 1 ? acteurs.filter(x => x.p === 2 || x.p === 5) : acteurs);
    if (!a) continue;
    const sysA = rng.choix(niveau === 1 ? systemes.filter(s => s === 'present' || s === 'passe') : systemes);
    let b = a, sysB = sysA;
    if (type === 'personne' || type === 'double') {
      b = acteurCible(rng, a, acteurs, niveau);
      if (!b) continue;
    }
    if (type === 'temps' || type === 'double') {
      const autres = systemes.filter(s => s !== sysA && !(niveau < 3 && s === 'futur'));
      if (!autres.length) continue;
      sysB = rng.choix(autres);
    }
    const ra = rendre(scene.texte, a, sysA);
    const rb = rendre(scene.texte, b, sysB);
    if (ra.texte === rb.texte) continue;
    const rbDist = rendre(scene.texte, b, sysB, { distributif: true });
    // « je » ou « nous » : on ne précise le genre que s'il change des accords
    const neutre = (x, sys) => ({ ...x, neutre: !x.gn && (x.p === 0 || x.p === 3) && !dependDuGenre(scene.texte, x, sys) });
    a = neutre(a, sysA);
    b = neutre(b, sysB);

    let consigne;
    if (type === 'personne') consigne = `Réécris ce passage ${consignePersonne(a, b)}.`;
    else if (type === 'temps') consigne = `Réécris ce passage ${CONSIGNE_TEMPS[sysB]}.`;
    else consigne = `Réécris ce passage ${consignePersonne(a, b)} et en mettant les verbes ${CONSIGNE_TEMPS[sysB]}.`;
    consigne += ' Fais toutes les modifications nécessaires.';
    if (type !== 'temps' && sysA === sysB) consigne += ` <span class="doux">(Ne change pas les temps : ${SYSTEMES[sysA].nom}.)</span>`;

    // Modifications, jeton par jeton
    const ja = parJeton(ra), jb = parJeton(rb);
    const changements = [];
    for (const [ti, segsB] of jb) {
      const tA = assembler(ja.get(ti) || []).trim(), tB = assembler(segsB).trim();
      if (tA.toLowerCase() !== tB.toLowerCase()) {
        // Une élision (« j' » → « nous ») suit le pronom : on la regroupe
        if (segsB.every(s => s.k === 'lit' || s.k === 'ponct') && changements.length) continue;
        changements.push(`<span class="changement"><s>${esc(tA)}</s> → <strong>${esc(tB)}</strong></span> : ${explication(segsB, b, sysA, sysB)}`);
      }
    }
    const nb = changements.length;
    return {
      cle: `reec:${scene.id}:${libelle(a)}${a.genre}>${libelle(b)}${b.genre}:${sysA}>${sysB}`,
      enonce: `<p><strong>${consigne}</strong></p><p class="passage">${esc(ra.texte)}</p><p class="doux petit">Le passage est recopié dans le champ : modifie-le directement.</p>`,
      type: 'texte-long',
      prerempli: ra.texte,
      lignes: Math.min(10, 3 + Math.ceil(ra.texte.length / 60)),
      reponse: rb.texte,
      variantes: rbDist.texte !== rb.texte ? [rbDist.texte] : [],
      etapes: [
        `Il y a <strong>${nb} modification${nb > 1 ? 's' : ''}</strong> à faire${nb >= 6 ? ' : au brevet, chaque oubli coûte des points' : ''}.`,
        ...changements,
        `Le passage réécrit : « ${esc(rb.texte)} »${rbDist.texte !== rb.texte ? `<br><span class="doux petit">Accepté aussi : « ${esc(rbDist.texte)} »</span>` : ''}`
      ],
      donnees: { scene: scene.id, a, b, sysA, sysB }
    };
  }
  throw new Error('réécriture : aucun passage possible');
}

export const banque = {
  id: 'reecriture',
  titre: 'La réécriture',
  discipline: 'francais',
  resume: 'Changer le sujet, le genre, le nombre ou le temps d\'un passage, sans rien oublier (10 points au brevet).',
  essentiel: [
    'Au brevet, la réécriture vaut <strong>10 points</strong> : « Réécrivez le passage en remplaçant « il » par « elles ». Faites toutes les modifications nécessaires. »',
    'Avant d\'écrire, <strong>souligne</strong> tout ce qui dépend du mot à remplacer : verbes, adjectifs, participes, déterminants possessifs (son → leur), pronoms (se, lui, le).',
    'Change le <strong>sujet</strong> → accorde les <strong>verbes</strong> → accorde les <strong>adjectifs et participes</strong> → adapte les <strong>possessifs et pronoms</strong>.',
    'Avec <strong>être</strong>, le participe passé s\'accorde avec le sujet (elles sont parties). Avec <strong>avoir</strong>, pas avec le sujet (elles ont parlé).',
    'Ne change <strong>que</strong> ce qui est nécessaire, et recopie tout le reste à l\'identique (ponctuation comprise).'
  ],
  cartes: [
    { titre: 'L\'exemple du sujet de référence', contenu: '<p class="passage">Il étouffa donc les bons instincts qui voulaient envahir son cœur, arrangea devant la glace sa figure des grands jours et s\'assit, sombre et menaçant, devant son bureau.</p><p>« Il » → « Elles » :</p><p class="passage">Elles <strong>étouffèrent</strong> donc les bons instincts qui voulaient envahir <strong>leur</strong> cœur, <strong>arrangèrent</strong> devant la glace <strong>leur</strong> figure des grands jours et <strong>s\'assirent</strong>, <strong>sombres</strong> et <strong>menaçantes</strong>, devant <strong>leur</strong> bureau.</p><p class="doux petit">« voulaient » ne change pas : son sujet est « qui » (les bons instincts).</p>' },
    { titre: 'Les pièges', contenu: '<ul><li>Un verbe dont le sujet n\'est <strong>pas</strong> le mot remplacé ne change pas.</li><li><strong>son, sa, ses</strong> → <strong>leur, leurs</strong> ; <strong>se</strong> → <strong>nous</strong> avec « nous ».</li><li>Passé simple au pluriel : -èrent (1er groupe), -irent, -urent, -inrent.</li><li>« je » → « nous » : « j\'ai » devient « nous avons » (l\'élision disparaît).</li></ul>' },
    { titre: 'Changer le temps', contenu: '<ul><li><strong>Présent → passé</strong> : actions au passé simple, descriptions et habitudes à l\'imparfait.</li><li><strong>Passé simple → passé composé</strong> : il entra → il <strong>est entré</strong>.</li><li>Une action antérieure passe au plus-que-parfait : il a donné → il <strong>avait donné</strong>.</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Réécriture', definition: 'Exercice qui consiste à transformer un passage (sujet, temps, genre, nombre) en faisant toutes les modifications grammaticales nécessaires.' },
    { mot: 'Chaîne d\'accords', definition: 'Ensemble des mots qui changent quand on modifie le sujet : verbes, adjectifs, participes, pronoms, déterminants possessifs.' },
    { mot: 'Auxiliaire', definition: 'Verbe être ou avoir utilisé pour former les temps composés (passé composé, plus-que-parfait…).' },
    { mot: 'Participe passé', definition: 'Forme du verbe employée avec un auxiliaire (parti, vendu, fini) ou comme adjectif.' }
  ],
  questions: [
    { q: 'On remplace « il » par « elles ». Que devient « son cœur » ?', bonne: 'leur cœur', fausses: ['ses cœurs', 'son cœur', 'leurs cœur'], niveau: 1, explication: '« leurs cœurs » est aussi accepté (chacune a un cœur).' },
    { q: 'On remplace « il » par « elles ». Que devient « il s\'assit, sombre » ?', bonne: 'elles s\'assirent, sombres', fausses: ['elles s\'assisent, sombres', 'elles s\'assirent, sombre', 'elles s\'asseyèrent, sombres'], niveau: 2 },
    { q: 'On remplace « elle » par « ils ». Que devient « elle est partie » ?', bonne: 'ils sont partis', fausses: ['ils sont parties', 'ils ont partis', 'ils sont parti'], niveau: 1 },
    { q: 'On remplace « je » par « nous ». Que devient « je me lève » ?', bonne: 'nous nous levons', fausses: ['nous me levons', 'nous se levons', 'nous nous lèvons'], niveau: 1 },
    { q: 'On remplace « il » par « elles ». Que devient « il a regardé » ?', bonne: 'elles ont regardé', fausses: ['elles ont regardées', 'elles sont regardées', 'elles a regardé'], niveau: 2, explication: 'Avec avoir, le participe passé ne s\'accorde pas avec le sujet.' },
    { q: 'Au passé simple, quelle est la terminaison de « ils » pour un verbe du 1er groupe ?', bonne: '-èrent', fausses: ['-irent', '-aient', '-erent'], niveau: 2 },
    { q: '« Il prit son sac. » On remplace « il » par « ils ». Quelle réécriture est juste ?', bonne: 'Ils prirent leur sac.', fausses: ['Ils prenèrent leur sac.', 'Ils prirent son sac.', 'Ils prient leur sac.'], niveau: 3 },
    { q: '« Elle vint vers nous. » On remplace « elle » par « elles ». Quelle forme est juste ?', bonne: 'Elles vinrent vers nous.', fausses: ['Elles venirent vers nous.', 'Elles vintent vers nous.', 'Elles vînrent vers nous.'], niveau: 3 }
  ],
  calculs: {
    reecriture: (rng, ctx, niveau) => exoReecriture(rng, ctx, niveau)
  },
  modeles: {
    1: [['calc:reecriture', 7], ['qcm', 3]],
    2: [['calc:reecriture', 8], ['qcm', 2]],
    3: [['calc:reecriture', 9], ['qcm', 1]]
  },
  // Contrôle indépendant : la réécriture n'est pas le passage de départ, et le départ est refusé
  controler(exo) {
    if (exo.type !== 'texte-long') return null;
    if (exo.prerempli === exo.reponse) return 'réécriture identique au passage';
    if (exo.etapes.length < 3) return 'aucune modification listée';
    return null;
  }
};

export default fabriquer(banque);

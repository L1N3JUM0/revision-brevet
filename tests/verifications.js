// Vérifications de masse des générateurs et de la saisie.
// Utilisé par tests/generators.html (et exécutable sous Node pour le développement).
import { creerRng } from '../assets/js/core/rng.js';
import { tirerContexte } from '../assets/js/core/contexts.js';
import {
  verifier, formaterReponse, saisieCorrecte, lireNombre, lireFraction, lireDuree, lirePoint, fmt, pgcd
} from '../assets/js/core/answer.js';

// Profils de test : pack Anna, « peu importe » sans thème, et deux profils avec les nouveaux thèmes.
// Elouan (genre « peu importe ») ne doit jamais apparaître dans un énoncé.
export const PROFILS_TEST = [
  { prenom: 'Anna', genre: 'f' },
  { prenom: 'Elouan', genre: 'n', themes: [] },
  { prenom: 'Zoé', genre: 'f', themes: ['foot', 'mangas', 'voitures'] },
  { prenom: 'Tom', genre: 'm', themes: ['basket', 'musique', 'animaux', 'cuisine'] }
];

// Texte visible d'un morceau de HTML (les espaces fines des milliers sont conservées)
const sansBalises = html => html.replace(/<[^>]+>/g, '').replace(/[ \t\n\r]+/g, ' ');

const TYPES = ['nombre', 'fraction', 'qcm', 'duree', 'point', 'texte-court', 'ordre', 'texte-long', 'fautes'];
const BORNE = 1e6;

// Recalcule une expression affichée (− × ÷, virgule) indépendamment du générateur
// Une fraction écrite « a/b » est un bloc : « 3/4 ÷ 5/6 » se lit (3/4) ÷ (5/6).
export function evaluerExpression(txt) {
  const js = txt
    .replace(/(\d+)\/(\d+)/g, '($1/$2)')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/ /g, '');
  // Trigonométrie en degrés : sin(35), cos⁻¹(7÷9)…
  const trigo = js
    .replace(/(sin|cos|tan)⁻¹\(/g, 'arc_$1(')
    .replace(/(?<!_)(sin|cos|tan)\(/g, 'deg_$1(');
  // Seuls les chiffres, opérations, parenthèses, carrés, racines et fonctions de trigonométrie sont autorisés
  if (!/^[\d\s+\-*/().²√]+$/.test(trigo.replace(/(arc|deg)_(sin|cos|tan)/g, ''))) throw new Error('expression non reconnue : ' + txt);
  const final = trigo.replace(/²/g, '**2').replace(/√/g, 'Math.sqrt');
  const D = Math.PI / 180;
  const fonctions = {
    deg_sin: x => Math.sin(x * D), deg_cos: x => Math.cos(x * D), deg_tan: x => Math.tan(x * D),
    arc_sin: x => Math.asin(x) / D, arc_cos: x => Math.acos(x) / D, arc_tan: x => Math.atan(x) / D
  };
  return Function(...Object.keys(fonctions), `"use strict"; return (${final});`)(...Object.values(fonctions));
}

function valeurNumerique(exo) {
  const r = exo.reponse;
  if (exo.type === 'fraction') return r.n / r.d;
  if (exo.type === 'point') return Math.max(Math.abs(r.x), Math.abs(r.y));
  return typeof r === 'number' ? r : null;
}

/**
 * Génère n exercices par niveau et renvoie un rapport :
 * { id, niveaux: [{ niveau, n, erreurs: [..], exemples: [..], clesDistinctes, duree }] }
 */
export function testerGenerateur(gen, n = 1000, graine = 12345) {
  const rapport = { id: gen.id, titre: gen.titre, niveaux: [] };
  for (let niveau = 1; niveau <= gen.niveaux; niveau++) {
    const rng = creerRng(graine + niveau);
    const erreurs = [];
    const cles = new Set();
    const exemples = [];
    const t0 = Date.now();
    const signaler = (i, exo, msg) => {
      if (erreurs.length < 20) erreurs.push({ i, msg, enonce: exo?.enonce, cle: exo?.cle });
      else erreurs.length === 20 && erreurs.push({ i, msg: '… (erreurs suivantes masquées)' });
    };

    for (let i = 0; i < n; i++) {
      let exo, profilTest;
      try {
        profilTest = PROFILS_TEST[i % PROFILS_TEST.length];
        exo = gen.generer(niveau, rng, tirerContexte(rng, profilTest));
      } catch (e) {
        signaler(i, null, 'exception : ' + e.message);
        continue;
      }
      if (i < 5) exemples.push(exo);

      if (typeof exo.cle !== 'string' || !exo.cle) signaler(i, exo, 'clé absente');
      else cles.add(exo.cle);
      if (typeof exo.enonce !== 'string' || !exo.enonce.trim()) signaler(i, exo, 'énoncé vide');
      if (!TYPES.includes(exo.type)) signaler(i, exo, 'type inconnu : ' + exo.type);
      if (exo.reponse === undefined || exo.reponse === null) { signaler(i, exo, 'réponse absente'); continue; }
      if (!Array.isArray(exo.etapes) || exo.etapes.length === 0) signaler(i, exo, 'correction absente');
      if (/NaN|undefined|Infinity|null/.test(exo.enonce + (exo.etapes || []).join(' '))) {
        signaler(i, exo, 'NaN / undefined / Infinity dans le texte');
      }

      // Personnalisation : JUL seulement dans le pack Anna, le prénom « peu importe » jamais à la 3e personne
      const texteExo = sansBalises(exo.enonce + ' ' + (exo.etapes || []).join(' ') + ' ' + (exo.choix || []).join(' '));
      if (profilTest.prenom !== 'Anna' && /JUL/.test(texteExo)) signaler(i, exo, 'JUL hors du pack Anna');
      if (profilTest.genre === 'n' && texteExo.includes(profilTest.prenom)) signaler(i, exo, 'prénom « peu importe » utilisé dans un énoncé');

      const v = valeurNumerique(exo);
      if (v !== null) {
        if (!Number.isFinite(v)) signaler(i, exo, 'réponse non finie : ' + v);
        else if (Math.abs(v) > BORNE) signaler(i, exo, 'réponse hors bornes : ' + v);
      }
      if (exo.type === 'fraction') {
        const { n: fn, d: fd } = exo.reponse;
        if (!Number.isInteger(fn) || !Number.isInteger(fd) || fd <= 0) signaler(i, exo, 'fraction invalide');
        else if (exo.simplifiee && pgcd(fn, fd) !== 1) signaler(i, exo, 'la réponse attendue n\'est pas simplifiée');
        if (Math.abs(fn) > 1000 || Math.abs(fd) > 1000) signaler(i, exo, `fraction trop grande : ${fn}/${fd}`);
      }
      if (exo.type === 'qcm' && (!Array.isArray(exo.choix) || !exo.choix.map(String).includes(String(exo.reponse)))) {
        signaler(i, exo, 'la bonne réponse n\'est pas dans les choix');
      }

      // Recalcul indépendant à partir de l'expression affichée
      if (exo.expression) {
        if (!sansBalises(exo.enonce).includes(exo.expression) && !sansBalises(exo.etapes.join(' ')).includes(exo.expression)) {
          signaler(i, exo, 'l\'expression n\'apparaît ni dans l\'énoncé ni dans la correction');
        }
        try {
          const recalc = evaluerExpression(exo.expression);
          if (Math.abs(recalc - v) > (exo.tolerance || 0) + 1e-9) signaler(i, exo, `réponse fausse : ${exo.expression} = ${recalc}, le générateur dit ${v}`);
        } catch (e) {
          signaler(i, exo, e.message);
        }
      }

      // Contrôle propre au générateur (second calcul, indépendant)
      if (typeof gen.controler === 'function') {
        try {
          const msg = gen.controler(exo);
          if (msg) signaler(i, exo, 'contrôle : ' + msg);
        } catch (e) {
          signaler(i, exo, 'contrôle en exception : ' + e.message);
        }
      }

      // La dernière ligne de correction doit contenir la réponse
      if (v !== null && (exo.type === 'nombre' || exo.type === 'fraction') && Array.isArray(exo.etapes)) {
        const tout = sansBalises(exo.etapes.join(' '));
        if (!tout.includes(formaterReponse(exo))) signaler(i, exo, 'la réponse n\'apparaît pas dans la correction');
      }

      // La vérification accepte la bonne réponse, sous plusieurs écritures
      const saisies = [saisieCorrecte(exo)];
      if (exo.type === 'nombre') {
        saisies.push(String(exo.reponse), String(exo.reponse).replace('.', ','), ` ${String(exo.reponse)} `);
      }
      for (const s of saisies) {
        const res = verifier(exo, s);
        if (!res.correct) signaler(i, exo, `bonne réponse refusée : « ${s} »`);
      }

      // Aucune « erreur probable » ne doit se déclencher sur la bonne réponse
      if (Array.isArray(exo.erreurs)) {
        for (const e of exo.erreurs) {
          try {
            if (e.test(exo.reponse)) signaler(i, exo, 'erreur probable déclenchée par la bonne réponse : ' + e.message);
          } catch (err) {
            signaler(i, exo, 'test d\'erreur en exception : ' + err.message);
          }
        }
      }
      // Une réponse différente doit être refusée
      if (exo.type === 'nombre') {
        const faux = verifier(exo, String(exo.reponse + 1 + (exo.tolerance || 0) * 2));
        if (faux.correct) signaler(i, exo, 'une mauvaise réponse est acceptée');
      }
      if (exo.type === 'ordre') {
        if (!Array.isArray(exo.items) || exo.items.length < 2) signaler(i, exo, 'ordre sans éléments');
        else if (new Set(exo.items).size !== exo.items.length) signaler(i, exo, 'éléments en double');
        else if (verifier(exo, exo.reponse.slice().reverse().join(',')).correct) signaler(i, exo, 'un ordre inversé est accepté');
      }
      if (exo.type === 'qcm' && new Set(exo.choix.map(String)).size !== exo.choix.length) signaler(i, exo, 'choix de QCM en double');
      if (exo.type === 'qcm' && exo.choix.length < 2) signaler(i, exo, 'QCM avec moins de deux choix');
      if (exo.type === 'texte-long') {
        // Réécriture : le passage de départ (pré-rempli) doit être refusé ; variantes acceptées
        if (exo.prerempli !== undefined && verifier(exo, exo.prerempli).correct) signaler(i, exo, 'le passage non modifié est accepté');
        for (const v of exo.variantes || []) if (!verifier(exo, v).correct) signaler(i, exo, 'variante refusée : ' + v);
        // Une faute d'accent est refusée
        const abime = exo.reponse.replace(/[éèê]/, 'e');
        if (abime !== exo.reponse && verifier(exo, abime).correct) signaler(i, exo, 'une faute d\'accent est acceptée');
      }
      if (exo.type === 'fautes') {
        if (!Array.isArray(exo.mots) || !exo.reponse.length) signaler(i, exo, 'chasse aux fautes vide');
        for (const k of exo.reponse) if (!exo.corrections?.[k] || exo.corrections[k] === exo.mots[k]) signaler(i, exo, 'faute sans correction');
        const faux = [...exo.reponse.slice(1), exo.reponse[0] === 0 ? 1 : 0].join(',');
        if (verifier(exo, faux).correct && faux !== exo.reponse.join(',')) signaler(i, exo, 'une mauvaise sélection est acceptée');
      }
      if (exo.type === 'fraction') {
        const { n: fn, d: fd } = exo.reponse;
        if (verifier(exo, `${fn + 1}/${fd}`).correct) signaler(i, exo, 'une mauvaise fraction est acceptée');
        // Forme équivalente non simplifiée : « presque » si la forme simplifiée est exigée
        const equiv = verifier(exo, `${fn * 2}/${fd * 2}`);
        if (exo.simplifiee ? !equiv.presque : !equiv.correct) signaler(i, exo, 'forme équivalente mal traitée');
      }
    }
    rapport.niveaux.push({ niveau, n, erreurs, exemples, clesDistinctes: cles.size, duree: Date.now() - t0 });
  }
  return rapport;
}

// Tests unitaires de la saisie : [description, obtenu, attendu]
export function testerSaisie() {
  const cas = [
    ['virgule', lireNombre('3,5'), 3.5],
    ['point', lireNombre('3.5'), 3.5],
    ['espaces', lireNombre(' 1 250 '), 1250],
    ['négatif', lireNombre('-12'), -12],
    ['moins typographique', lireNombre('−12'), -12],
    ['unité tapée', lireNombre('12 cm', 'cm'), 12],
    ['fraction en nombre', lireNombre('-3/4'), -0.75],
    ['pas un nombre', lireNombre('abc'), null],
    ['vide', lireNombre(''), null],
    ['fraction', JSON.stringify(lireFraction('3/4')), JSON.stringify({ n: 3, d: 4 })],
    ['fraction négative', JSON.stringify(lireFraction('-5/2')), JSON.stringify({ n: -5, d: 2 })],
    ['fraction dénominateur nul', lireFraction('3/0'), null],
    ['durée 1h45', lireDuree('1h45'), 6300],
    ['durée 1 h 45 min', lireDuree('1 h 45 min'), 6300],
    ['durée 105 min', lireDuree('105 min'), 6300],
    ['durée 1,75 h', lireDuree('1,75 h'), 6300],
    ['durée nombre seul (min)', lireDuree('105'), 6300],
    ['durée 1:45', lireDuree('1:45'), 6300],
    ['durée 2 min 30 s', lireDuree('2 min 30 s'), 150],
    ['point (3 ; −2)', JSON.stringify(lirePoint('(3 ; −2)')), JSON.stringify({ x: 3, y: -2 })],
    ['point 3,-2', JSON.stringify(lirePoint('3,-2')), JSON.stringify({ x: 3, y: -2 })],
    ['format −1 250,5', fmt(-1250.5), '−1250,5'],
    ['format 12 500', fmt(12500), '12 500'],
    ['format 0,1+0,2', fmt(0.1 + 0.2), '0,3']
  ];
  const exoFrac = { type: 'fraction', reponse: { n: 3, d: 4 }, simplifiee: true };
  cas.push(['fraction équivalente simplifiée exigée', verifier(exoFrac, '6/8').presque, true]);
  cas.push(['fraction simplifiée acceptée', verifier(exoFrac, '3/4').correct, true]);
  cas.push(['fraction décimale refusée si simplifiée exigée', verifier(exoFrac, '0,75').correct, false]);
  const exoFrac2 = { type: 'fraction', reponse: { n: 3, d: 4 } };
  cas.push(['fraction équivalente acceptée', verifier(exoFrac2, '6/8').correct, true]);
  const exoTol = { type: 'nombre', reponse: 7.2, tolerance: 0.05 };
  cas.push(['tolérance ok', verifier(exoTol, '7,2').correct, true]);
  cas.push(['tolérance dépassée', verifier(exoTol, '7,3').correct, false]);

  return cas.map(([nom, obtenu, attendu]) => ({ nom, obtenu, attendu, ok: obtenu === attendu }));
}

// Tests du parseur de la calculatrice : [expression, résultat affiché attendu ou message d'erreur]
export function testerCalculatrice(evaluer, formaterResultat) {
  const cas = [
    ['2+3×4', '14'],
    ['(2+3)×4', '20'],
    ['−3²', '−9'],
    ['(−3)²', '9'],
    ['√(6²+8²)', '10'],
    ['√(13²−5²', '12'],              // parenthèse fermée automatiquement
    ['√(4²+7²)', '8,062257748'],
    ['1,5×2', '3'],
    ['0,1+0,2', '0,3'],
    ['10÷4', '2,5'],
    ['2(3+1)', '8'],
    ['3√(4)', '6'],
    ['2²²', '16'],
    ['5−−2', '7'],
    ['Ans+1', '42'],                 // avec Ans = 41
    ['Ans×Ans', '1681'],
    ['1000×1000', '1 000 000'],
    ['7÷0', 'Division par zéro'],
    ['√(−4)', 'Racine d\'un nombre négatif'],
    ['2+', 'Calcul incomplet'],
    ['1,2,3', 'Erreur de syntaxe'],
    ['(2))', 'Parenthèse en trop'],
    ['', 'Rien à calculer'],
    ['2;3', 'Erreur de syntaxe'],
    ['sin(30)', '0,5'],              // trigonométrie en degrés
    ['cos(60)', '0,5'],
    ['tan(45)', '1'],
    ['sin⁻¹(0,5)', '30'],
    ['cos⁻¹(0,6)', '53,13010235'],
    ['tan⁻¹(1)', '45'],
    ['6×sin(35)', '3,441458618'],
    ['sin⁻¹(3÷5', '36,86989765'],      // parenthèse fermée automatiquement
    ['sin⁻¹(2)', 'Valeur impossible (entre −1 et 1)'],
    ['tan(90)', 'Tangente impossible (90°)']
  ];
  return cas.map(([expr, attendu]) => {
    let obtenu;
    try {
      obtenu = formaterResultat(evaluer(expr, 41));
    } catch (e) {
      obtenu = e.message;
    }
    return { nom: expr || '(vide)', obtenu, attendu, ok: obtenu === attendu };
  });
}

// Cohérence des banques de faits d'histoire (données saisies à la main)
export function testerBanquesHistoire(banques) {
  const cas = [];
  const verif = (nom, ok, detail = '') => cas.push({ nom, obtenu: ok ? 'ok' : detail, attendu: 'ok', ok });
  for (const b of banques) {
    const noms = b.evenements.map(e => e.nom);
    verif(`${b.id} : noms d'événements uniques`, new Set(noms).size === noms.length, 'doublon');
    for (const e of b.evenements) {
      verif(`${b.id} : « ${e.nom} » sans année dans le nom`, !/\b1[89]\d\d\b|\b20\d\d\b/.test(e.nom), 'année visible');
      verif(`${b.id} : « ${e.nom} » année plausible`, Number.isInteger(e.annee) && e.annee >= 1900 && e.annee <= 2030, String(e.annee));
      if (e.fin) verif(`${b.id} : « ${e.nom} » fin après début`, e.fin > e.annee, `${e.annee}-${e.fin}`);
      if (e.mois) verif(`${b.id} : « ${e.nom} » mois valide`, Number.isInteger(e.mois) && e.mois >= 1 && e.mois <= 12, String(e.mois));
      if (e.jour) verif(`${b.id} : « ${e.nom} » jour valide`, !!e.mois && e.jour >= 1 && e.jour <= 31, String(e.jour));
      if (e.date && e.mois) {
        const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
        verif(`${b.id} : « ${e.nom} » date écrite cohérente avec le mois`, e.date.includes(MOIS[e.mois - 1]), e.date);
      }
      if (e.date) verif(`${b.id} : « ${e.nom} » date écrite cohérente avec l'année`, e.date.includes(String(e.annee)), e.date);
    }
    for (const p of b.personnages || []) {
      const mots = p.nom.split(' ').filter(m => m.length > 3);
      verif(`${b.id} : description de ${p.nom} sans son nom`, !mots.some(m => p.description.includes(m)), 'nom visible');
    }
    const mots = (b.vocabulaire || []).map(v => v.mot);
    verif(`${b.id} : vocabulaire sans doublon`, new Set(mots).size === mots.length, 'doublon');
  }
  return cas;
}

// Cohérence des banques de sciences (questions saisies à la main)
export function testerBanquesSciences(banques, disciplines = ['pc', 'svt', 'techno']) {
  const cas = [];
  const verif = (nom, ok, detail = '') => cas.push({ nom, obtenu: ok ? 'ok' : detail, attendu: 'ok', ok });
  for (const b of banques) {
    verif(`${b.id} : discipline connue`, disciplines.includes(b.discipline), String(b.discipline));
    for (const q of b.questions || []) {
      const tous = [q.bonne, ...q.fausses];
      verif(`${b.id} : « ${q.q} » au moins 3 mauvaises réponses`, q.fausses.length >= 3, String(q.fausses.length));
      verif(`${b.id} : « ${q.q} » choix distincts`, new Set(tous).size === tous.length, 'doublon');
      verif(`${b.id} : « ${q.q} » niveau valide`, [1, 2, 3].includes(q.niveau || 1), String(q.niveau));
    }
    const qs = (b.questions || []).map(q => q.q);
    verif(`${b.id} : questions uniques`, new Set(qs).size === qs.length, 'doublon');
    for (const v of b.vraiFaux || []) {
      verif(`${b.id} : vrai/faux « ${v.texte} » complet`, typeof v.vrai === 'boolean' && !!v.explication, 'incomplet');
    }
    const mots = (b.vocabulaire || []).map(v => v.mot);
    verif(`${b.id} : vocabulaire sans doublon`, new Set(mots).size === mots.length, 'doublon');
    for (const v of b.vocabulaire || []) {
      verif(`${b.id} : définition de « ${v.mot} » sans le mot`, !v.definition.toLowerCase().includes(v.mot.toLowerCase()), 'mot visible');
    }
    for (const s of b.sequences || []) {
      verif(`${b.id} : séquence « ${s.titre} » sans doublon`, new Set(s.etapes).size === s.etapes.length && s.etapes.length >= 3, 'doublon ou trop courte');
    }
    for (const c of b.classements || []) {
      const items = c.groupes.flatMap(g => g.items.map(i => (typeof i === 'string' ? i : i.nom)));
      verif(`${b.id} : classement « ${c.question} » sans élément dans deux groupes`, new Set(items).size === items.length, 'doublon');
    }
  }
  return cas;
}

// Fiches « Explique-moi plus » : une section par carte du cours, dans le même ordre,
// et des filtres d'exemples et de mini-vérif qui trouvent bien des exercices.
export function testerFiches(paires) {
  const cas = [];
  const verif = (nom, ok, detail = '') => cas.push({ nom, obtenu: ok ? 'ok' : detail, attendu: 'ok', ok });
  for (const { gen, fiche } of paires) {
    verif(`${gen.id} : une section par carte`, fiche.sections.length === gen.cours.length, `${fiche.sections.length} sections, ${gen.cours.length} cartes`);
    fiche.sections.forEach((s, k) => {
      verif(`${gen.id} : section ${k + 1} « ${s.titre} » = carte`, gen.cours[k]?.titre === s.titre, gen.cours[k]?.titre || 'carte absente');
      verif(`${gen.id} : section ${k + 1} complète`, !!(s.idee && s.pourquoi && s.pieges?.length && s.recherche && s.verif?.niveaux?.length === 2), 'champ manquant');
      const rng = creerRng(1000 + k);
      const demandes = [[s.exemple.niveau, s.exemple.filtre], ...s.verif.niveaux.map(n => [n, s.verif.filtre])];
      for (const [niveau, filtre] of demandes) {
        let trouves = 0;
        for (let i = 0; i < 200; i++) {
          const exo = gen.generer(niveau, rng, tirerContexte(rng, PROFILS_TEST[i % PROFILS_TEST.length]));
          if (filtre(exo.cle, exo)) trouves++;
        }
        verif(`${gen.id} : section ${k + 1}, filtre niveau ${niveau} assez fréquent`, trouves >= 8, `${trouves}/200`);
      }
    });
  }
  return cas;
}

// Sujets rédigés (étude de document, EMC…) : structure, corrigés, cohérence avec les banques.
// analyser = analyserReponse de ui/redige.js : chaque corrigé modèle doit satisfaire ses propres indices.
// Les variantes de mots-clés sont comparées sans accents ni majuscules : on vérifie aussi qu'aucune n'est vide.
export function testerSujetsRediges(paires, analyser, n = 200) {
  const cas = [];
  const verif = (nom, ok, detail = '') => cas.push({ nom, obtenu: ok ? 'ok' : detail, attendu: 'ok', ok });
  for (const { id, module, evenements } of paires) {
    const erreurs = [];
    const cles = new Set();
    for (let i = 0; i < n; i++) {
      const rng = creerRng(1000 + i);
      let s;
      try { s = module.generer(rng, { prenom: 'Camille', de: 'de Camille', genre: 'f' }); } catch (e) { erreurs.push(`#${i} exception ${e.message}`); continue; }
      cles.add(s.cle);
      if (!s.cle || !s.questions?.length) erreurs.push(`#${i} sujet vide`);
      for (const q of s.questions || []) {
        if (!q.consigne || !q.corrige) erreurs.push(`#${i} consigne ou corrigé vide`);
        if (q.type === 'date') {
          const e = evenements.find(x => x.nom === q.evenement);
          if (!e || e.annee !== q.annee) erreurs.push(`#${i} repère incohérent : ${q.evenement}`);
          if (!String(q.date).includes(String(q.annee))) erreurs.push(`#${i} date écrite sans l'année : ${q.date}`);
        } else if (q.type === 'redige') {
          if ((q.mots || []).some(v => !v.length || v.some(x => !String(x).trim()))) erreurs.push(`#${i} mot-clé vide`);
          const indices = analyser(q.corrige.replace(/<[^>]+>/g, ''), q);
          const ko = indices.filter(x => !x.ok);
          if (ko.length) erreurs.push(`#${i} corrigé modèle refusé par ses indices (${ko.map(x => x.texte).join(' / ')}) : ${q.consigne.replace(/<[^>]+>/g, '').slice(0, 60)}`);
        } else erreurs.push(`#${i} type inconnu ${q.type}`);
      }
      if (erreurs.length > 5) break;
    }
    verif(`${id} : ${n} sujets valides`, !erreurs.length, erreurs.slice(0, 3).join(' | '));
    verif(`${id} : sujets variés`, cles.size >= Math.min(8, n / 10, module.variantes ?? Infinity), `${cles.size} sujets distincts`);
  }
  return cas;
}

// Étude de document : chaque jeu de documents (document seul ou paire de la synthèse) déclare 1 ou 2 repères
// qui existent dans les banques d'histoire, et les questions de repères ne sortent que de cette liste.
export function testerReperesEtudes(paires, repereUtilisable, n = 200) {
  const cas = [];
  const verif = (nom, ok, detail = '') => cas.push({ nom, obtenu: ok ? 'ok' : detail, attendu: 'ok', ok });
  for (const { id, module } of paires) {
    const jeux = [
      ...module.tousDocuments.map(d => ({ nom: d.id, ids: [d.id], reperes: d.reperes })),
      ...module.syntheses.map(s => ({ nom: s.docs.join(' + '), ids: s.docs, reperes: s.reperes }))
    ];
    for (const j of jeux) {
      const noms = j.reperes || [];
      verif(`${id} · ${j.nom} : 1 ou 2 repères associés`, noms.length >= 1 && noms.length <= 2, `${noms.length} repère(s)`);
      const evs = module.reperesDe(noms);
      noms.forEach((nom, k) => {
        verif(`${id} · ${j.nom} : « ${nom} » existe dans la banque de repères`, !!evs[k], 'introuvable');
        if (evs[k]) verif(`${id} · ${j.nom} : « ${nom} » est un événement daté`, repereUtilisable(evs[k]), 'période ou nom daté');
      });
    }
    const hors = [];
    let sansRepere = 0;
    for (let i = 0; i < n; i++) {
      const s = module.generer(creerRng(3000 + i));
      const jeu = jeux.find(j => j.ids.join('+') === s.idsDocuments.join('+'));
      const dates = s.questions.filter(q => q.type === 'date');
      if (!dates.length) sansRepere++;
      for (const q of dates) if (!jeu || !jeu.reperes.includes(q.evenement)) hors.push(`${s.idsDocuments.join('+')} → ${q.evenement}`);
    }
    verif(`${id} : repères tirés uniquement dans la liste du jeu (${n} sujets)`, !hors.length, hors.slice(0, 3).join(' | '));
    verif(`${id} : chaque sujet a au moins un repère`, !sansRepere, `${sansRepere} sujet(s) sans repère`);
  }
  return cas;
}

// Images d'histoire : métadonnées complètes, et l'exercice construit est valide (même avant validation)
export function testerImages(images, exoImage, fichierExiste) {
  const cas = [];
  const verif = (nom, ok, detail = '') => cas.push({ nom, obtenu: ok ? 'ok' : detail, attendu: 'ok', ok });
  const rng = creerRng(7);
  for (const im of images) {
    verif(`${im.id} : statut connu`, ['a_rechercher', 'en_attente', 'validee', 'refusee'].includes(im.statut), im.statut);
    verif(`${im.id} : ${im.distracteurs.length} distracteurs distincts de la réponse`, im.distracteurs.length >= 3 && !im.distracteurs.includes(im.reponse), 'distracteurs');
    if (im.statut === 'validee' || im.statut === 'en_attente') {
      verif(`${im.id} : fichier, licence et source`, !!(im.fichier && im.licence && im.url), 'métadonnées');
      verif(`${im.id} : licence acceptée`, /^(public domain|pd|cc0|cc by(-sa)? \d)/i.test(im.licence || ''), im.licence);
      if (fichierExiste) verif(`${im.id} : fichier présent`, fichierExiste(im.fichier), im.fichier);
      const exo = exoImage(rng, im);
      verif(`${im.id} : exercice valide`, exo.choix.includes(exo.reponse) && new Set(exo.choix).size === exo.choix.length && !exo.figure.includes(im.reponse), 'exercice');
    }
  }
  return cas;
}


// ---------- Français ----------

// Table de référence écrite à la main (Bescherelle) : le moteur de conjugaison doit la redonner exactement
export const REFERENCE_CONJUGAISON = [
  ['être', 'present', 'suis es est sommes êtes sont'],
  ['avoir', 'passe-simple', 'eus eus eut eûmes eûtes eurent'],
  ['aller', 'futur', 'irai iras ira irons irez iront'],
  ['aller', 'subjonctif', 'aille ailles aille allions alliez aillent'],
  ['faire', 'present', 'fais fais fait faisons faites font'],
  ['faire', 'subjonctif', 'fasse fasses fasse fassions fassiez fassent'],
  ['dire', 'present', 'dis dis dit disons dites disent'],
  ['finir', 'passe-simple', 'finis finis finit finîmes finîtes finirent'],
  ['finir', 'imparfait', 'finissais finissais finissait finissions finissiez finissaient'],
  ['manger', 'imparfait', 'mangeais mangeais mangeait mangions mangiez mangeaient'],
  ['manger', 'passe-simple', 'mangeai mangeas mangea mangeâmes mangeâtes mangèrent'],
  ['commencer', 'present', 'commence commences commence commençons commencez commencent'],
  ['lever', 'present', 'lève lèves lève levons levez lèvent'],
  ['lever', 'futur', 'lèverai lèveras lèvera lèverons lèverez lèveront'],
  ['espérer', 'present', 'espère espères espère espérons espérez espèrent'],
  ['appeler', 'present', 'appelle appelles appelle appelons appelez appellent'],
  ['jeter', 'futur', 'jetterai jetteras jettera jetterons jetterez jetteront'],
  ['acheter', 'present', 'achète achètes achète achetons achetez achètent'],
  ['nettoyer', 'futur', 'nettoierai nettoieras nettoiera nettoierons nettoierez nettoieront'],
  ['envoyer', 'futur', 'enverrai enverras enverra enverrons enverrez enverront'],
  ['venir', 'passe-simple', 'vins vins vint vînmes vîntes vinrent'],
  ['venir', 'subjonctif', 'vienne viennes vienne venions veniez viennent'],
  ['tenir', 'futur', 'tiendrai tiendras tiendra tiendrons tiendrez tiendront'],
  ['prendre', 'present', 'prends prends prend prenons prenez prennent'],
  ['prendre', 'passe-simple', 'pris pris prit prîmes prîtes prirent'],
  ['comprendre', 'subjonctif', 'comprenne comprennes comprenne comprenions compreniez comprennent'],
  ['mettre', 'passe-simple', 'mis mis mit mîmes mîtes mirent'],
  ['voir', 'futur', 'verrai verras verra verrons verrez verront'],
  ['voir', 'subjonctif', 'voie voies voie voyions voyiez voient'],
  ['pouvoir', 'present', 'peux peux peut pouvons pouvez peuvent'],
  ['pouvoir', 'subjonctif', 'puisse puisses puisse puissions puissiez puissent'],
  ['vouloir', 'subjonctif', 'veuille veuilles veuille voulions vouliez veuillent'],
  ['devoir', 'present', 'dois dois doit devons devez doivent'],
  ['savoir', 'imparfait', 'savais savais savait savions saviez savaient'],
  ['savoir', 'subjonctif', 'sache saches sache sachions sachiez sachent'],
  ['partir', 'present', 'pars pars part partons partez partent'],
  ['dormir', 'present', 'dors dors dort dormons dormez dorment'],
  ['servir', 'present', 'sers sers sert servons servez servent'],
  ['courir', 'futur', 'courrai courras courra courrons courrez courront'],
  ['écrire', 'passe-simple', 'écrivis écrivis écrivit écrivîmes écrivîtes écrivirent'],
  ['décrire', 'present', 'décris décris décrit décrivons décrivez décrivent'],
  ['lire', 'passe-simple', 'lus lus lut lûmes lûtes lurent'],
  ['recevoir', 'present', 'reçois reçois reçoit recevons recevez reçoivent'],
  ['apercevoir', 'passe-simple', 'aperçus aperçus aperçut aperçûmes aperçûtes aperçurent'],
  ['croire', 'imparfait', 'croyais croyais croyait croyions croyiez croyaient'],
  ['boire', 'present', 'bois bois boit buvons buvez boivent'],
  ['vivre', 'passe-simple', 'vécus vécus vécut vécûmes vécûtes vécurent'],
  ['suivre', 'present', 'suis suis suit suivons suivez suivent'],
  ['mourir', 'present', 'meurs meurs meurt mourons mourez meurent'],
  ['naître', 'passe-simple', 'naquis naquis naquit naquîmes naquîtes naquirent'],
  ['asseoir', 'passe-simple', 'assis assis assit assîmes assîtes assirent'],
  ['asseoir', 'present', 'assieds assieds assied asseyons asseyez asseyent'],
  ['rire', 'imparfait', 'riais riais riait riions riiez riaient'],
  ['craindre', 'present', 'crains crains craint craignons craignez craignent'],
  ['peindre', 'passe-simple', 'peignis peignis peignit peignîmes peignîtes peignirent'],
  ['conduire', 'passe-simple', 'conduisis conduisis conduisit conduisîmes conduisîtes conduisirent'],
  ['ouvrir', 'present', 'ouvre ouvres ouvre ouvrons ouvrez ouvrent'],
  ['connaître', 'present', 'connais connais connaît connaissons connaissez connaissent'],
  ['rendre', 'present', 'rends rends rend rendons rendez rendent'],
  ['interrompre', 'present', 'interromps interromps interrompt interrompons interrompez interrompent'],
  ['fuir', 'present', 'fuis fuis fuit fuyons fuyez fuient'],
  ['cueillir', 'futur', 'cueillerai cueilleras cueillera cueillerons cueillerez cueilleront'],
  ['vaincre', 'present', 'vaincs vaincs vainc vainquons vainquez vainquent'],
  ['être', 'conditionnel', 'serais serais serait serions seriez seraient'],
  ['avoir', 'subjonctif', 'aie aies ait ayons ayez aient']
];

export function testerConjugaison(conjuguer, accorderParticipe) {
  const cas = REFERENCE_CONJUGAISON.map(([inf, temps, attendu]) => {
    let obtenu;
    try { obtenu = [0, 1, 2, 3, 4, 5].map(p => conjuguer(inf, temps, p)).join(' '); } catch (e) { obtenu = e.message; }
    return { nom: `${inf} · ${temps}`, obtenu, attendu, ok: obtenu === attendu };
  });
  const composes = [
    ['partir', 'passe-compose', 5, { genre: 'f' }, 'sont parties'],
    ['tomber', 'plus-que-parfait', 2, { genre: 'f' }, 'était tombée'],
    ['asseoir', 'passe-compose', 5, { genre: 'm', pronominal: true }, 'sont assis'],
    ['asseoir', 'passe-compose', 2, { genre: 'f', pronominal: true }, 'est assise'],
    ['voir', 'passe-compose', 5, { genre: 'f' }, 'ont vu'],
    ['naître', 'passe-compose', 0, { genre: 'f' }, 'suis née'],
    ['finir', 'futur-anterieur', 3, {}, 'aurons fini']
  ];
  for (const [inf, t, p, o, attendu] of composes) {
    const obtenu = conjuguer(inf, t, p, o);
    cas.push({ nom: `${inf} · ${t} · ${p}`, obtenu, attendu, ok: obtenu === attendu });
  }
  cas.push({ nom: 'participe « dû » au féminin', obtenu: accorderParticipe('dû', 'f', 's'), attendu: 'due', ok: accorderParticipe('dû', 'f', 's') === 'due' });
  return cas;
}

// Moteur de phrases : élisions, possessifs, accords sur des cas écrits à la main
export function testerPhrases(rendre) {
  const cas = [
    ['{S} {V:s\'asseoir}, {A:sombre} et {A:menaçant}, devant {D:bureau}.', { p: 5, genre: 'f' }, 'passe', 'Elles s\'assirent, sombres et menaçantes, devant leur bureau.'],
    ['{S} {V:s\'asseoir}, {A:sombre} et {A:menaçant}, devant {D:bureau}.', { p: 0, genre: 'm' }, 'passe', 'Je m\'assis, sombre et menaçant, devant mon bureau.'],
    ['{S} {V:entrer} dans {D:arrivée}.', { p: 2, genre: 'f' }, 'pc', 'Elle est entrée dans son arrivée.'],
    ['{S} {V:ouvrir} la porte.', { p: 0, genre: 'f' }, 'present', 'J\'ouvre la porte.'],
    ['{S} {V:baisser|neg=pas} les bras.', { p: 5, genre: 'm' }, 'pc', 'Ils n\'ont pas baissé les bras.'],
    ['Dès que {S} {V:apercevoir} {D:amis}, {P} {V:courir}.', { p: 2, genre: 'm', gn: 'Hugo' }, 'passe', 'Dès que Hugo aperçut ses amis, il courut.'],
    ['L\'histoire {V2:réussir|s=3sf} à {O} surprendre.', { p: 2, genre: 'f' }, 'passe', 'L\'histoire réussissait à la surprendre.'],
    ['Lorsque {P} {V:arriver}, {P} {V:sourire}.', { p: 5, genre: 'f' }, 'present', 'Lorsqu\'elles arrivent, elles sourient.']
  ];
  return cas.map(([g, a, sys, attendu]) => {
    let obtenu;
    try { obtenu = rendre(g, a, sys).texte; } catch (e) { obtenu = e.message; }
    return { nom: g, obtenu, attendu, ok: obtenu === attendu };
  });
}

// Comparaison de textes (réécriture, dictée) : accents comptés, ponctuation et majuscules ignorées
export function testerComparaison(verifier) {
  const exo = { type: 'texte-long', reponse: 'Elles s\'assirent, sombres et menaçantes, devant leur cœur.', variantes: ['Elles s\'assirent, sombres et menaçantes, devant leurs cœurs.'] };
  const cas = [
    ['texte exact', 'Elles s\'assirent, sombres et menaçantes, devant leur cœur.', true],
    ['sans ponctuation ni majuscule', 'elles s\'assirent sombres et menaçantes devant leur cœur', true],
    ['apostrophe courbe et « oe »', 'Elles s’assirent, sombres et menaçantes, devant leur coeur.', true],
    ['variante acceptée', 'Elles s\'assirent, sombres et menaçantes, devant leurs cœurs.', true],
    ['accent oublié', 'Elles s\'assirent, sombres et menacantes, devant leur cœur.', false],
    ['mot oublié', 'Elles s\'assirent, sombres menaçantes, devant leur cœur.', false],
    ['mélange des variantes refusé', 'Elles s\'assirent, sombres et menaçantes, devant leur cœurs.', false]
  ];
  return cas.map(([nom, saisie, attendu]) => {
    const obtenu = verifier(exo, saisie).correct;
    return { nom, obtenu, attendu, ok: obtenu === attendu };
  });
}

// Identifiants de chapitres uniques sur tout le site (les statistiques sont rangées par identifiant)
export function testerIdentifiants(listes) {
  const tous = listes.flat().map(c => c.id);
  const doublons = tous.filter((x, i) => tous.indexOf(x) !== i);
  return [{ nom: `${tous.length} chapitres, identifiants uniques`, obtenu: doublons.join(', ') || 'ok', attendu: 'ok', ok: !doublons.length }];
}

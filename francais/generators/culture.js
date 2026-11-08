// Français · Culture littéraire : œuvres (résumés), auteurs, citations.
// Trois générateurs construits sur les fiches de francais/donnees/ (aussi affichées dans la bibliothèque).
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme, de } from '../../assets/js/core/contexts.js';
import { OEUVRES } from '../donnees/oeuvres.js';
import { AUTEURS, trouverAuteur, datesAuteur } from '../donnees/auteurs.js';
import { CITATIONS } from '../donnees/citations.js';
import { ENTREES } from '../donnees/programme.js';
import { gras, esc } from './outils.js';

const nomAuteur = id => trouverAuteur(id)?.nom || id;
const auteurDeCitation = c => (c.auteur ? nomAuteur(c.auteur) : c.auteurNom);
const vers = t => esc(t).replace(/ \/ /g, '<br>');
const lien = '<a href="bibliotheque.html">📚 Voir les fiches dans la bibliothèque</a>';

// ---------- Œuvres ----------

function exoOeuvreAuteur(rng, ctx) {
  const o = choisirSelonTheme(rng, ctx, OEUVRES);
  const bonne = nomAuteur(o.auteur);
  const fausses = [...new Set(OEUVRES.filter(x => x.auteur !== o.auteur).map(x => nomAuteur(x.auteur)))];
  return {
    cle: `oeuvre-auteur:${o.id}`,
    enonce: `<p><strong>Qui a écrit <em>${esc(o.titre)}</em> ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([bonne, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: bonne,
    etapes: [`<em>${esc(o.titre)}</em> (${o.annee}) : ${gras(esc(bonne))}. ${esc(o.genre)}.`, esc(o.accroche), lien],
    erreurs: []
  };
}

function exoResume(rng, ctx) {
  const o = choisirSelonTheme(rng, ctx, OEUVRES);
  // Une phrase qui ne donne ni le titre ni le nom de l'auteur
  const nom = nomAuteur(o.auteur).split(' ').pop();
  const discretes = o.resume.filter(r => !r.includes(o.titre) && !r.includes(nom) && !r.includes('« '));
  const indice = rng.choix(discretes.length ? discretes : o.resume);
  const fausses = OEUVRES.filter(x => x.id !== o.id).map(x => x.titre);
  return {
    cle: `oeuvre-resume:${o.id}:${indice.slice(0, 30)}`,
    enonce: `<p><strong>De quelle œuvre s'agit-il ?</strong></p><p class="passage">${esc(indice)}</p>`,
    type: 'qcm',
    choix: rng.melanger([o.titre, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: o.titre,
    etapes: [`<em>${esc(o.titre)}</em>, ${esc(nomAuteur(o.auteur))} (${o.annee}).`, ...o.resume.map(esc)],
    erreurs: []
  };
}

function exoPersonnage(rng, ctx) {
  // Les personnages sans nom propre (« Le narrateur », « La nièce »…) ne permettent pas de reconnaître l'œuvre
  const nomme = x => !/^(Le|La) /.test(x.nom);
  const avec = OEUVRES.filter(o => o.personnages.some(nomme));
  const o = choisirSelonTheme(rng, ctx, avec);
  const p = rng.choix(o.personnages.filter(nomme));
  const fausses = OEUVRES.filter(x => x.id !== o.id).map(x => x.titre);
  return {
    cle: `oeuvre-perso:${o.id}:${p.nom}`,
    enonce: `<p><strong>Dans quelle œuvre trouve-t-on ce personnage ?</strong></p><p class="passage"><strong>${esc(p.nom)}</strong> : ${esc(p.role)}</p>`,
    type: 'qcm',
    choix: rng.melanger([o.titre, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: o.titre,
    etapes: [`${esc(p.nom)} : <em>${esc(o.titre)}</em> (${esc(nomAuteur(o.auteur))}, ${o.annee}).`],
    erreurs: []
  };
}

// Autres entrées possibles pour une œuvre : elles ne sont pas proposées (pas de piège injuste)
const AUSSI = {
  '1984': ['denoncer', 'cite'], 'ferme-animaux': ['cite'], 'rhinoceros': ['cite'], 'antigone': ['denoncer'], 'inconnu': ['denoncer'],
  'matin-brun': ['cite'], 'levi': ['raconter'], 'sac-billes': ['cite'], 'anne-frank': ['cite'], 'w': ['cite'], 'resistance': ['poesie'],
  'contemplations': ['raconter', 'denoncer'], 'paroles': ['denoncer', 'cite'], 'monte-cristo': ['cite'], 'promesse-aube': ['cite'],
  'fahrenheit': ['denoncer'], 'planete-singes': ['denoncer'], 'silence-mer': ['denoncer'], 'dernier-jour': ['cite']
};

function exoEntree(rng, ctx) {
  const o = choisirSelonTheme(rng, ctx, OEUVRES);
  const bonne = ENTREES[o.entree].titre;
  const exclues = AUSSI[o.id] || [];
  return {
    cle: `oeuvre-entree:${o.id}`,
    enonce: `<p><strong>À quelle entrée du programme de 3e rattacher <em>${esc(o.titre)}</em> (${esc(nomAuteur(o.auteur))}) ?</strong></p>`,
    type: 'qcm',
    choix: Object.entries(ENTREES).filter(([k]) => !exclues.includes(k)).map(([, e]) => e.titre),
    reponse: bonne,
    etapes: [`${gras(esc(bonne))} : ${esc(ENTREES[o.entree].idee)}`, ...(exclues.length ? [`On peut aussi la rattacher à : ${exclues.map(k => esc(ENTREES[k].titre)).join(', ')}.`] : []), `Utile pour : ${o.reflexion.map(esc).join(' · ')}`],
    erreurs: []
  };
}

function exoIntrigue(rng, ctx) {
  const avec = OEUVRES.filter(o => o.intrigue?.length >= 4);
  const o = choisirSelonTheme(rng, ctx, avec);
  const etapes = o.intrigue;
  let melange;
  do { melange = rng.melanger(etapes.map((_, i) => i)); } while (melange.every((x, k) => x === k));
  return {
    cle: `oeuvre-intrigue:${o.id}`,
    enonce: `<p><strong>Remets dans l'ordre les étapes de <em>${esc(o.titre)}</em> (${esc(nomAuteur(o.auteur))}).</strong></p>`,
    type: 'ordre',
    consigneOrdre: 'Touche les étapes de l\'histoire <strong>dans l\'ordre</strong>, de la première à la dernière.',
    items: melange.map(i => etapes[i]),
    reponse: etapes.map((_, k) => melange.indexOf(k)),
    etapes: [etapes.map((e, k) => `${k + 1}. ${esc(e)}`).join('<br>'), esc(o.aRetenir)],
    erreurs: []
  };
}

export const banqueOeuvres = {
  id: 'oeuvres',
  titre: 'Les œuvres à connaître',
  discipline: 'francais',
  resume: 'Résumés, personnages, thèmes : des exemples solides pour la rédaction.',
  essentiel: [
    'Au brevet, la rédaction de réflexion demande des <strong>exemples tirés des œuvres lues</strong> : il faut en connaître quelques-unes très bien.',
    'Pour chaque œuvre, retiens : le <strong>titre</strong>, l\'<strong>auteur</strong>, la <strong>date</strong>, le <strong>genre</strong>, l\'<strong>histoire en trois phrases</strong>, un <strong>personnage</strong> et une <strong>citation</strong>.',
    'Il n\'y a pas de liste nationale : tes professeurs choisissent les œuvres. Celles-ci sont parmi les plus étudiées en 3e.',
    'Les cinq entrées du programme : se raconter, dénoncer les travers de la société, visions poétiques du monde, agir dans la cité, progrès et rêves scientifiques.'
  ],
  cartes: [
    { titre: 'Utiliser une œuvre dans une rédaction', contenu: '<p class="redaction">Dans <em>Antigone</em> (1944), Jean Anouilh montre une héroïne qui refuse d\'obéir au roi Créon pour enterrer son frère. Elle préfère mourir plutôt que d\'accepter une loi injuste : son « non » prouve que l\'individu peut résister au pouvoir.</p><p class="doux petit">Titre souligné (ou en italique), auteur, date, résumé utile au sujet, puis explication du lien avec l\'argument.</p>' },
    { titre: 'La bibliothèque', contenu: '<p>Toutes les fiches (résumés, personnages, citations, auteurs) sont rangées dans la <a href="bibliotheque.html">bibliothèque</a>, avec un filtre par entrée du programme.</p>' }
  ],
  vocabulaire: [],
  questions: [],
  calculs: {
    auteur: (rng, ctx) => exoOeuvreAuteur(rng, ctx),
    resume: (rng, ctx) => exoResume(rng, ctx),
    personnage: (rng, ctx) => exoPersonnage(rng, ctx),
    entree: (rng, ctx) => exoEntree(rng, ctx),
    intrigue: (rng, ctx) => exoIntrigue(rng, ctx)
  },
  modeles: {
    1: [['calc:auteur', 4], ['calc:resume', 4], ['calc:personnage', 2]],
    2: [['calc:auteur', 2], ['calc:resume', 3], ['calc:personnage', 2], ['calc:intrigue', 2], ['calc:entree', 1]],
    3: [['calc:resume', 3], ['calc:personnage', 2], ['calc:intrigue', 3], ['calc:entree', 2]]
  }
};

// ---------- Auteurs ----------

function exoAuteurOeuvre(rng) {
  const a = rng.choix(AUTEURS);
  const oeuvre = rng.choix(a.oeuvres);
  const fausses = AUTEURS.filter(x => x.id !== a.id).map(x => x.nom);
  return {
    cle: `auteur-oeuvre:${a.id}:${oeuvre}`,
    enonce: `<p><strong>Qui est l'auteur de cette œuvre ?</strong></p><p class="passage"><em>${esc(oeuvre)}</em></p>`,
    type: 'qcm',
    choix: rng.melanger([a.nom, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: a.nom,
    etapes: [`${gras(esc(a.nom))} (${datesAuteur(a)}) : ${esc(a.idee)}`, `Œuvres : ${a.oeuvres.map(esc).join(', ')}.`],
    erreurs: []
  };
}

function exoSiecle(rng) {
  const a = rng.choix(AUTEURS);
  const siecles = ['XVIe', 'XVIIe', 'XVIIIe', 'XIXe', 'XXe'];
  return {
    cle: `auteur-siecle:${a.id}`,
    enonce: `<p><strong>L'œuvre ${esc(de(a.nom))} appartient surtout à quel siècle ?</strong></p>`,
    type: 'qcm',
    choix: siecles.map(s => `${s} siècle`),
    reponse: `${a.siecle} siècle`,
    etapes: [`${gras(esc(a.nom))} (${datesAuteur(a)}) : ${esc(a.mouvement)}.`, esc(a.idee)],
    erreurs: []
  };
}

function exoMouvement(rng) {
  const avec = AUTEURS.filter(a => ['Humanisme', 'Classicisme', 'Lumières', 'Romantisme', 'Naturalisme', 'Symbolisme', 'Théâtre de l\'absurde'].includes(a.mouvement));
  const a = rng.choix(avec);
  const fausses = ['Humanisme', 'Classicisme', 'Lumières', 'Romantisme', 'Naturalisme', 'Symbolisme', 'Théâtre de l\'absurde'].filter(m => m !== a.mouvement);
  return {
    cle: `auteur-mouvement:${a.id}`,
    enonce: `<p><strong>À quel mouvement littéraire associe-t-on ${esc(a.nom)} ?</strong></p>`,
    type: 'qcm',
    choix: rng.melanger([a.mouvement, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: a.mouvement,
    etapes: [`${gras(esc(a.nom))} (${datesAuteur(a)}) : ${esc(a.mouvement)}.`, esc(a.idee)],
    erreurs: []
  };
}

function exoChronologie(rng) {
  // Quatre auteurs nés à des dates bien distinctes (au moins 10 ans d'écart)
  for (let essai = 0; essai < 50; essai++) {
    const choisis = rng.melanger(AUTEURS).slice(0, 4);
    const annees = choisis.map(a => a.naissance).sort((x, y) => x - y);
    if (annees.some((x, k) => k && x - annees[k - 1] < 10)) continue;
    const items = choisis.map(a => a.nom);
    const ordre = choisis.map((a, i) => i).sort((i, j) => choisis[i].naissance - choisis[j].naissance);
    return {
      cle: `auteur-chrono:${items.join('|')}`,
      enonce: '<p><strong>Range ces auteurs du plus ancien au plus récent (date de naissance).</strong></p>',
      type: 'ordre',
      consigneOrdre: 'Touche les auteurs du <strong>plus ancien</strong> au <strong>plus récent</strong>.',
      items,
      reponse: ordre,
      etapes: [ordre.map(i => `${esc(choisis[i].nom)} (${datesAuteur(choisis[i])})`).join(' → ')],
      erreurs: []
    };
  }
  return exoAuteurOeuvre(rng);
}

export const banqueAuteurs = {
  id: 'auteurs',
  titre: 'Les auteurs majeurs',
  discipline: 'francais',
  resume: 'Hugo, Voltaire, Baudelaire, Orwell… dates, mouvements et œuvres.',
  essentiel: [
    '<strong>XVIe</strong> : l\'Humanisme (Montaigne, Du Bellay). <strong>XVIIe</strong> : le Classicisme (Molière, Corneille, Racine, La Fontaine).',
    '<strong>XVIIIe</strong> : les Lumières (Voltaire, Rousseau, Montesquieu) combattent l\'injustice et le fanatisme.',
    '<strong>XIXe</strong> : le Romantisme (Hugo, Dumas), le Réalisme et le Naturalisme (Maupassant, Zola), le Symbolisme (Verlaine, Rimbaud).',
    '<strong>XXe</strong> : poésie engagée (Éluard, Aragon), théâtre de l\'absurde (Ionesco), témoignages (Levi, Anne Frank), anticipation (Orwell, Bradbury).'
  ],
  cartes: [
    { titre: 'Une frise à retenir', contenu: '<ul><li>1580 : <em>Essais</em> (Montaigne)</li><li>1637 : <em>Le Cid</em> (Corneille)</li><li>1759 : <em>Candide</em> (Voltaire)</li><li>1856 : <em>Les Contemplations</em> (Hugo)</li><li>1857 : <em>Les Fleurs du mal</em> (Baudelaire)</li><li>1942 : « Liberté » (Éluard)</li><li>1944 : <em>Antigone</em> (Anouilh)</li><li>1949 : <em>1984</em> (Orwell)</li></ul>' }
  ],
  vocabulaire: [
    { mot: 'Humanisme', definition: 'Mouvement de la Renaissance (XVIe siècle) qui place l\'être humain et le savoir au centre.' },
    { mot: 'Classicisme', definition: 'Esthétique du XVIIe siècle fondée sur l\'ordre, la mesure et l\'imitation des Anciens.' },
    { mot: 'Lumières', definition: 'Mouvement du XVIIIe siècle qui défend la raison, la tolérance et la liberté contre l\'obscurantisme.' },
    { mot: 'Romantisme', definition: 'Mouvement du début du XIXe siècle qui exalte les sentiments, la nature et l\'engagement du poète.' },
    { mot: 'Naturalisme', definition: 'Mouvement de la fin du XIXe siècle qui décrit la société avec la précision d\'un scientifique.' },
    { mot: 'Symbolisme', definition: 'Mouvement poétique de la fin du XIXe siècle qui suggère plutôt qu\'il ne décrit, par la musique et les images.' },
    { mot: 'Surréalisme', definition: 'Mouvement du XXe siècle qui libère l\'imagination, le rêve et l\'inconscient.' }
  ],
  questions: [],
  calculs: {
    oeuvre: rng => exoAuteurOeuvre(rng),
    siecle: rng => exoSiecle(rng),
    mouvement: rng => exoMouvement(rng),
    chronologie: rng => exoChronologie(rng)
  },
  modeles: {
    1: [['calc:oeuvre', 5], ['calc:siecle', 3], ['vocMot', 2]],
    2: [['calc:oeuvre', 4], ['calc:siecle', 2], ['calc:mouvement', 2], ['calc:chronologie', 1], ['vocDef', 1]],
    3: [['calc:oeuvre', 3], ['calc:mouvement', 3], ['calc:chronologie', 3], ['vocDef', 1]]
  }
};

// ---------- Citations ----------

function remplacerDernier(texte, mot, par) {
  const i = texte.lastIndexOf(mot);
  return texte.slice(0, i) + par + texte.slice(i + mot.length);
}

function exoCitationAuteur(rng, ctx) {
  const c = choisirSelonTheme(rng, ctx, CITATIONS);
  const bonne = auteurDeCitation(c);
  const fausses = [...new Set(CITATIONS.map(auteurDeCitation))].filter(n => n !== bonne);
  return {
    cle: `cit-auteur:${c.id}`,
    enonce: `<p><strong>Qui a écrit cette phrase célèbre ?</strong></p><p class="citation">${vers(c.texte)}</p>`,
    type: 'qcm',
    choix: rng.melanger([bonne, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: bonne,
    etapes: [`${gras(esc(bonne))}, ${esc(c.oeuvre)} (${c.annee}).`, esc(c.sens), `À utiliser pour : ${esc(c.usage)}`],
    erreurs: []
  };
}

function exoCitationOeuvre(rng, ctx) {
  const c = choisirSelonTheme(rng, ctx, CITATIONS);
  const fausses = [...new Set(CITATIONS.filter(x => x.oeuvre !== c.oeuvre && auteurDeCitation(x) !== auteurDeCitation(c)).map(x => x.oeuvre))];
  return {
    cle: `cit-oeuvre:${c.id}`,
    enonce: `<p><strong>De quelle œuvre vient cette citation ?</strong></p><p class="citation">${vers(c.texte)}</p>`,
    type: 'qcm',
    choix: rng.melanger([c.oeuvre, ...rng.melanger(fausses).slice(0, 3)]),
    reponse: c.oeuvre,
    etapes: [`${esc(c.oeuvre)}, ${gras(esc(auteurDeCitation(c)))} (${c.annee}).`, esc(c.sens)],
    erreurs: []
  };
}

function exoCompleter(rng, ctx) {
  const c = choisirSelonTheme(rng, ctx, CITATIONS);
  const { mot, leurres } = c.trou;
  const texte = remplacerDernier(c.texte, mot, '§');
  return {
    cle: `cit-trou:${c.id}`,
    enonce: `<p><strong>Complète la citation.</strong></p><p class="citation">${vers(texte).replace('§', '<span class="trou">……</span>')}<span class="ref">${esc(auteurDeCitation(c))}, ${esc(c.oeuvre)}</span></p>`,
    type: 'qcm',
    choix: rng.melanger([mot, ...leurres.slice(0, 3)]),
    reponse: mot,
    etapes: [`« ${vers(c.texte)} »`, esc(c.sens)],
    erreurs: []
  };
}

export const banqueCitations = {
  id: 'citations',
  titre: 'Les citations à connaître',
  discipline: 'francais',
  resume: 'Des phrases célèbres pour enrichir ta rédaction : qui, quelle œuvre, quel sens.',
  essentiel: [
    'Une citation bien choisie peut servir d\'<strong>amorce</strong> à l\'introduction ou d\'<strong>exemple</strong> dans un paragraphe.',
    'Une citation se recopie <strong>exactement</strong>, entre guillemets, avec l\'auteur et l\'œuvre.',
    'Ne te contente pas de citer : <strong>explique</strong> ce que la citation montre pour ton argument.',
    'Mieux vaut trois citations sûres que dix approximatives.'
  ],
  cartes: [
    { titre: 'Intégrer une citation', contenu: '<p class="redaction">Comme l\'écrit Victor Hugo dans <em>Les Châtiments</em>, « Ceux qui vivent, ce sont ceux qui luttent » : pour lui, une vie digne de ce nom suppose de s\'engager.</p><p class="doux petit">Introduction (« Comme l\'écrit… »), guillemets, puis explication après les deux-points.</p>' }
  ],
  vocabulaire: [],
  questions: [],
  calculs: {
    auteur: (rng, ctx) => exoCitationAuteur(rng, ctx),
    oeuvre: (rng, ctx) => exoCitationOeuvre(rng, ctx),
    completer: (rng, ctx) => exoCompleter(rng, ctx)
  },
  modeles: {
    1: [['calc:auteur', 4], ['calc:completer', 4], ['calc:oeuvre', 2]],
    2: [['calc:auteur', 3], ['calc:completer', 4], ['calc:oeuvre', 3]],
    3: [['calc:auteur', 3], ['calc:completer', 4], ['calc:oeuvre', 3]]
  }
};

export const oeuvres = fabriquer(banqueOeuvres);
export const auteurs = fabriquer(banqueAuteurs);
export const citations = fabriquer(banqueCitations);

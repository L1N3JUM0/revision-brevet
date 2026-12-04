// Français · Natures et fonctions (avec la manipulation qui justifie, comme au brevet).
import { fabriquer } from '../../sciences/generators/fabrique.js';
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { lireGroupes, souligner, lireNatures } from '../langue/annotations.js';
import { remplir, gras, esc } from './outils.js';

export const FONCTIONS = {
  S: { nom: 'Sujet', manip: 'On peut l\'encadrer par « c\'est … qui » et le remplacer par un pronom (il, elle, ils, elles).', test: 'Encadrer par « c\'est … qui »' },
  COD: { nom: 'COD (complément d\'objet direct)', manip: 'Il répond à « qui ? » ou « quoi ? » posé juste après le verbe ; on peut le remplacer par « le, la, l\', les » ; on ne peut ni le déplacer ni le supprimer.', test: 'Le remplacer par « le, la, les »' },
  COI: { nom: 'COI (complément d\'objet indirect)', manip: 'Il est introduit par une préposition (à, de) et répond à « à qui ? », « à quoi ? », « de quoi ? » ; on peut le remplacer par « lui, leur, en, y ».', test: 'Le remplacer par « lui, leur, en, y »' },
  ATT: { nom: 'Attribut du sujet', manip: 'Il suit un verbe d\'état (être, sembler, paraître, devenir, rester) et caractérise le sujet ; on peut remplacer le verbe par « être ».', test: 'Remplacer le verbe par « être »' },
  CCL: { nom: 'Complément circonstanciel de lieu', manip: 'On peut le déplacer et le supprimer ; il répond à « où ? ».', test: 'Le déplacer ou le supprimer' },
  CCT: { nom: 'Complément circonstanciel de temps', manip: 'On peut le déplacer et le supprimer ; il répond à « quand ? ».', test: 'Le déplacer ou le supprimer' },
  CCM: { nom: 'Complément circonstanciel de manière', manip: 'On peut le déplacer et le supprimer ; il répond à « comment ? ».', test: 'Le déplacer ou le supprimer' },
  CCC: { nom: 'Complément circonstanciel de cause', manip: 'On peut le déplacer et le supprimer ; il répond à « pourquoi ? ».', test: 'Le déplacer ou le supprimer' },
  CCB: { nom: 'Complément circonstanciel de but', manip: 'On peut le déplacer et le supprimer ; il répond à « dans quel but ? ».', test: 'Le déplacer ou le supprimer' },
  CDN: { nom: 'Complément du nom', manip: 'Il complète un nom, souvent avec une préposition (de, à, en) ; on peut le supprimer mais pas le déplacer seul.', test: 'Le supprimer sans le déplacer' },
  EPI: { nom: 'Épithète', manip: 'C\'est un adjectif placé directement à côté du nom, sans verbe entre les deux.', test: 'Vérifier qu\'il est collé au nom' },
  APP: { nom: 'Apposition', manip: 'Elle est séparée du nom par une virgule et apporte une précision ; on peut la supprimer.', test: 'La supprimer (elle est entre virgules)' },
  CAG: { nom: 'Complément d\'agent', manip: 'Dans une phrase passive, il désigne celui qui fait l\'action (introduit par « par ») ; il devient sujet à la voix active.', test: 'Mettre la phrase à la voix active' }
};

const NIVEAU_FONCTIONS = {
  1: ['S', 'COD', 'ATT', 'CCL', 'CCT'],
  2: ['S', 'COD', 'COI', 'ATT', 'CCL', 'CCT', 'CCM', 'CDN', 'EPI'],
  3: Object.keys(FONCTIONS)
};

export const PHRASES_FONCTIONS = [
  { texte: '[S:Le jeune marin] contemplait [COD:la mer] [CCL:depuis le pont].', themes: ['voyages'] },
  { texte: '[CCT:Chaque matin], [S:{X}] promène [COD:son chien] [CCL:dans le parc].', themes: ['animaux'] },
  { texte: '[S:La gardienne] semble [ATT:très concentrée].', themes: ['handball'] },
  { texte: '[S:Ulysse] obéit [COI:aux dieux de l\'Olympe].', themes: ['grece'] },
  { texte: '[S:Le cheval] galope [CCM:avec élégance] [CCL:dans la prairie].', themes: ['chevaux'] },
  { texte: '[S:Antigone] reste [ATT:fidèle à son frère].', themes: ['grece'] },
  { texte: '[S:La maison [CDN:de ma grand-mère]] se trouve [CCL:au bord de la mer].', themes: ['famille'] },
  { texte: '[S:Le stade] était [ATT:plein] [CCC:à cause de la finale].', themes: ['foot', 'handball', 'sport'] },
  { texte: '[S:Ulysse], [APP:le roi d\'Ithaque], affronta [COD:le Cyclope].', themes: ['grece'] },
  { texte: '[S:Le gâteau] a été préparé [CAG:par mon frère].', themes: ['cuisine', 'famille'] },
  { texte: '[S:Les élèves] révisent [CCB:pour réussir le brevet].', themes: [] },
  { texte: '[S:Un [EPI:immense] paquebot] traversait [COD:l\'océan].', themes: ['voyages'] },
  { texte: '[S:Zeus] lança [COD:la foudre] [CCL:sur le navire].', themes: ['grece'] },
  { texte: '[CCT:Pendant les vacances], [S:mes cousins] sont devenus [ATT:de vrais champions].', themes: ['sport', 'famille'] },
  { texte: '[S:{X}] parle souvent [COI:de son voyage en Grèce].', themes: ['voyages', 'grece'] },
  { texte: '[S:Les chevaux [CDN:du club]] attendent [CCL:dans l\'écurie].', themes: ['chevaux'] },
  { texte: '[S:La chanteuse] paraissait [ATT:émue] [CCT:à la fin du concert].', themes: ['musique'] },
  { texte: '[S:Le vent] souffle [CCM:violemment] [CCL:sur la côte].', themes: [] },
  { texte: '[S:Le paquebot] quitta [COD:le port [CDN:du Havre]] [CCT:au lever du jour].', themes: ['voyages'] },
  { texte: '[S:Le pilote] freine [CCM:brusquement] [CCC:à cause de la pluie].', themes: ['voitures'] },
  { texte: '[S:Les supporters] encouragent [COD:leur équipe] [CCM:avec enthousiasme].', themes: ['foot', 'basket', 'handball'] },
  { texte: '[S:Ce manga [CDN:d\'aventure]] raconte [COD:l\'histoire [CDN:d\'un jeune pirate]].', themes: ['mangas'] },
  { texte: '[S:La vendeuse] range [COD:les [EPI:nouvelles] robes] [CCL:dans la vitrine].', themes: ['mode', 'commerce'] },
  { texte: '[S:Les astronautes] observent [COD:la Terre] [CCL:depuis la station spatiale].', themes: ['espace'] },
  { texte: '[S:Il] avait reconnu [COD:l\'intelligence] dans ce front large et ouvert.', themes: [], source: 'Dumas, sujet de référence' },
  { texte: '[S:Mon frère] joue [COI:aux jeux vidéo] [CCT:tous les soirs].', themes: ['jeux-video'] },
  { texte: '[S:Athènes], [APP:la capitale de la Grèce], attire [COD:de nombreux touristes] [CCT:chaque été].', themes: ['voyages', 'grece'] },
  { texte: '[S:La navigatrice] atteignit [COD:le port] [CCT:après trois semaines de course].', themes: ['voyages', 'records'] },
  { texte: '[S:Le record [CDN:du monde]] a été battu [CAG:par une jeune athlète].', themes: ['records', 'sport'] },
  { texte: '[CCT:Le soir], [S:les élèves] rentrent [CCL:à pied].', themes: [] },
  { texte: '[S:Le professeur] semble [ATT:satisfait].', themes: [] },
  { texte: '[S:Elle] offre [COD:un livre] [COI:à sa sœur].', themes: ['famille'] },
  { texte: '[S:Les nuages] deviennent [ATT:menaçants].', themes: [] },
  { texte: '[CCL:Sur la scène], [S:la chanteuse] salue [COD:le public].', themes: ['musique'] },
  { texte: '[S:Le tableau [CDN:de Van Gogh]] est exposé [CCL:au musée].', themes: [] },
  { texte: '[S:Le vieux pêcheur], [APP:fatigué par la tempête], regagne [COD:le port].', themes: ['voyages'] },
  { texte: '[S:Tous les élèves] ont été félicités [CAG:par la directrice].', themes: [] },
  { texte: '[S:{X}] écrit [CCM:avec soin] [COD:une lettre] [COI:à son amie].', themes: ['famille'] },
  { texte: '[S:Le chien] reste [ATT:fidèle] [CCL:près de son maître].', themes: ['animaux'] },
  { texte: '[CCT:Demain], [S:nous] visiterons [COD:le château de Versailles].', themes: ['voyages'] },
  { texte: '[S:Les joueuses] s\'entraînent [CCM:sérieusement] [CCB:pour gagner le tournoi].', themes: ['handball', 'sport'] },
  { texte: '[S:Les astronautes] restent [ATT:calmes] [CCT:pendant le lancement].', themes: ['espace'] },
  { texte: '[S:Cette jument [EPI:blanche]] obéit [COI:à sa cavalière].', themes: ['chevaux'] },
  { texte: '[S:Le joueur] range [COD:sa manette] [CCL:dans le tiroir].', themes: ['jeux-video'] }
];

export const NATURES = {
  N: { nom: 'Nom commun', aide: 'il désigne une chose, un être ou une idée et peut être précédé d\'un déterminant.' },
  NP: { nom: 'Nom propre', aide: 'il commence par une majuscule et désigne un être ou un lieu unique.' },
  V: { nom: 'Verbe', aide: 'il se conjugue (il change selon la personne et le temps).' },
  ADJ: { nom: 'Adjectif qualificatif', aide: 'il qualifie un nom et s\'accorde avec lui.' },
  D: { nom: 'Déterminant', aide: 'il se place devant le nom et indique son genre et son nombre.' },
  PRO: { nom: 'Pronom', aide: 'il remplace un nom ou un groupe nominal (ou désigne une personne).' },
  ADV: { nom: 'Adverbe', aide: 'il est invariable et modifie le sens d\'un verbe, d\'un adjectif ou d\'un autre adverbe.' },
  PREP: { nom: 'Préposition', aide: 'mot invariable qui introduit un complément (à, de, dans, pour, avec…).' },
  CC: { nom: 'Conjonction de coordination', aide: 'mais, ou, et, donc, or, ni, car : elle relie deux mots ou deux propositions de même fonction.' },
  CS: { nom: 'Conjonction de subordination', aide: 'que, quand, si, comme, parce que… : elle introduit une proposition subordonnée.' }
};

export const PHRASES_NATURES = [
  { texte: 'Le/D jeune/ADJ marin/N regardait/V tristement/ADV la/D mer/N.', themes: ['voyages'] },
  { texte: '{X}/NP et/CC ses/D amies/N partent/V pour/PREP Athènes/NP.', themes: ['voyages', 'grece'] },
  { texte: 'Elle/PRO la/PRO regarde/V avec/PREP admiration/N.', themes: [], niveau: 3 },
  { texte: 'Quand/CS le/D soleil/N se/PRO couche/V, la plage/N devient/V calme/ADJ.', themes: ['voyages'], niveau: 2 },
  { texte: 'Nous/PRO avons rêvé/V souvent/ADV de/PREP cette/D victoire/N.', themes: ['sport'] },
  { texte: 'La/D gardienne/N plonge/V mais/CC le/D ballon/N entre/V.', themes: ['handball'] },
  { texte: 'Cette/D jument/N est/V très/ADV rapide/ADJ.', themes: ['chevaux'] },
  { texte: 'Les/D supporters/N chantent/V parce_que/CS la/D victoire/N approche/V.', themes: ['foot', 'handball', 'basket'], niveau: 2 },
  { texte: 'Je/PRO crois/V que/CS tu/PRO as/V raison/N.', themes: [], niveau: 2 },
  { texte: 'Le/D livre/N que/PRO je/PRO lis/V est/V passionnant/ADJ.', themes: ['mangas'], niveau: 3 },
  { texte: 'Ulysse/NP rentra/V enfin/ADV à/PREP Ithaque/NP.', themes: ['grece'] },
  { texte: 'Leur/D équipe/N leur/PRO a offert/V un/D maillot/N.', themes: ['handball', 'foot', 'basket'], niveau: 3 },
  { texte: 'Mes/D cousins/N viendront/V demain/ADV ou/CC lundi/N.', themes: ['famille'] },
  { texte: 'Ce/D vieux/ADJ cheval/N galope/V encore/ADV.', themes: ['chevaux'] },
  { texte: 'On/PRO entend/V la/D mer/N depuis/PREP la/D terrasse/N.', themes: ['voyages'] },
  { texte: 'Je/PRO reste/V car/CC il/PRO pleut/V.', themes: [], niveau: 2 },
  { texte: 'Si/CS tu/PRO viens/V, nous/PRO jouerons/V ensemble/ADV.', themes: ['jeux-video'], niveau: 2 },
  { texte: 'Le/D chanteur/N salue/V joyeusement/ADV son/D public/N.', themes: ['musique'] },
  { texte: 'La/D fusée/N décolle/V lentement/ADV vers/PREP les/D étoiles/N.', themes: ['espace'] },
  { texte: 'Cette/D robe/N rouge/ADJ coûte/V trop/ADV cher/ADV.', themes: ['mode', 'commerce'], niveau: 3 },
  { texte: 'Les/D élèves/N écoutent/V attentivement/ADV leur/D professeur/N.', themes: [] },
  { texte: '{X}/NP chante/V et/CC danse/V joyeusement/ADV.', themes: ['musique'] },
  { texte: 'Nous/PRO irons/V à/PREP la/D piscine/N quand/CS il/PRO fera/V beau/ADJ.', themes: ['sport'], niveau: 2 },
  { texte: 'Cette/D énorme/ADJ vague/N soulève/V le/D bateau/N.', themes: ['voyages'] },
  { texte: 'Ce/D joueur/N est/V vraiment/ADV rapide/ADJ.', themes: ['foot', 'sport', 'basket'] },
  { texte: 'Elle/PRO sourit/V parce_que/CS elle/PRO a/V réussi/V.', themes: [], niveau: 2 },
  { texte: 'Zeus/NP lance/V la/D foudre/N et/CC Poséidon/NP agite/V la/D mer/N.', themes: ['grece'] },
  { texte: 'Le/D héros/N revient/V enfin/ADV chez/PREP lui/PRO.', themes: ['grece'], niveau: 3 },
  { texte: 'Les/D chevaux/N galopent/V dans/PREP le/D pré/N.', themes: ['chevaux'] },
  { texte: 'Le/D ballon/N rebondit/V sur/PREP le/D poteau/N.', themes: ['foot', 'handball'] },
  { texte: 'La/D fille/N qui/PRO gagne/V la/D course/N sourit/V.', themes: ['sport', 'records'], niveau: 3 },
  { texte: 'Le/D joueur/N perd/V mais/CC il/PRO recommence/V aussitôt/ADV.', themes: ['jeux-video'] }
];

function exoFonction(rng, ctx, niveau) {
  const permises = NIVEAU_FONCTIONS[niveau];
  for (let essai = 0; essai < 30; essai++) {
    const p = choisirSelonTheme(rng, ctx, PHRASES_FONCTIONS);
    const { texte, groupes } = lireGroupes(remplir(p.texte, ctx));
    const ok = groupes.filter(g => permises.includes(g.code));
    if (!ok.length) continue;
    const g = rng.choix(ok);
    const f = FONCTIONS[g.code];
    const fausses = permises.filter(c => c !== g.code).map(c => FONCTIONS[c].nom);
    const brevet = niveau === 3 && rng.bool(0.4) && ['S', 'COD', 'COI', 'ATT', 'CCL', 'CCT', 'CAG'].includes(g.code);
    if (brevet) {
      // Comme au brevet : « Justifiez votre réponse en indiquant la manipulation »
      const tests = [...new Set(Object.values(FONCTIONS).map(x => x.test))].filter(t => t !== f.test);
      return {
        cle: `fonction-manip:${p.texte}:${g.code}:${g.debut}`,
        enonce: `<p class="passage">${souligner(texte, g, esc)}</p><p>Fonction du groupe souligné : <strong>${esc(f.nom)}</strong>.</p><p><strong>Quelle manipulation permet de le justifier ?</strong></p>`,
        type: 'qcm',
        choix: rng.melanger([f.test, ...rng.melanger(tests).slice(0, 3)]),
        reponse: f.test,
        etapes: [`« ${esc(g.texte)} » : ${gras(esc(f.nom))}.`, f.manip],
        erreurs: []
      };
    }
    return {
      cle: `fonction:${p.texte}:${g.code}:${g.debut}`,
      enonce: `<p><strong>Quelle est la fonction du groupe souligné ?</strong></p><p class="passage">${souligner(texte, g, esc)}</p>`,
      type: 'qcm',
      choix: rng.melanger([f.nom, ...rng.melanger(fausses).slice(0, 3)]),
      reponse: f.nom,
      etapes: [`« ${esc(g.texte)} » : ${gras(esc(f.nom))}.`, `Justification : ${f.manip}`],
      erreurs: Object.entries(FONCTIONS).filter(([c]) => c !== g.code).map(([, x]) => ({ test: r => r === x.nom, message: `${esc(x.nom)} : ${x.manip}` }))
    };
  }
  throw new Error('fonctions : aucune phrase');
}

function exoNature(rng, ctx, niveau) {
  for (let essai = 0; essai < 30; essai++) {
    const p = choisirSelonTheme(rng, ctx, PHRASES_NATURES.filter(x => (x.niveau || 1) <= niveau));
    const mots = lireNatures(remplir(p.texte, ctx));
    const annotes = mots.map((m, i) => [m, i]).filter(([m]) => m.nat && (niveau > 1 || !['CS', 'PRO'].includes(m.nat)));
    if (!annotes.length) continue;
    const [m, i] = rng.choix(annotes);
    const nat = NATURES[m.nat];
    // Un même mot peut avoir deux natures (« leur », « la », « que ») : on souligne celui demandé
    const phrase = mots.map((x, k) => (k === i ? `<u><strong>${esc(x.t)}</strong></u>${esc(x.ponct)}` : esc(x.t + x.ponct))).join(' ');
    const fausses = Object.entries(NATURES).filter(([c]) => c !== m.nat).map(([, x]) => x.nom);
    return {
      cle: `nature:${p.texte}:${i}`,
      enonce: `<p><strong>Quelle est la nature (la classe grammaticale) du mot souligné ?</strong></p><p class="passage">${phrase}</p>`,
      type: 'qcm',
      choix: rng.melanger([nat.nom, ...rng.melanger(fausses).slice(0, 3)]),
      reponse: nat.nom,
      etapes: [`« ${esc(m.t)} » : ${gras(esc(nat.nom))} : ${nat.aide}`],
      erreurs: []
    };
  }
  throw new Error('natures : aucune phrase');
}

// ---------- Voix active et voix passive ----------

const VOIX = [
  { actif: 'Le jury félicite la gagnante.', passif: 'La gagnante est félicitée par le jury.', fausses: ['La gagnante félicite le jury.', 'Le jury est félicité par la gagnante.', 'La gagnante a félicité le jury.'] },
  { actif: 'Le vent a renversé le parasol.', passif: 'Le parasol a été renversé par le vent.', fausses: ['Le parasol a renversé le vent.', 'Le vent a été renversé par le parasol.', 'Le parasol est renversé par le vent.'] },
  { actif: 'Un jeune architecte construira cette maison.', passif: 'Cette maison sera construite par un jeune architecte.', fausses: ['Cette maison construira un jeune architecte.', 'Cette maison est construite par un jeune architecte.', 'Un jeune architecte sera construit par cette maison.'] },
  { actif: 'Les élèves ont préparé la fête.', passif: 'La fête a été préparée par les élèves.', fausses: ['La fête est préparée par les élèves.', 'Les élèves ont été préparés par la fête.', 'La fête a été préparé par les élèves.'] },
  { actif: 'La tempête détruisit le phare.', passif: 'Le phare fut détruit par la tempête.', fausses: ['Le phare est détruit par la tempête.', 'La tempête fut détruite par le phare.', 'Le phare détruisit la tempête.'] },
  { actif: 'Mon frère répare mon vélo.', passif: 'Mon vélo est réparé par mon frère.', fausses: ['Mon frère est réparé par mon vélo.', 'Mon vélo répare mon frère.', 'Mon vélo a été réparé par mon frère.'] }
];

function exoVoix(rng, ctx, niveau) {
  const v = rng.choix(VOIX);
  if (niveau >= 3 && rng.bool(0.6)) {
    // Transformer : le COD devient sujet, le verbe passe à être + participe passé (même temps), le sujet devient complément d'agent
    return {
      cle: `voix-transfo:${v.actif}`,
      enonce: `<p><strong>Quelle est la transformation de cette phrase à la voix passive ?</strong></p><p class="passage">${esc(v.actif)}</p>`,
      type: 'qcm',
      choix: rng.melanger([v.passif, ...v.fausses]),
      reponse: v.passif,
      etapes: [
        'À la voix passive, le <strong>COD</strong> devient le <strong>sujet</strong>, le <strong>sujet</strong> devient le <strong>complément d\'agent</strong> (par…), et le verbe est conjugué avec <strong>être + participe passé</strong>, au <strong>même temps</strong>.',
        `${gras(esc(v.passif))}`
      ],
      erreurs: v.fausses.map(f => ({ test: r => r === f, message: 'Vérifie le sens (qui fait l\'action ?), le temps du verbe (le même que dans la phrase active) et l\'accord du participe passé avec le nouveau sujet.' }))
    };
  }
  const passive = rng.bool();
  const phrase = passive ? v.passif : v.actif;
  return {
    cle: `voix:${phrase}`,
    enonce: `<p><strong>À quelle voix cette phrase est-elle écrite ?</strong></p><p class="passage">${esc(phrase)}</p>`,
    type: 'qcm',
    choix: ['Voix active', 'Voix passive'],
    reponse: passive ? 'Voix passive' : 'Voix active',
    etapes: passive
      ? ['Le sujet <strong>subit</strong> l\'action et le verbe est conjugué avec <strong>être + participe passé</strong> : c\'est la <strong>voix passive</strong>.', `Voix active : « ${esc(v.actif)} »`]
      : ['Le sujet <strong>fait</strong> l\'action : c\'est la <strong>voix active</strong>.', `Voix passive : « ${esc(v.passif)} »`],
    erreurs: []
  };
}

// ---------- Types de phrases ----------

const TYPES_PHRASES = {
  declarative: { nom: 'Phrase déclarative', aide: 'elle donne une information et se termine par un point.' },
  interrogative: { nom: 'Phrase interrogative', aide: 'elle pose une question et se termine par un point d\'interrogation.' },
  injonctive: { nom: 'Phrase injonctive', aide: 'elle exprime un ordre, un conseil ou une défense ; le verbe est souvent à l\'impératif.' },
  exclamative: { nom: 'Phrase exclamative', aide: 'elle exprime un sentiment fort (surprise, joie, colère) et se termine par un point d\'exclamation.' }
};
const PHRASES_TYPES = [
  ['declarative', 'Le train part à huit heures.'], ['declarative', 'Ulysse retrouve enfin sa patrie.'], ['declarative', 'Il pleut depuis ce matin.'],
  ['interrogative', 'À quelle heure part le train ?'], ['interrogative', 'Pourquoi Antigone désobéit-elle à Créon ?'], ['interrogative', 'Veux-tu venir au cinéma samedi ?'],
  ['injonctive', 'Dépêche-toi de monter dans le train.'], ['injonctive', 'Ne touchez pas aux affiches.'], ['injonctive', 'Révisez vos leçons avant le contrôle.'],
  ['exclamative', 'Quel beau voyage nous avons fait !'], ['exclamative', 'Comme ce paysage est magnifique !'], ['exclamative', 'Quelle belle victoire !']
];

function exoTypePhrase(rng) {
  const [type, phrase] = rng.choix(PHRASES_TYPES);
  const t = TYPES_PHRASES[type];
  return {
    cle: `type-phrase:${phrase}`,
    enonce: `<p><strong>Quel est le type de cette phrase ?</strong></p><p class="passage">${esc(phrase)}</p>`,
    type: 'qcm',
    choix: rng.melanger(Object.values(TYPES_PHRASES).map(x => x.nom)),
    reponse: t.nom,
    etapes: [`${gras(t.nom)} : ${t.aide}`],
    erreurs: Object.entries(TYPES_PHRASES).filter(([c]) => c !== type).map(([, x]) => ({ test: r => r === x.nom, message: `${esc(x.nom)} : ${x.aide}` }))
  };
}

export const banque = {
  id: 'grammaire',
  titre: 'Natures et fonctions',
  discipline: 'francais',
  resume: 'Nom, verbe, pronom, adverbe… Sujet, COD, attribut, complément circonstanciel… et la manipulation qui le prouve.',
  essentiel: [
    'La <strong>nature</strong> (ou classe) d\'un mot ne change pas : c\'est ce qu\'il <strong>est</strong> (nom, verbe, adjectif, pronom…).',
    'La <strong>fonction</strong> dépend de la phrase : c\'est le <strong>rôle</strong> du mot ou du groupe (sujet, COD, complément circonstanciel…).',
    'Au brevet : « Identifiez la fonction… Justifiez votre réponse en indiquant la <strong>manipulation</strong> utilisée. »',
    'Les manipulations : <strong>encadrer</strong> (c\'est … qui), <strong>remplacer</strong> par un pronom (le, lui), <strong>déplacer</strong>, <strong>supprimer</strong>.'
  ],
  cartes: [
    { titre: 'Les fonctions autour du verbe', contenu: '<ul><li><strong>Sujet</strong> : « c\'est … qui » → il, elle.</li><li><strong>COD</strong> : verbe + qui ? quoi ? → le, la, les.</li><li><strong>COI</strong> : verbe + à qui ? de quoi ? → lui, leur, en, y.</li><li><strong>Attribut du sujet</strong> : après être, sembler, paraître, devenir, rester.</li><li><strong>Compléments circonstanciels</strong> : déplaçables et supprimables (lieu, temps, manière, cause, but).</li></ul>' },
    { titre: 'Les fonctions dans le groupe nominal', contenu: '<ul><li><strong>Épithète</strong> : un <em>immense</em> paquebot.</li><li><strong>Complément du nom</strong> : le port <em>du Havre</em>.</li><li><strong>Apposition</strong> : Ulysse, <em>le roi d\'Ithaque</em>, …</li><li><strong>Complément de l\'antécédent</strong> : la proposition relative (le livre <em>que je lis</em>).</li></ul>' },
    { titre: 'Les natures de mots', contenu: '<ul><li><strong>Mots variables</strong> : nom, déterminant, adjectif, pronom, verbe.</li><li><strong>Mots invariables</strong> : adverbe, préposition, conjonction.</li><li><strong>Conjonctions de coordination</strong> : mais, ou, et, donc, or, ni, car.</li><li><strong>Prépositions</strong> : à, de, dans, pour, avec, sur, chez…</li></ul>' },
    { titre: 'Voix active et voix passive', contenu: '<p class="passage">Le jury félicite la gagnante. → La gagnante est félicitée <u>par le jury</u>.</p><ul><li>Le <strong>COD</strong> devient <strong>sujet</strong>.</li><li>Le sujet devient <strong>complément d\'agent</strong> (par…).</li><li>Le verbe : <strong>être + participe passé</strong>, au même temps, accordé avec le nouveau sujet.</li></ul>' },
    { titre: 'Les types de phrases', contenu: '<ul><li><strong>Déclarative</strong> : elle informe (.).</li><li><strong>Interrogative</strong> : elle questionne (?).</li><li><strong>Injonctive</strong> : elle ordonne ou conseille (impératif).</li><li><strong>Exclamative</strong> : elle exprime un sentiment fort (!).</li></ul>' },
    { titre: 'Exemple du sujet de référence', contenu: '<p class="passage">« il avait reconnu <u>l\'intelligence</u> dans ce front large et ouvert, <u>le courage</u> dans cet œil fixe […], et <u>la franchise</u> dans ces lèvres […] »</p><p>Les trois groupes soulignés sont <strong>COD</strong> du verbe « avait reconnu » : on peut les remplacer par un pronom (« il l\'avait reconnue ») et ils répondent à « il avait reconnu quoi ? ».</p>' }
  ],
  vocabulaire: [
    { mot: 'Nature', definition: 'Classe grammaticale d\'un mot (nom, verbe, adjectif…), qui ne change pas d\'une phrase à l\'autre.' },
    { mot: 'Fonction', definition: 'Rôle d\'un mot ou d\'un groupe dans la phrase (sujet, complément…).' },
    { mot: 'Manipulation', definition: 'Opération sur la phrase (encadrer, remplacer, déplacer, supprimer) qui permet de prouver une fonction.' },
    { mot: 'Verbe d\'état', definition: 'Verbe qui relie le sujet à son attribut : être, sembler, paraître, devenir, rester, demeurer.' },
    { mot: 'Voix passive', definition: 'Le sujet subit l\'action : verbe à être + participe passé, avec un complément d\'agent possible.' },
    { mot: 'Complément d\'agent', definition: 'Dans une phrase passive, groupe introduit par « par » qui désigne celui qui fait l\'action.' },
    { mot: 'Épithète', definition: 'Adjectif placé directement à côté du nom qu\'il qualifie, sans verbe.' },
    { mot: 'Apposition', definition: 'Groupe séparé du nom par une virgule, qui apporte une précision.' },
    { mot: 'Adverbe', definition: 'Mot invariable qui précise le sens d\'un verbe, d\'un adjectif ou d\'un mot de même nature (vite, très, hier).' },
    { mot: 'Pronominalisation', definition: 'Remplacement d\'un groupe par un pronom (le, la, lui, en, y…).' }
  ],
  questions: [
    { q: 'Quelle fonction peut-on toujours déplacer et supprimer ?', bonne: 'Le complément circonstanciel', fausses: ['Le COD', 'Le sujet', 'L\'attribut du sujet'], niveau: 1 },
    { q: 'Quel verbe est un verbe d\'état ?', bonne: 'sembler', fausses: ['courir', 'regarder', 'donner'], niveau: 1 },
    { q: 'Par quel pronom remplace-t-on un COI introduit par « à » (une personne) ?', bonne: 'lui ou leur', fausses: ['le ou la', 'en', 'qui'], niveau: 2 },
    { q: 'Dans « Le gâteau a été mangé par Léo », que devient la phrase à la voix active ?', bonne: 'Léo a mangé le gâteau.', fausses: ['Le gâteau mange Léo.', 'Léo est mangé par le gâteau.', 'Le gâteau a mangé Léo.'], niveau: 3 },
    { q: 'Quelle liste ne contient que des conjonctions de coordination ?', bonne: 'mais, ou, et, donc, or, ni, car', fausses: ['que, quand, si, comme', 'à, de, dans, pour', 'très, trop, assez, peu'], niveau: 1 },
    { q: 'Quelle est la nature de « très » dans « très rapide » ?', bonne: 'Adverbe', fausses: ['Adjectif qualificatif', 'Déterminant', 'Préposition'], niveau: 1 },
    { q: 'Quel mot est invariable ?', bonne: 'souvent', fausses: ['petit', 'chante', 'la'], niveau: 1 },
    { q: 'Dans « Elle devient pilote », quelle est la fonction de « pilote » ?', bonne: 'Attribut du sujet', fausses: ['COD', 'COI', 'Complément circonstanciel de lieu'], niveau: 1 },
    { q: 'Comment reconnaît-on un COD ?', bonne: 'Il répond à « qui ? » ou « quoi ? » après le verbe, sans préposition', fausses: ['Il est toujours placé avant le verbe', 'Il est séparé du verbe par une virgule', 'On peut toujours le déplacer et le supprimer'], niveau: 1 },
    { q: 'Dans « Les enfants jouent dans le jardin », quelle est la fonction de « dans le jardin » ?', bonne: 'Complément circonstanciel de lieu', fausses: ['COD', 'COI', 'Attribut du sujet'], niveau: 1 },
    { q: 'Quelle fonction peut être remplacée par « lui » ou « leur » ?', bonne: 'Le COI introduit par « à »', fausses: ['Le COD', 'Le sujet', 'L\'attribut du sujet'], niveau: 2 },
    { q: 'Dans « le chat de ma voisine », quelle est la fonction de « de ma voisine » ?', bonne: 'Complément du nom', fausses: ['COI', 'Complément circonstanciel de lieu', 'Épithète'], niveau: 2 },
    { q: 'Comment reconnaît-on la voix passive ?', bonne: 'Le verbe est à être + participe passé et le sujet subit l\'action', fausses: ['Le verbe est toujours à l\'infinitif', 'La phrase contient toujours « par »', 'Le sujet fait l\'action'], niveau: 2 },
    { q: 'Dans « Je la vois », quelle est la nature de « la » ?', bonne: 'Pronom', fausses: ['Déterminant', 'Adverbe', 'Nom'], niveau: 2 },
    { q: 'Quelle est la différence entre une apposition et une épithète ?', bonne: 'L\'apposition est séparée du nom par une virgule', fausses: ['L\'épithète est toujours séparée par une virgule', 'L\'apposition est toujours un verbe', 'Il n\'y a aucune différence'], niveau: 3 },
    { q: 'Dans « Ce roman a été écrit par une jeune autrice », quelle est la fonction de « par une jeune autrice » ?', bonne: 'Complément d\'agent', fausses: ['COD', 'Complément circonstanciel de cause', 'Sujet'], niveau: 3 },
    { q: 'Dans « le livre que je lis », quelle est la nature de « que » ?', bonne: 'Pronom relatif', fausses: ['Conjonction de subordination', 'Adverbe', 'Préposition'], niveau: 3 },
    { q: 'Dans « Dans le jardin jouent les enfants », quel est le sujet du verbe ?', bonne: 'les enfants', fausses: ['le jardin', 'Dans le jardin', 'jouent'], niveau: 3 },
    { q: 'Quelle est la différence entre une épithète et un attribut ?', bonne: 'L\'attribut est relié au sujet par un verbe d\'état', fausses: ['L\'épithète est toujours un nom', 'L\'attribut est toujours avant le nom', 'Il n\'y a aucune différence'], niveau: 2 }
  ],
  vraiFaux: [
    { texte: 'Un complément circonstanciel peut presque toujours être supprimé ou déplacé.', vrai: true, explication: 'C\'est ce qui le distingue d\'un complément d\'objet, qui est lié au verbe.' },
    { texte: 'Le sujet se trouve toujours avant le verbe.', vrai: false, explication: 'Il peut être inversé : « Dans le jardin jouent les enfants » (sujet : les enfants).' },
    { texte: 'L\'attribut du sujet est relié au sujet par un verbe d\'état.', vrai: true, explication: 'Être, sembler, paraître, devenir, rester, demeurer.' },
    { texte: '« Très » est un adjectif.', vrai: false, explication: 'C\'est un adverbe : il est invariable et modifie un adjectif ou un adverbe.' },
    { texte: 'Une épithète est séparée du nom par une virgule.', vrai: false, explication: 'C\'est l\'apposition qui est séparée par une virgule. L\'épithète est collée au nom.' },
    { texte: 'Un adverbe est invariable.', vrai: true, explication: 'Il ne s\'accorde jamais.' },
    { texte: 'Dans « Il lui parle », « lui » est un COD.', vrai: false, explication: 'On parle « à quelqu\'un » : « lui » est un COI.' },
    { texte: 'À la voix passive, le COD de la phrase active devient le sujet.', vrai: true, explication: '« Le jury félicite la gagnante » → « La gagnante est félicitée par le jury ».' },
    { texte: '« Car » est une conjonction de coordination.', vrai: true, explication: 'Mais, ou, et, donc, or, ni, car.' },
    { texte: 'Un verbe ne peut avoir qu\'un seul complément circonstanciel.', vrai: false, explication: 'On peut en avoir plusieurs : « Hier, elle est partie à Paris en train ».' }
  ],
  classements: [
    { question: 'Ce mot est-il variable ou invariable ?', groupes: [
      { nom: 'Variable', items: ['petit', 'chante', 'la', 'nous', 'cheval'], explication: 'Il change selon le genre, le nombre, la personne ou le temps.' },
      { nom: 'Invariable', items: ['souvent', 'dans', 'mais', 'très', 'car', 'enfin'], explication: 'Il ne change jamais de forme (adverbe, préposition ou conjonction).' }
    ] },
    { question: 'Quelle est la nature de ce mot invariable ?', groupes: [
      { nom: 'Préposition', items: ['à', 'de', 'dans', 'pour', 'avec', 'sur'], explication: 'Elle introduit un complément.' },
      { nom: 'Conjonction de coordination', items: ['mais', 'ou', 'et', 'donc', 'or', 'ni', 'car'], explication: 'Elle relie deux mots ou deux propositions de même fonction.' },
      { nom: 'Adverbe', items: ['très', 'souvent', 'vite', 'hier', 'ici', 'trop'], explication: 'Il précise un verbe, un adjectif ou un autre adverbe.' }
    ] }
  ],
  calculs: {
    voix: (rng, ctx, niveau) => exoVoix(rng, ctx, niveau),
    type: rng => exoTypePhrase(rng),
    fonction: (rng, ctx, niveau) => exoFonction(rng, ctx, niveau),
    nature: (rng, ctx, niveau) => exoNature(rng, ctx, niveau)
  },
  modeles: {
    1: [['calc:nature', 3], ['calc:fonction', 3], ['calc:type', 1], ['qcm', 3], ['vf', 2], ['classement', 2]],
    2: [['calc:nature', 3], ['calc:fonction', 4], ['calc:voix', 2], ['calc:type', 1], ['qcm', 2], ['vf', 1], ['classement', 1]],
    3: [['calc:nature', 2], ['calc:fonction', 5], ['calc:voix', 2], ['qcm', 2], ['vf', 1]]
  }
};

export default fabriquer(banque);

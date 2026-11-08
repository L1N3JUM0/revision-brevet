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
  { texte: '[S:Le record [CDN:du monde]] a été battu [CAG:par une jeune athlète].', themes: ['records', 'sport'] }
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
  { texte: 'Cette/D robe/N rouge/ADJ coûte/V trop/ADV cher/ADV.', themes: ['mode', 'commerce'], niveau: 3 }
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
    { titre: 'Exemple du sujet de référence', contenu: '<p class="passage">« il avait reconnu <u>l\'intelligence</u> dans ce front large et ouvert, <u>le courage</u> dans cet œil fixe […], et <u>la franchise</u> dans ces lèvres […] »</p><p>Les trois groupes soulignés sont <strong>COD</strong> du verbe « avait reconnu » : on peut les remplacer par un pronom (« il l\'avait reconnue ») et ils répondent à « il avait reconnu quoi ? ».</p>' }
  ],
  vocabulaire: [
    { mot: 'Nature', definition: 'Classe grammaticale d\'un mot (nom, verbe, adjectif…), qui ne change pas d\'une phrase à l\'autre.' },
    { mot: 'Fonction', definition: 'Rôle d\'un mot ou d\'un groupe dans la phrase (sujet, complément…).' },
    { mot: 'Manipulation', definition: 'Opération sur la phrase (encadrer, remplacer, déplacer, supprimer) qui permet de prouver une fonction.' },
    { mot: 'Verbe d\'état', definition: 'Verbe qui relie le sujet à son attribut : être, sembler, paraître, devenir, rester, demeurer.' },
    { mot: 'Pronominalisation', definition: 'Remplacement d\'un groupe par un pronom (le, la, lui, en, y…).' }
  ],
  questions: [
    { q: 'Quelle fonction peut-on toujours déplacer et supprimer ?', bonne: 'Le complément circonstanciel', fausses: ['Le COD', 'Le sujet', 'L\'attribut du sujet'], niveau: 1 },
    { q: 'Quel verbe est un verbe d\'état ?', bonne: 'sembler', fausses: ['courir', 'regarder', 'donner'], niveau: 1 },
    { q: 'Par quel pronom remplace-t-on un COI introduit par « à » (une personne) ?', bonne: 'lui ou leur', fausses: ['le ou la', 'en', 'qui'], niveau: 2 },
    { q: 'Dans « Le gâteau a été mangé par Léo », que devient la phrase à la voix active ?', bonne: 'Léo a mangé le gâteau.', fausses: ['Le gâteau mange Léo.', 'Léo est mangé par le gâteau.', 'Le gâteau a mangé Léo.'], niveau: 3 },
    { q: 'Quelle est la différence entre une épithète et un attribut ?', bonne: 'L\'attribut est relié au sujet par un verbe d\'état', fausses: ['L\'épithète est toujours un nom', 'L\'attribut est toujours avant le nom', 'Il n\'y a aucune différence'], niveau: 2 }
  ],
  calculs: {
    fonction: (rng, ctx, niveau) => exoFonction(rng, ctx, niveau),
    nature: (rng, ctx, niveau) => exoNature(rng, ctx, niveau)
  },
  modeles: {
    1: [['calc:nature', 4], ['calc:fonction', 4], ['qcm', 2]],
    2: [['calc:nature', 3], ['calc:fonction', 5], ['qcm', 2]],
    3: [['calc:nature', 3], ['calc:fonction', 6], ['qcm', 1]]
  }
};

export default fabriquer(banque);

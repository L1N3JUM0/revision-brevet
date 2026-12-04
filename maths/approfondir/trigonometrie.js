// Fiche « Explique-moi plus » de la trigonométrie : une section par carte du cours flash
// (même ordre que gen.cours). Voir assets/js/ui/approfondir.js pour le format.
import { figureTrigo, creerTriangle } from '../generators/trigonometrie.js';

// ---------- Animation : adjacent et opposé changent selon l'angle choisi ----------
const N_B = creerTriangle('A', 'B', 'C');   // angle en B : adjacent AB, opposé AC
const N_C = creerTriangle('A', 'C', 'B');   // angle en C : adjacent AC, opposé AB

const ANIMATION = [
  { texte: 'Un triangle rectangle en A. L\'<strong>hypoténuse</strong> est en face de l\'angle droit : c\'est [BC]. Elle ne change jamais.',
    figure: figureTrigo(N_B, { adj: 4, opp: 3, cotes: { BC: 'hypoténuse' }, accent: 'BC' }) },
  { texte: 'On choisit l\'angle en B. Le côté qui le <strong>touche</strong> est l\'<strong>adjacent</strong> : [AB]. Celui qui est <strong>en face</strong> est l\'<strong>opposé</strong> : [AC].',
    figure: figureTrigo(N_B, { adj: 4, opp: 3, angle: 'α', cotes: { AB: 'adjacent', AC: 'opposé', BC: 'hypoténuse' }, accent: 'BC' }) },
  { texte: 'On redessine le même triangle et on choisit l\'angle en C. Les rôles s\'échangent : [AC] touche l\'angle (adjacent), [AB] est en face (opposé).',
    figure: figureTrigo(N_C, { adj: 3, opp: 4, angle: 'α', cotes: { AC: 'adjacent', AB: 'opposé', BC: 'hypoténuse' }, accent: 'BC' }) }
];

export default {
  sections: [
    {
      titre: 'Les trois côtés',
      idee: 'L\'hypoténuse est en face de l\'angle droit ; l\'adjacent touche l\'angle étudié ; l\'opposé est en face de lui.',
      pourquoi: `<p>Un triangle rectangle a <strong>deux</strong> angles aigus. Chacun a son propre « point de vue » sur les côtés : ce qui touche l'un est en face de l'autre.</p>
        <p>C'est pour cela qu'on dit toujours « adjacent <em>à l'angle…</em> » : sans l'angle, ces mots ne veulent rien dire. Regarde :</p>`,
      animation: ANIMATION,
      pieges: [
        { faux: 'L\'adjacent est le côté du bas.', juste: 'L\'adjacent est le côté qui <strong>touche l\'angle</strong> étudié. Sa position sur la feuille ne compte pas.' },
        { faux: 'L\'hypoténuse est le côté qui touche l\'angle.', juste: 'Les <strong>deux</strong> côtés de l\'angle touchent l\'angle, mais l\'hypoténuse est celui qui n\'est pas dans l\'angle droit : c\'est le plus long.' }
      ],
      exemple: { niveau: 1, filtre: cle => /^nom:/.test(cle) },
      verif: { niveaux: [1, 1], filtre: cle => /^nom:|^choix:/.test(cle) },
      recherche: 'trigonométrie côté adjacent opposé hypoténuse'
    },
    {
      titre: 'Cosinus, sinus, tangente',
      idee: 'Le cosinus, le sinus et la tangente sont des quotients de deux côtés du triangle rectangle : CAH – SOH – TOA.',
      pourquoi: `<p>Dans un triangle rectangle, le <strong>rapport</strong> de deux côtés (l'un divisé par l'autre) ne dépend que de l'angle, pas de la taille du triangle. Un triangle deux fois plus grand a des côtés deux fois plus grands, mais les quotients restent les mêmes.</p>
        <p>On a donné un nom à ces quotients : cosinus, sinus et tangente. La calculatrice les connaît pour tous les angles.</p>`,
      pieges: [
        { faux: 'cos α = hypoténuse ÷ adjacent.', juste: 'On met toujours le <strong>plus petit côté en haut</strong> : cos α = adjacent ÷ hypoténuse (donc un nombre entre 0 et 1).' },
        { faux: 'tan α = opposé ÷ hypoténuse.', juste: 'La tangente n\'utilise <strong>pas</strong> l\'hypoténuse : tan α = opposé ÷ adjacent.' }
      ],
      exemple: { niveau: 1, filtre: cle => /^rapport:/.test(cle) },
      verif: { niveaux: [1, 1], filtre: cle => /^rapport:|^choix:/.test(cle) },
      recherche: 'cosinus sinus tangente triangle rectangle'
    },
    {
      titre: 'Calculer une longueur',
      idee: 'On repère le rapport qui relie le côté connu et le côté cherché, on écrit l\'égalité, puis on isole l\'inconnue.',
      pourquoi: `<p>Si cos(35°) = AB ÷ 12, alors AB est un nombre qu'on divise par 12 pour obtenir cos(35°). Pour retrouver AB, on fait l'opération inverse : <strong>AB = 12 × cos(35°)</strong>.</p>
        <p>Quand l'inconnue est <strong>en bas</strong> de la fraction (cos(40°) = 8 ÷ BC), on a BC = 8 ÷ cos(40°) : on <strong>divise</strong>.</p>`,
      pieges: [
        { faux: 'BC = 8 × cos(40°) = 6,1 cm (alors que BC est l\'hypoténuse).', juste: 'L\'hypoténuse est le plus grand côté : si on trouve plus petit que l\'autre côté, c\'est qu\'on a multiplié au lieu de <strong>diviser</strong>.' },
        { faux: 'J\'arrondis avant d\'avoir fini le calcul.', juste: 'On calcule en entier à la calculatrice, et on arrondit <strong>seulement à la fin</strong>.' }
      ],
      exemple: { niveau: 2, filtre: cle => /^long:/.test(cle) },
      verif: { niveaux: [2, 2], filtre: cle => /^long:/.test(cle) },
      recherche: 'trigonométrie calculer une longueur 3e'
    },
    {
      titre: 'Calculer un angle',
      idee: 'On calcule le quotient des deux côtés connus, puis on utilise cos⁻¹, sin⁻¹ ou tan⁻¹ pour retrouver l\'angle.',
      pourquoi: `<p>cos(39°) ≈ 0,78 : le cosinus <strong>transforme un angle en nombre</strong>. Pour faire le chemin inverse, on utilise la touche « cos⁻¹ » : elle transforme le nombre 0,78 en angle (39°).</p>
        <p>C'est comme la racine carrée pour le carré : une opération qui défait l'autre.</p>`,
      pieges: [
        { faux: 'cos(ABC) = 7/9 = 0,78 donc ABC = 0,78°.', juste: '0,78 est la valeur du <strong>cosinus</strong>. L\'angle s\'obtient avec cos⁻¹(0,78) ≈ 39°.' },
        { faux: 'J\'ai trouvé 51° mais l\'angle demandé est en B.', juste: 'Vérifie le <strong>sommet</strong> de l\'angle : les deux angles aigus font 90° ensemble. 90° − 39° = 51°.' }
      ],
      exemple: { niveau: 2, filtre: cle => /^angle:/.test(cle) },
      verif: { niveaux: [2, 3], filtre: cle => /^angle:/.test(cle) },
      recherche: 'trigonométrie calculer un angle arccos'
    },
    {
      titre: 'La calculatrice en degrés',
      idee: 'Les angles du collège sont en degrés : vérifie le mode DEG, et arrondis les longueurs au dixième et les angles au degré.',
      pourquoi: `<p>Une calculatrice peut mesurer les angles de plusieurs façons. En 3ᵉ, on utilise les <strong>degrés</strong> (un tour complet = 360°).</p>
        <p>Si ta calculatrice est en mode « radians », cos(60) ne donne pas 0,5. C'est le test à faire <strong>avant chaque contrôle</strong>.</p>`,
      pieges: [
        { faux: 'cos(60) = −0,95.', juste: 'La calculatrice est en radians. Passe-la en <strong>DEG</strong> : cos(60°) = 0,5.' },
        { faux: 'J\'écris AB = 9,82983…', juste: 'On donne l\'arrondi demandé avec le signe ≈ : <strong>AB ≈ 9,8 cm</strong>.' }
      ],
      exemple: { niveau: 2, filtre: cle => /^long:/.test(cle) },
      verif: { niveaux: [2, 2], filtre: cle => /^long:/.test(cle) },
      recherche: 'calculatrice mode degrés cosinus'
    }
  ]
};

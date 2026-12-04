// Générateur : trigonométrie dans le triangle rectangle (cosinus, sinus, tangente).
// Niveau 1 : les côtés (adjacent, opposé, hypoténuse), le bon rapport, sa valeur en fraction.
// Niveau 2 : calculer une longueur, ou un angle, arrondi au dixième / au degré.
// Niveau 3 : problèmes en contexte type brevet.
// Les angles sont en degrés (mode DEG de la calculatrice).
import { choisirSelonTheme } from '../../assets/js/core/contexts.js';
import { fmt, fracHtml } from '../../assets/js/core/answer.js';
import { svg, polygone, segment, texte, point, angleDroit, longueur, ajuster } from '../../assets/js/core/svg.js';

// ---------- Outils numériques ----------

const RAD = Math.PI / 180;
const d1 = x => Math.round(x * 10) / 10;               // arrondi au dixième
const tronque3 = x => Math.floor(x * 1000 + 1e-9) / 1000;
const pas = (rng, [min, max, p]) => d1(min + p * rng.int(0, Math.round((max - min) / p)));
const seg = (x, y) => [x, y].sort().join('');
const gras = s => `<strong>${s}</strong>`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));

// Les trois rapports : cos = adjacent / hypoténuse, sin = opposé / hypoténuse, tan = opposé / adjacent
const RAPPORTS = {
  cos: { nom: 'cosinus', haut: 'adj', bas: 'hyp' },
  sin: { nom: 'sinus', haut: 'opp', bas: 'hyp' },
  tan: { nom: 'tangente', haut: 'opp', bas: 'adj' }
};
const COTES = { adj: 'côté adjacent', opp: 'côté opposé', hyp: 'hypoténuse' };
const le = k => (k === 'tan' ? 'la' : 'le');             // « le cosinus », « la tangente »
const leCote = k => (k === 'hyp' ? 'l\'hypoténuse' : `le ${COTES[k]}`);
const FONCTION = { cos: Math.cos, sin: Math.sin, tan: Math.tan };
const trig = (cle, angle) => FONCTION[cle](angle * RAD);
const arc = (cle, valeur) => ({ cos: Math.acos, sin: Math.asin, tan: Math.atan }[cle](valeur)) / RAD;

// Rapport qui relie deux côtés : renvoie [clé, définition]
function rapportEntre(a, b) {
  return Object.entries(RAPPORTS).find(([, r]) => (r.haut === a && r.bas === b) || (r.haut === b && r.bas === a));
}

// Triangle ABC rectangle : l'angle étudié est en v, le sommet de l'angle droit est « droit »
//   adjacent = [droit v], opposé = [droit w], hypoténuse = [v w]
const NOMS = [
  ['A', 'B', 'C'], ['E', 'F', 'G'], ['R', 'S', 'T'], ['K', 'L', 'M'],
  ['I', 'J', 'K'], ['M', 'N', 'P'], ['D', 'E', 'F'], ['U', 'V', 'W']
];

export function creerTriangle(droit, v, w) {
  return {
    droit, v, w,
    nom: [droit, v, w].sort().join(''),
    adj: seg(droit, v), opp: seg(droit, w), hyp: seg(v, w),
    angle: `${droit}${v}̂${w}`                    // « ABĈ » : angle de sommet v
  };
}

function choisirNoms(rng) {
  const noms = rng.choix(NOMS);
  const droit = rng.choix(noms);
  const [v, w] = rng.melanger(noms.filter(x => x !== droit));
  return creerTriangle(droit, v, w);
}

// Longueurs des trois côtés à partir de l'angle et d'un côté connu
function troisCotes(angle, connu, valeur) {
  const k = valeur / { hyp: 1, adj: Math.cos(angle * RAD), opp: Math.sin(angle * RAD) }[connu];
  return { hyp: k, adj: k * Math.cos(angle * RAD), opp: k * Math.sin(angle * RAD) };
}

// ---------- Figure ----------

/**
 * Triangle rectangle avec l'angle étudié marqué par un arc.
 * N : triangle (creerTriangle) ; adj et opp : longueurs (pour les proportions de la figure)
 * cotes : { AB: '6 cm' } ; angle : '35°', '?' ou 'α' ; accent : segment mis en valeur
 */
export function figureTrigo(N, { adj, opp, miroir = false, cotes = {}, angle = null, accent = null, largeur = 340, hauteur = 240 }) {
  const pts = { [N.droit]: { x: 0, y: 0 }, [N.v]: { x: miroir ? -adj : adj, y: 0 }, [N.w]: { x: 0, y: opp } };
  const noms = [N.droit, N.v, N.w];
  const P = ajuster(noms.map(n => pts[n]), largeur, hauteur, 62);
  const M = Object.fromEntries(noms.map((n, i) => [n, P[i]]));
  const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
  let c = polygone(P);
  if (accent) c += segment(M[accent[0]], M[accent[1]], { classe: 'trait trait-accent' });
  c += angleDroit(M[N.w], M[N.droit], M[N.v], 12);

  if (angle !== null) {
    // Arc de cercle au sommet v, entre [v droit] et [v w]
    const V = M[N.v];
    const unit = Q => { const d = Math.hypot(Q.x - V.x, Q.y - V.y) || 1; return { x: (Q.x - V.x) / d, y: (Q.y - V.y) / d }; };
    const u = unit(M[N.droit]), w = unit(M[N.w]);
    const r = 26;
    const sens = u.x * w.y - u.y * w.x > 0 ? 1 : 0;
    const a = { x: V.x + u.x * r, y: V.y + u.y * r }, b = { x: V.x + w.x * r, y: V.y + w.y * r };
    c += `<path class="codage" d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}A${r} ${r} 0 0 ${sens} ${b.x.toFixed(1)} ${b.y.toFixed(1)}"/>`;
    // Angle étroit : l'étiquette passe sous la base, sinon elle reste dans l'angle
    const geo = Math.atan2(opp, adj) / RAD;
    let L;
    if (geo < 38) L = { x: V.x + u.x * (r + 12), y: V.y + 18 };
    else {
      const bis = { x: u.x + w.x, y: u.y + w.y }, n = Math.hypot(bis.x, bis.y) || 1;
      L = { x: V.x + (bis.x / n) * (r + 16), y: V.y + (bis.y / n) * (r + 16) };
    }
    c += texte(L.x, L.y, angle, { classe: 'longueur' });
  }
  for (const [s, txt] of Object.entries(cotes)) c += longueur(M[s[0]], M[s[1]], txt, G, 16);
  for (const n of noms) c += point(M[n], n, { dx: M[n].x - G.x, dy: M[n].y - G.y, croix: false });
  return svg(largeur, hauteur, c, { titre: `Triangle ${N.nom} rectangle en ${N.droit}` });
}

// Erreurs probables sur une réponse numérique
function creerErreurs(reponse, tolerance) {
  const liste = [];
  return {
    ajouter(valeur, message) {
      if (!Number.isFinite(valeur) || Math.abs(valeur - reponse) <= tolerance + 0.05) return;
      if (liste.some(e => Math.abs(e.valeur - valeur) < 1e-9)) return;
      liste.push({ valeur, test: v => typeof v === 'number' && Math.abs(v - valeur) <= tolerance + 1e-9, message });
    },
    liste: () => liste.map(({ test, message }) => ({ test, message }))
  };
}

const lignesRoles = N => `Par rapport à l'angle ${N.angle} : [${N.hyp}] est l'<strong>hypoténuse</strong>, [${N.adj}] le côté <strong>adjacent</strong> (il touche l'angle), [${N.opp}] le côté <strong>opposé</strong> (il est en face).`;
const formuleRapport = cle => `${cle} = ${RAPPORTS[cle].haut === 'adj' ? 'adjacent' : 'opposé'} ÷ ${RAPPORTS[cle].bas === 'hyp' ? 'hypoténuse' : 'adjacent'}`;

// ---------- Calcul d'une longueur ----------

// On connaît l'angle (en degrés) et le côté « connu » ; on cherche le côté « cherche »
function calculLongueur({ N, angle, connu, cherche, valeur, unite }) {
  const [cle, r] = rapportEntre(connu, cherche);
  const rapport = trig(cle, angle);
  const multiplie = r.haut === cherche;                       // inconnue au numérateur : on multiplie
  const exact = multiplie ? valeur * rapport : valeur / rapport;
  const rep = d1(exact);
  const u = unite ? ` ${unite}` : '';
  const S = { adj: N.adj, opp: N.opp, hyp: N.hyp };
  const nomCherche = S[cherche], nomConnu = S[connu];
  const op = multiplie ? '×' : '÷';
  const expression = `${fmt(valeur)}${op}${cle}(${angle})`;
  const valeurOuNom = c => (c === connu ? fmt(valeur) : S[c]);

  const parfait = Math.abs(rep - exact) < 1e-9;
  const resultat = parfait
    ? `${nomCherche} = ${fmt(valeur)} ${op} ${cle}(${angle}°) = ${gras(fmt(rep) + u)}`
    : `${nomCherche} = ${fmt(valeur)} ${op} ${cle}(${angle}°) ≈ ${fmt(tronque3(exact))}…, donc ${nomCherche} ≈ ${gras(fmt(rep) + u)} (arrondi au dixième)`;
  const resolution = multiplie
    ? `${nomCherche} = ${fmt(valeur)} × ${cle}(${angle}°)`
    : `${nomCherche} = ${fmt(valeur)} ÷ ${cle}(${angle}°)`;

  const etapes = [
    lignesRoles(N),
    `On connaît [${nomConnu}] (${COTES[connu]}) et on cherche [${nomCherche}] (${COTES[cherche]}) : c'est ${le(cle)} <strong>${r.nom}</strong> (${formuleRapport(cle)}).`,
    `${cle}(${angle}°) = ${fracHtml(valeurOuNom(r.haut), valeurOuNom(r.bas))}`,
    multiplie
      ? `L'inconnue est au numérateur : on <strong>multiplie</strong>. ${resolution}`
      : `L'inconnue est au dénominateur : on <strong>divise</strong>. ${resolution}`,
    resultat,
    `💡 À la calculatrice (mode degrés) : ${expression}`
  ];
  const redaction = [
    `Dans le triangle ${N.nom} rectangle en ${N.droit} :`,
    `${cle}(${N.angle}) = ${fracHtml(S[r.haut], S[r.bas])}`,
    `${cle}(${angle}°) = ${fracHtml(valeurOuNom(r.haut), valeurOuNom(r.bas))}`,
    resolution,
    parfait ? `${nomCherche} = ${fmt(rep)}${u}` : `${nomCherche} ≈ ${fmt(rep)}${u}`
  ].join('<br>');

  const err = creerErreurs(rep, 0.05);
  // Calculatrice en radians
  const radians = (multiplie ? valeur * FONCTION[cle](angle) : valeur / FONCTION[cle](angle));
  err.ajouter(d1(radians), 'Ta calculatrice est sans doute en <strong>radians</strong> : passe-la en <strong>degrés</strong> (DEG). La calculatrice du site est déjà en degrés.');
  // Mauvais rapport
  for (const k of Object.keys(RAPPORTS)) {
    if (k === cle) continue;
    const faux = multiplie ? valeur * trig(k, angle) : valeur / trig(k, angle);
    err.ajouter(d1(faux), `Ici, on connaît ${leCote(connu)} et on cherche ${leCote(cherche)} : il faut ${le(cle)} <strong>${r.nom}</strong>, pas ${le(k)} ${RAPPORTS[k].nom}.`);
  }
  // Multiplication au lieu de division (ou l'inverse)
  const inverse = multiplie ? valeur / rapport : valeur * rapport;
  err.ajouter(d1(inverse), multiplie
    ? 'L\'inconnue est au <strong>numérateur</strong> de la fraction : on <strong>multiplie</strong> la longueur connue par le rapport, on ne divise pas.'
    : 'L\'inconnue est au <strong>dénominateur</strong> de la fraction : on <strong>divise</strong> la longueur connue par le rapport, on ne multiplie pas.');
  // Troncature
  const t = Math.floor(exact * 10 + 1e-9) / 10;
  if (Math.abs(t - rep) > 1e-9) err.ajouter(t, `Attention à l'arrondi : ${fmt(tronque3(exact))}… s'arrondit à <strong>${fmt(rep)}</strong>.`);

  return {
    reponse: rep, tolerance: 0.05, etapes, redaction, erreurs: err.liste(), expression, unite,
    donnees: { type: 'longueur', angle, connu, cherche, valeur }
  };
}

// ---------- Calcul d'un angle ----------

// On connaît deux côtés (a et b : { cote, valeur }) ; on cherche l'angle, arrondi au degré
function calculAngle({ N, a, b }) {
  const [cle, r] = rapportEntre(a.cote, b.cote);
  const haut = a.cote === r.haut ? a : b, bas = a.cote === r.haut ? b : a;
  const quotient = haut.valeur / bas.valeur;
  const exact = arc(cle, quotient);
  const rep = Math.round(exact);
  const S = { adj: N.adj, opp: N.opp, hyp: N.hyp };
  const expression = `${cle}⁻¹(${fmt(haut.valeur)}÷${fmt(bas.valeur)})`;

  const etapes = [
    lignesRoles(N),
    `On connaît [${S[a.cote]}] (${COTES[a.cote]}) et [${S[b.cote]}] (${COTES[b.cote]}) : c'est ${le(cle)} <strong>${r.nom}</strong> (${formuleRapport(cle)}).`,
    `${cle}(${N.angle}) = ${fracHtml(fmt(haut.valeur), fmt(bas.valeur))}`,
    `${N.angle} = ${cle}⁻¹(${fracHtml(fmt(haut.valeur), fmt(bas.valeur))}) ≈ ${fmt(tronque3(exact))}…°, donc ${N.angle} ≈ ${gras(fmt(rep) + '°')} (arrondi au degré)`,
    `💡 À la calculatrice (mode degrés) : touche <strong>2nde</strong> puis <strong>${cle}</strong> pour obtenir ${cle}⁻¹, puis ${fmt(haut.valeur)}÷${fmt(bas.valeur)} : ${expression}`
  ];
  const redaction = [
    `Dans le triangle ${N.nom} rectangle en ${N.droit} :`,
    `${cle}(${N.angle}) = ${fracHtml(S[r.haut], S[r.bas])}`,
    `${cle}(${N.angle}) = ${fracHtml(fmt(haut.valeur), fmt(bas.valeur))}`,
    `${N.angle} = ${cle}⁻¹(${fracHtml(fmt(haut.valeur), fmt(bas.valeur))})`,
    `${N.angle} ≈ ${fmt(rep)}°`
  ].join('<br>');

  const err = creerErreurs(rep, 0.5);
  err.ajouter(90 - rep, `Tu as trouvé l'<strong>autre</strong> angle aigu (90° − ${fmt(rep)}° = ${fmt(90 - rep)}°). L'angle demandé est celui du sommet ${N.v}.`);
  err.ajouter(d1(quotient), `${fmt(d1(quotient))} est la valeur ${cle === 'tan' ? 'de la' : 'du'} ${r.nom}, pas l'angle ! Il faut appliquer ${cle}⁻¹ (touche <strong>2nde</strong>) pour retrouver l'angle.`);
  const t = Math.floor(exact);
  if (t !== rep) err.ajouter(t, `Attention à l'arrondi : ${fmt(tronque3(exact))}° s'arrondit à <strong>${fmt(rep)}°</strong>.`);

  return {
    reponse: rep, tolerance: 0.5, etapes, redaction, erreurs: err.liste(), expression, unite: '°',
    donnees: { type: 'angle', a: { cote: a.cote, valeur: a.valeur }, b: { cote: b.cote, valeur: b.valeur } }
  };
}

// ---------- Niveau 2 : exercices « purs » ----------

const UNITES = ['cm', 'cm', 'cm', 'm', 'mm'];
const PAIRES = [['hyp', 'adj'], ['hyp', 'opp'], ['adj', 'hyp'], ['adj', 'opp'], ['opp', 'hyp'], ['opp', 'adj']];

function exoLongueur(rng, niveau) {
  const N = choisirNoms(rng);
  const unite = rng.choix(UNITES);
  for (let essai = 0; essai < 50; essai++) {
    const [connu, cherche] = rng.choix(PAIRES);
    const angle = rng.int(15, 75);
    const valeur = rng.bool(0.6) ? rng.int(4, 25) : pas(rng, [3, 25, 0.5]);
    const c = troisCotes(angle, connu, valeur);
    if (c[cherche] < 1.5 || c[cherche] > 60 || c.adj < 1.5 || c.opp < 1.5) continue;
    const calc = calculLongueur({ N, angle, connu, cherche, valeur, unite });
    const nom = { adj: N.adj, opp: N.opp, hyp: N.hyp };
    const u = ` ${unite}`;
    const enonce = `<p>Le triangle ${N.nom} est rectangle en ${N.droit}.</p>
      <p>${N.angle} = ${angle}° et ${nom[connu]} = ${fmt(valeur)}${u}.</p>
      <p><strong>Calcule la longueur ${nom[cherche]}.</strong></p>
      <p class="doux petit">Arrondis au dixième (un chiffre après la virgule).</p>`;
    const figure = figureTrigo(N, {
      adj: c.adj, opp: c.opp, miroir: rng.bool(), angle: `${angle}°`,
      cotes: { [nom[connu]]: fmt(valeur) + u, [nom[cherche]]: '?' }, accent: N.hyp
    });
    return { cle: `long:${angle}:${connu}:${cherche}:${valeur}:${unite}`, enonce, figure, type: 'nombre', ...calc };
  }
  throw new Error('trigonométrie : aucune longueur valide');
}

function exoAngle(rng) {
  const N = choisirNoms(rng);
  const unite = rng.choix(UNITES);
  for (let essai = 0; essai < 80; essai++) {
    const [x, y] = rng.choix([['adj', 'hyp'], ['opp', 'hyp'], ['adj', 'opp']]);
    let vx, vy;
    if (y === 'hyp') {
      vy = rng.int(5, 25);
      vx = rng.int(2, vy - 1);
    } else {
      vx = rng.int(2, 20);
      vy = rng.int(2, 20);
    }
    const [r] = rapportEntre(x, y);
    const quotient = vx / vy;
    if (r !== 'tan' && quotient >= 1) continue;
    const exact = arc(r, quotient);
    // Angle « présentable » : ni trop plat, ni trop pointu, et pas sur une frontière d'arrondi
    if (exact < 10 || exact > 80 || Math.abs((exact % 1) - 0.5) < 0.04) continue;
    const a = { cote: x, valeur: vx }, b = { cote: y, valeur: vy };
    const calc = calculAngle({ N, a, b });
    const nom = { adj: N.adj, opp: N.opp, hyp: N.hyp };
    // Proportions de la figure : on reconstruit les trois côtés à partir du rapport
    const base = troisCotes(exact, x, vx);
    const u = ` ${unite}`;
    const enonce = `<p>Le triangle ${N.nom} est rectangle en ${N.droit}.</p>
      <p>${nom[x]} = ${fmt(vx)}${u} et ${nom[y]} = ${fmt(vy)}${u}.</p>
      <p><strong>Calcule la mesure de l'angle ${N.angle}.</strong></p>
      <p class="doux petit">Arrondis au degré.</p>`;
    const figure = figureTrigo(N, {
      adj: base.adj, opp: base.opp, miroir: rng.bool(), angle: '?',
      cotes: { [nom[x]]: fmt(vx) + u, [nom[y]]: fmt(vy) + u }, accent: N.hyp
    });
    return { cle: `angle:${x}:${vx}:${y}:${vy}:${unite}`, enonce, figure, type: 'nombre', ...calc };
  }
  throw new Error('trigonométrie : aucun angle valide');
}

// ---------- Niveau 1 : côtés, rapports ----------

function exoNomCote(rng) {
  const N = choisirNoms(rng);
  const [a, b] = rng.bool() ? [3, 4] : [4, 3];
  const demande = rng.choix(['adj', 'opp', 'hyp']);
  const nom = { adj: N.adj, opp: N.opp, hyp: N.hyp };
  const choix = rng.melanger(['adj', 'opp', 'hyp']).map(k => `[${nom[k]}]`);
  const erreurs = ['adj', 'opp', 'hyp'].filter(k => k !== demande).map(k => ({
    test: v => v === `[${nom[k]}]`,
    message: `[${nom[k]}] est ${k === 'hyp' ? 'l\'hypoténuse' : k === 'adj' ? 'le côté adjacent' : 'le côté opposé'}, pas ${demande === 'hyp' ? 'l\'hypoténuse' : demande === 'adj' ? 'le côté adjacent' : 'le côté opposé'}.`
  }));
  return {
    cle: `nom:${N.nom}:${N.droit}:${N.v}:${demande}`,
    enonce: `<p>Le triangle ${N.nom} est rectangle en ${N.droit}. On s'intéresse à l'angle ${N.angle} (noté α sur la figure).</p>
      <p><strong>Quel est le ${COTES[demande]} de l'angle α ?</strong></p>`,
    figure: figureTrigo(N, { adj: a, opp: b, miroir: rng.bool(), angle: 'α' }),
    type: 'qcm', choix, reponse: `[${nom[demande]}]`,
    etapes: [
      lignesRoles(N),
      `Le ${COTES[demande]} de l'angle α est donc ${gras(`[${nom[demande]}]`)}.`,
      '💡 L\'hypoténuse est toujours en face de l\'angle droit. Puis l\'adjacent est le côté qui <em>touche</em> l\'angle, l\'opposé est celui qui est <em>en face</em>.'
    ],
    erreurs,
    donnees: { type: 'nom', demande }
  };
}

function exoChoixRapport(rng) {
  const N = choisirNoms(rng);
  const nom = { adj: N.adj, opp: N.opp, hyp: N.hyp };
  const angleCherche = rng.bool(0.35);
  const [x, y] = rng.choix(PAIRES);
  const [cle, r] = rapportEntre(x, y);
  const [a, b] = [3, 4];
  const figure = figureTrigo(N, {
    adj: a, opp: b, miroir: rng.bool(), angle: angleCherche ? '?' : 'α',
    cotes: angleCherche ? { [nom[x]]: 'connu', [nom[y]]: 'connu' } : { [nom[x]]: 'connu', [nom[y]]: '?' }
  });
  const consigne = angleCherche
    ? `On connaît les longueurs ${nom[x]} et ${nom[y]} et on cherche l'angle ${N.angle}.`
    : `On connaît l'angle ${N.angle} et la longueur ${nom[x]}. On cherche la longueur ${nom[y]}.`;
  const choix = ['le cosinus', 'le sinus', 'la tangente'];
  const bonne = `${cle === 'tan' ? 'la' : 'le'} ${r.nom}`;
  const erreurs = Object.entries(RAPPORTS).filter(([k]) => k !== cle).map(([k, rr]) => ({
    test: v => v === `${k === 'tan' ? 'la' : 'le'} ${rr.nom}`,
    message: `${k === 'tan' ? 'La' : 'Le'} ${rr.nom} relie ${leCote(rr.haut)} et ${leCote(rr.bas)}. Ici, on a ${leCote(x)} et ${leCote(y)}.`
  }));
  return {
    cle: `choix:${N.nom}:${N.droit}:${x}:${y}:${angleCherche ? 'a' : 'l'}`,
    enonce: `<p>Le triangle ${N.nom} est rectangle en ${N.droit}.</p><p>${consigne}</p><p><strong>Quel rapport trigonométrique faut-il utiliser ?</strong></p>`,
    figure, type: 'qcm', choix, reponse: bonne,
    etapes: [
      lignesRoles(N),
      `On a ${COTES[x]} [${nom[x]}] et ${COTES[y]} [${nom[y]}].`,
      `Le seul rapport qui relie ${leCote(r.haut)} et ${leCote(r.bas)} est ${gras(bonne)} : ${formuleRapport(cle)}.`,
      '💡 Pour t\'en souvenir : <strong>CAH – SOH – TOA</strong>.'
    ],
    erreurs,
    donnees: { type: 'choix', x, y, cle }
  };
}

const TRIPLETS = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]];

function exoRapport(rng) {
  const N = choisirNoms(rng);
  const nom = { adj: N.adj, opp: N.opp, hyp: N.hyp };
  const t = rng.choix(TRIPLETS.slice(0, 4));
  const k = rng.choix([1, 1, 2, 3]);
  const [p, q] = rng.melanger([t[0], t[1]]);
  const lg = { adj: p * k, opp: q * k, hyp: t[2] * k };
  const cle = rng.choix(['cos', 'sin', 'tan']);
  const r = RAPPORTS[cle];
  const n = lg[r.haut], d = lg[r.bas], g = pgcd(n, d);
  const u = rng.choix(['cm', 'cm', 'm']);
  const mesures = rng.melanger(['adj', 'opp', 'hyp']).map(c => `${nom[c]} = ${lg[c]} ${u}`);
  const figure = figureTrigo(N, {
    adj: lg.adj, opp: lg.opp, miroir: rng.bool(), angle: 'α',
    cotes: { [N.adj]: `${lg.adj} ${u}`, [N.opp]: `${lg.opp} ${u}`, [N.hyp]: `${lg.hyp} ${u}` }
  });
  const val = v => (v.decimal !== undefined ? v.decimal : v.n / v.d);
  const erreurs = [
    ...Object.entries(RAPPORTS).filter(([kk]) => kk !== cle).map(([kk, rr]) => ({
      test: v => Math.abs(val(v) - lg[rr.haut] / lg[rr.bas]) < 1e-9,
      message: `Tu as calculé ${le(kk)} ${rr.nom} (${rr.haut === 'hyp' ? 'hypoténuse' : COTES[rr.haut]} ÷ ${rr.bas === 'hyp' ? 'hypoténuse' : COTES[rr.bas]}). On demande ${le(cle)} <strong>${r.nom}</strong>.`
    })),
    { test: v => Math.abs(val(v) - d / n) < 1e-9, message: `Tu as inversé la fraction : le numérateur est ${leCote(r.haut)}, le dénominateur ${leCote(r.bas)}.` }
  ];
  return {
    cle: `rapport:${cle}:${lg.adj}:${lg.opp}:${lg.hyp}:${N.nom}:${N.v}`,
    enonce: `<p>Le triangle ${N.nom} est rectangle en ${N.droit}.</p><p>${mesures.join(', ')}.</p>
      <p><strong>Donne ${cle === 'tan' ? 'la' : 'le'} ${r.nom} de l'angle ${N.angle}</strong>, sous forme de fraction simplifiée.</p>`,
    figure, type: 'fraction', reponse: { n: n / g, d: d / g }, simplifiee: true,
    etapes: [
      lignesRoles(N),
      `${cle}(${N.angle}) = ${fracHtml(nom[r.haut], nom[r.bas])} = ${fracHtml(fmt(n), fmt(d))}`,
      g > 1 ? `On simplifie par ${g} : ${fracHtml(fmt(n), fmt(d))} = ${gras(fmt(n / g) + '/' + fmt(d / g))}` : `Cette fraction est déjà simplifiée : ${gras(fmt(n) + '/' + fmt(d))}.`
    ],
    erreurs,
    donnees: { type: 'rapport', cle, adj: lg.adj, opp: lg.opp, hyp: lg.hyp }
  };
}

// ---------- Niveau 3 : problèmes en contexte ----------

// Chaque modèle : lettres { droit, v, w } (l'angle étudié est en v), unité, plages [min, max, pas],
// et des « modes » : longueur (angle + un côté → un autre côté) ou angle (deux côtés → l'angle).
const rampe = (themes, intro) => ({
  themes, lettres: { droit: 'H', v: 'A', w: 'P' }, unite: 'm',
  plage: { opp: [0.6, 1.2, 0.1], hyp: [3, 5, 0.5] }, angles: [10, 25],
  modes: [
    { kind: 'longueur', connu: 'opp', cherche: 'hyp',
      texte: (c, v) => `${intro(c)} une rampe [AP] qui fait un angle de ${v.angle}° avec le sol. Le haut P de la rampe est à ${fmt(v.opp)} m du sol (H est au sol, à la verticale de P).`,
      question: 'Quelle est la longueur de la rampe ?', conclusion: x => `La rampe mesure environ ${x} m.` },
    { kind: 'longueur', connu: 'hyp', cherche: 'opp',
      texte: (c, v) => `${intro(c)} une rampe [AP] de ${fmt(v.hyp)} m qui fait un angle de ${v.angle}° avec le sol (H est au sol, à la verticale de P).`,
      question: 'À quelle hauteur PH du sol se trouve le haut de la rampe ?', conclusion: x => `Le haut de la rampe est à environ ${x} m du sol.` },
    { kind: 'angle', connu: ['opp', 'hyp'],
      texte: (c, v) => `${intro(c)} une rampe [AP] de ${fmt(v.hyp)} m. Son haut P est à ${fmt(v.opp)} m du sol (H est au sol, à la verticale de P).`,
      question: 'Quel angle la rampe fait-elle avec le sol ?', conclusion: x => `La rampe fait un angle d'environ ${x}° avec le sol.` }
  ]
});

const MODELES = [
  rampe(['voitures'], () => 'Pour monter une voiture sur une dépanneuse, on pose'),
  rampe(['jeux-video'], c => `Dans son jeu préféré, ${c.prenom} doit franchir`),
  rampe(['chevaux'], c => `Pour faire monter un cheval dans le van, ${c.prenom} installe`),
  {
    themes: ['famille', 'commerce', 'mode'], lettres: { droit: 'M', v: 'P', w: 'H' }, unite: 'm',
    plage: { hyp: [4, 6, 0.5], adj: [1, 2, 0.1] }, angles: [62, 76],
    modes: [
      { kind: 'longueur', connu: 'hyp', cherche: 'opp',
        texte: (c, v) => `Une échelle [PH] de ${fmt(v.hyp)} m est posée contre un mur vertical. Elle fait un angle de ${v.angle}° avec le sol (M est le pied du mur).`,
        question: 'À quelle hauteur HM le haut de l\'échelle touche-t-il le mur ?', conclusion: x => `L'échelle touche le mur à environ ${x} m de haut.` },
      { kind: 'angle', connu: ['adj', 'hyp'],
        texte: (c, v) => `Une échelle [PH] de ${fmt(v.hyp)} m est posée contre un mur vertical. Son pied P est à ${fmt(v.adj)} m du pied M du mur.`,
        question: 'Quel angle l\'échelle fait-elle avec le sol ?', conclusion: x => `L'échelle fait un angle d'environ ${x}° avec le sol.` }
    ]
  },
  {
    themes: ['espace', 'voyages', 'animaux', 'records', 'sport'], lettres: { droit: 'S', v: 'E', w: 'K' }, unite: 'm',
    plage: { hyp: [30, 80, 5], opp: [10, 50, 1] }, angles: [30, 65],
    modes: [
      { kind: 'longueur', connu: 'hyp', cherche: 'opp',
        texte: (c, v) => `${c.prenom} fait voler un cerf-volant K au bout d'un fil tendu de ${fmt(v.hyp)} m. Le fil fait un angle de ${v.angle}° avec le sol (E est la main de ${c.prenom} au niveau du sol, S le point du sol à la verticale de K).`,
        question: 'À quelle hauteur KS vole le cerf-volant ?', conclusion: x => `Le cerf-volant vole à environ ${x} m de haut.` },
      { kind: 'angle', connu: ['opp', 'hyp'],
        texte: (c, v) => `Un cerf-volant K est au bout d'un fil de ${fmt(v.hyp)} m tenu au niveau du sol en E. Il vole à ${fmt(v.opp)} m de hauteur (S est le point du sol à la verticale de K).`,
        question: 'Quel angle le fil fait-il avec le sol ?', conclusion: x => `Le fil fait un angle d'environ ${x}° avec le sol.` }
    ]
  },
  {
    themes: ['voyages', 'sport', 'records'], lettres: { droit: 'H', v: 'A', w: 'D' }, unite: 'm',
    plage: { hyp: [60, 150, 10], opp: [8, 30, 1] }, angles: [8, 25],
    modes: [
      { kind: 'longueur', connu: 'hyp', cherche: 'opp',
        texte: (c, v) => `En vacances, une tyrolienne relie un départ D à une arrivée A par un câble de ${fmt(v.hyp)} m. Le câble fait un angle de ${v.angle}° avec l'horizontale (H est au niveau de A, à la verticale de D).`,
        question: 'Quel est le dénivelé DH entre le départ et l\'arrivée ?', conclusion: x => `Le départ est environ ${x} m plus haut que l'arrivée.` },
      { kind: 'longueur', connu: 'opp', cherche: 'adj',
        texte: (c, v) => `Une piste de luge descend d'un départ D à une arrivée A. Le départ est ${fmt(v.opp)} m plus haut que l'arrivée et la pente fait un angle de ${v.angle}° avec l'horizontale (H est au niveau de A, à la verticale de D).`,
        question: 'Quelle distance horizontale AH sépare l\'arrivée de la verticale du départ ?', conclusion: x => `La distance horizontale est d'environ ${x} m.` },
      { kind: 'angle', connu: ['opp', 'hyp'],
        texte: (c, v) => `Un câble de ${fmt(v.hyp)} m relie un départ D à une arrivée A située ${fmt(v.opp)} m plus bas (H est au niveau de A, à la verticale de D).`,
        question: 'Quel angle le câble fait-il avec l\'horizontale ?', conclusion: x => `Le câble fait un angle d'environ ${x}° avec l'horizontale.` }
    ]
  },
  {
    themes: ['grece'], lettres: { droit: 'B', v: 'A', w: 'C' }, unite: 'm',
    plage: { adj: [10, 40, 1], opp: [8, 20, 1] }, angles: [25, 55],
    modes: [
      { kind: 'longueur', connu: 'adj', cherche: 'opp',
        texte: (c, v) => `Devant un temple d'Athènes, ${c.prenom} se place en A, à ${fmt(v.adj)} m du pied B d'une colonne. ${c.prenom} voit le sommet C de la colonne sous un angle de ${v.angle}° (on néglige la taille de l'observateur).`,
        question: 'Quelle est la hauteur BC de la colonne ?', conclusion: x => `La colonne mesure environ ${x} m de haut.` },
      { kind: 'angle', connu: ['adj', 'opp'],
        texte: (c, v) => `Devant un temple d'Athènes, ${c.prenom} se place en A, à ${fmt(v.adj)} m du pied B d'une colonne de ${fmt(v.opp)} m de haut (on néglige la taille de l'observateur).`,
        question: 'Sous quel angle voit-on le sommet C de la colonne ?', conclusion: x => `On voit le sommet sous un angle d'environ ${x}°.` }
    ]
  },
  {
    themes: ['animaux', 'famille', 'cuisine'], lettres: { droit: 'B', v: 'A', w: 'C' }, unite: 'm',
    plage: { adj: [10, 40, 1], opp: [6, 25, 1] }, angles: [25, 55],
    modes: [
      { kind: 'longueur', connu: 'adj', cherche: 'opp',
        texte: (c, v) => `Dans le jardin, ${c.prenom} se place en A, à ${fmt(v.adj)} m du pied B d'un grand arbre. ${c.prenom} voit le sommet C de l'arbre sous un angle de ${v.angle}° (on néglige la taille de l'observateur).`,
        question: 'Quelle est la hauteur BC de l\'arbre ?', conclusion: x => `L'arbre mesure environ ${x} m de haut.` },
      { kind: 'angle', connu: ['adj', 'opp'],
        texte: (c, v) => `Dans le jardin, ${c.prenom} se place en A, à ${fmt(v.adj)} m du pied B d'un arbre de ${fmt(v.opp)} m de haut (on néglige la taille de l'observateur).`,
        question: 'Sous quel angle voit-on le sommet C de l\'arbre ?', conclusion: x => `On voit le sommet sous un angle d'environ ${x}°.` }
    ]
  },
  {
    themes: ['handball', 'foot'], lettres: { droit: 'H', v: 'T', w: 'P' }, unite: 'm',
    plage: { adj: [6, 11, 0.5], opp: [1, 5, 0.5] }, angles: [10, 35],
    modes: [
      { kind: 'angle', connu: ['adj', 'opp'],
        texte: (c, v) => `Au but, ${c.prenom} tire depuis le point T. Le point H de la ligne de but est à ${fmt(v.adj)} m de T (TH est perpendiculaire à la ligne de but) et le poteau P est à ${fmt(v.opp)} m de H.`,
        question: 'Sous quel angle PTH voit-on le poteau depuis T ?', conclusion: x => `L'angle de tir vers le poteau est d'environ ${x}°.` },
      { kind: 'longueur', connu: 'adj', cherche: 'opp',
        texte: (c, v) => `Au but, ${c.prenom} tire depuis le point T, à ${fmt(v.adj)} m du point H de la ligne de but (TH est perpendiculaire à cette ligne). Le poteau P est vu sous un angle PTH de ${v.angle}°.`,
        question: 'À quelle distance HP du point H se trouve le poteau ?', conclusion: x => `Le poteau est à environ ${x} m de H.` }
    ]
  },
  {
    themes: ['musique', 'rap'], lettres: { droit: 'S', v: 'A', w: 'H' }, unite: 'm',
    plage: { opp: [6, 14, 0.5], adj: [4, 12, 0.5] }, angles: [50, 70],
    modes: [
      { kind: 'longueur', connu: 'opp', cherche: 'hyp',
        texte: (c, v) => `Avant un concert, un technicien tend un câble entre le sommet H d'un pylône vertical de ${fmt(v.opp)} m et un point A du sol. Le câble fait un angle de ${v.angle}° avec le sol (S est le pied du pylône).`,
        question: 'Quelle est la longueur du câble ?', conclusion: x => `Le câble mesure environ ${x} m.` },
      { kind: 'angle', connu: ['opp', 'adj'],
        texte: (c, v) => `Avant un concert, un technicien tend un câble entre le sommet H d'un pylône vertical de ${fmt(v.opp)} m et un point A du sol, situé à ${fmt(v.adj)} m du pied S du pylône.`,
        question: 'Quel angle le câble fait-il avec le sol ?', conclusion: x => `Le câble fait un angle d'environ ${x}° avec le sol.` }
    ]
  }
];

function exoProbleme(rng, ctx) {
  const modele = choisirSelonTheme(rng, ctx, MODELES);
  const N = creerTriangle(modele.lettres.droit, modele.lettres.v, modele.lettres.w);
  const nom = { adj: N.adj, opp: N.opp, hyp: N.hyp };
  const u = ' ' + modele.unite;

  for (let essai = 0; essai < 60; essai++) {
    const mode = rng.choix(modele.modes);
    let calc, v, cotes, figureAngle, c;
    if (mode.kind === 'longueur') {
      const angle = rng.int(modele.angles[0], modele.angles[1]);
      const valeur = pas(rng, modele.plage[mode.connu]);
      c = troisCotes(angle, mode.connu, valeur);
      if (c[mode.cherche] < 0.4 || c[mode.cherche] > 400) continue;
      v = { angle, [mode.connu]: valeur };
      calc = calculLongueur({ N, angle, connu: mode.connu, cherche: mode.cherche, valeur, unite: modele.unite });
      cotes = { [nom[mode.connu]]: fmt(valeur) + u, [nom[mode.cherche]]: '?' };
      figureAngle = `${angle}°`;
    } else {
      const [x, y] = mode.connu;
      const vx = pas(rng, modele.plage[x]), vy = pas(rng, modele.plage[y]);
      const [cle] = rapportEntre(x, y);
      if (y === 'hyp' && vx >= vy) continue;
      if (x === 'hyp') continue;
      const quotient = vx / vy;
      if (cle !== 'tan' && quotient >= 1) continue;
      const exact = arc(cle, quotient);
      if (exact < 5 || exact > 85 || Math.abs((exact % 1) - 0.5) < 0.04) continue;
      c = troisCotes(exact, x, vx);
      v = { [x]: vx, [y]: vy };
      calc = calculAngle({ N, a: { cote: x, valeur: vx }, b: { cote: y, valeur: vy } });
      cotes = { [nom[x]]: fmt(vx) + u, [nom[y]]: fmt(vy) + u };
      figureAngle = '?';
    }
    const consigne = mode.kind === 'longueur' ? 'Arrondis au dixième.' : `Cherche l'angle ${N.angle}. Arrondis au degré.`;
    calc.etapes.push(mode.conclusion(fmt(calc.reponse)));
    return {
      cle: `probleme:${modele.themes[0]}:${modele.lettres.w}:${mode.kind}:${JSON.stringify(v)}`,
      enonce: `<p>${mode.texte(ctx, v)}</p><p><strong>${mode.question}</strong></p>
        <p class="doux petit">Le triangle ${N.nom} est rectangle en ${N.droit}. ${consigne}</p>`,
      figure: figureTrigo(N, { adj: c.adj, opp: c.opp, miroir: rng.bool(), angle: figureAngle, cotes, accent: N.hyp }),
      type: 'nombre',
      ...calc,
      donnees: { ...calc.donnees, niveau: 3 }
    };
  }
  return exoLongueur(rng, 3);
}

// ---------- Cours ----------

// Séquence de touches dessinées : touches('2nde', 'cos', '7', '÷', '9', ')', '=')
function touches(...liste) {
  return liste.map(t => `<span class="touche-calc${/^[0-9,]+$/.test(t) ? '' : ' op'}">${t}</span>`).join('');
}

export function figureCours(cotes = { AB: 'adjacent', AC: 'opposé', BC: 'hypoténuse' }, angle = 'α') {
  return figureTrigo(creerTriangle('A', 'B', 'C'), { adj: 4, opp: 3, cotes, angle, accent: 'BC' });
}

// ---------- Export ----------

export default {
  id: 'trigonometrie',
  titre: 'Trigonométrie',
  resume: 'Cosinus, sinus, tangente : calculer une longueur ou un angle dans un triangle rectangle.',
  niveaux: 3,
  nomsNiveaux: ['Les côtés et les rapports', 'Longueurs et angles', 'Problèmes type brevet'],
  cours: [
    {
      titre: 'Les trois côtés',
      contenu: `<p>Dans un triangle rectangle, on choisit un des deux angles aigus : l'angle <strong>α</strong>. Les côtés prennent un nom <em>par rapport à α</em> :</p>
        <ul>
          <li><strong>hypoténuse</strong> : en face de l'angle droit (le plus long) ;</li>
          <li><strong>côté adjacent</strong> : il touche α (sans être l'hypoténuse) ;</li>
          <li><strong>côté opposé</strong> : il est en face de α.</li>
        </ul>
        <p class="piege">Piège : si tu changes d'angle, l'adjacent et l'opposé s'échangent.</p>`,
      figure: figureCours()
    },
    {
      titre: 'Cosinus, sinus, tangente',
      contenu: `<p>Trois rapports de longueurs :</p>
        <p class="calcul">cos α = ${fracHtml('adjacent', 'hypoténuse')}</p>
        <p class="calcul">sin α = ${fracHtml('opposé', 'hypoténuse')}</p>
        <p class="calcul">tan α = ${fracHtml('opposé', 'adjacent')}</p>
        <p>Pour t'en souvenir : <strong>CAH – SOH – TOA</strong> (Cos = Adjacent / Hypoténuse, Sin = Opposé / Hypoténuse, Tan = Opposé / Adjacent).</p>`
    },
    {
      titre: 'Calculer une longueur',
      contenu: `<p>ABC est rectangle en A, <strong>ABC = 35°</strong> et BC = 12 cm. On cherche AB.</p>
        <p>On connaît l'hypoténuse BC, on cherche le côté adjacent AB : c'est le <strong>cosinus</strong>.</p>
        <div class="redaction">Dans le triangle ABC rectangle en A :<br>cos(ABC) = ${fracHtml('AB', 'BC')}<br>cos(35°) = ${fracHtml('AB', '12')}<br>AB = 12 × cos(35°)<br>AB ≈ 9,8 cm</div>
        <p>Si l'inconnue est en bas de la fraction, on <strong>divise</strong> : avec AB = 8 cm et ABC = 40°, cos(40°) = ${fracHtml('8', 'BC')} donc BC = 8 ÷ cos(40°) ≈ 10,4 cm.</p>
        <p class="piege">Piège : l'hypoténuse est le plus grand côté. Si ton résultat est plus petit que l'autre côté, tu as multiplié au lieu de diviser.</p>`
    },
    {
      titre: 'Calculer un angle',
      contenu: `<p>AB = 7 cm et BC = 9 cm, ABC rectangle en A. On cherche l'angle ABC.</p>
        <p>AB est adjacent, BC est l'hypoténuse : c'est le <strong>cosinus</strong>.</p>
        <div class="redaction">Dans le triangle ABC rectangle en A :<br>cos(ABC) = ${fracHtml('AB', 'BC')} = ${fracHtml('7', '9')}<br>ABC = cos⁻¹(${fracHtml('7', '9')})<br>ABC ≈ 39°</div>
        <p>À la calculatrice : ${touches('2nde', 'cos', '7', '÷', '9', ')', '=')}</p>
        <p class="doux petit">cos⁻¹ (« arccosinus ») fait l'inverse du cosinus : il donne l'angle quand on connaît le rapport. Même chose avec sin⁻¹ et tan⁻¹.</p>`
    },
    {
      titre: 'La calculatrice en degrés',
      contenu: `<p>Les angles de 3ᵉ sont en <strong>degrés</strong>. Ta calculatrice doit être en mode <strong>DEG</strong> (parfois « D » ou « DEG » en haut de l'écran).</p>
        <p>Test : ${touches('cos', '6', '0', ')', '=')} doit afficher <strong>0,5</strong>. Si tu vois autre chose, la calculatrice est en radians.</p>
        <p>La calculatrice du site (🧮) est toujours en degrés : touches <strong>sin</strong>, <strong>cos</strong>, <strong>tan</strong>, et <strong>2nde</strong> pour sin⁻¹, cos⁻¹, tan⁻¹.</p>
        <p><strong>Arrondir</strong> : un longueur au dixième (un chiffre après la virgule), un angle au degré.</p>`
    }
  ],

  generer(niveau, rng, ctx) {
    if (niveau === 1) {
      const t = rng.int(0, 99);
      return t < 25 ? exoNomCote(rng) : t < 60 ? exoChoixRapport(rng) : exoRapport(rng);
    }
    if (niveau === 2) return rng.bool(0.6) ? exoLongueur(rng, 2) : exoAngle(rng);
    const t = rng.int(0, 99);
    return t < 55 ? exoProbleme(rng, ctx) : t < 80 ? exoAngle(rng) : exoLongueur(rng, 3);
  },

  // Contrôle indépendant pour tests/generators.html (calcul par les coordonnées, sans rapport direct)
  controler(exo) {
    const d = exo.donnees;
    if (d.type === 'longueur') {
      // Triangle de référence : hypoténuse 1 ; on met à l'échelle sur le côté connu
      const ref = { hyp: 1, adj: Math.cos(d.angle * RAD), opp: Math.sin(d.angle * RAD) };
      const echelle = d.valeur / ref[d.connu];
      const attendu = ref[d.cherche] * echelle;
      return Math.abs(attendu - exo.reponse) <= (exo.tolerance || 0) + 1e-9 ? null : `longueur : attendu ${attendu}, obtenu ${exo.reponse}`;
    }
    if (d.type === 'angle') {
      const m = { [d.a.cote]: d.a.valeur, [d.b.cote]: d.b.valeur };
      // On retrouve le troisième côté (Pythagore) puis l'angle par atan2 (adjacent, opposé)
      let { adj, opp, hyp } = m;
      if (hyp === undefined) hyp = Math.hypot(adj, opp);
      else if (adj === undefined) adj = Math.sqrt(hyp * hyp - opp * opp);
      else opp = Math.sqrt(hyp * hyp - adj * adj);
      const attendu = Math.atan2(opp, adj) / RAD;
      return Math.abs(attendu - exo.reponse) <= 0.5 + 1e-9 ? null : `angle : attendu ${attendu}, obtenu ${exo.reponse}`;
    }
    if (d.type === 'rapport') {
      const r = RAPPORTS[d.cle];
      const val = d[r.haut] / d[r.bas];
      if (Math.abs(d.adj ** 2 + d.opp ** 2 - d.hyp ** 2) > 1e-9) return 'triangle non rectangle';
      return Math.abs(exo.reponse.n / exo.reponse.d - val) < 1e-9 ? null : `rapport : attendu ${val}, obtenu ${exo.reponse.n}/${exo.reponse.d}`;
    }
    return null;
  }
};

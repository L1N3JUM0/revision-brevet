// Comparaison de textes mot à mot (réécriture, dictée), sans DOM.
// Les accents comptent ; les majuscules, la ponctuation et les espaces ne comptent pas.
// « œ » et « oe » sont acceptés tous les deux (le « œ » est difficile à taper sur un téléphone).

const RE_MOT = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*['’]?/gu;

export function normaliserMot(m) {
  return m.toLowerCase().replace(/’/g, '\'').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
}

// Mots d'un texte avec leur position : [{ brut, norm, i }]
export function decouper(texte) {
  return [...String(texte ?? '').matchAll(RE_MOT)].map(m => ({ brut: m[0], norm: normaliserMot(m[0]), i: m.index }));
}

/**
 * Compare un texte attendu et une saisie.
 * Renvoie { erreurs, blocs: [{ attendus: [mot], ecrits: [mot], positions: [indices dans attendu] }], mots }
 * Une erreur = un mot faux, oublié ou en trop (comme dans une dictée).
 */
export function comparerTextes(attendu, saisie) {
  const a = decouper(attendu), b = decouper(saisie);
  const n = a.length, m = b.length;
  // Plus longue sous-suite commune (programmation dynamique)
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      L[i][j] = a[i].norm === b[j].norm ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }
  const blocs = [];
  let bloc = null;
  const fermer = () => { if (bloc) { blocs.push(bloc); bloc = null; } };
  const ouvrir = () => (bloc ||= { attendus: [], ecrits: [], positions: [] });
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i].norm === b[j].norm) { fermer(); i++; j++; }
    else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { ouvrir().ecrits.push(b[j].brut); j++; }
    else { const x = ouvrir(); x.attendus.push(a[i].brut); x.positions.push(i); i++; }
  }
  fermer();
  const erreurs = blocs.reduce((s, x) => s + Math.max(x.attendus.length, x.ecrits.length), 0);
  return { erreurs, blocs, mots: a };
}

// Texte attendu en HTML, avec les mots à revoir surlignés
export function texteSurligne(attendu, comparaison, esc) {
  const marques = new Set(comparaison.blocs.flatMap(x => x.positions));
  let html = '', curseur = 0;
  comparaison.mots.forEach((mot, k) => {
    html += esc(attendu.slice(curseur, mot.i));
    html += marques.has(k) ? `<mark class="faute">${esc(mot.brut)}</mark>` : esc(mot.brut);
    curseur = mot.i + mot.brut.length;
  });
  return html + esc(attendu.slice(curseur));
}

// Liste lisible des erreurs (au plus « max »)
export function listeErreurs(comparaison, esc, max = 8) {
  const items = comparaison.blocs.slice(0, max).map(x => {
    const att = x.attendus.join(' '), ecr = x.ecrits.join(' ');
    if (!ecr) return `oublié : <strong>${esc(att)}</strong>`;
    if (!att) return `en trop : <s>${esc(ecr)}</s>`;
    return `<s>${esc(ecr)}</s> → <strong>${esc(att)}</strong>`;
  });
  if (comparaison.blocs.length > max) items.push('…');
  return items;
}

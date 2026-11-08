// Lecture des phrases annotées (grammaire) : groupes entre crochets, éventuellement imbriqués.
// « [S:Le chat [CDN:du voisin]] dort. » → texte « Le chat du voisin dort. » et groupes
// [{ code: 'S', texte: 'Le chat du voisin', debut, fin }, { code: 'CDN', texte: 'du voisin', … }].
// Natures : « Le/D chat/N » ; « parce_que/CS » (le _ devient une espace).

export function lireGroupes(source) {
  let texte = '';
  const pile = [], groupes = [];
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === '[') {
      const deuxPoints = source.indexOf(':', i);
      pile.push({ code: source.slice(i + 1, deuxPoints), debut: texte.length });
      i = deuxPoints;
    } else if (c === ']') {
      const g = pile.pop();
      g.fin = texte.length;
      g.texte = texte.slice(g.debut, g.fin);
      groupes.push(g);
    } else texte += c;
  }
  if (pile.length) throw new Error(`crochet non fermé : ${source}`);
  groupes.sort((a, b) => a.debut - b.debut || b.fin - a.fin);
  return { texte, groupes };
}

// Texte avec un groupe mis en valeur (souligné)
export function souligner(texte, g, esc) {
  return `${esc(texte.slice(0, g.debut))}<u><strong>${esc(g.texte)}</strong></u>${esc(texte.slice(g.fin))}`;
}

export function lireNatures(source) {
  const mots = source.split(' ').map(m => {
    const [brut, nat] = m.split('/');
    return { t: brut.replace(/_/g, ' '), nat: nat ? nat.replace(/[.,;:!?]$/, '') : null, ponct: (nat || brut).match(/[.,;:!?]$/)?.[0] || '' };
  });
  // La ponctuation collée au mot non annoté reste dans le mot
  return mots.map(m => (m.nat ? m : { ...m, ponct: '' }));
}

// Dictée lue à voix haute par le navigateur (synthèse vocale intégrée, aucun service extérieur).
// Déroulé d'une vraie dictée : une lecture complète, puis groupe par groupe (ponctuation dite), puis relecture.
// exo.dictee = { groupes: [{ ecrit, dit }], texte, tableau: [mots écrits au tableau] }
import { esc } from './dom.js';

export function htmlDictee(exo) {
  const d = exo.dictee;
  return `
    <div class="dictee" data-groupes="${esc(JSON.stringify(d.groupes.map(g => g.dit)))}" data-texte="${esc(d.texte)}">
      ${d.tableau?.length ? `<p class="doux petit">Au tableau : <strong>${d.tableau.map(esc).join(', ')}</strong></p>` : ''}
      <button type="button" class="btn btn-secondaire" data-action="tout">🔊 Écouter tout le texte</button>
      <div class="dictee-groupes">
        <button type="button" class="btn-icone" data-action="prec" aria-label="Groupe précédent">‹</button>
        <button type="button" class="btn" data-action="repeter"><span>▶ Groupe <span class="num">1</span>/${d.groupes.length}</span></button>
        <button type="button" class="btn-icone" data-action="suiv" aria-label="Groupe suivant">›</button>
      </div>
      <label class="case-lente"><input type="checkbox" data-action="lent"> Lire plus lentement</label>
      <p class="doux petit dictee-aide">Écoute d'abord tout le texte, puis écris groupe par groupe. Touche ▶ pour réécouter un groupe.</p>
    </div>`;
}

export function brancherDictee(el) {
  const groupes = JSON.parse(el.dataset.groupes);
  const texte = el.dataset.texte;
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
    el.innerHTML = `<p class="doux">Ton appareil ne sait pas lire à voix haute. Demande à quelqu'un de te dicter le texte.</p>
      <details class="replie"><summary>Texte pour la personne qui dicte</summary><p>${esc(texte)}</p></details>`;
    return;
  }
  synth.cancel();
  let k = 0;
  const lent = el.querySelector('[data-action="lent"]');
  const num = el.querySelector('.num');
  const voix = () => {
    const v = synth.getVoices();
    return v.find(x => /^fr[-_]FR/i.test(x.lang)) || v.find(x => /^fr/i.test(x.lang)) || null;
  };
  function dire(t, vitesse) {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'fr-FR';
    const v = voix();
    if (v) u.voice = v;
    u.rate = vitesse * (lent.checked ? 0.75 : 1);
    synth.speak(u);
  }
  const majNum = () => { num.textContent = k + 1; };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-action]');
    if (!b || b === lent) return;
    const a = b.dataset.action;
    if (a === 'tout') dire(texte, 0.9);
    else if (a === 'repeter') dire(groupes[k], 0.8);
    else if (a === 'suiv' && k < groupes.length - 1) { k++; majNum(); dire(groupes[k], 0.8); }
    else if (a === 'prec' && k > 0) { k--; majNum(); dire(groupes[k], 0.8); }
  });
}

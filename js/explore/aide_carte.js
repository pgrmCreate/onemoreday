// ============ Exploration — la carte du « ? » : comment s'y prendre pour l'objectif en cours, et les bases du jeu ============
// Demande du propriétaire (docs/RETOURS_JOUEUR.md #77). Le « ? » est à côté du petit panneau d'objectif. Il ouvre une carte :
// le nom de l'objectif, trois à cinq phrases « comment faire », et, repliées, les bases du jeu.
//   - sur PC, la carte se range à gauche de l'écran et l'on continue de jouer avec elle sous les yeux (une liste à suivre) ;
//   - sur téléphone, elle passe devant le jeu, qui attend en solo (comme le plan du lieu), et se referme d'un toucher.
// La toute première fois, elle s'ouvre d'elle-même, bases dépliées : c'est l'accueil du jeu. Ensuite, sur PC, elle reste
// comme on l'a laissée ; fermée, le « ? » s'éclaire un instant quand l'objectif change.
// Contenu : js/data/histoire/aides.js ; choix de l'aide : js/game/aide.js.
import { G } from '../core/state.js';
import { on } from '../core/bus.js';
import { el } from '../core/util.js';
import { pref, setPref } from '../core/prefs.js';
import { icoEl } from '../ui/icons.js';
import { aideCourante, bases } from '../game/aide.js';

let V = null, api = null;
const E = { ouverte: false, bases: false, cle: null, compact: false, enPause: false, aRouvrir: false };
// sur téléphone, la carte et son voile passent au niveau de la page (au-dessus des boutons ronds et des pensées) ; ils
// reviennent dans la vue quand on la referme
let portail = null;
function versPortail(h) {
  if (!portail) portail = el('div', { class: 'ex-portail' });
  portail.append(h.aideVoile, h.aideCarte);
  if (!portail.isConnected) document.body.append(portail);
}
function horsPortail(h) {
  if (!portail || h.aideCarte.parentElement !== portail) return;
  const racine = h.objectif.parentElement;
  if (racine) racine.append(h.aideVoile, h.aideCarte); else { h.aideVoile.remove(); h.aideCarte.remove(); }
  portail.remove();
}
const tactile = () => !!(V && ((V.entrees && V.entrees.etat.tactile) || matchMedia('(pointer: coarse)').matches));
// petit écran (téléphone couché) ou tactile : la carte ne tient pas à côté du jeu
const estCompact = () => tactile() || matchMedia('(max-height: 480px), (max-width: 760px)').matches;

// api = { pause(), reprise(), enPause(), overlay() } : mettre le jeu en attente pendant la lecture (téléphone, solo) ;
// overlay() : une scène ou une cinématique est à l'écran (c'est elle qui tient la pause, et qui la rendra)
export function lierAide(v, a) {
  V = v; api = a || null;
  // sur PC, la carte revient comme on l'a laissée (ouverte ou non), dès qu'il y a un objectif à expliquer
  Object.assign(E, { ouverte: false, cle: null, enPause: false, aRouvrir: !!(pref('aideDebutVue') && pref('aideOuverte')) });
  if (!v || v.arene) return;
  const h = v.hud, stop = (e) => { e.preventDefault(); e.stopPropagation(); };
  h.aideBtn.addEventListener('pointerdown', stop);
  h.aideBtn.addEventListener('click', () => basculerAide());
  h.aideVoile.addEventListener('pointerdown', (e) => { stop(e); fermerAide(); });
  for (const t of ['pointerdown', 'mousedown', 'wheel']) h.aideCarte.addEventListener(t, (e) => e.stopPropagation());
  for (const ev of ['mission:maj', 'mission:etape', 'quete']) v.off.push(on(ev, () => setTimeout(majAide, 0)));
  // une scène se referme : la carte qu'on avait laissée ouverte (PC) revient, si la scène l'avait retardée
  v.off.push(on('scene:fin', () => setTimeout(() => { if (V === v) majAide(); }, 150)));
  // une scène arrive pendant qu'on lit (téléphone) : la carte lui laisse la place
  v.off.push(on('scene:debut', () => { if (V === v && E.ouverte && E.compact) fermerAide(); }));
  v.off.push(() => { horsPortail(h); if (V === v) { quitterPause(); V = null; } });
  setTimeout(() => { if (V === v) majAide(); }, 700);
}
const aide = () => (V && G ? aideCourante(V.lieuId, tactile()) : null);

export function basculerAide() { if (E.ouverte) fermerAide(); else ouvrirAide(); }
export function aideOuverte() { return E.ouverte; }
export function ouvrirAide({ accueil = false } = {}) {
  if (!V || V.arene || E.ouverte) return;
  if (V.occupe && !accueil) return;         // une scène à l'écran : on la lit d'abord
  E.ouverte = true; E.compact = estCompact();
  if (accueil) E.bases = true;
  const h = V.hud;
  h.aideCarte.classList.toggle('compact', E.compact);
  if (E.compact) versPortail(h); else horsPortail(h);
  h.aideCarte.classList.remove('cache'); h.aideVoile.classList.toggle('cache', !E.compact);
  h.aideBtn.classList.add('on'); h.aideBtn.classList.remove('neuf'); h.aideBtn.setAttribute('aria-expanded', 'true');
  // téléphone, seul : le jeu attend pendant qu'on lit (à deux, le monde ne s'arrête pas)
  if (E.compact && G.mode === 'solo' && api && !api.enPause()) { api.pause(); E.enPause = true; }
  if (!E.compact) setPref('aideOuverte', true);
  rendre();
}
export function fermerAide() {
  if (!V || !E.ouverte) return;
  E.ouverte = false; E.bases = false;
  const h = V.hud;
  h.aideCarte.classList.add('cache'); h.aideVoile.classList.add('cache');
  horsPortail(h);
  h.aideBtn.classList.remove('on'); h.aideBtn.setAttribute('aria-expanded', 'false');
  if (!E.compact) setPref('aideOuverte', false);
  quitterPause();
}
function quitterPause() { if (E.enPause) { E.enPause = false; if (api && !api.overlay()) api.reprise(); } }

// L'objectif a peut-être changé : la carte ouverte se réécrit ; fermée, le « ? » s'éclaire un instant.
export function majAide() {
  if (!V || V.arene) return;
  const a = aide(), cle = a ? a.cle : '';
  // (une scène d'arrivée à l'écran : on attend qu'elle se referme, scene:fin)
  if (a && E.aRouvrir && !E.ouverte) {
    if (estCompact()) E.aRouvrir = false;
    else if (!V.occupe) { E.aRouvrir = false; E.cle = cle; ouvrirAide(); return; }
  }
  if (cle === E.cle) return;
  const premiere = E.cle === null;
  E.cle = cle;
  if (a && !pref('aideDebutVue')) { setPref('aideDebutVue', true); ouvrirAide({ accueil: true }); return; }
  // un nouvel objectif : ses consignes passent devant, les bases se replient
  if (E.ouverte) { E.bases = false; rendre(); }
  else if (a && !premiere) { const b = V.hud.aideBtn; b.classList.remove('neuf'); void b.offsetWidth; b.classList.add('neuf'); }
}

function rendre() {
  const c = V.hud.aideCarte, t = tactile();
  const a = aide(), b = bases(t), deplie = E.bases || !a;
  c.textContent = '';
  c.append(el('header', { class: 'ex-aide-tete' }, el('h3', {}, a ? a.titre : b.titre),
    el('button', { class: 'ex-aide-x', type: 'button', 'aria-label': 'Fermer l’aide', title: 'Fermer l’aide', onclick: () => fermerAide() }, icoEl('fermer'))));
  const corps = el('div', { class: 'ex-aide-corps' });
  if (a) {
    const ol = el('ol', { class: 'ex-aide-pas' });
    for (const l of a.lignes) ol.append(el('li', {}, l));
    corps.append(ol);
    corps.append(el('button', { class: 'ex-aide-plus', type: 'button', 'aria-expanded': String(deplie), onclick: () => { E.bases = !E.bases; rendre(); } },
      el('span', {}, b.titre), el('i', { class: 'ex-aide-chevron' })));
  }
  if (deplie) {
    const ul = el('ul', { class: 'ex-aide-bases' });
    for (const l of b.lignes) ul.append(el('li', {}, l));
    corps.append(ul);
  }
  c.append(corps);
  if (E.compact) c.append(el('button', { class: 'ex-b ex-b-p ex-aide-ok', type: 'button', onclick: () => fermerAide() }, 'Fermer'));
  corps.scrollTop = 0;
}


// ============ L'aide « ? » — quelle aide pour l'objectif en cours ? (contenu : js/data/histoire/aides.js) ============
// Sans DOM (utilisable sous Node). Une aide = { cle, titre, lignes: [phrases], generique }. Quand rien n'a été écrit pour
// une étape, on redit l'objectif : le « ? » ne s'ouvre jamais sur une carte vide.
import { G, genrer } from '../core/state.js';
import { insecables } from '../core/util.js';
import { AIDES, AIDE_BASES } from '../data/histoire/aides.js';
import { MISSIONS } from '../data/histoire/missions.js';
import { QUETES } from '../data/histoire/quetes.js';
import * as M from './missions.js';
import { objectifCourant } from './quetes.js';

const point = (s) => (/[.!?…»]$/.test(s) ? s : s + '.');
const ligne = (l, tactile) => insecables(genrer(typeof l === 'string' ? l : (tactile ? l.tactile : l.pc) || l.pc || l.tactile || ''));
export const lignesPour = (lignes, tactile) => (lignes || []).map(l => ligne(l, tactile)).filter(Boolean);
// Les bases du jeu : se déplacer, agir, ramasser, les menus, l'objectif.
export function bases(tactile = false) { return { cle: 'bases', titre: AIDE_BASES.titre, lignes: lignesPour(AIDE_BASES.lignes, tactile) }; }

// L'aide de l'étape i d'une mission.
export function aideMission(id, i, tactile = false) {
  const m = MISSIONS[id], e = m && m.etapes[i]; if (!e) return null;
  const cle = id + ':' + i, a = AIDES[cle];
  if (a) return { cle, titre: genrer(a.titre || m.titre), lignes: lignesPour(a.lignes, tactile), generique: false };
  return { cle, titre: genrer(m.titre), lignes: [point(genrer(e.texte || '')), genrer(m.resume || '')].filter(Boolean), generique: true };
}
// L'aide d'une étape de quête. Une étape qui se joue sur deux cartes peut avoir une aide par lieu ('quête:étape@lieu').
export function aideQuete(quete, etape, tactile = false, lieuId = null) {
  const q = QUETES[quete], e = q && q.etapes[etape]; if (!e) return null;
  const base = quete + ':' + etape, ici = lieuId ? AIDES[base + '@' + lieuId] : null;
  const cle = ici ? base + '@' + lieuId : base, a = ici || AIDES[base], titre = genrer((a && a.titre) || e.court || q.titre);
  if (a) return { cle, titre, lignes: lignesPour(a.lignes, tactile), generique: false };
  return { cle, titre, lignes: [point(genrer(e.objectif || ''))], generique: true };
}
// L'objectif en cours, vu d'ici : la mission qui se joue dans ce lieu, sinon l'étape de la quête principale.
export function aideCourante(lieuId, tactile = false) {
  if (!G) return null;
  for (const { id, s } of M.ici(lieuId)) return aideMission(id, s.i, tactile);
  const o = objectifCourant();
  return o ? aideQuete(o.quete, o.etape, tactile, lieuId) : null;
}


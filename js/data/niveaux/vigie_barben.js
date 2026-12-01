// La vigie de la crête (LE DÉBUT, docs/HISTOIRE_DEBUT_V3.md §3, le jour 2) — format à couches (js/carte/plan.js).
// En une phrase : la tour de guet des pompiers au sommet de la crête, où Mathis est monté seul appeler son père avec la
// radio ; un mort frappe à la porte (le premier combat du jeu), l'enfant est dans la cabine, la radio ne capte rien.
// Réel : une vigie DFCI de Provence, c'est une tour de pierre ou de béton de deux niveaux, au point le plus haut d'une crête
// de garrigue ; en haut, une cabine vitrée sur les quatre côtés, une table d'orientation, un poste radio, un cahier où le
// guetteur note chaque fumée ; en bas, le pied de la tour, un réservoir, une citerne d'eau pour les camions.
//
// Organisation (48 × 40 unités, nord en haut) :
//   - le sommet : garrigue, cailloux, chênes kermès, quelques pins tordus par le mistral ; le chemin arrive du sud (le haut
//     du pare-feu, entrée `pare_feu`) ;
//   - LE PIED DE LA VIGIE (x 21..26, y 15..20) : la porte au sud, que Mathis a verrouillée de l'intérieur (elle s'ouvre
//     quand le mort qui la frappe est tombé : drapeau `vigie_libre`) ; l'escalier, le placard du guetteur ;
//   - LA CABINE (étage `cabine`, même emprise) : vitrée sur les quatre côtés ; la table du poste radio (marqueur
//     `radio_vigie`), le cahier du guetteur, les jumelles ; Mathis sous la table ; en y entrant : vig_mathis ;
//   - la citerne des pompiers (eau croupie, inépuisable), et contre elle une pelle : de quoi se battre ;
//   - redescendre : au bout du chemin, une fois Mathis retrouvé (vig_redescendre) ; il te suit (vie.suit).
// Personne d'autre ici : le guetteur est parti, son lit de camp est fait. Un seul mort, celui de la porte : c'est un
// premier combat, on ne veut pas d'un deuxième mort qui s'en mêle.
import { plan } from '../../carte/plan.js';

const W = 48, H = 40;
const MATHIS = { manteau: '#b05a2a', pantalon: '#2a3a5a', cheveux: '#5a3a1e', coiffure: 'court', taille: 0.78 };   // comme au camp
// Mathis à la vigie : d'abord sous la table du poste radio, puis sur tes talons
const ICI = { flag: 'mathis_parti', pasFlag: 'mathis_trouve' }, RETROUVE = { flag: 'mathis_trouve', pasFlag: 'retour_vu' };

export default plan({
  id: 'vigie_barben', nom: 'La vigie de la crête', exterieur: true, abords: false, version: 1, typeButin: 'nature',
  sansSanitaires: true,   // une tour de guet : le guetteur descendait derrière les chênes (tools/verifier_realisme.mjs)
  pool: ['errant'], morts: { n: [0, 0] }, mortsDehorsSeulement: true,
}, (p) => {
  const e = p.etage('rdc', 'Le sommet de la crête', W, H, { sol: 'cailloux', monte: 'cabine' });
  const r = e.rng;
  e.taches('herbe_seche', 1, 1, W - 2, H - 2, 0.3, 2);
  e.taches('terre', 1, 1, W - 2, H - 2, 0.06, 1.4);
  e.semer('gravillons', 1, 1, W - 2, H - 2, 80);
  e.semer('herbes', 1, 1, W - 2, H - 2, 40);
  // le chemin qui monte du pare-feu
  e.chemin('terre', [[24, 39], [24, 31], [23, 25], [23, 22]], 2);

  // ======================= Le pied de la vigie =======================
  const pied = e.piece(21, 15, 6, 6, { nom: 'Le pied de la vigie', sol: 'beton', mur: 'pierre', toit: 'terrasse', sombre: 1,
    portes: [{ cote: 's', a: 1, nom: 'la porte de la vigie', verrou: { flag: 'vigie_libre' },
      message: 'La porte est verrouillée de l’intérieur. Derrière, quelqu’un retient son souffle. Tant que ce mort sera là, Mathis n’ouvrira pas.' }],
    fenetres: [{ cote: 'e', a: 1 }] });
  e.escalier('monte', pied.x1 - 1, pied.y0, 2, 2);
  e.objet('armoire', pied.x0, pied.y0, { w: 1, h: 2, rot: 1, nom: 'le placard du guetteur', conteneur: { nom: 'le placard du guetteur', items: [{ id: 'gourde', qty: 1 }, { id: 'barre_cereales', qty: 2 }], table: null } });
  e.objet('lit_camp', pied.x0, pied.y1 - 1, { nom: 'le lit de camp du guetteur', message: 'Le lit de camp est fait au carré, la couverture tirée. Le guetteur est parti sans défaire son lit.' });

  // la citerne des pompiers
  e.objet('fut', 31, 22, { w: 2, h: 2, nom: 'la citerne des pompiers', eau: true, conteneur: false, message: 'Une citerne verte pour les camions-citernes, à moitié pleine d’une eau verte qui sent la vase.' });
  e.objetSol('pelle', 30, 23, 1);   // posée contre la citerne : la scène d'arrivée la montre (vig_arrivee)
  e.objet('poteau', 18, 18, { nom: 'l’antenne de la vigie', message: 'Un mât d’antenne haubané, au pied de la tour. Le câble qui descend vers la cabine pend, coupé net à hauteur d’homme. Le vent ne coupe pas les câbles comme ça.' });
  // le mort qui frappe à la porte : un randonneur, monté derrière l'enfant. Il ne voit que la porte (il te tourne le dos) ;
  // sa mort pose vigie_libre, qui déverrouille la porte.
  e.zombie('errant', 23, 21, { etat: 'cogne', dir: -Math.PI / 2, si: { flag: 'mathis_parti', pasFlag: 'vigie_libre' }, flagMort: 'vigie_libre' });

  // ======================= La garrigue du sommet =======================
  const libre = (x, y) => !(x >= 17 && x <= 30 && y >= 12 && y <= 25) && !(Math.abs(x - 24) < 3 && y > 24) && !(x >= 29 && x <= 34 && y >= 20 && y <= 25);
  for (let y = 1; y < H - 1; y += 3) for (let x = 1; x < W - 1; x += 3) {
    const tx = x + Math.floor(r() * 2), ty = y + Math.floor(r() * 2);
    if (!libre(tx, ty) || r() < 0.45) continue;
    const v = r();
    e.objet(v < 0.5 ? 'buisson' : v < 0.75 ? 'romarin' : v < 0.9 ? 'chene_vert' : 'pin', tx, ty);
  }
  e.nommer(10, 30, 'La crête', { exterieur: true });

  // ======================= Arriver, redescendre =======================
  e.entree('pare_feu', 24, 34);
  e.entree('defaut', 24, 34);
  e.declencheur(21, 37, 6, 2, { scene: 'vig_redescendre', unique: false, si: RETROUVE });
  e.sortie(21, H - 1, 6, 1, { si: { flag: 'debut_fini' }, message: 'Le chemin redescend vers le pare-feu et le camp. Tu ne repartiras pas sans Mathis.' });

  // ======================= La cabine (étage) =======================
  const c = p.etage('cabine', 'La cabine de la vigie', W, H, { sol: null, descend: 'rdc' });
  const cab = c.piece(21, 15, 6, 6, { nom: 'La cabine du guetteur', sol: 'planches', mur: 'beton', toit: 'tole', sombre: 0,
    fenetres: [{ cote: 'n', a: 0, l: 4 }, { cote: 's', a: 0, l: 4 }, { cote: 'o', a: 0, l: 4 }, { cote: 'e', a: 2, l: 2 }] });
  c.escalier('descend', cab.x1 - 1, cab.y0, 2, 2);
  c.objet('bureau', cab.x0, cab.y0 + 1, { w: 1, h: 2, rot: 1, nom: 'le poste radio des pompiers', marqueur: 'radio_vigie', conteneur: false });
  c.document('doc_cahier_guetteur', cab.x0 + 1, cab.y0 + 2);
  c.objet('chaise', cab.x0 + 1, cab.y0 + 1);
  c.objet('table_ronde', cab.x0 + 1, cab.y1, { nom: 'la table d’orientation', conteneur: false, message: 'Une table d’orientation en lave émaillée : Salon, La Barben, Vernègues, la Sainte-Victoire, les Alpilles, l’étang de Berre. Les noms sont usés par les doigts.' });
  c.objetSol('jumelles', cab.x0 + 2, cab.y1, 1);
  // Mathis : sous la table du poste radio, le combiné dans les mains ; puis il te suit jusqu'au camp
  c.pnj('vig_mathis', cab.x0 + 1, cab.y0 + 3, { nom: 'Mathis', style: MATHIS, dir: 0, si: ICI,
    vie: { vitesse: 0.5, moments: [{ a: [cab.x0 + 1.5, cab.y0 + 3.5], dir: 0, pose: 'accroupi', tremble: true, ms: [30000, 60000] }] },
    repliques: ['J’ai appelé papa. Ça marche pas.'] });
  c.pnj('vig_mathis_suit', cab.x0 + 1, cab.y0 + 3, { nom: 'Mathis', style: MATHIS, dir: 0, si: RETROUVE,
    vie: { suit: 'joueur', vitesse: 3.5, distance: 1.5 },
    repliques: ['On rentre ?', 'Tu crois qu’elle est fâchée ?', 'J’ai pas eu peur. Enfin si. Un peu.'] });
  c.declencheur(cab.x0, cab.y0, cab.w, cab.h, { scene: 'vig_mathis', unique: true, si: ICI });
});

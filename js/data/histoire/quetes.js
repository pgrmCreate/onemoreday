// ============ QUÊTES (docs/HISTOIRE.md §6) ============
// Une quête « principale » par acte (q_refuge → q_crau → q_chute → q_brume → q_pont) : le HUD montre l'objectif de la
// principale du chapitre le plus avancé. Les dispersés de l'acte V ont chacun leur petite quête secondaire.
// Convention : la condition { quete: ['id', 'etape'] } est vraie si l'étape COURANTE de la quête est 'etape'.
// `heures` d'une étape : la carte n'y mène qu'à ces heures-là (générique, voir js/travel/carte.js).

export const QUETES = {
  // Le début (docs/HISTOIRE_DEBUT_V3.md) : pas de « Nouvel objectif » — chaque étape porte une pensée du personnage, dite
  // une fois (js/ui/notif.js) ; l'objectif reste lisible dans le menu Objectifs.
  q_debut: {
    titre: 'Le bois', chapitre: 0, principale: true,
    etapes: {
      // le premier soir, un didacticiel : le fourgon, du bois mort pour le tas (René le demande), un coin pour la nuit, dormir.
      // court : les deux ou trois mots du petit panneau de l'écran quand aucune mission ne les donne (js/game/missions.js).
      fourgon:    { objectif: 'Fouiller l’arrière du fourgon et prendre le sac et la bâche', lieu: 'bois_barben', court: 'L’arrière du fourgon',
                    pensee: 'Le moteur ne repartira pas ce soir. L’arrière du fourgon d’abord : il doit rester un sac et une bâche.' },
      bois:       { objectif: 'Ramasser du bois mort au pied des pins et le poser sur le tas, près du creux, avant la nuit', lieu: 'bois_barben', court: 'Le tas de bois',
                    pensee: 'René m’a demandé de ramasser du bois mort et de le poser sur le tas, près du creux, avant qu’il fasse nuit. Il y a des branches au pied des pins.' },
      coin:       { objectif: 'Monter ton coin pour la nuit près du camp : un toit de bâche et un lit de feuilles', lieu: 'bois_barben', court: 'Un coin pour la nuit',
                    pensee: 'Le jour baisse. Il me faut un toit pour la nuit, et autre chose que la terre pour m’allonger : des branches, des fibres, des feuilles.' },
      dormir:     { objectif: 'Dormir sur ton lit de feuilles', lieu: 'bois_barben', court: 'Dormir',
                    pensee: 'Je ne tiens plus debout. Tout le monde s’installe : il faut que je dorme, moi aussi.' },
      // le jour 2 (refonte du 1er déc. 2026) : au réveil, Mathis a disparu ; on le retrouve à la vigie ; au retour, le camp
      // est vide ; on part le jour même pour Vernègues. Les étapes de l'ancien début (vivres, camp, nuit, vigie_haut,
      // chercher, nuit3…) n'existent plus : une partie qui s'y trouvait est ramenée ici au chargement (js/core/state.js).
      traces:     { objectif: 'Suivre les traces de Mathis jusqu’au pare-feu, au nord de la piste, à l’est du fourgon', lieu: 'bois_barben', court: 'Les traces de Mathis',
                    pensee: 'Des traces de petites baskets, vers le pare-feu. Il est monté seul.' },
      vigie:      { objectif: 'Retrouver Mathis à la vigie, en haut du pare-feu', lieu: 'vigie_barben', court: 'Retrouver Mathis' },
      retour:     { objectif: 'Redescendre au camp avec Mathis, par le chemin qui part au sud de la tour', lieu: 'bois_barben', court: 'Redescendre au camp' },
      depart:     { objectif: 'Parler à René : le fourgon et la moitié du groupe ont disparu', lieu: 'bois_barben', court: 'Le camp vide' },
      route:      { objectif: 'Partir pour le Vieux-Vernègues avec René, Laura et Mathis', lieu: 'vernegues', court: 'Partir pour Vernègues',
                    pensee: 'Vernègues. Dix kilomètres, avec un vieux, une blessée et un enfant.' },
      fin:        { objectif: 'Le Refuge du Vieux-Vernègues' },
    },
  },
  q_refuge: {
    titre: 'Le Refuge', chapitre: 1, principale: true,
    etapes: {
      arrivee:     { objectif: 'Te présenter à la porte Notre-Dame du Refuge, à Miramas-le-Vieux', lieu: 'miramas_le_vieux' },
      quarantaine: { objectif: 'Passer la nuit en quarantaine dans la tour-porte', lieu: 'miramas_le_vieux' },
      corvees:     { objectif: 'Avant la nuit : remonter l’eau du puits, et fermer la brèche du rempart nord avec Rudy', lieu: 'miramas_le_vieux' },
      garde:       { objectif: 'Monter la garde à la brèche avec Rudy jusqu’à deux heures du matin', lieu: 'miramas_le_vieux' },
      fin:         { objectif: 'Suivre Fernand jusqu’à la bergerie de Cabassole' },
    },
  },
  q_crau: {
    titre: 'La bergerie', chapitre: 2, principale: true,
    etapes: {
      route:    { objectif: 'Suivre Fernand jusqu’à la bergerie de Cabassole, dans la Crau', lieu: 'bergerie' },
      bergerie: { objectif: 'Trouver les antibiotiques de Gérard dans la bergerie de Cabassole', lieu: 'bergerie' },
      nuit:     { objectif: 'Passer la nuit au mas avec Fernand : on rentrera à l’aube', lieu: 'bergerie' },
      retour:   { objectif: 'Rentrer au Refuge avec Fernand', lieu: 'miramas_le_vieux' },
      fin:      { objectif: 'Défendre le Refuge' },
    },
  },
  q_chute: {
    titre: 'La chute', chapitre: 3, principale: true,
    etapes: {
      siege: { objectif: 'Tenir le rempart avec les autres : les morts montent', lieu: 'miramas_le_vieux' },
      fuir:  { objectif: 'Le Refuge est perdu : fuir par la poterne, au sud du village', lieu: 'miramas_le_vieux' },
      fin:   { objectif: 'Rejoindre la Poudrerie de Saint-Chamas' },
    },
  },
  q_brume: {
    titre: 'La brume', chapitre: 4, principale: true,
    etapes: {
      poudrerie: { objectif: 'Descendre jusqu’à la Poudrerie de Saint-Chamas, au bord de l’étang', lieu: 'saint_chamas' },
      attendre:  { objectif: 'Attendre les autres à la Poudrerie, comme l’a demandé Hélène', lieu: 'saint_chamas' },
      fuir:      { objectif: 'La brume monte : grimper jusqu’à Cornillon-Confoux, le village perché', lieu: 'cornillon' },
      fin:       { objectif: 'Passer la nuit à Cornillon, au-dessus de la brume' },
    },
  },
  q_pont: {
    titre: 'Le pont', chapitre: 5, principale: true,
    etapes: {
      preparer: { objectif: 'Être au pont de Mallemort le mercredi 7 octobre avant 6 h : l’armée ne l’ouvre qu’une heure. Ceux de Cornillon partiront le mardi soir.', lieu: 'mallemort' },
      attendre: { objectif: 'Attendre l’aube au bord du pont de Mallemort', lieu: 'mallemort' },
      dernier:  { objectif: 'Dernière chance : être au pont de Mallemort le mercredi 14 octobre avant 6 h', lieu: 'mallemort' },
      fin:      { objectif: 'Le pont est derrière toi' },
    },
  },
  q_bastien: {
    titre: 'Bastien', chapitre: 5, principale: false,
    etapes: {
      debut: { objectif: 'Retrouver Bastien : il a fui vers Istres, où vit sa sœur', lieu: 'istres' },
      fin:   { objectif: 'Tu sais ce qu’est devenu Bastien' },
    },
  },
  q_karine: {
    titre: 'Karine et Noa', chapitre: 5, principale: false,
    etapes: {
      debut:  { objectif: 'Retrouver Karine et Noa : Karine parlait d’un meunier, à Grans', lieu: 'grans' },
      soigner: { objectif: 'Rapporter des antibiotiques à Noa, au moulin de Grans', lieu: 'grans' },
      fin:    { objectif: 'Tu sais ce que sont devenues Karine et Noa' },
    },
  },
  q_rudy: {
    titre: 'Rudy', chapitre: 5, principale: false,
    etapes: {
      debut:   { objectif: 'Retrouver Rudy et son camion : il voulait prendre l’autoroute à Lançon', lieu: 'lancon' },
      gasoil:  { objectif: 'Rapporter vingt litres de gasoil à Rudy, au péage de Lançon', lieu: 'lancon' },
      fin:     { objectif: 'Tu as décidé du sort de Rudy' },
    },
  },
};

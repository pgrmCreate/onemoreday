// ============ LE DÉBUT — « Le bois » (docs/HISTOIRE_DEBUT_V3.md §3, quête q_debut) ============
// Le fourgon en panne sur la piste du bois de la Barben, un coin pour la nuit. Au réveil, Mathis a disparu : on suit ses
// traces jusqu'à la vigie, où un mort frappe à la porte de la tour. Quand on redescend avec lui, le fourgon et la moitié du
// groupe ne sont plus là. Le transistor de René capte le Refuge ; la route de Vernègues ; la porte.
// (Refonte du 1er déc. 2026, demandée par le propriétaire : le début tient en deux jours — docs/RETOURS_JOUEUR.md #76.)
// Règles du propriétaire (RETOURS_JOUEUR #55-62) : au plus trois échanges par scène, pas d'interrogatoire, les gens ne
// parlent que si l'on va vers eux ; on fait les choses dans le monde, une scène ne les fait jamais à ta place.
// Préfixes : bb_ (le bois), vig_ (la vigie), rv_ (la route, rencontres de voyage). Format : docs/REFONTE.md §4.5.
// Charte : docs/CHARTE_ECRITURE.md (récit fluide, phrases liées, sensations par le personnage). Genre : {masculin|féminin}.

// Ce qu'on lit en quittant le camp, que l'on parte tout de suite (bb_radio) ou un peu plus tard (bb_rene_depart).
const DEPART = 'René coupe une branche de chêne vert pour Laura, qui ne pose presque plus le pied par terre. Mathis roule la couverture de sa mère et la prend sous son bras.\n\nAvant de tourner le dos à la piste, René regarde la place vide du fourgon, et il crache par terre. « Dix kilomètres. À notre pas, on y sera pour la nuit. »';
const EFFETS_DEPART = { flag: 'depart_vernegues', voyage: { vers: 'vernegues', indication: true }, journal: 'Nous partons pour le Vieux-Vernègues, à pied, par les vignes et le temple de Château-Bas : René, Laura, Mathis et moi.' };
// Ce qui te reste en tête, le soir, à la porte du Refuge (les trois façons de finir la nuit s'achèvent là-dessus).
const CE_SOIR = 'tu penses au fourgon, à Sandrine au bord de la piste, au câble coupé net de la vigie, et aux traces de gros pneus qui repartaient vers l’est. Tu ne sais toujours pas ce qui est arrivé au camp, mais tu sais que ce n’étaient pas les morts.';

export const SCENES_DEBUT = {

  // ─────────────────────────── CO-OP : le second joueur ───────────────────────────
  bb_coop: {
    illu: null, musique: 'sombre', orateur: null,
    texte: 'Ça fait deux jours que les gens du fourgon se sont arrêtés pour vous prendre, {coequipier} et toi, au bord de la route de Pélissanne. Six inconnus qui roulaient tous feux éteints se sont serrés à l’arrière pour vous faire de la place, sans poser de questions.\n\nCe soir, pour éviter les morts de la nationale, Thierry a pris une piste de pompiers à travers le bois. Le moteur a toussé au milieu des pins et il s’est tu. Pendant un bon moment, personne n’a rien dit.',
    choix: [{ label: 'Descendre du fourgon', suivant: '#fin' }],
  },

  // ─────────────────────────── RENÉ ───────────────────────────
  // Le vieux du coin : ancien guetteur des pompiers, mauvais genou. Il veille sur le camp.
  bb_rene: {
    illu: null, musique: null, orateur: 'René',
    texte: 'Le vieux est assis sur une souche, une canne de châtaignier entre les genoux. Il a une veste kaki trop grande, avec un écusson des pompiers forestiers à moitié décousu, et il regarde le bois comme on regarde la mer.',
    choix: [
      {
        label: 'Lui demander qui il est', si: { pasFlag: 'rene_presente' },
        texte: '« René. J’ai été guetteur à la vigie pendant vingt-deux étés, là-haut, sur la crête. Je voyais les fumées avant tout le monde. Le poste radio y est toujours, il marche sur batterie : le pitchoun n’arrête pas de m’en parler. » Il tapote son genou. « Moi, je ne monte plus nulle part. Ils m’ont ramassé à Pélissanne, avec la petite blessée. Sans eux, je serais encore assis devant ma porte. »',
        effets: { flag: 'rene_presente' }, suivant: 'bb_rene',
      },
      {
        label: 'Lui demander quoi faire', si: { quete: ['q_debut', 'fourgon'] },
        texte: '« Commence par l’arrière du fourgon. Il y a le vieux sac d’école du petit, Sandrine dit que tu peux le prendre, et une bâche que Thierry garde pour ses chantiers. » Il regarde le jour baisser entre les pins. « Prends ce qui peut servir et reviens me voir. Sans sac, tu ne porteras pas grand-chose. »',
        suivant: 'bb_rene',
      },
      {
        label: 'Parler du bois', si: { quete: ['q_debut', 'bois'] },
        texte: '« Ramasse du bois mort au pied des pins et pose-le sur le tas, à côté du creux. » Il lève les yeux vers le ciel qui s’éteint entre les branches. « On n’allumera rien ce soir : un feu, la nuit, ça se voit de loin. Mais demain, on en aura besoin, et ça t’occupera les mains. »',
        suivant: 'bb_rene',
      },
      {
        label: 'Parler de la nuit', si: { quete: ['q_debut', 'coin'] },
        texte: '« Tends ta bâche sur quatre branches, liées avec des fibres. Il y en a sur les buissons, tu n’as qu’à en couper un. » Il tapote la terre du bout de sa canne. « Et ne couche pas là-dessus : le sol te prend toute ta chaleur, tu ne fermeras pas l’œil. Ramasse des feuilles, fais-t’en un lit sous la bâche. C’est pas grand-chose, mais tu dormiras. »',
        suivant: 'bb_rene',
      },
      {
        label: 'Parler de Mathis', si: { quete: ['q_debut', 'traces'] },
        texte: '« Le pare-feu, c’est la bande d’herbe sèche qui monte entre les pins, de l’autre côté de la piste, un peu plus loin vers l’est. Ses traces y vont tout droit. » Il serre le pommeau de sa canne. « La porte de la tour ne ferme pas à clé. S’il a eu peur, il est monté dans la cabine : de là-haut, on voit venir. »',
        suivant: 'bb_rene',
      },
      {
        label: 'Parler du fourgon', si: { pasFlag: 'mathis_parti' },
        texte: '« Thierry dit que c’est la pompe, ou le filtre. Moi, je dis qu’il n’y a plus de gasoil propre nulle part depuis trois semaines, et qu’il a rempli son réservoir avec n’importe quoi. » Il montre la piste du bout de sa canne. « Ce soir, on dort ici. J’ai tendu un fil en travers, là-bas, avec deux boîtes : si quelque chose passe, on l’entendra. »',
        suivant: 'bb_rene',
      },
      {
        label: 'Lui demander ce qu’il y a autour', si: { pasFlag: 'mathis_parti' },
        texte: '« La piste, tu la connais : d’un côté Pélissanne et ses morts, de l’autre des kilomètres de pins. » Sa canne montre le sud. « En bas du sentier, il y a le mas des Arnaud, ses vignes, son puits. Ils étaient vieux, tous les deux. S’ils sont encore là, ils ne sont plus eux-mêmes. » La canne passe au nord-est, de l’autre côté de la piste. « Et là, le pare-feu, qui monte droit à la vigie. Une heure de marche, pour des jambes qui marchent. »',
        suivant: 'bb_rene',
      },
      { label: 'Le laisser', suivant: '#fin' },
    ],
  },

  // ─────────────────────────── LAURA ───────────────────────────
  bb_laura: {
    illu: null, musique: null, orateur: 'Laura',
    texte: 'La jeune femme est allongée sur une couverture, adossée à un pin, un tee-shirt noué autour de la jambe gauche. Elle a une vingtaine d’années, un sweat de la fac d’Aix, et les lèvres desséchées par la fièvre. Quand tu t’approches, elle tire la couverture sur sa jambe.\n\n« C’est du barbelé, dit-elle avant que tu aies ouvert la bouche. Je me suis accrochée en sautant une clôture, à Pélissanne. Je te jure que c’est du barbelé. »',
    choix: [
      {
        label: 'Regarder sa jambe', si: { pasFlag: 'laura_jambe_vue' },
        texte: 'Elle hésite, puis elle te laisse dénouer le tee-shirt. Sur le mollet, il y a une plaie en croissant, profonde, aux bords violacés, qui suinte un peu. Ça pourrait être un fil de fer qui a déchiré la chair en tournant. Ça pourrait aussi être autre chose.\n\nTu renoues le tee-shirt. Elle te regarde faire, et aucun de vous deux ne dit rien.',
        effets: { flag: 'laura_jambe_vue' }, suivant: '#fin',
      },
      {
        label: 'Lui demander d’où elle vient',
        texte: '« D’Aix. J’étais en master de lettres, je rentrais chez mes parents à Salon pour le week-end. » Elle sourit à moitié. « C’était le premier week-end de septembre. Je suis jamais arrivée. »',
        suivant: '#fin',
      },
      { label: 'La laisser se reposer', suivant: '#fin' },
    ],
  },

  // ─────────────────────────── LE MATIN DU JOUR 2 : Mathis a disparu ───────────────────────────
  // Déclencheur : jour 2, 7 h, au réveil. Sandrine reste au camp, au cas où il redescendrait par un autre chemin : c'est
  // pour ça qu'elle sera là quand ils viendront.
  bb_reveil: {
    illu: null, musique: 'tension', orateur: null,
    texte: '« Mathis ! »\n\nC’est la voix de Sandrine qui te réveille, basse et cassée : elle n’ose pas crier, dans un bois plein de morts. Il fait à peine jour. Près du fourgon, la couverture du gamin est vide, et froide sous sa main.\n\nRené revient de la piste en boitant, avec le bâton écorcé que Mathis traînait partout. « Il est parti avant le jour. Il y a ses traces dans le pare-feu, des petites baskets, et elles montent. » Il secoue la tête. « Hier soir, il m’a demandé trois fois si le poste radio de la vigie marchait encore. Il veut appeler son père. »\n\nSandrine est déjà au bord de la piste. René lui barre le chemin avec sa canne. « Toi, tu restes. S’il redescend par le vallon pendant qu’on le cherche là-haut, il faut qu’il te trouve ici. » Et c’est toi qu’il regarde, parce que son genou ne montera pas là-haut, et que Thierry n’a pas levé le nez de son moteur.',
    choix: [
      {
        label: 'Partir chercher Mathis',
        texte: 'Sandrine te rattrape avant la piste. Elle te met dans les mains une bouteille d’eau et le pull de son fils, roulé en boule. « Il est parti en tee-shirt. » Elle cherche autre chose à dire, et ne trouve que : « Ramène-le-moi. »',
        effets: {
          flag: 'mathis_parti', objets: [['bouteille_eau', 1], ['pull_mathis', 1]], quete: ['q_debut', 'traces'],
          mission: [['clore', 'm_fourgon'], ['clore', 'm_bois'], ['clore', 'm_coin']],
          journal: 'Mathis a disparu avant le jour. René a trouvé ses traces dans le pare-feu : il est monté vers la vigie, pour appeler son père avec la radio des pompiers. Sandrine reste au camp, au cas où il redescendrait par un autre chemin. Je monte le chercher.',
        },
        suivant: '#fin',
      },
    ],
  },
  // Zone du pare-feu (marqueur 'pare_feu'), pendant l'étape « traces ».
  bb_pare_feu: {
    illu: null, musique: null, orateur: null,
    texte: 'Les petites traces quittent la piste ici et montent tout droit dans le pare-feu : une bande de cailloux et d’herbe sèche, large comme une route, entre deux murs de pins. Tout en haut, contre le ciel, tu devines le carré de la vigie.',
    choix: [
      { label: 'Monter à la vigie', effets: { quete: ['q_debut', 'vigie'], voyage: { vers: 'vigie_barben', indication: true } }, suivant: '#fin' },
      { label: 'Pas encore', suivant: '#fin' },
    ],
  },

  // ─────────────────────────── LA VIGIE ───────────────────────────
  // Déclencheur : entrée dans vigie_barben pendant l'étape « vigie ». Pendant ce temps, au camp… (camp_attaque)
  // Le mort qui frappe à la porte est celui du plan (js/data/niveaux/vigie_barben.js) : sa mort pose vigie_libre, qui
  // déverrouille la porte. C'est le premier combat du jeu.
  vig_arrivee: {
    illu: null, musique: 'tension', orateur: null,
    texte: 'Le pare-feu monte plus raide que tu ne l’aurais cru. Tu t’arrêtes deux fois pour souffler ; les petites traces, elles, ne s’arrêtent nulle part.\n\nAu sommet, le vent sent le romarin. La vigie est une tour de pierre carrée, avec une cabine vitrée tout en haut. Au pied de la tour, un homme en short de randonnée est debout contre la porte, le dos tourné. Il la frappe du plat de la main, sans force et sans arrêt, comme on frappe chez quelqu’un qui ne veut pas ouvrir. Sa nuque est grise.\n\nDerrière la vitre de la cabine, une tache orange bouge et disparaît : le tee-shirt de Mathis.\n\nÀ droite du chemin, contre la citerne des pompiers, quelqu’un a laissé une pelle.',
    choix: [
      {
        label: 'Approcher sans bruit',
        effets: {
          flag: 'camp_attaque', mission: ['accepter', 'm_vigie'], pensee: 'Il me tourne le dos. Il ne m’a pas {entendu|entendue}.',
          journal: 'En haut du pare-feu, un mort frappe à la porte de la vigie. Mathis s’est enfermé dans la tour.',
        },
        suivant: '#fin',
      },
    ],
  },
  // Déclencheur : entrée dans la cabine (zone du plan), une fois la porte libérée.
  vig_mathis: {
    illu: null, musique: 'calme', orateur: 'Mathis',
    texte: 'Mathis est assis sous la table du poste radio, les genoux contre la poitrine, le combiné serré dans les deux mains. Le fil en spirale lui pend entre les doigts. Sur le poste, un voyant vert est allumé.\n\n« J’ai appelé papa », dit-il, presque sans voix. « J’ai dit mon nom, et La Barben, et que le fourgon est cassé. Ça fait même pas de bruit. »\n\nIl dit vrai : le poste ne grésille pas. Tu suis le câble de l’antenne jusqu’à la fenêtre. Dehors, il pend le long du mur, coupé net à hauteur d’homme.\n\nPar les vitres, on voit tout le pays. Au sud-ouest, Salon fume encore. Au nord, sur une colline pelée, il y a un village en ruines, sans un toit. Un filet de fumée monte au-dessus, bien droit, en plein jour : là-bas, quelqu’un entretient un feu.',
    choix: [
      {
        label: 'Lui tendre son pull',
        texte: 'Il l’enfile à l’envers, s’en aperçoit, et le garde comme ça. « Elle est fâchée, maman ? » Tu lui dis que non, qu’elle l’attend. Il repose le combiné sur son socle, bien droit, puis il te prend la main.',
        effets: {
          flag: 'mathis_trouve', retirer: [['pull_mathis', 1]], quete: ['q_debut', 'retour'], pensee: 'Ce câble, ce n’est pas le vent qui l’a coupé.',
          journal: 'J’ai retrouvé Mathis dans la cabine de la vigie. Il a essayé d’appeler son père avec la radio des pompiers, mais le poste ne capte rien : le câble de l’antenne a été coupé net. De là-haut, on voit Salon qui fume, et au nord, un filet de fumée au-dessus d’un village en ruines.',
        },
        suivant: '#fin',
      },
    ],
  },
  // Marqueur 'radio_vigie' (le poste radio de la cabine), une fois Mathis retrouvé.
  vig_radio: {
    illu: null, musique: null, orateur: null,
    texte: 'Le poste des pompiers est un gros boîtier gris, avec un combiné au bout d’un fil en spirale. Le voyant vert dit que la batterie tient encore. Tu prends le combiné à ton tour, tu appuies sur le bouton, et tu dis où vous êtes, combien vous êtes, qu’il y a un enfant et une blessée.\n\nPersonne ne répond. Il n’y a même pas un souffle dans l’écouteur.',
    choix: [
      { label: 'Reposer le combiné', effets: { flag: 'radio_vigie_vue' }, suivant: '#fin' },
    ],
  },
  // Zone au bout du chemin (plan de la vigie), une fois Mathis retrouvé.
  vig_redescendre: {
    illu: null, musique: null, orateur: null,
    texte: 'Le pare-feu redescend vers la piste. Mathis s’est arrêté au bord et regarde en bas, là où le camp se cache sous les pins.',
    choix: [
      { label: 'Redescendre au camp', effets: { voyage: { vers: 'bois_barben', indication: true } }, suivant: '#fin' },
      { label: 'Rester encore un peu', suivant: '#fin' },
    ],
  },

  // ─────────────────────────── LE RETOUR ───────────────────────────
  // Zone du camp et du bas du pare-feu (plan du bois), au retour de la vigie.
  bb_retour: {
    illu: null, musique: 'sombre', orateur: null,
    texte: 'Au bas du pare-feu, Mathis lâche ta main et part en courant vers la piste. Il s’arrête net au bord.\n\nLe fourgon n’est plus là. Il reste une tache d’huile à sa place, et personne autour : ni Thierry sous son capot, ni Martine devant la caisse, ni Sandrine au bord de la piste.\n\n« Maman ? »\n\nSous son pin, René est assis par terre, une main contre le front. Du sang a séché sur sa joue jusque dans son col, et il met du temps à te reconnaître. « Ils sont partis. Thierry a dû finir par le faire démarrer… Je ne sais pas. J’ai pris un coup sur la tête. Un mort, je crois. Quand je me suis relevé, il n’y avait plus le fourgon. »',
    choix: [
      {
        label: 'Aller voir René',
        effets: {
          flag: 'retour_vu', quete: ['q_debut', 'depart'], pensee: 'Sandrine ne serait jamais partie sans lui.',
          journal: 'Quand nous sommes redescendus de la vigie, le fourgon n’était plus là. Thierry, Martine et Sandrine ont disparu avec lui. René a une plaie au front et ne se souvient de presque rien. Laura n’a pas bougé de sa couverture.',
        },
        suivant: '#fin',
      },
    ],
  },
  bb_rene_apres: {
    illu: null, musique: null, orateur: 'René',
    texte: 'René s’est adossé à son pin, sa canne en travers des genoux. Il a essuyé le sang de son visage avec sa manche, mais pas celui de son col.',
    choix: [
      {
        label: 'Lui demander ce qu’il a vu',
        texte: '« Un moteur. Pas le nôtre : un gros diesel, qui tournait rond. » Il touche son front et grimace. « J’étais au fil, je surveillais la piste. Après, j’étais par terre, la tête qui sonnait. Un mort m’a fait tomber, sûrement. Qu’est-ce que tu veux que ce soit d’autre ? »',
        suivant: 'bb_rene_apres',
      },
      {
        label: 'Lui parler de Sandrine',
        texte: '« Elle n’a pas quitté le bord de la piste de toute la matinée. Elle regardait le pare-feu. » Il baisse la voix, à cause du petit. « Elle ne serait jamais montée dans ce fourgon sans lui. Pas de son plein gré. »',
        suivant: 'bb_rene_apres',
      },
      { label: 'Lui demander ce qu’on fait maintenant', suivant: 'bb_radio' },
      { label: 'Le laisser', suivant: '#fin' },
    ],
  },
  // Le transistor de René : la voix du Refuge. On part le jour même.
  bb_radio: {
    illu: null, musique: 'sombre', orateur: 'René',
    texte: '« Maintenant ? » René fouille la poche de sa veste et en sort un petit transistor gris, de ceux qu’on pose sur un rebord de fenêtre. « Je l’écoute tous les soirs, pour la météo. Il n’y a plus de météo, mais l’habitude… Je l’ai allumé tout à l’heure, pour ne pas penser. Écoute. »\n\nIl tourne la molette d’un quart de tour. Sous le grésillement, il y a une voix de jeune fille, faible, un peu nasillarde : « … Ici le Refuge du Vieux-Vernègues. Nous accueillons les survivants. Montez par le chemin du château, jusqu’à la porte de la chapelle. Montrez vos mains. » Un silence, et le message recommence, mot pour mot.\n\n« Vernègues, dit René. Le village en ruines, sur sa colline. » Tu lui parles de la fumée que tu as vue de la vigie, et il hoche la tête. « Dix kilomètres par les vignes. Avec mon genou et la jambe de la petite, il faut partir maintenant si on veut y être avant la nuit. »',
    choix: [
      {
        label: 'Partir pour Vernègues', texte: DEPART,
        effets: {
          flags: { radio_refuge: true }, decouvrir: ['vernegues'], quete: ['q_debut', 'route'], ...EFFETS_DEPART,
          journal: 'Le transistor de René capte une voix de jeune fille : « Ici le Refuge du Vieux-Vernègues. Nous accueillons les survivants. » C’était donc ça, la fumée que j’ai vue de la vigie. Nous partons tout de suite, à pied, par les vignes et le temple de Château-Bas : René, Laura, Mathis et moi.',
        },
        suivant: '#fin',
      },
      {
        label: 'Prendre d’abord quelques affaires',
        effets: {
          flag: 'radio_refuge', decouvrir: ['vernegues'], quete: ['q_debut', 'route'],
          journal: 'Le transistor de René capte une voix de jeune fille : « Ici le Refuge du Vieux-Vernègues. Nous accueillons les survivants. » C’était donc ça, la fumée que j’ai vue de la vigie. René veut partir avant midi. Je lui dirai quand je serai {prêt|prête}.',
        },
        suivant: '#fin',
      },
    ],
  },
  // René, tant qu'on n'est pas parti (marqueur 'rene_apres', une fois le Refuge entendu).
  bb_rene_depart: {
    illu: null, musique: null, orateur: 'René',
    texte: 'René s’appuie sur sa canne et regarde le soleil, déjà haut. « Quand tu veux. Mais pas trop tard : je ne veux pas marcher de nuit avec eux. »',
    choix: [
      { label: 'Partir pour Vernègues', texte: DEPART, effets: EFFETS_DEPART, suivant: '#fin' },
      { label: 'Encore un moment', suivant: '#fin' },
    ],
  },
  bb_laura_apres: {
    illu: null, musique: null, orateur: 'Laura',
    texte: 'Laura n’a pas bougé de sa couverture. Elle tremble, alors qu’il ne fait pas froid, et elle te prend le poignet quand tu te penches sur elle.\n\n« C’étaient pas des morts, souffle-t-elle. Ils parlaient. Il y en a un qui riait. » Ses yeux brillent de fièvre. « Sandrine appelait le petit, et puis elle n’a plus appelé. Tu me crois, toi ? »',
    choix: [
      { label: 'Lui dire que tu la crois', texte: 'Elle lâche ton poignet. Ses épaules retombent un peu. « Alors je suis pas folle. » Elle remonte la couverture jusqu’à son menton et ne te quitte plus des yeux.',
        effets: { flag: 'laura_crue' }, suivant: '#fin' },
      { label: 'Lui dire qu’elle a de la fièvre', texte: '« J’ai de la fièvre, oui. J’ai pas rêvé pour autant. » Elle lâche ton poignet et se tourne vers les pins.', suivant: '#fin' },
    ],
  },
  bb_mathis_apres: {
    illu: null, musique: null, orateur: 'Mathis',
    texte: 'Mathis s’est assis là où sa mère a dormi, sur la couverture qu’elle a laissée. Il a remis son pull à l’endroit.',
    choix: [
      {
        label: 'Lui dire que ce n’est pas sa faute',
        texte: '« Si j’étais pas monté, elle serait là. » Il arrache des brins d’herbe, un par un, et il en fait un petit tas entre ses baskets.',
        suivant: '#fin',
      },
      {
        label: 'Lui parler de sa mère',
        texte: '« Elle va revenir. Elle a laissé sa couverture, alors elle va revenir la chercher. » Il lève la tête vers toi. « Hein ? »',
        suivant: '#fin',
      },
      { label: 'Le laisser tranquille', suivant: '#fin' },
    ],
  },

  // ─────────────────────────── LA ROUTE DE VERNÈGUES (rencontres de voyage) ───────────────────────────
  rv_chateau_bas: {
    illu: 'plaine_route', musique: 'calme', orateur: null,
    texte: 'Au milieu des vignes de Château-Bas, il y a un temple romain, ou ce qu’il en reste : une colonne debout, un morceau de mur, des blocs couchés dans l’herbe. Vous vous arrêtez à l’ombre de la colonne, parce que Laura ne peut plus avancer.\n\nMathis fait le tour des pierres en comptant ses pas, puis il revient s’asseoir près de René. « Maman, elle sera à Vernègues ? » René regarde la colonne. « Peut-être, pitchoun. »',
    choix: [
      { label: 'Laisser Laura se reposer une heure', effets: { tempsMin: 60, journal: 'Nous nous sommes arrêtés au temple romain de Château-Bas, au milieu des vignes. Laura ne tient presque plus debout. Mathis a demandé si sa mère serait à Vernègues.' }, suivant: '#fin' },
      { label: 'Repartir tout de suite', suivant: '#fin' },
    ],
  },
  rv_village_neuf: {
    illu: 'plaine_route', musique: 'tension', orateur: null,
    texte: 'Le village neuf de Vernègues est au pied de la colline, et il est plein de morts. Ils sont une dizaine dans la grand-rue, debout entre les voitures, immobiles, la tête tournée vers quelque chose que tu ne vois pas. Au-dessus des toits, sur la colline, tu reconnais les ruines et le filet de fumée.\n\nRené pose la main sur l’épaule de Mathis. « Par la grand-rue, c’est cinq minutes. Par les vergers, c’est une heure, et Laura ne tiendra pas une heure de plus. »',
    choix: [
      { label: 'Traverser la grand-rue en silence', effets: { combat: { zombies: ['errant', 'errant'] }, journal: 'Nous avons traversé le village neuf de Vernègues par la grand-rue, au milieu des morts. Deux nous ont vus.' }, suivant: '#fin' },
      { label: 'Contourner par les vergers', effets: { tempsMin: 60, fatigue: -10, journal: 'Nous avons contourné le village neuf de Vernègues par les vergers. Laura a marché une heure de plus, appuyée sur moi.' }, suivant: '#fin' },
    ],
  },

  // ─────────────────────────── LA PORTE ───────────────────────────
  // effetsEntree : on a marché toute la journée au pas de Laura et de René ; on arrive au coucher du soleil.
  rv_porte_vernegues: {
    illu: 'nuit_campagne', musique: 'tension', orateur: null, effetsEntree: { jusqua: 19 },
    texte: 'Le chemin monte entre les ruines, des murs sans toit où poussent des figuiers. Le soleil se couche quand vous arrivez devant la chapelle, dont la porte est murée de parpaings jusqu’à hauteur d’homme. Une lampe s’allume au-dessus et vous prend en plein visage.\n\n« Stop ! Montrez vos mains ! » C’est une voix d’homme, vieille et rauque. Vous levez les mains, vous remontez vos manches, et vous tournez vos bras dans la lumière, l’un après l’autre. Mathis le fait aussi, très sérieusement, comme s’il avait toujours su qu’il faudrait le faire.\n\nPuis la lampe s’arrête sur la jambe de Laura, et elle ne bouge plus. « Elle, qu’est-ce qu’elle a, à la jambe ? »\n\nÀ côté de toi, René plisse les yeux vers la lumière. « Lucien ? C’est toi, Lucien ? » La lampe tremble un peu. « René… » La voix reprend, plus basse : « René, je peux pas laisser entrer quelqu’un avec une jambe comme ça. Tu le sais. »',
    choix: [
      { label: 'Jurer que c’est du barbelé', effets: { flag: 'laura_quarantaine', journal: 'À la porte du Refuge du Vieux-Vernègues, j’ai juré que Laura s’était blessée avec du barbelé. On l’a mise en quarantaine dans une cave, seule. René connaît le guetteur de la porte : Lucien, celui de la vigie.' }, suivant: 'rv_porte_barbele' },
      { label: 'Entrer, et laisser Laura dehors', effets: { flag: 'laura_dehors', journal: 'À la porte du Refuge du Vieux-Vernègues, on n’a pas voulu de Laura à cause de sa jambe. Je suis {entré|entrée} avec René et Mathis, et je l’ai laissée dehors, assise sur une pierre.' }, suivant: 'rv_porte_dehors' },
      { label: 'Rester dehors avec elle', effets: { flag: 'reste_avec_laura', journal: 'À la porte du Refuge du Vieux-Vernègues, on n’a pas voulu de Laura à cause de sa jambe. René et Mathis sont entrés. Moi, je suis {resté|restée} dehors avec elle, contre le mur de la chapelle.' }, suivant: 'rv_porte_reste' },
    ],
  },
  // Les trois façons de finir la nuit à la porte : chacune dit ce qui s'est passé, puis ce qui reste (le début s'arrête ici).
  rv_porte_barbele: {
    illu: 'nuit_campagne', musique: 'sombre', orateur: null,
    texte: 'Tu dis que c’est du barbelé, une clôture à Pélissanne, que tu as vu la plaie, que tu en es {sûr|sûre}. Tu le dis trop vite, et tout le monde l’entend. Là-haut, on discute à voix basse derrière les parpaings.\n\n« Quarantaine, dit enfin Lucien. Elle passe la nuit dans la cave à côté, seule, enfermée, et si elle a encore de la fièvre demain, elle repart. » Laura serre ta main à te faire mal. Elle la lâche, et elle suit l’homme qui descend lui ouvrir la cave.\n\nCette nuit-là, pour la première fois depuis longtemps, il y a des murs entre toi et les morts. Ce ne sont que des ruines couvertes de bâches, mais quelqu’un veille dessus. Mathis s’endort contre René, la couverture de sa mère serrée contre lui. Toi, ' + CE_SOIR,
    choix: [{ label: 'Continuer', effets: { flag: 'fin_debut' }, suivant: '#fin' }],
  },
  rv_porte_dehors: {
    illu: 'nuit_campagne', musique: 'sombre', orateur: null,
    texte: 'Tu ne dis rien. René non plus. Laura comprend avant tout le monde : elle lâche ton bras, et elle s’assoit sur une pierre au bord du chemin, sa canne en travers des genoux, comme René au camp. « Ça va, dit-elle. Allez-y. Je vais attendre un peu, et je verrai demain. »\n\nCette nuit-là, pour la première fois depuis longtemps, il y a des murs entre toi et les morts, et Laura est de l’autre côté. Mathis s’endort contre René, la couverture de sa mère serrée contre lui. Toi, tu ne dors pas : ' + CE_SOIR,
    choix: [{ label: 'Continuer', effets: { flag: 'fin_debut' }, suivant: '#fin' }],
  },
  rv_porte_reste: {
    illu: 'nuit_campagne', musique: 'sombre', orateur: null,
    texte: '« Alors je reste avec elle cette nuit », dis-tu. René ne répond pas tout de suite. Il pousse Mathis vers la porte, et le petit se retourne trois fois avant de disparaître derrière les parpaings.\n\nTu t’assois contre le mur de la chapelle, Laura contre ton épaule, tandis que la nuit tombe sur les ruines. Au bout d’un moment, quelqu’un fait descendre au bout d’une corde une couverture et une bouteille d’eau. Il n’y a qu’un mur entre toi et les morts, cette nuit, et tu es du mauvais côté.\n\nLaura finit par s’endormir. Toi, ' + CE_SOIR,
    choix: [{ label: 'Continuer', effets: { flag: 'fin_debut' }, suivant: '#fin' }],
  },
};


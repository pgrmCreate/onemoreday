// ============ L'AIDE « ? » — comment s'y prendre, objectif par objectif, et les bases du jeu ============
// Demande du propriétaire (docs/RETOURS_JOUEUR.md #77) : un petit point d'interrogation à côté de l'objectif, qui dit quoi
// faire pour chaque mission et qui explique un peu, au début, comment le jeu marche.
// Clé : 'mission:étape' (m_bois:0) pour une étape de mission, 'quête:étape' (q_debut:dormir) pour une étape de quête.
// Une ligne est une phrase, ou { pc, tactile } quand le geste n'est pas le même au clavier et au doigt (RETOURS_JOUEUR P9 :
// les touches sur PC seulement, le nom du bouton sur téléphone). Accords : {masculin|féminin}.
// Règles d'écriture : P9 (phrases complètes, une idée par phrase, la chose puis le geste). Trois à cinq lignes par objectif.
// Lecture : js/game/aide.js. Affichage : la carte du « ? » (js/explore/aide_carte.js) et le journal (onglet Objectifs).

export const AIDE_BASES = {
  titre: 'Comment on joue',
  lignes: [
    { pc: 'Tu te déplaces avec Z, Q, S, D. Ton personnage regarde là où est la souris.',
      tactile: 'Pose le pouce n’importe où sur l’écran et fais-le glisser : tu marches dans cette direction.' },
    { pc: 'Près d’une chose ou de quelqu’un, une action s’écrit en bas de l’écran. Appuie sur E pour la faire.',
      tactile: 'Près d’une chose ou de quelqu’un, le bouton Interagir dit ce que tu peux faire. Touche-le.' },
    { pc: 'Quand plusieurs actions sont possibles au même endroit, G en ouvre la liste.',
      tactile: 'Quand plusieurs actions sont possibles au même endroit, un petit rond à côté du bouton en ouvre la liste.' },
    { pc: 'Pour ramasser ce qui est par terre, mets-toi dessus et appuie sur P.',
      tactile: 'Pour ramasser ce qui est par terre, mets-toi dessus et touche la petite icône à gauche de la loupe, en bas à droite. Elle s’éclaire quand quelque chose traîne autour de toi.' },
    'Les boutons ronds en haut à droite ouvrent ton corps, ton sac, ce que tu peux construire, ton journal et le menu.',
    'Sous ces boutons, un petit panneau dit ton objectif. Le « ? » à côté explique comment t’y prendre.',
    { pc: 'La partie se sauvegarde toute seule. La touche H affiche toutes les commandes.', tactile: 'La partie se sauvegarde toute seule.' },
  ],
};

export const AIDES = {
  // ─────────── Le premier soir ───────────
  'm_fourgon:0': {
    lignes: [
      'Le fourgon blanc est sur la piste, à gauche de l’endroit où tu arrives. Son arrière est du côté opposé au capot levé.',
      { pc: 'Quand « Fouiller l’arrière du fourgon » s’affiche en bas de l’écran, appuie sur E et attends : les objets apparaissent un par un.',
        tactile: 'Quand le bouton dit « Fouiller l’arrière du fourgon », touche-le et attends : les objets apparaissent un par un.' },
      'Prends d’abord le sac d’écolier avec « Porter » : il se met sur ton dos. Sans sac, tu n’as que tes poches, et la bâche n’y rentre pas.',
      'Prends ensuite la bâche. Le reste peut servir, mais rien ne t’oblige à le prendre.',
    ],
  },
  'm_bois:0': {
    lignes: [
      'Il faut cinq morceaux de bois mort, branches ou brindilles. Il y en a par terre, au pied des pins, tout autour du camp.',
      { pc: 'Mets-toi sur le bois et appuie sur P. Dans la fenêtre « Par terre », « Tout prendre » le met dans ton sac.',
        tactile: 'Mets-toi sur le bois et touche la petite icône à gauche de la loupe, en bas à droite. Dans la fenêtre « Par terre », « Tout prendre » le met dans ton sac.' },
      'Une branche est longue : ton sac n’en prend que trois. Les brindilles tiennent moins de place. Sac plein, « En main » te laisse en porter une de plus.',
      { pc: 'Le tas de bois est au sud-est du camp, près des gros pins. Devant lui, appuie sur E : « Poser du bois sur le tas ».',
        tactile: 'Le tas de bois est au sud-est du camp, près des gros pins. Devant lui, touche le bouton « Poser du bois sur le tas ».' },
      'Dans la page qui s’ouvre, tes affaires sont à gauche et le tas à droite. Choisis une ligne de bois : toute la pile part sur le tas.',
    ],
  },
  'm_coin:0': {
    lignes: [
      'Il te faut un toit de bâche (ta bâche, 4 branches, 2 fibres végétales) et un lit de feuilles (4 brassées de feuilles, 2 branches).',
      'Les branches sont au pied des pins. Les feuilles mortes et les fibres sont par terre près des buissons, autour du camp.',
      'Tu n’as pas à tout porter : ce qui est par terre à portée de main compte aussi. Pose ton bois là où tu veux dormir, et bâtis à côté.',
      { pc: 'Ouvre Construire, le bouton aux briques en haut à droite. Choisis « Toit de bâche », puis « Placer » : vise un endroit libre tout près de toi et clique.',
        tactile: 'Ouvre Construire, le bouton aux briques en haut à droite. Choisis « Toit de bâche », puis « Placer » : touche un endroit libre tout près de toi, puis le bouton Poser.' },
      'Ne bouge pas pendant que tu bâtis. Fais ensuite le lit de feuilles de la même façon, sous le toit de préférence.',
    ],
  },
  'q_debut:dormir': {
    lignes: [
      { pc: 'Approche-toi de ton lit de feuilles et appuie sur E : « Dormir sur le lit de feuilles ».',
        tactile: 'Approche-toi de ton lit de feuilles et touche le bouton « Dormir sur le lit de feuilles ».' },
      'Choisis « Dormir jusqu’au réveil ». René veille sur le camp : cette nuit, tu ne risques rien.',
      'Plus tard, tu ne dormiras bien que sur un vrai couchage, au calme et à l’abri.',
    ],
  },

  // ─────────── Le jour 2 : Mathis ───────────
  'q_debut:traces': {
    lignes: [
      'Le pare-feu est la large bande d’herbe sèche qui monte vers le nord, de l’autre côté de la piste. Depuis le fourgon, suis la piste vers l’est : Sandrine attend au pied.',
      'Entre dans le pare-feu et monte. Le jeu te propose alors de partir pour la vigie.',
      'Avant de partir, tu peux boire, ou parler à René : il connaît la tour.',
    ],
  },
  'q_debut:vigie': {
    lignes: ['La vigie est en haut du pare-feu. Mathis y est monté seul : cherche-le dans la tour.'],
  },
  'm_vigie:0': {
    lignes: [
      'C’est ton premier mort. Il frappe à la porte et te tourne le dos : tant que tu restes derrière lui, il ne te voit pas.',
      { pc: 'Arme-toi d’abord. Une pelle est posée contre la citerne verte, à droite du chemin : mets-toi dessus, appuie sur P et choisis « En main ».',
        tactile: 'Arme-toi d’abord. Une pelle est posée contre la citerne verte, à droite du chemin : mets-toi dessus, touche la petite icône à gauche de la loupe et choisis « En main ».' },
      { pc: 'Approche-toi de son dos sans courir et frappe d’un clic gauche. Un coup dans le dos, quand il ne t’a pas {vu|vue}, compte triple.',
        tactile: 'Approche-toi de son dos sans courir et touche Frapper. Un coup dans le dos, quand il ne t’a pas {vu|vue}, compte triple.' },
      { pc: 'S’il se retourne et lève les bras, recule, ou repousse-le d’un clic droit. Puis frappe encore.',
        tactile: 'S’il se retourne et lève les bras, recule, ou touche Pousser. Puis frappe encore.' },
      { pc: 'S’il t’empoigne, clique vite, plusieurs fois, pour te dégager : c’est quand il te tient qu’il mord.',
        tactile: 'S’il t’empoigne, tape vite sur le gros bouton pour te dégager : c’est quand il te tient qu’il mord.' },
    ],
  },
  'm_vigie:1': {
    lignes: [
      { pc: 'La porte de la tour est au sud. Mathis l’a déverrouillée : devant elle, appuie sur E.',
        tactile: 'La porte de la tour est au sud. Mathis l’a déverrouillée : devant elle, touche le bouton « Ouvrir la porte ».' },
      'L’escalier est au fond à droite. Mathis est dans la cabine, tout en haut.',
    ],
  },
  'q_debut:retour': {
    lignes: [
      'Mathis te suit. Redescends l’escalier et sors de la tour.',
      'Le chemin du retour part vers le sud, par où tu es {arrivé|arrivée}. Au bout, le jeu te propose de redescendre au camp.',
      'Avant de partir, tu peux fouiller le placard du guetteur, au pied de la tour, et lire son cahier, dans la cabine.',
    ],
  },
  'q_debut:retour@bois_barben': {
    lignes: [
      'Tu es en haut du pare-feu. Descends-le vers le sud jusqu’à la piste : Mathis te suit.',
      'En bas, la piste mène au camp, un peu à l’ouest.',
    ],
  },
  'q_debut:depart': {
    lignes: [
      'René est adossé à un pin, au sud de la piste. Va lui parler.',
      { pc: 'Regarde aussi autour du camp : le fil de René, les traces sur la piste, la couverture de Sandrine. E les examine.',
        tactile: 'Regarde aussi autour du camp : le fil de René, les traces sur la piste, la couverture de Sandrine. Le bouton Interagir les examine.' },
      'Il reste à manger dans la caisse du groupe, près de l’endroit où était le fourgon.',
    ],
  },
  'q_debut:route': {
    lignes: [
      'Quand tu es {prêt|prête}, parle à René et choisis « Partir pour Vernègues ».',
      'Mange et bois avant de partir : la route est longue.',
      'Le voyage se fait à pied et sans carte. Tu n’as rien à diriger, mais des choix arrivent en chemin.',
    ],
  },
};


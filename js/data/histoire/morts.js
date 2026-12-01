// ============ TEXTES DE MORT (écran de mort, selon la cause) — docs/HISTOIRE.md §4 ============
// Clés attendues par le moteur : combat, hemorragie, infection, faim, soif, maladie ; les autres sont des causes
// posées par les systèmes (rechute = le mal d'une morsure a gagné ; brume = la brume jaune, js/game/brume.js).
// Tutoiement, {masculin|féminin} si besoin.
export const MORTS = {
  combat: 'Des dents se referment sur ta gorge, et le froid monte plus vite que la douleur. Au-dessus de toi, entre leurs épaules penchées, tu vois un morceau de ciel gris qui s’éloigne.\n\nDans une heure, tu te relèveras, et tu marcheras avec eux vers le premier bruit que tu entendras.',
  hemorragie: 'Tu perds trop de sang. Derrière toi, la traînée sombre s’élargit sur le sol. Tu t’assois une minute, juste une, pour reprendre des forces, et la minute s’allonge. Le sol devient étrangement confortable.\n\nTu fermes les yeux en te disant que tu les rouvriras dans un instant.',
  infection: 'La plaie est devenue chaude, puis noire, et la fièvre ne t’a plus {quitté|quittée}. Les derniers jours, tu ne savais plus très bien où tu étais. Tu as parlé à des gens qui n’étaient pas là, des vivants et des morts, que tu confondais.\n\nUne simple boîte d’antibiotiques t’aurait {sauvé|sauvée}. Il n’y en avait plus nulle part.',
  rechute: 'La fièvre de la morsure a gagné, comme elle gagne presque toujours. Tu as senti ton cœur ralentir, puis tes pensées se défaire une à une.\n\nUn peu plus tard, ton corps se relève sans toi. Il tourne la tête vers un bruit, très loin, et il se met en marche.',
  faim: 'Tu meurs de faim. Ton corps a tout brûlé : la graisse, les muscles, et à la fin, l’envie de chercher. Tu t’allonges dans un coin tranquille, trop faible pour avoir peur, et tu rêves d’un pain rond, encore tiède dans son torchon.',
  soif: 'Tu meurs de soif. Ta langue est sèche comme du carton. Vers la fin, tu as des visions presque belles : la Fontaine Moussue coule dans ta tête, avec une eau froide et sans fin que tu es {seul|seule} à voir.',
  maladie: '{Plié|Pliée} en deux par les crampes, {vidé|vidée} par la fièvre, tu n’as plus la force de tenir une arme. Quand les morts te trouvent, tu n’es déjà plus qu’à moitié là.\n\nL’autre moitié, ils la prennent.',
  froid: 'Le mistral t’a {trouvé|trouvée} dehors, la nuit, sans abri. Ce vent sec descend de la vallée du Rhône, et il te glace peu à peu jusqu’aux os.\n\nÀ la fin, tu n’as même plus froid. Tu as seulement sommeil.',
  feu: 'Le feu court sur la colline plus vite qu’un cheval. La chaleur arrive d’abord : elle te dessèche les yeux et la gorge. Les pins éclatent autour de toi comme des bouteilles.\n\nTu n’as pas trouvé de chemin pour échapper au feu.',
  balle: 'Tu n’entends pas le coup de feu. Tu sens seulement la balle. Les planches montent vers toi, et la Durance, en dessous, roule son eau grise vers la mer sans te regarder.\n\nSur l’autre rive, un soldat note l’heure dans un carnet.',
  chute: 'La roche s’effrite sous ta main. Pendant une seconde, tu flottes au-dessus du vide, au-dessus de la plaine et de tout le reste.\n\nPuis tu tombes.',
  noyade: 'L’eau est froide, et elle t’emporte. Elle te remplit, et elle t’entraîne vers le fond, là où tout est sombre et silencieux.\n\nDans le courant, tu croises d’autres corps. Ils ne se débattent pas. Ils ont compris avant toi.',
  fauve: 'Le lion ne te déteste pas. Il a faim, c’est tout, et lui, au moins, il sait exactement ce qu’il mange.\n\nLes lions de La Barben chassent dans la garrigue depuis que leur soigneur a ouvert les enclos. Tu en as croisé un de trop près.',
  epuisement: 'Tes jambes lâchent au milieu de la route. Tu t’allonges sur le bitume encore tiède, juste une minute. Au loin, des pas traînent dans les herbes sèches, et ils se rapprochent.\n\nTu n’as plus la force d’avoir peur.',
  brume: 'Tu t’es {endormi|endormie} trop bas, ou tu as marché trop longtemps dans le jaune. Chaque inspiration t’a brûlé un peu plus, et à la fin, tes poumons se sont remplis d’eau, comme si tu te noyais au milieu d’un champ.\n\nAutour de toi, dans la brume qui sent l’eau de Javel, les morts passent sans bruit. Eux n’ont plus besoin de respirer.',
};

# One More Day — consignes du projet

**Un jeu pour téléphone, d'abord.** One More Day est fait pour Android, tenu en paysage et joué au doigt (PWA,
hors-ligne). Le PC, au clavier et à la souris, vient ensuite.

- Concevoir chaque écran pour un téléphone couché (environ 740 × 360 px CSS, et jusqu'à 667 × 375) avant de l'adapter au
  PC : cibles d'au moins 44 px, textes courts et lisibles à bout de bras, rien d'important sous les pouces.
- Toute action se fait au doigt. Un raccourci clavier n'est qu'un raccourci.
- Tester d'abord en tactile (émulation 844 × 390 et 667 × 375, ou un vrai téléphone avec `Jouer sur Android.bat`), puis
  sur PC.
- Avant de concevoir ou de modifier un niveau, un système ou un texte : `docs/RETOURS_JOUEUR.md` (principes P0 et
  suivants) et `docs/REFONTE.md` (la spécification). Les vérifications à lancer sont dans `README.md`, « Pour les
  développeurs ».

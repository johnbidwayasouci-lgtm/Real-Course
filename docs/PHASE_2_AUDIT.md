# Audit de la phase 2 — première scène 3D jouable

Date : 30 décembre 2026 — mise à jour après modularisation
Dépôt : johnbidwayasouci-lgtm/Real-Course
Branche : main
Périmètre : src/main.ts et src/style.css. Cet audit porte uniquement sur le prototype actuel ; il ne valide pas la physique automobile ni les phases ultérieures.

## Résumé

Le prototype affiche une scène alpine 3D, une voiture provisoire, une route, une caméra de poursuite, un HUD et un contrôleur arcade. Les responsabilités d'entrée et de HUD ont été extraites de `main.ts` vers `src/game/InputController.ts` et `src/game/GameHud.ts`. Les builds de ces modifications passent et le déploiement Vercel du commit `5ecd656` est READY. La phase 2 reste incomplète : les commandes tactiles n'ont pas été validées sur un vrai viewport mobile, la fin de parcours et la sortie de route restent à tester dans un navigateur.

## Éléments vérifiés

- Scène Three.js, route, terrain, arbres, montagnes et voiture rendus.
- Caméra de poursuite présente.
- Accélération, freinage, direction et redémarrage par clavier présents dans le code.
- Boutons tactiles présents dans le DOM et affichés par CSS sur pointeur coarse ou largeur <= 700 px.
- Le navigateur a confirmé que W fait passer la vitesse de 0 à 2 km/h et la progression de 3 % à 4 %.
- Après correction du seuil du rapport, un test navigateur a confirmé GEAR N -> GEAR 1 à 2 km/h, puis retour à GEAR N après décélération.
- GitHub Actions a validé les commits fb0a8c5, d5bdc72, 7cd36c7, 65d1bad, 932d222, d516f86, 9339276 et 5ecd656.
- Le déploiement Vercel du commit `5ecd656` est READY.

## Défauts classés

### Priorité haute

1. **Entrées potentiellement bloquées après perte de focus — correction implémentée, à tester.** Le commit 7cd36c7 vide les entrées sur blur et lorsque le document devient caché.
2. **Gestion tactile multi-doigt incorrecte — correction implémentée, à tester sur appareil.** Le commit 7cd36c7 sépare clavier et tactile, suit chaque pointerId et libère uniquement le pointeur concerné.

### Priorité moyenne

3. **Fin de tracé — correction implémentée, à tester.** Le commit 7cd36c7 arrête le véhicule à 100 % et affiche un message de fin ; R permet de recommencer.
4. **Sortie de route — correction implémentée, à tester.** Le déplacement latéral autorisé est élargi, un ralentissement plus fort est appliqué hors piste et un indicateur visuel apparaît.
5. **Mise à jour HUD — correction implémentée.** Les références des champs sont mises en cache à la création du HUD.
6. **État des entrées — correction implémentée.** Les entrées clavier et tactiles sont séparées.

### Priorité basse / à surveiller

7. **Pas de système de collision physique.** C'est attendu à ce stade ; les collisions réalistes appartiennent à la phase 3. Ne pas les simuler comme si elles étaient physiques.
8. **Pas de vraie marche arrière.** À traiter dans la phase 3 avec le modèle de conduite.
9. **Pas de menu pause, de caméra alternative ou de manette.** À traiter dans les phases UI/commandes prévues.
10. **Ressources procédurales provisoires.** La voiture, les arbres, les montagnes et le terrain sont des placeholders simples, pas des assets finaux.

## Derniers tests et corrections

- CI des commits 7cd36c7 et 65d1bad : succès.
- Déploiement Vercel du commit 65d1bad : READY.
- TinyFish a confirmé le rendu, W 0→2 km/h, le passage GEAR N→1 et le retour à N après décélération.
- Le commit `932d222` aligne la progression initiale à 3 %, ce qui rend le test de remise à zéro observable.
- Une nouvelle tentative TinyFish a commencé à vérifier le reset, l'accélération maintenue et la direction. La session a ensuite retourné « run not found » ; le test est donc incomplet et ne constitue pas une preuve de réussite ou d'échec.
- Les tests de sortie de route et de fin de tracé ne sont pas encore validés de bout en bout.

## Modularisation réalisée

- `src/game/InputController.ts` centralise les événements clavier, les pointeurs tactiles, le multi-touch, `blur`, `visibilitychange` et la demande de reset.
- `src/game/GameHud.ts` centralise la création et la mise à jour des éléments HUD.
- `src/main.ts` orchestre désormais ces modules avec la scène et la boucle de jeu.
- Les builds TypeScript/Vite des commits d'extraction et de raccordement sont réussis.
- La CI de la branche `dev/phase-2` passe également ; sa preview Vercel est READY.
- Cette modularisation est une amélioration de structure ; elle ne prouve pas à elle seule que les interactions sont toutes correctes sur appareil.

## Limites de validation

- Le navigateur TinyFish a confirmé le comportement desktop avec la touche W.
- Le profil de navigateur utilisé ne permettait pas de redimensionner le viewport ; les commandes tactiles et le multi-touch n'ont donc pas été exercés.
- La console DevTools n'était pas accessible dans ce test.
- Les tests sur smartphone réel, tablette et manette ne sont pas effectués.
- Les performances (FPS, mémoire, chauffe, consommation GPU) ne sont pas mesurées.

## Ordre de correction recommandé

1. Séparer les entrées clavier et tactiles, suivre les pointerId et gérer blur/visibilitychange.
2. Mettre en cache les références HUD.
3. Ajouter un état FINISH au bout du tracé et un redémarrage volontaire.
4. Rendre la sortie de route observable et cohérente sans introduire prématurément la physique Rapier.
5. Recompiler et tester les contrôles desktop.
6. Tester les contrôles tactiles dans un vrai viewport mobile et, si possible, sur un appareil réel.
7. Refaire le test navigateur après déploiement et mettre à jour la référence projet.

## Critère de clôture

La phase 2 ne sera pas déclarée terminée tant que les entrées clavier/tactiles, la caméra, la progression, la fin de tracé, le redémarrage et le comportement de sortie de route n'auront pas été vérifiés. Un build vert seul n'est pas suffisant.

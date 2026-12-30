# Real-Course — mémoire de référence du projet

Dernière mise à jour : 30 décembre 2026 — après refactorisation des modules d'entrée et du HUD

Ce document est la source de continuité du projet. Il doit être relu avant toute reprise après interruption ou changement de conversation. Il conserve le cahier des charges, les décisions techniques, la roadmap, l'état vérifié, les risques, les tests et le point exact de reprise.

## 1. Vision et objectif

Real-Course est un jeu de course automobile 3D nouvelle génération destiné au navigateur web. La direction artistique choisie est réaliste et cinématographique. L'objectif est de livrer un véritable jeu automobile complet, immersif, cohérent, stable et jouable, pas une simple démonstration visuelle.

Le jeu doit viser une qualité graphique ambitieuse sans sacrifier le gameplay, la stabilité ni les performances. Une fonctionnalité ne doit jamais être déclarée terminée si elle est seulement simulée, représentée par un placeholder ou décrite dans un document.

## 2. Cahier des charges de référence

### Direction artistique et les douze éléments visuels

Créer des véhicules sportifs détaillés, des routes réalistes, des paysages montagneux, côtiers, forestiers et urbains, avec matériaux de qualité, reflets cohérents, profondeur et caméra dynamique. Intégrer progressivement et avec mesure :

1. Bruit procédural pour les détails naturels.
2. Cartes de relief pour les terrains et variations topographiques.
3. Fissures et détails rocheux.
4. Gestion des surfaces sèches, humides et inondées.
5. Occlusion ambiante.
6. Brouillard volumétrique.
7. Environnements montagneux.
8. Éclairage dynamique et variations de luminosité.
9. Modélisation automobile détaillée.
10. Bloom.
11. Effets de vitesse, particules, projections d'eau et nitro.
12. Équilibre visuel entre couleurs, ombres, reflets, lumière et atmosphère.

Ces effets doivent apporter une amélioration visible et mesurable sans dégrader les performances. Ils ne doivent pas être ajoutés uniquement pour cocher une liste.

### Système automobile et physique

Le jeu final doit proposer accélération progressive, freinage, marche arrière, direction progressive, adhérence, dérapage contrôlé, suspension, transfert de masse, collisions, détection d'obstacles, perte de contrôle et nitro avec jauge et recharge. Les catégories de véhicules doivent présenter des caractéristiques distinctes : vitesse maximale, accélération, maniabilité, freinage et adhérence.

### Environnements, circuits et météo

Prévoir plusieurs environnements : montagne, côte/lac, forêt, ville, circuits techniques et routes rapides. Prévoir des conditions météorologiques variables : pluie, brouillard, ciel dégagé et coucher de soleil. Chaque circuit doit avoir ses caractéristiques, obstacles et conditions de conduite.

### Modes de jeu

Prévoir course rapide, championnat, contre-la-montre, course contre IA, mode libre et défis. Les adversaires IA devront suivre le circuit, dépasser, freiner, éviter les obstacles et adapter leur conduite.

### Garage et progression

Prévoir sélection et visualisation des véhicules, peinture, jantes, améliorations moteur, freinage, suspension, adhérence et nitro. Ajouter monnaie virtuelle, déblocages et progression.

### Interface, commandes, caméra et audio

Prévoir menu principal, garage, sélection des circuits et véhicules, HUD de course (vitesse, compte-tours, nitro, mini-carte, position, chronomètre), résultats et menus cohérents. Prendre en charge clavier, tactile et manette lorsque la plateforme le permet. Proposer vues arrière, rapprochée, capot et cockpit. Prévoir sons moteur et régime, freinage, pneus, collisions, nitro, pluie, environnement et musique.

### Architecture et performances

Séparer gameplay, rendu, physique, interface, audio et gestion des ressources. Prévoir composants réutilisables, chargement intelligent, LOD, optimisation des ombres/effets, collisions efficaces et plusieurs niveaux de qualité graphique. Éviter les dépendances inutiles. Maintenir une expérience stable et fluide.

## 3. Plateforme, stack et décisions techniques

- Plateforme choisie : navigateur web.
- Direction graphique choisie : réaliste.
- Dépôt : https://github.com/johnbidwayasouci-lgtm/Real-Course
- Branche de référence stable : `main`.
- Branche active de développement Phase 2 : `dev/phase-2` (créée depuis le dernier commit documenté de `main`).
- Déploiement Vercel de production : https://real-course.vercel.app
- Les prochains lots de développement doivent être poussés sur `dev/phase-2` afin de produire des previews Vercel et de ne pas publier automatiquement chaque expérimentation sur `main`.
- CI GitHub configurée pour valider les push et pull requests sur `main` et `dev/phase-2`.
- Stack initiale retenue : TypeScript + Vite + Three.js.
- Physique envisagée : Rapier 3D via @dimforge/rapier3d-compat.
- Création/édition des assets 3D : Blender envisagé.
- CI : GitHub Actions avec vérification TypeScript et build Vite.
- Vercel : hébergement/preview pour les tests. Le déploiement fait par le propriétaire ne modifie pas l'ordre de la roadmap.
- TinyFish : navigateur de test pour observer le comportement réel du site. Il complète les tests, ne remplace pas l'audit du code ni les tests sur les appareils réels.

Décision de stabilité : conserver Three.js, déjà utilisé dans le dépôt. Ne pas migrer de moteur ou réécrire l'architecture sans preuve d'un besoin technique et sans décision explicite.

## 4. Méthode de développement et critères de vérité

1. Suivre les sept phases dans l'ordre convenu.
2. Travailler par lots de taille maîtrisable.
3. Lire et comprendre le code existant avant toute modification.
4. Préserver les fonctions qui marchent ; éviter les régressions.
5. Après chaque lot, exécuter les contrôles adaptés : typecheck, build, tests navigateur et tests sur appareil quand requis.
6. Distinguer explicitement : prévu, implémenté, compilé, testé dans le navigateur, testé sur mobile/manette et validé.
7. Ne pas déclarer une phase terminée si ses critères de sortie ne sont pas satisfaits.
8. Ne pas confondre rendu visuel, build réussi et gameplay réellement fonctionnel.
9. Ne pas présenter le contrôleur arcade comme une simulation physique.
10. Ne pas remplacer une fonctionnalité fonctionnelle par un placeholder sans justification.
11. Le déploiement Vercel sert à tester ; aucune modification ne doit être publiée en production sans vérifier ce qui sera déployé et sans respecter les autorisations données.
12. Documenter les commits, les résultats de tests, les défauts connus et les décisions.

## 5. Roadmap officielle — sept phases

### Phase 1 — Architecture et choix technologiques
Définir la structure du projet, les technologies, les responsabilités des modules, les outils et les contraintes de performance.

Critère de sortie : architecture de base cohérente, stack installée, projet compilable et décisions documentées.

### Phase 2 — Première scène 3D jouable
Construire une scène de conduite de base comprenant une voiture contrôlable, une route, une caméra fonctionnelle et des commandes utilisables. Valider la boucle de jeu de base et la stabilité de la scène.

Critère de sortie : une boucle jouable et reproductible dans le navigateur, contrôles clavier et tactiles fiables, caméra et HUD cohérents, progression/redémarrage gérés, limites de route et cas d'erreur traités. Un simple chargement de scène ou un input qui modifie un compteur ne suffit pas.

### Phase 3 — Physique automobile et commandes
Intégrer réellement Rapier 3D et construire un modèle de conduite techniquement justifié : corps physique, roues/forces, suspension, adhérence, freinage, marche arrière, transfert de masse, dérapage, collisions, obstacles et nitro. Tester et régler le comportement. Les différences entre véhicules seront intégrées avec une configuration claire.

### Phase 4 — Environnements et qualité graphique
Développer les environnements et circuits variés, terrain et relief, végétation, routes, obstacles, matériaux, éclairage, météo et les douze éléments visuels. Mesurer l'impact sur les performances et adapter les niveaux de qualité.

### Phase 5 — Modes de jeu, adversaires IA et progression
Développer course rapide, championnat, contre-la-montre, mode libre et défis, adversaires IA, règles de course, résultats, monnaie et déblocages.

### Phase 6 — Garage, interface et audio
Développer le garage, sélection et personnalisation des voitures, améliorations, menus, HUD final, écrans de résultats, réglages, commandes, caméras et expérience audio.

### Phase 7 — Optimisation, tests et stabilisation
Effectuer tests de régression, compatibilité navigateurs et appareils, optimisation du rendu, mémoire, chargement, commandes et performances. Corriger les défauts et documenter les limites restantes avant la livraison.

## 6. État réel du dépôt au 30 décembre 2026

### Base technique
- Projet Vite + TypeScript strict initialisé.
- Three.js intégré pour le rendu.
- Dépendance Rapier déclarée dans package.json, mais le moteur de physique du véhicule n'est pas encore intégré.
- Scripts disponibles : dev, build, preview, typecheck.
- CI GitHub Actions : installation npm puis npm run build.

### Première scène actuellement présente
Le code est maintenant réparti entre les responsabilités suivantes :
- `src/main.ts` : initialisation Three.js, construction de la scène, route, voiture, caméra et boucle de jeu ;
- `src/game/InputController.ts` : collecte séparée des entrées clavier et multi-touch, gestion de `blur` et `visibilitychange`, demande de redémarrage ;
- `src/game/GameHud.ts` : création et mise à jour du HUD, message de fin, avertissement hors piste et boutons tactiles.

Le prototype contient :
- scène Three.js avec terrain et montagnes procédurales simples ;
- route de montagne construite avec Catmull-Rom et rubans de géométrie ;
- marquages et balises ;
- arbres procéduraux ;
- voiture provisoire assemblée avec des meshes ;
- caméra de poursuite ;
- contrôleur de conduite arcade ;
- accélération, freinage et direction ;
- HUD avec vitesse, rapport et progression ;
- commandes clavier et boutons tactiles ;
- redémarrage.

Le fichier src/style.css fournit les styles du HUD et des contrôles tactiles.

### Ce qui n'est pas encore fait
- Modèle automobile final détaillé.
- Physique Rapier du véhicule, roues/suspension/adhérence réalistes.
- Marche arrière réelle, collisions de véhicule et obstacles complets.
- Gestion robuste de sortie de piste et fin de course.
- Circuits multiples, météo et environnements avancés.
- IA, modes de jeu, garage, progression, audio et personnalisation.
- Validation complète mobile/manette et mesure de performance.

### Défauts/risques identifiés dans le prototype
- Le tracé dispose maintenant d'un état de fin et d'un message de fin ; le parcours complet doit encore être atteint en test réel.
- La détection hors route et son ralentissement ont été renforcés, mais leur comportement doit encore être testé avec une entrée maintenue.
- La conduite arcade ne représente pas une simulation physique.
- Les tests navigateur précédents n'ont pas permis d'inspecter la console JavaScript.
- Les tests sur smartphone et manette restent à effectuer.

## 7. Historique récent et preuves de validation

Commits importants :
- ddda4361625aec8d265edd585c7a6a28972637d2 — première scène de conduite arcade.
- 6a9cb91bedc037a4b8ffa064c1d1641292ddfdbe — HUD et styles responsives.
- 2944f2c5465ef93b0af0dfca4dd55cdcfff80149 — correction du workflow CI.
- fb0a8c583806e356debbdb72cbdeb9629f8f2f03 — seuil d'affichage du rapport et libération globale des commandes tactiles.
- d5bdc72bff844c7f5e1d73c1e74295fc0ce02d0e — ajout initial du document de référence.
- d516f86dce97f5edda71c6a8d8905ca34b345c64 — extraction du contrôleur d'entrées clavier/tactiles.
- 93392768f83fdef2f3d12efd897e04d094f5edb5 — extraction du HUD et des contrôles tactiles.
- 5ecd656259f2e80a23cc424861cbdf02b9db04b4 — raccordement des modules à la boucle de jeu.
- 070b6307c65f3df1132367c3e2720e16751db7af — création de la branche de travail et documentation du flux preview.
- 5b10bb6bce82efd217ea5787bde99a83c5581761 — activation de la CI sur la branche `dev/phase-2`.

Validations :
- CI du commit 2944f2c : succès.
- CI du commit fb0a8c5 : succès.
- CI du commit d5bdc72 : succès.
- Déploiement Vercel associé au commit d5bdc72 : READY.
- CI des commits d516f86, 9339276 et 5ecd656 : succès.
- Déploiement Vercel du commit 5ecd656 : READY.
- CI du commit `5b10bb6` sur `dev/phase-2` : succès.
- Preview Vercel de `dev/phase-2` : READY, URL `https://real-course-git-dev-phase-2-johnbidwayasouci-6199s-projects.vercel.app`.
- Un test navigateur sur https://real-course.vercel.app a confirmé l'affichage de la scène 3D, de la voiture et du HUD. La touche W a fait évoluer la vitesse de 0 à 2 km/h et la progression de route de 3 % à 4 %. Aucun écran vide ni chevauchement évident du HUD n'a été observé.
- Le test navigateur a été effectué avant la correction fb0a8c5. Il faut refaire un test ciblé sur le dernier déploiement pour confirmer le rapport et les contrôles tactiles.
- Le test précédent n'a pas validé la console JavaScript, les performances mobiles, la physique, les collisions ni l'ensemble des commandes.

## 8. Point exact de reprise

Phase active : phase 2 — première scène 3D jouable.

La phase 1 a sa base technique et ses choix principaux. Une première scène existe, mais la phase 2 n'est pas terminée. Ne pas recommencer de zéro et ne pas passer directement à la phase 3.

Ordre de travail immédiat :
1. La CI et le déploiement Vercel du commit `5ecd656` sont confirmés réussis ; la branche de travail `dev/phase-2` dispose maintenant de sa CI et d'une preview Vercel READY.
2. Refaire un test navigateur sur le déploiement actuel : redémarrage R, commandes clavier, fin de parcours et reprise après redémarrage. Une tentative TinyFish approfondie a perdu son identifiant en cours d'exécution ; aucun résultat final ne doit lui être attribué.
3. Tester les boutons tactiles et le multi-touch sur un vrai viewport mobile ou un appareil réel.
4. Vérifier caméra, HUD, focus/blur, sortie de route et stabilité après les corrections et la modularisation.
5. Exécuter typecheck/build et les tests navigateur après chaque lot.
6. Mettre à jour ce document et déclarer la phase 2 terminée seulement lorsque ses critères de sortie sont atteints.
7. Commencer ensuite seulement la phase 3 : intégration réelle de Rapier et physique automobile.

## 9. Règle de reprise de conversation

Lors d'une reprise, lire ce document, consulter le dernier état du dépôt et les derniers résultats CI/Vercel. Les données actuelles du dépôt et les tests les plus récents priment sur les observations historiques. Ne jamais inventer un état, une fonctionnalité ou une validation. Mettre à jour cette référence à chaque jalon important.

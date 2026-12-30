# Real-Course — référence de continuité du projet

Dernière mise à jour : 30 décembre 2026

Ce document est la référence de continuité du projet. Il sert à reprendre le travail sans perdre la roadmap, l'état réel du code ni les décisions prises. Le contenu doit être mis à jour à chaque jalon important.

## 1. Vision et objectif

Real-Course est un jeu de course automobile 3D destiné au navigateur web. La direction visuelle visée est réaliste. L'objectif est de construire progressivement un véritable jeu de course jouable, stable et performant, pas une simple scène 3D de démonstration.

## 2. Dépôt et environnement

- Dépôt : https://github.com/johnbidwayasouci-lgtm/Real-Course
- Branche de travail : `main`
- URL publique Vercel : https://real-course.vercel.app
- Stack actuellement présente dans le dépôt : TypeScript, Vite, Three.js.
- Physique prévue : Rapier 3D (@dimforge/rapier3d-compat), à intégrer réellement lors de la phase physique.
- Ressources 3D : modèles et environnements à produire ou intégrer progressivement, Blender étant l'outil envisagé pour les assets.
- GitHub Actions : workflow de build et vérification TypeScript.
- Vercel et TinyFish : outils de déploiement, d'observation et de test. Leur utilisation par le propriétaire ne change pas la roadmap et ne signifie pas qu'une phase est terminée.

Note de décision : Babylon.js avait été évoqué dans les premières discussions, mais le dépôt initialisé et le prototype existant utilisent Three.js. Ne pas remplacer le moteur graphique sans raison technique démontrée et décision explicite.

## 3. Règles de développement non négociables

1. Suivre les phases dans l'ordre. Ne pas passer à la phase suivante simplement parce qu'une scène s'affiche ou qu'un build réussit.
2. Valider réellement chaque phase avant de la déclarer terminée.
3. Distinguer clairement : implémenté, compilé, testé dans le navigateur, testé sur mobile et validé.
4. Ne jamais présenter une fonctionnalité simulée ou provisoire comme une fonctionnalité complète.
5. Préserver le code et les fonctions qui marchent. Toute modification doit avoir une justification et éviter les régressions.
6. Procéder par lots limités, relire les changements, compiler et tester après chaque lot.
7. Ne pas publier une modification en production sans vérifier ce qui sera déployé. Le déploiement Vercel existant sert au suivi et aux essais ; il ne remplace pas les validations.
8. Garder un journal de commits, de tests, de problèmes connus et de décisions.
9. En cas de limite de contexte d'une conversation, reprendre à partir de ce document et du dernier état vérifié du dépôt, et non d'une supposition.

## 4. Roadmap convenue en huit phases

### Phase 1 — Prototype jouable
Construire et valider la boucle de conduite de base :
- circuit de montagne exploitable ;
- voiture contrôlable ;
- caméra de poursuite dynamique ;
- accélération, freinage et direction cohérents ;
- commandes clavier et tactiles ;
- indicateur de vitesse et informations de conduite ;
- redémarrage ;
- détection et réaction aux limites de route / collisions de base ;
- comportement stable et compréhensible dans le navigateur.

Critère de sortie : le prototype doit être jouable de bout en bout, les commandes doivent être fiables, les états HUD cohérents, les limites de route gérées et les tests navigateur/écrans cibles documentés. Une scène qui se charge et un bouton qui réagit ne suffisent pas.

### Phase 2 — Physique du véhicule
Intégrer Rapier 3D et remplacer progressivement le contrôleur arcade :
- corps physique du véhicule ;
- roues et forces par roue ou modèle de véhicule techniquement justifié ;
- suspension ;
- adhérence, friction et transfert de comportement en virage ;
- accélération, freinage et direction dépendant de la vitesse ;
- collisions et comportement hors route ;
- réglages documentés et tests reproductibles.

Ne pas prétendre que Rapier est intégré tant que le véhicule utilise encore uniquement le déplacement arcade actuel.

### Phase 3 — Environnement 3D
Améliorer la piste et son environnement : terrain, relief, routes, obstacles, végétation, éléments de bord de piste et collisions environnementales. Organiser les ressources pour garder une scène maintenable.

### Phase 4 — Qualité graphique
Améliorer les matériaux, éclairages, ombres, modèles de voiture, textures, effets visuels, météo et ambiance, en surveillant les performances.

### Phase 5 — Intelligence artificielle
Ajouter des adversaires contrôlés par IA, trajectoires, dépassements, comportement de course et difficulté progressive.

### Phase 6 — Progression et carrière
Ajouter les objectifs, courses, résultats, déblocages, véhicules, circuits et progression du joueur.

### Phase 7 — Interface et immersion
Finaliser menus, réglages, HUD, audio, retours de conduite, écrans de résultats et expérience utilisateur.

### Phase 8 — Optimisation et publication
Optimiser chargement, mémoire, rendu, commandes mobiles et compatibilité navigateurs ; effectuer des tests de régression et préparer une publication stable.

## 5. État technique vérifié

### Architecture et fichiers
- Projet initialisé avec Vite et TypeScript strict.
- Three.js utilisé pour le rendu.
- Dépendance Rapier déclarée dans package.json, mais cela ne signifie pas que la physique du véhicule est déjà implémentée.
- Workflow GitHub Actions : installation npm puis `npm run build`.

### Prototype actuel
Le fichier `src/main.ts` contient :
- scène Three.js avec terrain et montagnes procédurales ;
- route de montagne construite avec une courbe Catmull-Rom et des rubans de géométrie ;
- marquages et balises ;
- arbres procéduraux ;
- voiture provisoire assemblée avec des meshes ;
- caméra de poursuite ;
- contrôleur de conduite arcade ;
- accélération, freinage et direction ;
- HUD avec vitesse, rapport et progression ;
- clavier et boutons tactiles ;
- commande de redémarrage.

### Limites connues
- La voiture est un modèle provisoire, pas un véhicule 3D final.
- La conduite est arcade et ne repose pas encore sur une simulation physique Rapier.
- Suspension, forces par roue, adhérence réaliste et collisions physiques ne sont pas encore implémentées.
- La progression redémarre automatiquement près de la fin du tracé ; il n'existe pas encore de véritable écran de fin de course.
- La scène et le comportement doivent être vérifiés sur différents écrans et appareils.
- Les performances mobiles et la console JavaScript n'ont pas encore été validées.

## 6. Derniers commits et validation

Commits importants déjà présents :
- `ddda4361625aec8d265edd585c7a6a28972637d2` — première scène de conduite arcade.
- `6a9cb91bedc037a4b8ffa064c1d1641292ddfdbe` — HUD et styles responsives.
- `2944f2c5465ef93b0af0dfca4dd55cdcfff80149` — correction du workflow CI.
- `fb0a8c583806e356debbdb72cbdeb9629f8f2f03` — correction du seuil d'affichage du rapport et libération globale des commandes tactiles.

Au 30 décembre 2026 :
- Le workflow GitHub Actions du commit `2944f2c` a réussi.
- Le workflow GitHub Actions du commit `fb0a8c5` a réussi.
- Le déploiement Vercel correspondant au commit `fb0a8c5` est READY.
- Un test navigateur sur https://real-course.vercel.app a confirmé le rendu de la scène et la réaction à la touche W : la vitesse a évolué de 0 à 2 km/h et la progression de route de 3 % à 4 %. Aucun écran vide ni chevauchement évident du HUD n'a été observé.
- Ce test n'a pas validé la console JavaScript, le mobile, la physique, les collisions ni l'ensemble des commandes. Le test a été fait sur le déploiement antérieur au commit correctif `fb0a8c5`; il faut donc refaire un contrôle ciblé sur le dernier déploiement.

## 7. Point exact de reprise

Le projet est toujours en **phase 1 — prototype jouable**. Le prototype existe et s'affiche, mais il n'est pas terminé selon les critères de sortie définis.

Ordre de reprise :
1. Vérifier le déploiement Vercel et le commit `fb0a8c5`, puis refaire le test ciblé du rapport de vitesse et des commandes tactiles.
2. Faire un audit technique du prototype actuel et dresser une liste de lacunes classées par gravité : contrôles, progression, limites de piste, caméra, HUD, responsive, erreurs et performances.
3. Corriger les lacunes de phase 1 en petits lots, sans introduire prématurément les travaux des phases suivantes.
4. Tester les commandes clavier et tactiles, les virages, le freinage, la sortie de route, le redémarrage et les formats d'écran.
5. Déclarer la phase 1 terminée uniquement lorsque ses critères de sortie sont satisfaits et documentés.
6. Seulement ensuite, commencer la phase 2 et l'intégration effective de Rapier.

## 8. Règle de continuité

Au début de toute reprise, lire ce document et comparer son état au dépôt GitHub actuel. Les commits et résultats d'outils les plus récents priment sur les anciennes observations. Mettre ce document à jour après chaque jalon majeur, en conservant les décisions antérieures utiles et en indiquant explicitement ce qui a changé.

# Real-Course

Real-Course est un jeu de course automobile 3D pour navigateur, développé avec TypeScript, Vite et Three.js. La direction visuelle visée est réaliste et cinématographique.

## État actuel

Le dépôt contient une première scène jouable de conduite arcade :
- route de montagne, terrain, montagnes et arbres procéduraux simples ;
- voiture provisoire construite avec des meshes ;
- caméra de poursuite ;
- accélération, freinage et direction arcade ;
- commandes clavier et boutons tactiles ;
- HUD avec vitesse, rapport et progression.

**Ce prototype n'est pas encore un jeu de course complet.** La physique automobile Rapier, les modèles finaux, les collisions avancées, les circuits multiples, l'IA, les modes de jeu, le garage, la progression et l'audio restent à développer.

## Technologies

- TypeScript
- Vite
- Three.js
- Rapier 3D prévu pour la phase de physique (dépendance déclarée, mais pas encore utilisée pour la conduite)

## Prérequis

- Node.js 20.19+ ou 22.12+
- npm

## Développement local

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run build
```

## Roadmap

1. Architecture et choix technologiques.
2. Première scène 3D jouable.
3. Physique automobile et commandes.
4. Environnements et qualité graphique.
5. Modes de jeu, adversaires IA et progression.
6. Garage, interface et audio.
7. Optimisation, tests et stabilisation.

## Mémoire de référence

Le cahier des charges complet, les décisions, l'état vérifié, les validations et le point exact de reprise sont maintenus dans [docs/PROJECT_REFERENCE.md](docs/PROJECT_REFERENCE.md).

Règle de développement : une fonctionnalité n'est considérée comme terminée qu'après son implémentation et une validation reproductible. Ne jamais présenter un placeholder comme un système final.

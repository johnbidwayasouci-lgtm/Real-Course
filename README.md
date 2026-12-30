# Real Course

A browser-based 3D racing game built with TypeScript, Three.js, Rapier 3D and Vite.

## Current status

Phase 1 foundation has been initialized:
- TypeScript + Vite project structure
- Three.js renderer and scene bootstrap
- Responsive canvas sizing
- Initial lighting, fog and placeholder geometry

The current scene is an engineering scaffold, **not yet a playable racing game**. Vehicle physics, driving controls, tracks, AI, garage, progression and audio are not implemented yet.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run build
```

## Planned architecture

- `src/core`: lifecycle, game loop and asset management
- `src/rendering`: renderer, lighting, post-processing and LOD
- `src/physics`: Rapier world, vehicle and collision systems
- `src/gameplay`: vehicle controller, race and progression systems
- `src/ai`: opponent driving and racing lines
- `src/environments`: track and terrain management
- `src/vehicles`: vehicle models and configuration
- `src/controls`: keyboard, touch and gamepad input
- `src/camera`: chase and alternate camera modes
- `src/audio`: engine and environment audio
- `src/ui`: menus, garage, HUD and results

## Development rule

A feature is complete only after implementation and a reproducible test. Never label a placeholder as a finished system.
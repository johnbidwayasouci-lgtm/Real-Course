export interface HudState {
  speedKmh: number;
  routePercent: number;
  gear: string;
  finished: boolean;
  offRoad: boolean;
}

/** Owns the DOM elements displayed over the 3D canvas. */
export class GameHud {
  readonly touchButtons: HTMLButtonElement[];

  private readonly speedValue: HTMLElement;
  private readonly routeValue: HTMLElement;
  private readonly gearValue: HTMLElement;
  private readonly finishMessage: HTMLElement;
  private readonly offRoadMessage: HTMLElement;

  constructor(root: HTMLDivElement) {
    const hud = document.createElement("section");
    hud.className = "hud";
    hud.innerHTML = '<div class="brand"><span class="brand-mark">RC</span><div><strong>REAL COURSE</strong><small>ALPINE DRIVE · TEST BUILD 01</small></div></div><div class="speed"><strong id="speed-value">0</strong><span>KM/H</span></div><div class="hud-bottom"><span id="gear-value">GEAR N</span><span id="route-value">ROUTE 3%</span></div>';
    root.append(hud);

    this.speedValue = this.requireElement(hud, "#speed-value");
    this.routeValue = this.requireElement(hud, "#route-value");
    this.gearValue = this.requireElement(hud, "#gear-value");

    this.finishMessage = document.createElement("div");
    this.finishMessage.className = "finish-message";
    this.finishMessage.textContent = "COURSE TERMINÉE · APPUIE SUR R POUR RECOMMENCER";
    root.append(this.finishMessage);

    this.offRoadMessage = document.createElement("div");
    this.offRoadMessage.className = "offroad-message";
    this.offRoadMessage.textContent = "HORS PISTE · RALENTISSEMENT";
    root.append(this.offRoadMessage);

    const hint = document.createElement("div");
    hint.className = "hint";
    hint.textContent = "W / ↑ accélérer   ·   S / ↓ freiner   ·   A D / ← → tourner   ·   R recommencer";
    root.append(hint);

    const controls = document.createElement("div");
    controls.className = "touch-controls";
    controls.innerHTML = '<button data-key="ArrowLeft" aria-label="Tourner à gauche">◀</button><div><button data-key="ArrowUp" aria-label="Accélérer">▲</button><button data-key="ArrowDown" aria-label="Freiner">▼</button></div><button data-key="ArrowRight" aria-label="Tourner à droite">▶</button>';
    root.append(controls);
    this.touchButtons = Array.from(controls.querySelectorAll<HTMLButtonElement>("button"));
  }

  update(state: HudState): void {
    this.speedValue.textContent = String(state.speedKmh);
    this.routeValue.textContent = state.finished ? "ROUTE 100%" : `ROUTE ${state.routePercent}%`;
    this.gearValue.textContent = `GEAR ${state.gear}`;
    this.finishMessage.classList.toggle("visible", state.finished);
    this.offRoadMessage.classList.toggle("visible", state.offRoad && !state.finished);
  }

  private requireElement(parent: ParentNode, selector: string): HTMLElement {
    const element = parent.querySelector<HTMLElement>(selector);
    if (!element) throw new Error(`HUD element not found: ${selector}`);
    return element;
  }
}

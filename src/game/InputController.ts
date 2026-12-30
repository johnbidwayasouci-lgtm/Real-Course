export interface DriveInput {
  throttle: number;
  brake: number;
  steering: number;
}

interface ButtonBinding {
  button: HTMLButtonElement;
  down: (event: PointerEvent) => void;
  up: (event: PointerEvent) => void;
  cancel: (event: PointerEvent) => void;
}

/**
 * Collects keyboard and multi-touch input without mixing their lifecycles.
 * The gameplay loop reads a normalized input snapshot once per frame.
 */
export class InputController {
  private readonly keyboardPressed = new Set<string>();
  private readonly touchPointers = new Map<number, string>();
  private readonly buttonBindings: ButtonBinding[] = [];
  private resetRequested = false;

  constructor(buttons: readonly HTMLButtonElement[]) {
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.clearInputs);
    window.addEventListener("pointerup", this.onPointerEnd);
    window.addEventListener("pointercancel", this.onPointerEnd);
    document.addEventListener("visibilitychange", this.onVisibilityChange);

    for (const button of buttons) {
      const key = button.dataset.key;
      if (!key) continue;

      const down = (event: PointerEvent): void => {
        event.preventDefault();
        try {
          button.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture can be unavailable after a browser-level cancellation.
        }
        this.touchPointers.set(event.pointerId, key);
      };
      const up = (event: PointerEvent): void => this.releasePointer(event.pointerId);
      const cancel = (event: PointerEvent): void => this.releasePointer(event.pointerId);

      button.addEventListener("pointerdown", down);
      button.addEventListener("pointerup", up);
      button.addEventListener("pointercancel", cancel);
      this.buttonBindings.push({ button, down, up, cancel });
    }
  }

  read(): DriveInput {
    const isDown = (...keys: string[]): boolean =>
      keys.some((key) =>
        this.keyboardPressed.has(key) ||
        this.keyboardPressed.has(key.toLowerCase()) ||
        Array.from(this.touchPointers.values()).includes(key)
      );

    return {
      throttle: isDown("ArrowUp", "w") ? 1 : 0,
      brake: isDown("ArrowDown", "s") ? 1 : 0,
      steering: Number(isDown("ArrowRight", "d")) - Number(isDown("ArrowLeft", "a"))
    };
  }

  consumeResetRequest(): boolean {
    const requested = this.resetRequested;
    this.resetRequested = false;
    return requested;
  }

  dispose(): void {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.clearInputs);
    window.removeEventListener("pointerup", this.onPointerEnd);
    window.removeEventListener("pointercancel", this.onPointerEnd);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);

    for (const binding of this.buttonBindings) {
      binding.button.removeEventListener("pointerdown", binding.down);
      binding.button.removeEventListener("pointerup", binding.up);
      binding.button.removeEventListener("pointercancel", binding.cancel);
    }
    this.buttonBindings.length = 0;
    this.clearInputs();
  }

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
      event.preventDefault();
    }
    this.keyboardPressed.add(event.key.toLowerCase());
    this.keyboardPressed.add(event.key);
    if (event.key.toLowerCase() === "r") this.resetRequested = true;
  };

  private readonly onKeyUp = (event: KeyboardEvent): void => {
    this.keyboardPressed.delete(event.key.toLowerCase());
    this.keyboardPressed.delete(event.key);
  };

  private readonly onPointerEnd = (event: PointerEvent): void => {
    this.releasePointer(event.pointerId);
  };

  private readonly onVisibilityChange = (): void => {
    if (document.hidden) this.clearInputs();
  };

  private releasePointer(pointerId: number): void {
    this.touchPointers.delete(pointerId);
  }

  private readonly clearInputs = (): void => {
    this.keyboardPressed.clear();
    this.touchPointers.clear();
  };
}

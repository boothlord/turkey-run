// Keyboard and pointer input controller for Turkey Run (Jump, Duck/Hide, Feather Dash, Gobble Decoy).
export function createInput(canvas, callbacks) {
  const held = new Set();
  let jumpQueued = false;
  let hideQueued = false;
  let dashQueued = false;
  let decoyQueued = false;
  let pointerDuck = false;

  const isJump = (c) => c === 'Space' || c === 'ArrowUp' || c === 'KeyW';
  const isDuck = (c) => c === 'ArrowDown' || c === 'KeyS';

  function onKeyDown(ev) {
    if (ev.repeat) return;
    callbacks.onInteract();

    if (isJump(ev.code)) {
      ev.preventDefault();
      held.add('jump');
      jumpQueued = true;
      return;
    }

    if (isDuck(ev.code)) {
      ev.preventDefault();
      held.add('duck');
      hideQueued = true;
      return;
    }

    if (ev.code === 'ShiftLeft' || ev.code === 'ShiftRight' || ev.code === 'KeyD') {
      ev.preventDefault();
      dashQueued = true;
      return;
    }

    if (ev.code === 'KeyE' || ev.code === 'KeyF') {
      ev.preventDefault();
      decoyQueued = true;
      return;
    }

    if (ev.code === 'KeyP' || ev.code === 'Escape') {
      ev.preventDefault();
      callbacks.onPause();
      return;
    }

    if (ev.code === 'KeyM') {
      ev.preventDefault();
      callbacks.onMute();
      return;
    }

    if (ev.code === 'KeyR' || ev.code === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      ev.preventDefault();
      callbacks.onStartOrRestart();
    }
  }

  function onKeyUp(ev) {
    if (isJump(ev.code)) held.delete('jump');
    if (isDuck(ev.code)) held.delete('duck');
  }

  function onPointerDown(ev) {
    if (ev.target !== canvas) return;
    callbacks.onInteract();
    const rect = canvas.getBoundingClientRect();
    const relY = (ev.clientY - rect.top) / Math.max(1, rect.height);
    if (ev.button === 2 || relY > 0.72) {
      pointerDuck = true;
      hideQueued = true;
    } else {
      jumpQueued = true;
    }
  }

  function onPointerUp() {
    pointerDuck = false;
  }

  function onContextMenu(ev) {
    if (ev.target === canvas) ev.preventDefault();
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('contextmenu', onContextMenu);

  return {
    consumeControls() {
      const result = {
        jumpPressed: jumpQueued,
        jumpHeld: held.has('jump'),
        duckHeld: held.has('duck') || pointerDuck,
        hidePressed: hideQueued,
        dashPressed: dashQueued,
        decoyPressed: decoyQueued,
      };
      jumpQueued = false;
      hideQueued = false;
      dashQueued = false;
      decoyQueued = false;
      return result;
    },
    destroy() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('contextmenu', onContextMenu);
    },
  };
}

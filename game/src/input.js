// Keyboard and pointer input controller for Turkey Run.
export function createInput(canvas, callbacks) {
  const held = new Set();
  let jumpQueued = false;
  let hideQueued = false;
  let pointerDuck = false;

  function isJumpKey(code) {
    return code === 'Space' || code === 'ArrowUp' || code === 'KeyW';
  }

  function isDuckKey(code) {
    return code === 'ArrowDown' || code === 'KeyS';
  }

  function onKeyDown(ev) {
    if (ev.repeat) return;
    callbacks.onInteract();

    if (isJumpKey(ev.code)) {
      ev.preventDefault();
      held.add('jump');
      jumpQueued = true;
      return;
    }

    if (isDuckKey(ev.code)) {
      ev.preventDefault();
      held.add('duck');
      hideQueued = true;
      return;
    }

    if (ev.code === 'ShiftLeft' || ev.code === 'ShiftRight' || ev.code === 'KeyE') {
      ev.preventDefault();
      hideQueued = true;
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
    if (isJumpKey(ev.code)) held.delete('jump');
    if (isDuckKey(ev.code)) held.delete('duck');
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
      };
      jumpQueued = false;
      hideQueued = false;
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

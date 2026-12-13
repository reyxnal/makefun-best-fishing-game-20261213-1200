// Keyboard and mouse, normalised to game coordinates (1280x800) whatever
// size the canvas is displayed at.

export function createInput(canvas, logicalW, logicalH) {
  const input = {
    keys: new Set(),
    mouse: { x: logicalW / 2, y: logicalH / 2, down: false, clicked: false },
    pressed: new Set(), // keys pressed since the last frame
  };

  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * logicalW,
      y: ((event.clientY - rect.top) / rect.height) * logicalH,
    };
  }

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if ([' ', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(key)) {
      event.preventDefault();
    }
    if (!event.repeat) input.pressed.add(key === ' ' ? 'space' : key);
    input.keys.add(key === ' ' ? 'space' : key);
  });
  window.addEventListener('keyup', (event) => {
    const key = event.key.toLowerCase();
    input.keys.delete(key === ' ' ? 'space' : key);
  });
  canvas.addEventListener('mousemove', (event) => {
    const p = toLogical(event);
    input.mouse.x = p.x; input.mouse.y = p.y;
  });
  canvas.addEventListener('mousedown', (event) => {
    const p = toLogical(event);
    input.mouse.x = p.x; input.mouse.y = p.y;
    input.mouse.down = true;
    input.mouse.clicked = true;
  });
  window.addEventListener('mouseup', () => { input.mouse.down = false; });
  canvas.addEventListener('touchstart', (event) => {
    const touch = event.touches[0];
    const p = toLogical(touch);
    input.mouse.x = p.x; input.mouse.y = p.y;
    input.mouse.down = true; input.mouse.clicked = true;
    event.preventDefault();
  }, { passive: false });
  canvas.addEventListener('touchmove', (event) => {
    const p = toLogical(event.touches[0]);
    input.mouse.x = p.x; input.mouse.y = p.y;
    event.preventDefault();
  }, { passive: false });
  canvas.addEventListener('touchend', (event) => {
    input.mouse.down = false;
    event.preventDefault();
  }, { passive: false });

  input.held = (key) => input.keys.has(key);
  input.wasPressed = (key) => input.pressed.has(key);
  input.actionHeld = () => input.keys.has('space') || input.mouse.down;
  input.actionPressed = () => input.pressed.has('space') || input.mouse.clicked;
  input.lean = () => {
    let lean = 0;
    if (input.keys.has('a') || input.keys.has('arrowleft')) lean -= 1;
    if (input.keys.has('d') || input.keys.has('arrowright')) lean += 1;
    return lean;
  };
  input.endFrame = () => {
    input.pressed.clear();
    input.mouse.clicked = false;
  };
  return input;
}

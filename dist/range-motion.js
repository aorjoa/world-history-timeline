export function createRangeMotion({
  readRange,
  onFrame,
  reducedMotion = () => false,
  requestFrame = requestAnimationFrame,
  cancelFrame = cancelAnimationFrame,
  now = () => performance.now(),
}) {
  let animation = null;
  let frame = 0;
  const sameRange = (a, b) => a.start === b.start && a.end === b.end;

  function cancel() {
    if (frame) cancelFrame(frame);
    frame = 0;
    animation = null;
  }

  function finish() {
    if (!animation) return;
    const destination = animation.to;
    cancel();
    onFrame({ ...destination }, true);
  }

  function tick(time) {
    frame = 0;
    const active = animation;
    if (!active) return;
    if (reducedMotion()) {
      finish();
      return;
    }
    const progress = Math.max(0, Math.min(1, (time - active.start) / active.duration));
    const eased = 1 - (1 - progress) ** 3;
    // Fractional years keep movement smooth, including at close zoom levels.
    onFrame(progress === 1 ? { ...active.to } : {
      start: active.from.start + (active.to.start - active.from.start) * eased,
      end: active.from.end + (active.to.end - active.from.end) * eased,
    }, progress === 1);
    if (animation !== active) return;
    if (progress === 1) animation = null;
    else frame = requestFrame(tick);
  }

  return {
    animate(destination) {
      if (animation && sameRange(animation.to, destination) && !reducedMotion()) return;
      const from = { ...readRange() };
      cancel();
      if (sameRange(from, destination)) return;
      if (reducedMotion()) {
        onFrame({ ...destination }, true);
        return;
      }
      const distance = Math.max(Math.abs(destination.start - from.start), Math.abs(destination.end - from.end));
      const size = Math.max(1, from.end - from.start);
      animation = {
        from,
        to: { ...destination },
        start: now(),
        duration: Math.min(560, 300 + Math.log2(1 + distance / size) * 70),
      };
      frame = requestFrame(tick);
    },
    cancel,
    finish,
    isAnimating: () => animation !== null,
  };
}

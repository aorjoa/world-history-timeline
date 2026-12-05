const duration = 260;

export function setSectionHeight(section, height) {
  const value = height + "px";
  section.style.setProperty("--lane-height", value);
  section.style.flex = "0 0 " + value;
  section.style.minHeight = value;
}

export function createSectionMotion({
  reducedMotion = () => false,
  beforeFrame = () => {},
  afterFrame = () => {},
  requestFrame = requestAnimationFrame,
  cancelFrame = cancelAnimationFrame,
  now = () => performance.now(),
} = {}) {
  const pending = new Map();
  let frame = 0;

  function stopFrame() {
    if (frame) cancelFrame(frame);
    frame = 0;
  }

  function finish() {
    stopFrame();
    if (!pending.size) return;
    const position = beforeFrame();
    for (const [section, animation] of pending) {
      if (section.isConnected) setSectionHeight(section, animation.to);
    }
    pending.clear();
    afterFrame(position);
  }

  function tick(time) {
    frame = 0;
    if (reducedMotion()) {
      finish();
      return;
    }
    const position = beforeFrame();
    for (const [section, animation] of pending) {
      if (!section.isConnected) {
        pending.delete(section);
        continue;
      }
      const progress = Math.max(0, Math.min(1, (time - animation.start) / duration));
      const eased = 1 - (1 - progress) ** 3;
      setSectionHeight(section, animation.from + (animation.to - animation.from) * eased);
      if (progress === 1) pending.delete(section);
    }
    afterFrame(position);
    if (pending.size) frame = requestFrame(tick);
  }

  return {
    capture: (sections) => new Map(Array.from(sections, (section) => [section, section.getBoundingClientRect().height])),
    resize(previousHeights, sections) {
      const retained = new Set(sections);
      for (const section of pending.keys()) {
        if (!retained.has(section)) pending.delete(section);
      }
      const instant = reducedMotion();
      const time = now();
      for (const section of retained) {
        const from = previousHeights.get(section);
        const to = parseFloat(section.style.getPropertyValue("--lane-height"));
        if (instant || from === undefined || !Number.isFinite(to) || Math.abs(to - from) < .5) {
          pending.delete(section);
          continue;
        }
        // Keep an unchanged destination on its original clock during continuous gestures.
        const animation = pending.get(section);
        if (!animation || Math.abs(animation.to - to) >= .5) {
          pending.set(section, { from, to, start: time });
        }
        setSectionHeight(section, from);
      }
      if (!pending.size) stopFrame();
      else if (!frame) frame = requestFrame(tick);
    },
    isAnimating: () => pending.size > 0,
    finish,
  };
}

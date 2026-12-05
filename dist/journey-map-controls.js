const zoomLevels = [1, 1.5, 2, 3, 4, 6];

function labelPosition(pin, width, height, frame, occupied) {
  const gap = 5;
  const middleX = (pin.left + pin.right - width) / 2;
  const middleY = (pin.top + pin.bottom - height) / 2;
  const candidates = [[pin.right + gap, middleY], [pin.left - width - gap, middleY],
    [middleX, pin.bottom + gap], [middleX, pin.top - height - gap]];
  return candidates.map(([left, top]) => ({ left, top, right: left + width, bottom: top + height })).find((box) =>
    box.left >= frame.left + 2 && box.top >= frame.top + 2 &&
    box.right <= frame.right - 2 && box.bottom <= frame.bottom - 2 &&
    occupied.every((other) => box.right + 2 <= other.left || box.left >= other.right + 2 ||
      box.bottom + 2 <= other.top || box.top >= other.bottom + 2));
}

export function mountMinimap(map) {
  if (!map) return;

  const viewport = map.querySelector(".detail-route-viewport");
  const scene = map.querySelector(".detail-route-scene");
  const zoomIn = map.querySelector('[data-route-zoom="in"]');
  const zoomOut = map.querySelector('[data-route-zoom="out"]');
  const reset = map.querySelector('[data-route-zoom="reset"]');
  const stops = Array.from(scene.querySelectorAll(".detail-route-pin"), (pin) => ({
    pin, label: pin.querySelector(".detail-route-label"),
  }));
  let level = 0;
  let drag = null;
  let suppressClick = false;
  let labelFrame = 0;

  function updateLabels() {
    labelFrame = 0;
    if (!level) {
      for (const { label } of stops) label.style.visibility = "hidden";
      return;
    }
    const frame = viewport.getBoundingClientRect();
    const layout = stops.map(({ pin, label }) => ({ pin, label, box: pin.getBoundingClientRect(),
      width: label.offsetWidth, height: label.offsetHeight }));
    const occupied = layout.map(({ box }) => box);
    for (const { label } of stops) label.style.visibility = "hidden";
    for (const { pin, label, box, width, height } of layout) {
      if (box.left < frame.left || box.right > frame.right || box.top < frame.top || box.bottom > frame.bottom) continue;
      const position = labelPosition(box, width, height, frame, occupied);
      if (!position) continue;
      occupied.push(position);
      label.style.left = position.left - box.left - pin.clientLeft + "px";
      label.style.top = position.top - box.top - pin.clientTop + "px";
      label.style.visibility = "visible";
    }
  }

  function scheduleLabels() {
    if (stops.length && !labelFrame) labelFrame = requestAnimationFrame(updateLabels);
  }
  const resize = new ResizeObserver(scheduleLabels);
  resize.observe(viewport);
  viewport.addEventListener("scroll", scheduleLabels, { passive: true });

  function zoom(next, anchor) {
    const previousScale = zoomLevels[level];
    level = Math.max(0, Math.min(zoomLevels.length - 1, next));
    const scale = zoomLevels[level];
    const ratio = scale / previousScale;
    const centerX = viewport.clientWidth / 2;
    const centerY = viewport.clientHeight / 2;
    const focus = !anchor && previousScale === 1 && scene.dataset.mapX !== undefined;
    const x = focus ? viewport.clientWidth * Number(scene.dataset.mapX) / 100 : viewport.scrollLeft + (anchor?.x ?? centerX);
    const y = focus ? viewport.clientHeight * Number(scene.dataset.mapY) / 100 : viewport.scrollTop + (anchor?.y ?? centerY);
    scene.style.width = scale * 100 + "%";
    viewport.scrollLeft = x * ratio - (anchor?.x ?? centerX);
    viewport.scrollTop = y * ratio - (anchor?.y ?? centerY);
    viewport.classList.toggle("is-zoomed", level > 0);
    zoomOut.disabled = level === 0;
    zoomIn.disabled = level === zoomLevels.length - 1;
    reset.disabled = level === 0;
    scheduleLabels();
  }

  zoomIn.addEventListener("click", () => zoom(level + 1));
  zoomOut.addEventListener("click", () => zoom(level - 1));
  reset.addEventListener("click", () => zoom(0));

  viewport.addEventListener("keydown", (event) => {
    if (event.target !== viewport) return;
    const next = { "+": level + 1, "=": level + 1, "-": level - 1, "0": 0 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    zoom(next);
  });

  viewport.addEventListener("wheel", (event) => {
    if (!event.ctrlKey || !event.deltaY) return;
    event.preventDefault();
    const rect = viewport.getBoundingClientRect();
    zoom(level + Math.sign(-event.deltaY), { x: event.clientX - rect.left, y: event.clientY - rect.top });
  }, { passive: false });

  viewport.addEventListener("pointerdown", (event) => {
    suppressClick = false;
    // Touch drags use native scrolling so a swipe and a tap keep their usual behavior.
    if (event.pointerType !== "mouse" || event.button !== 0 || !level) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft,
      top: viewport.scrollTop, moved: false };
  });

  viewport.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      suppressClick = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("is-dragging");
    }
    viewport.scrollLeft = drag.left - dx;
    viewport.scrollTop = drag.top - dy;
  });

  const endDrag = (event) => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    viewport.classList.remove("is-dragging");
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("lostpointercapture", endDrag);
  viewport.addEventListener("pointerleave", (event) => {
    if (!drag?.moved) endDrag(event);
  });

  viewport.addEventListener("click", (event) => {
    if (!suppressClick || !event.detail) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  return () => {
    resize.disconnect();
    cancelAnimationFrame(labelFrame);
  };
}

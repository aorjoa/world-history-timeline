// Measure using the actual lane's CSS, including responsive rules and Thai line
// breaking. Only one batch of probes exists at a time, and none request images.
export function measureLanes(layouts, makePanel, gap, readingRow) {
  const probes = [];
  const pending = [];
  function flush() {
    for (const { item, button, heading } of pending) {
      item.height = button.offsetHeight;
      item.before = heading ? heading.offsetHeight + gap * 2 : 0;
    }
    for (const { button, heading } of pending) {
      button.remove();
      heading?.parentElement.remove();
    }
    pending.length = 0;
  }
  for (const { layer, groupLayer, points } of layouts) {
    for (const item of points) {
      if (item.height) continue;
      const index = pending.length;
      let button = probes[index];
      if (!button) {
        button = document.createElement("button");
        button.style.visibility = "hidden";
        button.type = "button";
        probes.push(button);
      }
      button.className = item.clustered ? "event-button cluster-button" : "event-button";
      if (readingRow) readingRow(button, item.event, true);
      else if (item.clustered) button.textContent = item.headline;
      else {
        const childCount = item.event.noImage ? 1 : 2;
        if (button.childElementCount !== childCount) {
          button.innerHTML = (item.event.noImage ? "" : '<span class="milestone-media"></span>') +
            '<span class="milestone-copy"></span>';
        }
        button.lastElementChild.textContent = item.headline;
      }
      layer.append(button);
      let heading;
      if (item.beforePanel) {
        const section = makePanel(item.panel);
        section.style.visibility = "hidden";
        groupLayer.append(section);
        heading = section.firstElementChild;
      }
      pending.push({ item, button, heading });
      if (pending.length === 48) flush();
    }
  }
  flush();
}

export function positionLane(layout, axisY, axisInset, gap) {
  const { points, lane, bands } = layout;
  const displaced = [];
  layout.displaced = displaced;
  let bottom = 0;
  let lastCenter = axisInset;
  for (const item of points) {
    const { height, before, panel } = item;
    const y = axisY(item.axis);
    const top = Math.max(6, bottom + gap + before, y - height / 2);
    if (before) panel.top = top - before;
    if (panel) panel.bottom = top + height + gap;
    item.top = top;
    item.y = y;
    bottom = top + height;
    lastCenter = top + height / 2;
    // Dense years can push a card far below its date. Keep a single pin per
    // date on the rail even while all cards at that date are unmounted.
    if (lastCenter - y >= 7 && displaced.at(-1)?.top !== y) displaced.push({ top: y, item });
  }
  lane.style.setProperty("--card-rail-depth", lastCenter - axisInset + "px");
  for (const band of bands) {
    band.top = axisY(band.start);
    band.bottom = axisY(band.end);
  }
  return bottom;
}

// Children stay in chronological tab order. Retain overlapping nodes during
// scrolling, and never remove the button currently holding keyboard focus.
function syncLayer(layer, items, visible, create) {
  let next = layer.firstElementChild;
  for (const item of items) {
    if (!visible(item) && !item.node?.contains(document.activeElement)) {
      if (item.node) {
        if (item.node === next) next = next.nextElementSibling;
        item.node.remove();
        item.node = null;
      }
      continue;
    }
    if (!item.node) {
      item.node = create(item);
      layer.insertBefore(item.node, next);
    } else {
      next = item.node.nextElementSibling;
    }
  }
}

function makeAnchor({ top }) {
  const pin = document.createElement("span");
  pin.className = "date-anchor";
  pin.style.setProperty("--event-y", top + "px");
  return pin;
}

export function renderWindow(layouts, scroller, selectedId, makePoint, makePanel, makeBand) {
  const height = scroller.clientHeight;
  const top = scroller.scrollTop - height;
  const bottom = scroller.scrollTop + 2 * height;
  const left = scroller.scrollLeft - 160;
  const right = scroller.scrollLeft + scroller.clientWidth + 160;
  for (const layout of layouts) {
    const { layer, points, groupLayer, panels, periodLayer, bands, art, image } = layout;
    const nearby = layout.right >= left && layout.left <= right;
    if (nearby !== layout.nearby) {
      if (nearby && image) art.src = image;
      else art.removeAttribute("src");
      layout.nearby = nearby;
    }
    const intersects = item => nearby && item.bottom >= top && item.top <= bottom;
    syncLayer(periodLayer, bands, band => intersects(band) || band.era.id === selectedId, makeBand);
    syncLayer(layer, points, item => item === layout.selected ||
      (nearby && item.top + item.height >= top && item.top <= bottom), makePoint);
    syncLayer(layout.anchors, layout.displaced, ({ top: y, item }) =>
      nearby && y >= top && y <= bottom && !item.node, makeAnchor);
    const focused = layer.contains(document.activeElement)
      ? points.find(item => item.node === document.activeElement.parentElement)
      : undefined;
    syncLayer(groupLayer, panels, panel => intersects(panel) ||
      panel === layout.selected?.panel || panel === focused?.panel, makePanel);
  }
}

// The fragment carries the viewer's filters. A plain URL always opens the article.
function openSharedTimeline() {
  if (!location.hash.startsWith("#timeline?")) return;
  const view = new URLSearchParams(location.hash.slice("#timeline?".length));
  const timeline = new URL(document.querySelector(".open-timeline").href);
  for (const key of ["from", "to", "region", "groups", "topics", "perspective", "optimize"]) {
    if (view.has(key)) timeline.searchParams.set(key, view.get(key));
  }
  location.replace(timeline.href);
}
openSharedTimeline();
window.addEventListener("hashchange", openSharedTimeline);

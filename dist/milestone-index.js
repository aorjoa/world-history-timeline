// Source modules are also used by the authoring and validation tools. The
// production build replaces this entry point with the lightweight catalog.
export { events } from "./history.js";
export { thaiEvents } from "./events-th.js";
export { buddhaLifeEvents } from "./history-buddha-life.js";
import { milestoneMap } from "./milestone-maps.js";
export function mapFor(event) {
  return milestoneMap(event.id);
}

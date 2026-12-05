export function migrateLegacySpaceView(input) {
  const params = new URLSearchParams(input);
  if (params.has("groups")) params.set("groups", [...new Set(params.get("groups").split(",").map((group) => group === "others" ? "space" : group))].join(","));
  if (params.has("topics")) {
    const remaining = params.get("topics").split(",").filter((topic) => topic !== "others:space-exploration");
    if (remaining.length) params.set("topics", remaining.join(",")); else params.delete("topics");
  }
  if (params.get("perspective") === "others") params.set("perspective", "space");
  return params;
}

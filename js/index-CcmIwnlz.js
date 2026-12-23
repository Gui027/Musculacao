const canHydrateOriginalApp =
  window.location.protocol !== "file:" && window.location.pathname === "/";

if (canHydrateOriginalApp) {
  import("./index-app-original.js");
}

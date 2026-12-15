export const ROUTES = ["/", "/halls", "/rooms", "/menu", "/plan", "/contact"];

/** "#/plan?hall=X" -> { path: "/plan", params: { hall: "X" } }. Unknown paths become home. */
export function parseHash(hash) {
  const [pathPart, query = ""] = (hash || "").replace(/^#/, "").split("?");
  if (!ROUTES.includes(pathPart)) return { path: "/", params: {} };
  return { path: pathPart, params: Object.fromEntries(new URLSearchParams(query)) };
}

export function buildHash(path, params = {}) {
  const q = new URLSearchParams(params).toString().replace(/\+/g, "%20");
  return `#${path}${q ? `?${q}` : ""}`;
}

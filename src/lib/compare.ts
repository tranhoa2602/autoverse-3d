// Cars picked for /so-sanh, kept in localStorage so the pick survives navigation. Client-only.
const KEY = "av-compare";
const EVENT = "av-compare";
export const COMPARE_MAX = 3;

export function parseCompare(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string").slice(0, COMPARE_MAX) : [];
  } catch {
    return [];
  }
}

export function writeCompare(slugs: string[]) {
  localStorage.setItem(KEY, JSON.stringify(slugs.slice(0, COMPARE_MAX)));
  window.dispatchEvent(new Event(EVENT));
}

// For useSyncExternalStore: other tabs fire "storage", this tab fires EVENT.
export function subscribeCompare(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(EVENT, cb); };
}
// Snapshot must be stable between renders: return the raw string, parse in the component.
export const compareSnapshot = () => localStorage.getItem(KEY) ?? "[]";
export const compareServerSnapshot = () => "[]";
export const compareHref = (slugs: string[]) => `/so-sanh?cars=${slugs.map(encodeURIComponent).join(",")}`;

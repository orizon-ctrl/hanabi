export function readNumbers(key = "hanabi_list"): number[] {
  if (typeof window === "undefined") return [];
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "number") : [];
  } catch {
    return [];
  }
}
export function toggleNumber(n: number, key = "hanabi_list"): number[] {
  const cur = readNumbers(key);
  const next = cur.includes(n) ? cur.filter((x) => x !== n) : [n, ...cur];
  try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  return next;
}

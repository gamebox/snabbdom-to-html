/**
 * @param {Record<string|symbol, unknown>} obj
 * @param {(value: unknown, key: string|symbol) => void} fn
 */
export default function forown(obj, fn) {
  Object.getOwnPropertyNames(obj).forEach((name) => fn(obj[name], name));
  Object.getOwnPropertySymbols(obj).forEach((name) => fn(obj[name], name));
}

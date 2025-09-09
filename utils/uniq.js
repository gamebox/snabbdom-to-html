//@ts-check

const LARGE_ARRAY_LENGTH = 200;

/**
 * @param {unknown[]} arr
 * @returns {unknown[]}
 */
export default function uniq(arr) {
  /** @type {unknown[]} */
  const res = [];
  if (arr.length >= LARGE_ARRAY_LENGTH) {
    const seen = new Set();
    for (const item of arr) {
      if (seen.has(item)) {
        continue;
      }
      seen.add(item);
      res.push(item);
    }
  } else {
    for (const item of arr) {
      if (res.includes(item)) {
        continue;
      }
      res.push(item);
    }
  }
  return res;
}

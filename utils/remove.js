//@ts-check

/**
 * @param {unknown[]} arr
 * @param {(item: unknown, idx: number, array: unknown[]) => boolean} pred
 * @returns {unknown[]}
 */
export default function remove(arr, pred) {
  let len = 0;
  let next = 0;
  const removed = [];
  for (let i = 0; i < arr.length; i = i + 1) {
    let item = arr[i];
    let res = pred(item, i, arr);
    if (!res) {
      // We move items that don't match into the `next` index and increment the length.
      arr[next] = item;
      len++;
      next++;
    } else {
      removed.push(item);
    }
  }
  arr.length = len;

  return removed;
}

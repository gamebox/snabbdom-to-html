import forOwn from "../utils/forown.js";
import escape from "../utils/escape.js";

// data.dataset

/**
 * @param {import("snabbdom").VNode} vnode
 * @param {Map<string, unknown>} attributes
 */
export default function datasetModule(vnode, attributes) {
  var dataset = vnode.data?.dataset ?? {};

  forOwn(dataset, function (value, key) {
    if (
      typeof key === "symbol" ||
      !(typeof value === "string" || typeof value === "number")
    ) {
      return;
    }
    attributes.set(`data-${key}`, escape(value));
  });
}

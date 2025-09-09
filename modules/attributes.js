import forOwn from "../utils/forown.js";
import escape from "../utils/escape.js";

// data.attrs

/**
 * @param {import("snabbdom").VNode} vnode
 * @param {Map<string, unknown>} attributes
 */
export default function attrsModule(vnode, attributes) {
  var attrs = vnode.data?.attrs ?? {};

  forOwn(attrs, function (value, key) {
    if (typeof key === "symbol") {
      return;
    }
    attributes.set(key, escape(/** @type {string} */ (value)));
  });
}

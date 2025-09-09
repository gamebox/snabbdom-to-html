import forOwn from "../utils/forown.js";
import remove from "../utils/remove.js";
import uniq from "../utils/uniq.js";

/**
 * @param {import("snabbdom").VNode} vnode
 * @param {Map<string, unknown>} attributes
 */
export default function classModule(vnode, attributes) {
  var values;
  /** @type {string[]} */
  var _add = [];
  /** @type {unknown[]} */
  var _remove = [];
  var classes = vnode.data?.class ?? {};
  var existing = attributes.get("class");

  /** @type {string[]} */
  const existing_ =
    typeof existing === "string" && existing.length > 0
      ? existing.split(" ")
      : [];

  forOwn(classes, function (value, key) {
    if (typeof key === "symbol") {
      return;
    }
    if (value) {
      _add.push(key);
    } else {
      _remove.push(key);
    }
  });

  values = remove(
    uniq(/** @type {unknown[]} */ existing_.concat(_add)),
    function (value) {
      return _remove.indexOf(value) < 0;
    },
  );

  if (values.length) {
    attributes.set("class", values.join(" "));
  }
}

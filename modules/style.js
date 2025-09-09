//@ts-check

import forOwn from "../utils/forown.js";
import escape from "../utils/escape.js";
import kebabCase from "../utils/css-prop-to-kebab.js";

// data.style

/**
 * @param {import("snabbdom").VNode} vnode
 * @param {Map<string, unknown>} attributes
 */
export default function styleModule(vnode, attributes) {
  /** @type {string[]} */
  var values = [];
  var style = vnode.data?.style ?? {};

  // merge in `delayed` properties
  if (style.delayed) {
    Object.assign(style, style.delayed);
  }

  forOwn(style, function (value, key) {
    // omit hook objects
    if (
      typeof key === "string" &&
      (typeof value === "string" || typeof value === "number")
    ) {
      var kebabKey = kebabCase(key);
      values.push(
        (key.match(/^--.*/) ? "--" + kebabKey : kebabKey) +
          ": " +
          escape(value),
      );
    }
  });

  if (values.length) {
    attributes.set("style", values.join("; "));
  }
}

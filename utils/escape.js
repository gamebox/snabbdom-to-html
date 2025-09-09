//@ts-check

/**
 * @param {string|number} str
 * @returns {string}
 */
export default function escape(str) {
  if (typeof str === "number") {
    str = `${str}`;
  }
  if (!str) {
    return str;
  }
  let res = "";
  for (const char of str) {
    switch (char) {
      case "<":
        res = res + "&lt;";
        continue;
      case ">":
        res = res + "&gt;";
        continue;
      case '"':
        res = res + "&quot;";
        continue;
      case "'":
        res = res + "&#39;";
        continue;
      case "&":
        res = res + "&amp;";
        continue;
      default:
        res = res + char;
        continue;
    }
  }
  return res;
}

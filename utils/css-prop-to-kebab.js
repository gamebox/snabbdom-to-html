//@ts-check

/**
 * @param {string} propName
 * @returns {string}
 */
export default function cssPropToKebab(propName) {
  if (!propName) {
    return propName;
  }
  let res = "";
  let prev = null;
  let waitingForNextWord = false;
  let firstCharSeen = false;
  for (const char of propName) {
    if (/[A-Z]/.test(char)) {
      if (waitingForNextWord) {
        res = res + "-";
        waitingForNextWord = false;
        prev = "-";
      }
      if (firstCharSeen && prev !== "-") {
        res = res + "-";
      }
      res = res + char.toLowerCase();
      firstCharSeen = true;
      prev = char;
      continue;
    }
    if (/[a-z\-]/.test(char)) {
      if (waitingForNextWord) {
        res = res + "-";
        waitingForNextWord = false;
        prev = "-";
      }
      firstCharSeen = true;
      prev = char;
      res = res + char;
      continue;
    }
    if (firstCharSeen && prev !== "-") {
      waitingForNextWord = true;
      continue;
    }
  }
  return res;
}

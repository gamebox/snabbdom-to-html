//@ts-check

/** @typedef {{ type: "success"|"failure", name: string, assertion?: 'equals'|'doesNotThrow', args?: unknown[]}} Result */

class TestApi {
  /** @type {Result[]} */
  #results = [];
  /** @type {(results: Result[]) => void} */
  #reporter = () => {};
  /** @type {string} */
  #name = "NO NAME";

  /**
   * @constructor
   * @param {string} name
   * @param {(results: Result[]) => void} reporter
   */
  constructor(name, reporter) {
    this.#reporter = reporter;
    this.#name = name;
  }

  /**
   * @param {unknown} a
   * @param {unknown} b
   * @param {string=} context
   */
  equal(a, b, context) {
    const name = context ? `${this.#name} - ${context}` : this.#name;
    if (a !== b) {
      this.#results.push({
        type: "failure",
        assertion: "equals",
        args: [a, b],
        name,
      });
      return;
    }
    this.#results.push({ type: "success", name });
  }

  /**
   * @param {function} fn
   */
  doesNotThrow(fn) {
    try {
      fn();
      this.#results.push({ type: "success", name: this.#name });
    } catch (_) {
      this.#results.push({
        type: "failure",
        name: this.#name,
        assertion: "doesNotThrow",
      });
    }
  }

  end() {
    this.#reporter?.(this.#results);
  }
}

let failures = 0;

/**
 * @param {Result[]} results
 */
function reportResults(results) {
  results.forEach((r) => {
    if (r.type === "failure") {
      process.exitCode = 1;
      failures++;
      let msg = "assertion failed";
      switch (r.assertion ?? "") {
        case "doesNotThrow":
          msg = "The assertion was not supposed to throw, but it did";
          break;
        case "equals":
          msg = `Expected \`${r.args?.[0] ?? "null"}\`, received \`${r.args?.[1] ?? "null"}\``;
          break;
      }
      console.log("FAIL", r.name, msg);
    }
  });
}

/**
 * @param {string} name
 * @param {(t: TestApi) => void} fn
 */
export default function test(name, fn) {
  const api = new TestApi(name, reportResults);
  fn(api);
}

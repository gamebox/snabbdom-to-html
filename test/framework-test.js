import test from "./framework.js";

test("Foo", function (t) {
  t.equal(1, 1);
  t.end();
});

test("Failure", function (t) {
  t.equal(1, 2);
  t.end();
});

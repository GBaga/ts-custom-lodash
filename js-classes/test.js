const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const code = fs.readFileSync(path.join(__dirname, "index.js"), "utf8");
const testCode =
  code +
  "\nglobal.BaseBuilder = BaseBuilder;\nglobal.IntBuilder = IntBuilder;\nglobal.StringBuilder = StringBuilder;";
eval(testCode);

const rnd = IntBuilder.random(10, 100);
assert.ok(rnd >= 10 && rnd <= 100);

const intBuilder = new IntBuilder(10);
assert.strictEqual(intBuilder.queue.length, 0);

intBuilder.plus(2, 3, 2).minus(1, 2).multiply(2).divide(4).mod(3);

assert.strictEqual(intBuilder.value, 10);
assert.strictEqual(intBuilder.queue.length, 5);

const intResult = intBuilder.get();
assert.strictEqual(intResult, 1);
assert.strictEqual(intBuilder.value, 1);
assert.strictEqual(intBuilder.queue.length, 0);

const strBuilder = new StringBuilder("Hello");
assert.strictEqual(strBuilder.queue.length, 0);

strBuilder.plus(" all", "!").minus(4).multiply(3).divide(4).remove("l").sub(1, 1);

assert.strictEqual(strBuilder.value, "Hello");
assert.strictEqual(strBuilder.queue.length, 6);

const strResult = strBuilder.get();
assert.strictEqual(strResult, "e");
assert.strictEqual(strBuilder.value, "e");
assert.strictEqual(strBuilder.queue.length, 0);

const defaultInt = new IntBuilder();
assert.strictEqual(defaultInt.get(), 0);

const defaultStr = new StringBuilder();
assert.strictEqual(defaultStr.get(), "");

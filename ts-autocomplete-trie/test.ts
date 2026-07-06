import assert from "node:assert";
import { createAutoComplete } from "./index.ts";

const testData = [
  "java",
  "javascript",
  "python",
  "php",
  "ruby",
  "rust",
  "go",
  "c++",
  "c#",
  "html",
  "css",
];

const autocomplete = createAutoComplete(testData);

assert.deepStrictEqual(autocomplete("ja"), ["java", "javascript"]);
assert.deepStrictEqual(autocomplete("javas"), ["javascript"]);
assert.deepStrictEqual(autocomplete("p"), ["python", "php"]);
assert.deepStrictEqual(autocomplete("py"), ["python"]);
assert.deepStrictEqual(autocomplete("Ja"), []);
assert.deepStrictEqual(autocomplete("xyz"), []);

assert.deepStrictEqual(autocomplete("").sort(), testData.sort());

const emptyAutocomplete = createAutoComplete([]);
assert.deepStrictEqual(emptyAutocomplete("a"), []);

const singleAutocomplete = createAutoComplete(["test"]);
assert.deepStrictEqual(singleAutocomplete("t"), ["test"]);
assert.deepStrictEqual(singleAutocomplete("te"), ["test"]);
assert.deepStrictEqual(singleAutocomplete("tes"), ["test"]);
assert.deepStrictEqual(singleAutocomplete("test"), ["test"]);
assert.deepStrictEqual(singleAutocomplete("testa"), []);

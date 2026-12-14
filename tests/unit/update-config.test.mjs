import assert from "node:assert/strict";
import test from "node:test";
import { mergeConfig } from "../../scripts/lib/update-config.mjs";

const file = "data/screen/home.yaml";
const previous = `home:
  enabled: true
  terminal:
    removed: true
    menu: [about]
    custom:
`;
const local = `# Local settings
home:
  enabled: false # Keep this choice
  terminal:
    menu: []
    custom: null
`;
const incoming = `home:
  enabled: true
  terminal:
    removed: true
    menu: [about, help]
    custom: value
    extra:
      echo: echo comand
`;

test("adds new YAML keys and preserves local values and comments", () => {
  const result = mergeConfig(file, previous, local, incoming);
  assert.deepEqual(result.keys, ["home.terminal.extra"]);
  assert.equal(result.text, local + "    extra:\n      echo: echo comand\n");
  assert.deepEqual(mergeConfig(file, previous, result.text, incoming), { text: result.text, keys: [] });
});

test("reports a new YAML key whose parent is a local scalar", () => {
  assert.throws(
    () => mergeConfig(file, previous, "home:\n  terminal: false\n", incoming),
    /home\.yaml: Cannot insert home\.terminal\.extra/,
  );
});

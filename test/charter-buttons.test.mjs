// ha-* charter: no filled button. The switch chips and the pause popup's buttons are outlines on a see-through face;
// a switch that is on has an accent outline and accent text, never a fill.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

const rule = (sel) => source.match(new RegExp(`(?:^|[}\\s])${sel.replace(/[.()]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button", () => {
  for (const sel of [".sw", ".modal button.act"]) {
    assert.match(rule(sel), /background: transparent/, sel);
    assert.match(rule(sel), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color, #212121\) 18%, transparent\)/, sel);
    assert.match(rule(sel), /border-radius: 18px/, sel);
    assert.match(rule(sel), /font-weight: 500/, sel);
  }
  assert.doesNotMatch(rule(".sw.on"), /background/);
  assert.match(rule(".sw.on"), /border-color: color-mix\(in srgb, var\(--dnsf-accent\) 60%, transparent\)/);
});

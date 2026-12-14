// The Droid plugin: its marketplace lists it at the repo root, versions agree, and mcp.json starts server.mjs.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (f) => JSON.parse(readFileSync(new URL(`../${f}`, import.meta.url), "utf8"));
const pkg = read("package.json");
const plugin = read(".factory-plugin/plugin.json");
const marketplace = read(".factory-plugin/marketplace.json");
const mcp = read("mcp.json");

test("plugin version matches package.json", () => {
  assert.equal(plugin.version, pkg.version);
});

test("the marketplace is named after the repo and lists the plugin at its root", () => {
  assert.equal(marketplace.name, pkg.name);
  assert.deepEqual(
    marketplace.plugins.map((p) => [p.name, p.source]),
    [[plugin.name, "./"]],
  );
});

// Droid fails a server whose mcp.json names an unset variable, so the key comes from the inherited environment.
test("mcp.json starts server.mjs from the plugin root and names no variables", () => {
  const server = mcp.mcpServers.drex;
  assert.equal(server.command, "node");
  assert.deepEqual(server.args, ["${DROID_PLUGIN_ROOT}/server.mjs"]);
  assert.equal(server.env, undefined);
  assert.ok(existsSync(new URL("../server.mjs", import.meta.url)));
});

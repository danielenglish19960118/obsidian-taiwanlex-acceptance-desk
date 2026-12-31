// Engine tests: stub the "obsidian" module, then load the built main.js.
const Module = require("module");
const orig = Module._load;
Module._load = function (req, ...rest) {
  if (req === "obsidian") return { Plugin: class {}, ItemView: class {}, Notice: class {}, Modal: class {} };
  return orig.call(this, req, ...rest);
};
const assert = require("assert");
const plugin = require("./main.js");
const e = plugin._engine || require("./main.js")._engine;
assert(e, "engine export present");
const r = e.audit("這個軟件的視頻質量很好，地鐵也方便。掩耳盜鈴");
assert.strictEqual(r.total, 4, "flags 4 mainland terms");
assert.strictEqual(r.score, 80);
assert.strictEqual(e.applyFixes("軟件視頻地鐵"), "軟體影片捷運");
assert.strictEqual(e.audit("").score, 100);
assert(e.lookup("掩耳盜鈴").gloss.includes("bell"));
assert.strictEqual(Object.keys(e.RULES).length, 40);
assert.strictEqual(Object.keys(e.GLOSSES).length, 40);
console.log("TaiwanLex engine tests PASS");

"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = { window: {} };
const helperPath = path.join(__dirname, "..", "univ_lablink", "equipment-images.js");
vm.runInNewContext(fs.readFileSync(helperPath, "utf8"), context);
const images = context.window.LabLinkEquipmentImages;

test("fallbacks use stable equipment IDs and exact normalized aliases", () => {
  assert.equal(images.fallbackFor({ id: "EQ-003", name: "Other name" }), "/assets/centrifuge.png");
  assert.equal(images.fallbackFor({ name: " Erlenmayer Flask " }), "/assets/beaker-250ml.png");
  assert.equal(images.fallbackFor({ name: "Beaker calibration kit" }), "");
  assert.equal(images.fallbackFor({ name: "toString" }), "");
});

test("all seeded equipment IDs point to existing assets", () => {
  for (let id = 1; id <= 10; id += 1) {
    const key = "EQ-" + String(id).padStart(3, "0");
    const asset = images.fallbackFor({ id: key });
    assert.ok(asset);
    assert.ok(fs.existsSync(path.join(__dirname, "..", "univ_lablink", asset.slice("/".length))));
  }
});

test("uploaded images take precedence over built-in fallbacks", () => {
  assert.equal(images.resolve({ id: "EQ-001", image: "/uploads/custom.png" }), "/uploads/custom.png");
  assert.equal(images.resolve({ name: "Test Tubes" }), "/assets/test-tubes.png");
  assert.equal(images.resolve({ name: "Unlisted item" }), "");
});

test("a failed upload falls back once, then replaces a failed asset with a placeholder", () => {
  let onError;
  let placeholder;
  const attributes = { src: "/uploads/missing.png", "data-fallback": "/assets/microscope.png" };
  const image = {
    tagName: "IMG",
    matches: (selector) => selector === ".catalog-item-image",
    getAttribute: (name) => attributes[name] || null,
    setAttribute: (name, value) => { attributes[name] = value; },
    removeAttribute: (name) => { delete attributes[name]; },
    replaceWith: (node) => { placeholder = node; }
  };
  const container = {
    addEventListener: (type, listener, capture) => {
      assert.equal(type, "error");
      assert.equal(capture, true);
      onError = listener;
    }
  };
  images.bindFallbacks(container, ".catalog-item-image", () => ({ kind: "placeholder" }));

  onError({ target: image });
  assert.equal(attributes.src, "/assets/microscope.png");
  assert.equal(attributes["data-fallback"], undefined);
  assert.equal(placeholder, undefined);

  onError({ target: image });
  assert.deepEqual(placeholder, { kind: "placeholder" });
});

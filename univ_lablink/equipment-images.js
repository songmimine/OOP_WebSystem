(function () {
  "use strict";

  var assetRoot = "/assets/";
  var byId = {
    "EQ-001": "beaker-250ml.png",
    "EQ-002": "bunsen-burner.png",
    "EQ-003": "centrifuge.png",
    "EQ-004": "weighing-scale.png",
    "EQ-005": "ethanol.png",
    "EQ-006": "graduated-cylinder.png",
    "EQ-007": "hydrochloric-acid.png",
    "EQ-008": "hydrogen-peroxide.png",
    "EQ-009": "microscope.png",
    "EQ-010": "test-tubes.png"
  };
  var byName = {
    "beaker": "beaker-250ml.png",
    "beakers": "beaker-250ml.png",
    "erlenmayer": "beaker-250ml.png",
    "erlenmayer flask": "beaker-250ml.png",
    "erlenmeyer": "beaker-250ml.png",
    "erlenmeyer flask": "beaker-250ml.png",
    "bunsen burner": "bunsen-burner.png",
    "centrifuge": "centrifuge.png",
    "digital weighing scale": "weighing-scale.png",
    "weighing scale": "weighing-scale.png",
    "scale": "weighing-scale.png",
    "ethanol": "ethanol.png",
    "graduated cylinder": "graduated-cylinder.png",
    "graduated cylinders": "graduated-cylinder.png",
    "hydrochloric acid": "hydrochloric-acid.png",
    "hydrogen peroxide": "hydrogen-peroxide.png",
    "microscope": "microscope.png",
    "test tube": "test-tubes.png",
    "test tubes": "test-tubes.png",
    "test tube holder": "test-tube-holder.png"
  };

  function normalize(value) {
    return String(value == null ? "" : value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function getAsset(mapping, key) {
    return Object.prototype.hasOwnProperty.call(mapping, key) ? mapping[key] : "";
  }

  function fallbackFor(item) {
    if (!item) return "";
    var asset = getAsset(byId, String(item.id || "").trim().toUpperCase());
    if (!asset) {
      var name = normalize(item.name);
      var nameAndDetail = normalize((item.name || "") + " " + (item.detail || ""));
      asset = getAsset(byName, name) || getAsset(byName, nameAndDetail);
    }
    return asset ? assetRoot + asset : "";
  }

  function resolve(item) {
    var uploaded = String(item && item.image || "").trim();
    return uploaded || fallbackFor(item);
  }

  function bindFallbacks(container, selector, placeholderFactory) {
    container.addEventListener("error", function (event) {
      var image = event.target;
      if (!image || image.tagName !== "IMG" || !image.matches(selector)) return;

      var fallback = image.getAttribute("data-fallback");
      if (fallback && image.getAttribute("src") !== fallback) {
        image.removeAttribute("data-fallback");
        image.setAttribute("src", fallback);
        return;
      }
      image.replaceWith(placeholderFactory(image));
    }, true);
  }

  window.LabLinkEquipmentImages = {
    fallbackFor: fallbackFor,
    resolve: resolve,
    bindFallbacks: bindFallbacks
  };
})();

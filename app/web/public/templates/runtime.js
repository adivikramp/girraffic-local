(() => {
  /**
   * Generic template runtime.
   * Reads metadata.json to build a field → targets map.
   * On each "update-variable" postMessage, applies every target for that field.
   *
   * Target shape (from metadata.json):
   *   { selector, type, property?, pseudo?, alpha? }
   *
   * Supported types:
   *   "text"    - el[property ?? "textContent"] = val
   *   "src"     - el.src = val || el.dataset.defaultSrc
   *   "style"   - el.style[property] = val  (rgba if alpha present)
   *   "pseudo"  - injects/updates <style> for selector:pseudo { property: val }
   */

  const hexToRgb = (hex) => {
    var c = hex.replace("#", "");
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    return (
      parseInt(c.slice(0, 2), 16) +
      "," +
      parseInt(c.slice(2, 4), 16) +
      "," +
      parseInt(c.slice(4, 6), 16)
    );
  };

  const resolveVal = (val, alpha) => {
    return alpha != null ? "rgba(" + hexToRgb(val) + "," + alpha + ")" : val;
  };

  const toKebab = (s) => {
    return s.replace(/([A-Z])/g, (m) => "-" + m.toLowerCase());
  };

  const applyTarget = (target, val) => {
    var el = document.querySelector(target.selector);
    if (!el) return;

    switch (target.type) {
      case "text":
        el[target.property || "textContent"] =
          target.transform === "initial"
            ? (val || "?").charAt(0).toUpperCase()
            : val;
        break;

      case "src":
        el.src = val || el.dataset.defaultSrc || "";
        break;

      case "style":
        el.style[target.property] = resolveVal(val, target.alpha);
        break;

      case "pseudo": {
        var styleId =
          "__ps_" +
          target.selector.replace(/\W/g, "_") +
          "_" +
          target.pseudo.replace(/\W/g, "_");
        var tag = document.getElementById(styleId);
        if (!tag) {
          tag = document.createElement("style");
          tag.id = styleId;
          document.head.appendChild(tag);
        }
        tag.textContent =
          target.selector +
          target.pseudo +
          "{" +
          toKebab(target.property) +
          ":" +
          resolveVal(val, target.alpha) +
          ";}";
        break;
      }
    }
  };

  var fieldMap = {};

  const applyVar = (key, val) => {
    var targets = fieldMap[key];
    if (!targets) return;
    targets.forEach((t) => {
      applyTarget(t, val);
    });
  };

  window.addEventListener("message", (e) => {
    var d = e.data;
    if (!d || d.type !== "update-variable") return;
    applyVar(d.variable, d.value);
  });

  window.addEventListener("load", () => {
    fetch("metadata.json")
      .then((r) => r.json())
      .then((meta) => {
        (meta.fields || []).forEach((f) => {
          fieldMap[f.key] = f.targets || [];
          /* Text color control → "<key>__color" variable */
          if (f.color && f.color.targets) {
            fieldMap[f.key + "__color"] = f.color.targets;
          }
        });
        window.parent.postMessage({ type: "template-ready" }, "*");
      });
  });
})();

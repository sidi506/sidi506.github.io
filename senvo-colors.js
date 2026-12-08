/* SENVO colors: shifts green/gold CSS colors to blue/orange at load time. To undo: remove the script tag from index.html. */
(function () {
  try {
    var BLUE = 217, ORANGE = 28;

    function toHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      var max = Math.max(r, g, b), min = Math.min(r, g, b);
      var h = 0, s = 0, l = (max + min) / 2;
      if (max !== min) {
        var d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
      }
      return [h, s, l];
    }

    function hue2rgb(p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }

    function fromHsl(h, s, l) {
      h /= 360;
      var r, g, b;
      if (s === 0) {
        r = g = b = l;
      } else {
        var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        var p = 2 * l - q;
        r = hue2rgb(p, q, h + 1 / 3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1 / 3);
      }
      return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    }

    function shift(r, g, b) {
      var x = toHsl(r, g, b), h = x[0], s = x[1], l = x[2];
      if (s < 0.12) return null;
      if (h >= 70 && h <= 180) {
        h = BLUE + (h - 150) * 0.25;
        if (l < 0.5) l = Math.min(0.5, l * 1.4);
      } else if (h >= 30 && h < 70 && s > 0.3) {
        h = ORANGE;
        s = Math.max(s, 0.9);
      } else return null;
      return fromHsl(h, s, l);
    }

    function toHex(c) {
      var out = "#";
      for (var i = 0; i < 3; i++) out += ("0" + c[i].toString(16)).slice(-2);
      return out;
    }

    var HEX = /#([0-9a-fA-F]{8}|[0-9a-fA-F]{6})(?![0-9a-zA-Z_-])/g;
    var RGB = /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*[\d.]+\s*)?\)/g;

    function fix(text) {
      if (!text || (text.indexOf("#") < 0 && text.indexOf("rgb") < 0)) return text;
      text = text.replace(HEX, function (m, h) {
        var a = "";
        if (h.length === 8) {
          a = h.slice(6);
          h = h.slice(0, 6);
        }
        var c = shift(parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16));
        return c ? toHex(c) + a : m;
      });
      text = text.replace(RGB, function (m, r, g, b, a) {
        var c = shift(+r, +g, +b);
        if (!c) return m;
        return (a ? "rgba(" : "rgb(") + c.join(",") + (a ? a.replace(/\s+/g, "") : "") + ")";
      });
      return text;
    }

    function fixStyleEl(el) {
      var t = el.textContent;
      var n = fix(t);
      if (n !== t) el.textContent = n;
    }

    function fixMeta(el) {
      var v = el.getAttribute("content");
      var n = fix(v);
      if (n !== v) el.setAttribute("content", n);
    }

    function walk(n) {
      if (!n) return;
      if (n.nodeType === 3) {
        var p = n.parentNode;
        if (p && p.nodeName === "STYLE") fixStyleEl(p);
        return;
      }
      if (n.nodeType !== 1) return;
      if (n.nodeName === "STYLE") {
        fixStyleEl(n);
      } else if (n.nodeName === "META" && n.getAttribute("name") === "theme-color") {
        fixMeta(n);
      } else if (n.querySelectorAll) {
        var s = n.querySelectorAll("style");
        for (var i = 0; i < s.length; i++) fixStyleEl(s[i]);
      }
    }

    if (typeof window !== "undefined") window.senvoFix = fix;

    if (typeof MutationObserver !== "undefined" && document.documentElement) {
      new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) {
          var m = list[i];
          if (m.type === "characterData") {
            var p = m.target.parentNode;
            if (p && p.nodeName === "STYLE") fixStyleEl(p);
          } else {
            for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
          }
        }
      }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }

    function fixInline(el) {
      var v = el.getAttribute("style");
      var n = fix(v);
      if (n !== v) el.setAttribute("style", n);
    }

    function watchInline(el) {
      if (!el) return;
      fixInline(el);
      if (typeof MutationObserver !== "undefined") {
        new MutationObserver(function () {
          fixInline(el);
        }).observe(el, { attributes: true, attributeFilter: ["style"] });
      }
    }

    watchInline(document.documentElement);

    document.addEventListener("DOMContentLoaded", function () {
      try {
        watchInline(document.body);
        walk(document.documentElement);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) fixMeta(meta);
      } catch (e) {}
    });
  } catch (e) {}
})();

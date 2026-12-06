/*!
 * DesignVault Effects — efeitos de interface sem dependências (MIT, DesignVault).
 * Todos respeitam prefers-reduced-motion e só funcionam com mouse quando dependem do cursor.
 * Uso declarativo por atributos:
 *   data-count="84210" data-format="brl|int|pct|dec1"   número que conta ao aparecer
 *   data-reveal (em filhos de [data-stagger])            entrada em sequência
 *   data-spotlight                                        luz que segue o cursor (usa --mx/--my)
 *   data-magnetic="0.3"                                   botão atraído pelo cursor
 *   data-tilt="8"                                         card 3D que inclina com o cursor
 *   data-tooltip="texto"                                  tooltip acessível no hover e foco
 */
(function (g) {
  "use strict";
  var reduce = g.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = g.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var loc = "pt-BR";

  function format(v, f) {
    if (f === "brl") return v.toLocaleString(loc, { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
    if (f === "brl2") return v.toLocaleString(loc, { style: "currency", currency: "BRL" });
    if (f === "pct") return v.toLocaleString(loc, { maximumFractionDigits: 1 }) + "%";
    if (f === "dec1") return v.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return Math.round(v).toLocaleString(loc);
  }

  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-count")), f = el.getAttribute("data-format"), dur = +el.getAttribute("data-duration") || 1200;
    if (reduce) { el.textContent = format(to, f); return; }
    var t0 = performance.now();
    (function step(now) {
      var t = Math.min(1, (now - t0) / dur), k = 1 - Math.pow(1 - t, 4);
      el.textContent = format(to * k, f);
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }

  function onVisible(els, fn) {
    if (!("IntersectionObserver" in g) || reduce) { els.forEach(fn); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }); }, { threshold: 0.2 });
    els.forEach(function (e) { io.observe(e); });
  }

  function stagger(root) {
    root.querySelectorAll("[data-stagger]").forEach(function (group) {
      var kids = group.querySelectorAll("[data-reveal]"), step = +group.getAttribute("data-stagger") || 70;
      kids.forEach(function (k, i) { k.style.setProperty("--dv-delay", i * step + "ms"); });
      onVisible([group], function () { group.classList.add("is-in"); });
    });
  }

  function spotlight(el) {
    if (!fine || reduce) return;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
  }

  function magnetic(el) {
    if (!fine || reduce) return;
    var s = parseFloat(el.getAttribute("data-magnetic")) || 0.3;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * s + "px," + (e.clientY - r.top - r.height / 2) * s + "px)";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  }

  function tilt(el) {
    if (!fine || reduce) return;
    var max = parseFloat(el.getAttribute("data-tilt")) || 8;
    el.style.transformStyle = "preserve-3d";
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(900px) rotateX(" + -py * max + "deg) rotateY(" + px * max + "deg)";
      el.style.setProperty("--gx", (px + 0.5) * 100 + "%"); el.style.setProperty("--gy", (py + 0.5) * 100 + "%");
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  }

  var tipEl;
  function tooltip(el) {
    if (!tipEl) { tipEl = document.createElement("div"); tipEl.className = "dv-tooltip"; tipEl.setAttribute("role", "tooltip"); tipEl.id = "dv-tooltip"; document.body.appendChild(tipEl); }
    function show() {
      tipEl.textContent = el.getAttribute("data-tooltip");
      var r = el.getBoundingClientRect();
      tipEl.style.left = Math.max(8, Math.min(innerWidth - 8, r.left + r.width / 2)) + "px";
      tipEl.style.top = r.top + scrollY - 8 + "px";
      tipEl.classList.add("on"); el.setAttribute("aria-describedby", "dv-tooltip");
    }
    function hide() { tipEl.classList.remove("on"); el.removeAttribute("aria-describedby"); }
    el.addEventListener("pointerenter", show); el.addEventListener("focus", show);
    el.addEventListener("pointerleave", hide); el.addEventListener("blur", hide);
    el.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  }

  function init(root) {
    root = root || document;
    onVisible([].slice.call(root.querySelectorAll("[data-count]")), countUp);
    stagger(root);
    root.querySelectorAll("[data-spotlight]").forEach(spotlight);
    root.querySelectorAll("[data-magnetic]").forEach(magnetic);
    root.querySelectorAll("[data-tilt]").forEach(tilt);
    root.querySelectorAll("[data-tooltip]").forEach(tooltip);
  }

  g.DVFx = { init: init, countUp: countUp, format: format, reducedMotion: reduce, finePointer: fine };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); }); else init();
})(window);

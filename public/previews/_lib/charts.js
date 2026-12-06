/*!
 * DesignVault Charts — gráficos SVG interativos sem dependências (MIT, DesignVault).
 * Lê cores das variáveis CSS do template (ex.: "var(--color-accent)"), redesenha no tamanho real
 * com ResizeObserver e respeita prefers-reduced-motion.
 * API: DVCharts.area | bars | sparkline | donut | gauge | heatmap | candles | waterfall | bullet
 * Cada função devolve { update(novosDados), destroy() }.
 */
(function (g) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduce = g.matchMedia && g.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function svg(tag, attrs, style) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (style) e.setAttribute("style", style);
    return e;
  }
  function fmtFactory(f) {
    if (typeof f === "function") return f;
    var loc = "pt-BR";
    if (f === "brl") return function (v) { return v.toLocaleString(loc, { style: "currency", currency: "BRL", maximumFractionDigits: 0 }); };
    if (f === "brl2") return function (v) { return v.toLocaleString(loc, { style: "currency", currency: "BRL" }); };
    if (f === "pct") return function (v) { return v.toLocaleString(loc, { maximumFractionDigits: 1 }) + "%"; };
    if (f === "compact") return function (v) { return v.toLocaleString(loc, { notation: "compact", maximumFractionDigits: 1 }); };
    return function (v) { return v.toLocaleString(loc, { maximumFractionDigits: 1 }); };
  }
  function niceMax(v) {
    if (v <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
  }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function tween(ms, step, done) {
    if (reduce || ms <= 0) { step(1); if (done) done(); return; }
    var t0 = performance.now();
    (function f(now) {
      var t = Math.min(1, (now - t0) / ms);
      step(ease(t));
      if (t < 1) requestAnimationFrame(f); else if (done) done();
    })(t0);
  }
  function setup(el, cls) {
    el.classList.add("dvc", cls);
    el.innerHTML = "";
    var tip = document.createElement("div");
    tip.className = "dvc-tip";
    tip.setAttribute("role", "status");
    tip.setAttribute("aria-live", "polite");
    el.appendChild(tip);
    return tip;
  }
  function showTip(el, tip, html, x, y) {
    tip.innerHTML = html;
    tip.style.opacity = 1;
    var w = tip.offsetWidth, h = tip.offsetHeight, W = el.clientWidth;
    var left = Math.min(Math.max(8, x + 14), W - w - 8);
    if (x + 14 + w > W) left = Math.max(8, x - w - 14);
    tip.style.transform = "translate(" + left + "px," + Math.max(0, y - h - 12) + "px)";
  }
  function hideTip(tip) { tip.style.opacity = 0; }
  function observe(el, draw) {
    var ro = new ResizeObserver(function () { draw(); });
    ro.observe(el);
    return ro;
  }
  function legend(el, series, hidden, onToggle) {
    var box = document.createElement("div");
    box.className = "dvc-legend";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Séries do gráfico");
    series.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", String(!hidden[i]));
      b.innerHTML = '<i style="background:' + s.color + '"></i>' + s.name;
      b.onclick = function () { hidden[i] = !hidden[i]; b.setAttribute("aria-pressed", String(!hidden[i])); onToggle(); };
      box.appendChild(b);
    });
    el.appendChild(box);
  }
  var M = { t: 16, r: 12, b: 28, l: 52 };

  /* -------- Área / linhas multi-série com crosshair, tooltip, legenda e transição -------- */
  function area(el, o) {
    var tip = setup(el, "dvc-area"), fmt = fmtFactory(o.format), height = o.height || 260, hidden = o.series.map(function () { return false; });
    var data = o, shown = o.series.map(function (s) { return s.values.slice(); }), root, uid = "g" + Math.random().toString(36).slice(2, 8);
    var wrap = document.createElement("div"); wrap.className = "dvc-plot"; el.insertBefore(wrap, tip);
    if (o.legend !== false && o.series.length > 1) legend(el, o.series, hidden, draw);
    function draw() {
      var W = wrap.clientWidth || 300, H = height, iw = W - M.l - M.r, ih = H - M.t - M.b, n = data.labels.length;
      var vis = shown.filter(function (_, i) { return !hidden[i]; });
      var flat = [].concat.apply([], vis.length ? vis : shown), lo = 0, max;
      if (o.zero === false) {
        var mn = Math.min.apply(null, flat), mx = Math.max.apply(null, flat), span = niceMax((mx - mn) * 1.2 || 1) / 4;
        lo = Math.floor(mn / span) * span; max = lo + span * 4; if (max < mx) max += span;
      } else max = niceMax(Math.max.apply(null, [0].concat(flat)) * 1.05);
      var x = function (i) { return M.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw); }, y = function (v) { return M.t + ih - ((v - lo) / (max - lo)) * ih; };
      root = svg("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "img", "aria-label": o.label || "Gráfico de área" });
      var defs = svg("defs", {});
      data.series.forEach(function (s, si) {
        var lg = svg("linearGradient", { id: uid + si, x1: 0, y1: 0, x2: 0, y2: 1 });
        lg.appendChild(svg("stop", { offset: "0%" }, "stop-color:" + s.color + ";stop-opacity:.32"));
        lg.appendChild(svg("stop", { offset: "100%" }, "stop-color:" + s.color + ";stop-opacity:0"));
        defs.appendChild(lg);
      });
      root.appendChild(defs);
      for (var k = 0; k <= 4; k++) {
        var gy = M.t + (ih / 4) * k;
        root.appendChild(svg("line", { x1: M.l, x2: W - M.r, y1: gy, y2: gy }, "stroke:var(--dvc-grid,#8884);stroke-width:1"));
        var t = svg("text", { x: M.l - 8, y: gy + 4, "text-anchor": "end" }, "fill:var(--dvc-axis,#888);font-size:11px");
        t.textContent = fmt(max - ((max - lo) / 4) * k);
        root.appendChild(t);
      }
      var step = Math.ceil(n / Math.max(2, Math.floor(iw / 70)));
      data.labels.forEach(function (l, i) {
        if (i % step) return;
        var t = svg("text", { x: x(i), y: H - 8, "text-anchor": "middle" }, "fill:var(--dvc-axis,#888);font-size:11px");
        t.textContent = l; root.appendChild(t);
      });
      data.series.forEach(function (s, si) {
        if (hidden[si]) return;
        var v = shown[si], d = v.map(function (val, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(val).toFixed(1); }).join(" ");
        if (o.fill !== false && s.fill !== false) root.appendChild(svg("path", { d: d + " L" + x(n - 1) + " " + (M.t + ih) + " L" + x(0) + " " + (M.t + ih) + " Z", class: "dvc-fill" }, "fill:url(#" + uid + si + ")"));
        root.appendChild(svg("path", { d: d, class: "dvc-line" }, "fill:none;stroke:" + s.color + ";stroke-width:" + (s.width || 2) + ";stroke-linejoin:round;stroke-linecap:round" + (s.dashed ? ";stroke-dasharray:5 5" : "")));
      });
      var cross = svg("line", { y1: M.t, y2: M.t + ih }, "stroke:var(--dvc-axis,#888);stroke-dasharray:3 3;opacity:0");
      root.appendChild(cross);
      var dots = data.series.map(function (s) { var c = svg("circle", { r: 4 }, "fill:" + s.color + ";stroke:var(--dvc-bg,#fff);stroke-width:2;opacity:0"); root.appendChild(c); return c; });
      var hit = svg("rect", { x: M.l, y: M.t, width: iw, height: ih }, "fill:transparent;cursor:crosshair");
      root.appendChild(hit);
      function at(px) {
        var i = Math.round(((px - M.l) / iw) * (n - 1)); i = Math.max(0, Math.min(n - 1, i));
        cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.style.opacity = 1;
        var rows = "";
        data.series.forEach(function (s, si) {
          if (hidden[si]) { dots[si].style.opacity = 0; return; }
          dots[si].setAttribute("cx", x(i)); dots[si].setAttribute("cy", y(shown[si][i])); dots[si].style.opacity = 1;
          rows += '<div><i style="background:' + s.color + '"></i>' + s.name + "<b>" + fmt(data.series[si].values[i]) + "</b></div>";
        });
        showTip(el, tip, '<span class="dvc-tip-h">' + data.labels[i] + "</span>" + rows, x(i), y(Math.max.apply(null, shown.map(function (v, si) { return hidden[si] ? 0 : v[i]; }))));
      }
      hit.addEventListener("pointermove", function (e) { var r = root.getBoundingClientRect(); at((e.clientX - r.left) * (W / r.width)); });
      hit.addEventListener("pointerleave", function () { cross.style.opacity = 0; dots.forEach(function (d) { d.style.opacity = 0; }); hideTip(tip); });
      wrap.innerHTML = ""; wrap.appendChild(root);
    }
    var ro = observe(wrap, draw);
    // entrada: valores crescem do zero
    var target = o.series.map(function (s) { return s.values.slice(); });
    tween(900, function (t) {
      shown = target.map(function (v) {
        var base = o.zero === false ? v.reduce(function (a, b) { return a + b; }, 0) / v.length : 0;
        return v.map(function (x) { return base + (x - base) * t; });
      });
      draw();
    });
    return {
      update: function (nd) {
        var from = shown.map(function (v) { return v.slice(); }), to = nd.series.map(function (s) { return s.values; });
        data = nd;
        tween(600, function (t) {
          shown = to.map(function (v, si) { return v.map(function (val, i) { var a = from[si] && from[si][i] != null ? from[si][i] : val; return a + (val - a) * t; }); });
          draw();
        });
      },
      destroy: function () { ro.disconnect(); },
    };
  }

  /* -------- Barras agrupadas ou empilhadas -------- */
  function bars(el, o) {
    var tip = setup(el, "dvc-bars"), fmt = fmtFactory(o.format), height = o.height || 240, hidden = o.series.map(function () { return false; }), k = 0, data = o;
    var wrap = document.createElement("div"); wrap.className = "dvc-plot"; el.insertBefore(wrap, tip);
    if (o.series.length > 1) legend(el, o.series, hidden, draw);
    function draw() {
      var W = wrap.clientWidth || 300, H = height, iw = W - M.l - M.r, ih = H - M.t - M.b, n = data.labels.length;
      var act = data.series.map(function (s, i) { return hidden[i] ? null : s; });
      var max = niceMax(Math.max.apply(null, data.labels.map(function (_, i) {
        var vals = act.filter(Boolean).map(function (s) { return Math.abs(s.values[i]); });
        return o.stacked ? vals.reduce(function (a, b) { return a + b; }, 0) : Math.max.apply(null, vals.concat(0));
      })) * 1.05);
      var r = svg("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "img", "aria-label": o.label || "Gráfico de barras" });
      for (var q = 0; q <= 4; q++) {
        var gy = M.t + (ih / 4) * q;
        r.appendChild(svg("line", { x1: M.l, x2: W - M.r, y1: gy, y2: gy }, "stroke:var(--dvc-grid,#8884)"));
        var t = svg("text", { x: M.l - 8, y: gy + 4, "text-anchor": "end" }, "fill:var(--dvc-axis,#888);font-size:11px"); t.textContent = fmt(max - (max / 4) * q); r.appendChild(t);
      }
      var band = iw / n, vis = act.filter(Boolean), bw = o.stacked ? band * 0.56 : (band * 0.7) / Math.max(1, vis.length);
      data.labels.forEach(function (l, i) {
        var base = M.t + ih, xi = M.l + band * i + (band - (o.stacked ? bw : bw * vis.length)) / 2, j = 0;
        act.forEach(function (s) {
          if (!s) return;
          var h = (Math.abs(s.values[i]) / max) * ih * k, bx = o.stacked ? xi : xi + j * bw, by = o.stacked ? base - h : M.t + ih - h;
          var rad = Math.min(4, bw / 2);
          var rect = svg("rect", { x: bx + 1, y: by, width: Math.max(1, bw - 2), height: Math.max(0, h), rx: rad }, "fill:" + s.color + ";transition:opacity .15s");
          rect.addEventListener("pointerenter", function () {
            var rows = act.filter(Boolean).map(function (z) { return '<div><i style="background:' + z.color + '"></i>' + z.name + "<b>" + fmt(z.values[i]) + "</b></div>"; }).join("");
            showTip(el, tip, '<span class="dvc-tip-h">' + l + "</span>" + rows, bx + bw / 2, by);
            r.querySelectorAll("rect[data-i]").forEach(function (o2) { o2.style.opacity = o2.getAttribute("data-i") == i ? 1 : 0.45; });
          });
          rect.addEventListener("pointerleave", function () { hideTip(tip); r.querySelectorAll("rect[data-i]").forEach(function (o2) { o2.style.opacity = 1; }); });
          rect.setAttribute("data-i", i);
          r.appendChild(rect);
          if (o.stacked) base -= h; else j++;
        });
        var t = svg("text", { x: M.l + band * i + band / 2, y: H - 8, "text-anchor": "middle" }, "fill:var(--dvc-axis,#888);font-size:11px"); t.textContent = l; r.appendChild(t);
      });
      wrap.innerHTML = ""; wrap.appendChild(r);
    }
    var ro = observe(wrap, draw);
    tween(800, function (t) { k = t; draw(); });
    return { update: function (nd) { data = nd; k = 0; tween(500, function (t) { k = t; draw(); }); }, destroy: function () { ro.disconnect(); } };
  }

  /* -------- Sparkline -------- */
  function sparkline(el, values, o) {
    o = o || {};
    var W = o.width || 96, H = o.height || 28, min = Math.min.apply(null, values), max = Math.max.apply(null, values), span = max - min || 1;
    var pts = values.map(function (v, i) { return (i / (values.length - 1)) * W + "," + (H - 2 - ((v - min) / span) * (H - 4)); });
    var r = svg("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" });
    var color = o.color || "currentColor";
    r.appendChild(svg("polyline", { points: pts.join(" ") }, "fill:none;stroke:" + color + ";stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round"));
    var last = pts[pts.length - 1].split(",");
    r.appendChild(svg("circle", { cx: last[0], cy: last[1], r: 2.4 }, "fill:" + color));
    el.innerHTML = ""; el.appendChild(r);
    if (!reduce) {
      var line = r.querySelector("polyline"), len = line.getTotalLength ? line.getTotalLength() : 200;
      line.style.strokeDasharray = len; line.style.strokeDashoffset = len;
      line.getBoundingClientRect(); line.style.transition = "stroke-dashoffset 900ms cubic-bezier(.2,.7,.2,1)"; line.style.strokeDashoffset = 0;
    }
    return { update: function (v) { sparkline(el, v, o); }, destroy: function () {} };
  }

  /* -------- Rosca com destaque no hover -------- */
  function donut(el, o) {
    var tip = setup(el, "dvc-donut"), fmt = fmtFactory(o.format), S = o.size || 180, R = S / 2, w = o.thickness || 22;
    var total = o.items.reduce(function (a, b) { return a + b.value; }, 0);
    var r = svg("svg", { viewBox: "0 0 " + S + " " + S, width: S, height: S, role: "img", "aria-label": o.label || "Gráfico de rosca" });
    var a0 = -Math.PI / 2, gap = 0.02;
    var center = svg("text", { x: R, y: R - 2, "text-anchor": "middle" }, "fill:var(--dvc-text,#111);font-size:20px;font-weight:600");
    var sub = svg("text", { x: R, y: R + 16, "text-anchor": "middle" }, "fill:var(--dvc-axis,#888);font-size:11px");
    center.textContent = fmt(total); sub.textContent = o.centerLabel || "Total";
    o.items.forEach(function (it) {
      var ang = (it.value / total) * Math.PI * 2, a1 = a0 + ang - gap, rr = R - w / 2 - 4;
      var p = svg("path", { d: "M" + (R + rr * Math.cos(a0)) + " " + (R + rr * Math.sin(a0)) + " A" + rr + " " + rr + " 0 " + (ang > Math.PI ? 1 : 0) + " 1 " + (R + rr * Math.cos(a1)) + " " + (R + rr * Math.sin(a1)), tabindex: 0 },
        "fill:none;stroke:" + it.color + ";stroke-width:" + w + ";stroke-linecap:butt;transition:stroke-width .2s;cursor:pointer;outline:none");
      var on = function () { p.style.strokeWidth = w + 6; center.textContent = fmt(it.value); sub.textContent = it.label + " · " + Math.round((it.value / total) * 100) + "%"; };
      var off = function () { p.style.strokeWidth = w; center.textContent = fmt(total); sub.textContent = o.centerLabel || "Total"; };
      p.addEventListener("pointerenter", on); p.addEventListener("pointerleave", off); p.addEventListener("focus", on); p.addEventListener("blur", off);
      r.appendChild(p);
      if (!reduce) { var L = rr * ang; p.style.strokeDasharray = L + " " + 9999; p.style.strokeDashoffset = L; requestAnimationFrame(function () { p.style.transition += ",stroke-dashoffset .9s cubic-bezier(.2,.7,.2,1)"; p.style.strokeDashoffset = 0; }); }
      a0 += ang;
    });
    r.appendChild(center); r.appendChild(sub);
    el.insertBefore(r, tip);
    return { update: function (nd) { donut(el, Object.assign({}, o, nd)); }, destroy: function () {} };
  }

  /* -------- Gauge / radial -------- */
  function gauge(el, o) {
    var S = o.size || 160, R = S / 2, w = o.thickness || 12, rr = R - w, max = o.max || 100, fmt = fmtFactory(o.format);
    var start = Math.PI * 0.75, sweep = Math.PI * 1.5;
    function arc(frac) { var a1 = start + sweep * frac; return "M" + (R + rr * Math.cos(start)) + " " + (R + rr * Math.sin(start)) + " A" + rr + " " + rr + " 0 " + (sweep * frac > Math.PI ? 1 : 0) + " 1 " + (R + rr * Math.cos(a1)) + " " + (R + rr * Math.sin(a1)); }
    var r = svg("svg", { viewBox: "0 0 " + S + " " + S, width: S, height: S, role: "img", "aria-label": (o.label || "Indicador") + ": " + fmt(o.value) });
    r.appendChild(svg("path", { d: arc(1) }, "fill:none;stroke:var(--dvc-grid,#8884);stroke-width:" + w + ";stroke-linecap:round"));
    var fg = svg("path", { d: arc(0.0001) }, "fill:none;stroke:" + (o.color || "currentColor") + ";stroke-width:" + w + ";stroke-linecap:round");
    var t = svg("text", { x: R, y: R + 6, "text-anchor": "middle" }, "fill:var(--dvc-text,#111);font-size:" + S * 0.17 + "px;font-weight:600");
    r.appendChild(fg); r.appendChild(t);
    if (o.caption) { var c = svg("text", { x: R, y: R + S * 0.17, "text-anchor": "middle" }, "fill:var(--dvc-axis,#888);font-size:11px"); c.textContent = o.caption; r.appendChild(c); }
    el.innerHTML = ""; el.appendChild(r);
    tween(1000, function (k) { var f = (o.value / max) * k; fg.setAttribute("d", arc(Math.max(0.0001, f))); t.textContent = fmt(o.value * k); });
    return { update: function (v) { o.value = v; gauge(el, o); }, destroy: function () {} };
  }

  /* -------- Heatmap interativo -------- */
  function heatmap(el, o) {
    var tip = setup(el, "dvc-heat"), fmt = fmtFactory(o.format), rows = o.rows, cols = o.cols, vals = o.values;
    var max = Math.max.apply(null, [].concat.apply([], vals)), min = Math.min.apply(null, [].concat.apply([], vals));
    var grid = document.createElement("div"); grid.className = "dvc-heat-grid";
    grid.style.gridTemplateColumns = "auto repeat(" + cols.length + ", minmax(0,1fr))";
    grid.appendChild(document.createElement("span"));
    cols.forEach(function (c) { var h = document.createElement("span"); h.className = "dvc-heat-col"; h.textContent = c; grid.appendChild(h); });
    rows.forEach(function (rw, ri) {
      var lab = document.createElement("span"); lab.className = "dvc-heat-row"; lab.textContent = rw; grid.appendChild(lab);
      cols.forEach(function (c, ci) {
        var v = vals[ri][ci], k = (v - min) / (max - min || 1), cell = document.createElement("button");
        cell.type = "button"; cell.className = "dvc-heat-cell";
        cell.style.background = "color-mix(in srgb, " + o.color + " " + Math.round(12 + k * 88) + "%, transparent)";
        cell.setAttribute("aria-label", rw + ", " + c + ": " + fmt(v));
        if (!reduce) cell.style.animationDelay = (ri * cols.length + ci) * 6 + "ms";
        var on = function () { var b = cell.getBoundingClientRect(), e = el.getBoundingClientRect(); showTip(el, tip, '<span class="dvc-tip-h">' + rw + " · " + c + "</span><div><b>" + fmt(v) + "</b></div>", b.left - e.left + b.width / 2, b.top - e.top); };
        cell.addEventListener("pointerenter", on); cell.addEventListener("focus", on);
        cell.addEventListener("pointerleave", function () { hideTip(tip); }); cell.addEventListener("blur", function () { hideTip(tip); });
        grid.appendChild(cell);
      });
    });
    el.insertBefore(grid, tip);
    return { update: function (nd) { heatmap(el, Object.assign({}, o, nd)); }, destroy: function () {} };
  }

  /* -------- Candlestick -------- */
  function candles(el, o) {
    var tip = setup(el, "dvc-candles"), fmt = fmtFactory(o.format || "brl2"), height = o.height || 260, data = o.data;
    var wrap = document.createElement("div"); wrap.className = "dvc-plot"; el.insertBefore(wrap, tip);
    function draw() {
      var W = wrap.clientWidth || 300, H = height, iw = W - M.l - M.r, ih = H - M.t - M.b, n = data.length;
      var hi = Math.max.apply(null, data.map(function (d) { return d.h; })), lo = Math.min.apply(null, data.map(function (d) { return d.l; })), pad = (hi - lo) * 0.08;
      hi += pad; lo -= pad;
      var y = function (v) { return M.t + ((hi - v) / (hi - lo)) * ih; }, band = iw / n, bw = Math.max(3, band * 0.6);
      var r = svg("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "img", "aria-label": o.label || "Gráfico de candles" });
      for (var q = 0; q <= 4; q++) {
        var v = hi - ((hi - lo) / 4) * q, gy = y(v);
        r.appendChild(svg("line", { x1: M.l, x2: W - M.r, y1: gy, y2: gy }, "stroke:var(--dvc-grid,#8884)"));
        var t = svg("text", { x: M.l - 8, y: gy + 4, "text-anchor": "end" }, "fill:var(--dvc-axis,#888);font-size:11px"); t.textContent = fmt(v); r.appendChild(t);
      }
      var cross = svg("line", { y1: M.t, y2: M.t + ih }, "stroke:var(--dvc-axis,#888);stroke-dasharray:3 3;opacity:0"), hline = svg("line", { x1: M.l, x2: W - M.r }, "stroke:var(--dvc-axis,#888);stroke-dasharray:3 3;opacity:0");
      data.forEach(function (d, i) {
        var cx = M.l + band * i + band / 2, up = d.c >= d.o, col = up ? o.up : o.down;
        r.appendChild(svg("line", { x1: cx, x2: cx, y1: y(d.h), y2: y(d.l) }, "stroke:" + col + ";stroke-width:1.2"));
        r.appendChild(svg("rect", { x: cx - bw / 2, y: y(Math.max(d.o, d.c)), width: bw, height: Math.max(1, Math.abs(y(d.o) - y(d.c))), rx: 1.5 }, "fill:" + col));
        if (i % Math.ceil(n / Math.max(2, Math.floor(iw / 60))) === 0) { var t = svg("text", { x: cx, y: H - 8, "text-anchor": "middle" }, "fill:var(--dvc-axis,#888);font-size:11px"); t.textContent = d.label; r.appendChild(t); }
      });
      r.appendChild(cross); r.appendChild(hline);
      var hit = svg("rect", { x: M.l, y: M.t, width: iw, height: ih }, "fill:transparent;cursor:crosshair");
      hit.addEventListener("pointermove", function (e) {
        var b = r.getBoundingClientRect(), px = (e.clientX - b.left) * (W / b.width), py = (e.clientY - b.top) * (H / b.height), i = Math.max(0, Math.min(n - 1, Math.floor((px - M.l) / band))), d = data[i], cx = M.l + band * i + band / 2;
        cross.setAttribute("x1", cx); cross.setAttribute("x2", cx); cross.style.opacity = 1; hline.setAttribute("y1", py); hline.setAttribute("y2", py); hline.style.opacity = 1;
        var ch = ((d.c - d.o) / d.o) * 100;
        showTip(el, tip, '<span class="dvc-tip-h">' + d.label + "</span><div>Abertura<b>" + fmt(d.o) + "</b></div><div>Máxima<b>" + fmt(d.h) + "</b></div><div>Mínima<b>" + fmt(d.l) + "</b></div><div>Fechamento<b>" + fmt(d.c) + '</b></div><div>Variação<b style="color:' + (ch >= 0 ? o.up : o.down) + '">' + (ch >= 0 ? "+" : "−") + Math.abs(ch).toFixed(2) + "%</b></div>", cx, y(d.h));
      });
      hit.addEventListener("pointerleave", function () { cross.style.opacity = 0; hline.style.opacity = 0; hideTip(tip); });
      r.appendChild(hit);
      wrap.innerHTML = ""; wrap.appendChild(r);
      if (!reduce) r.classList.add("dvc-enter");
    }
    var ro = observe(wrap, draw);
    return { update: function (nd) { data = nd; draw(); }, destroy: function () { ro.disconnect(); } };
  }

  /* -------- Waterfall (cascata) -------- */
  function waterfall(el, o) {
    var tip = setup(el, "dvc-water"), fmt = fmtFactory(o.format), height = o.height || 240;
    var wrap = document.createElement("div"); wrap.className = "dvc-plot"; el.insertBefore(wrap, tip);
    function draw() {
      var W = wrap.clientWidth || 300, H = height, iw = W - M.l - M.r, ih = H - M.t - M.b, n = o.items.length + 1, acc = 0, steps = [];
      o.items.forEach(function (it) { steps.push({ label: it.label, from: acc, to: acc + it.value, v: it.value }); acc += it.value; });
      steps.push({ label: o.totalLabel || "Saldo", from: 0, to: acc, v: acc, total: true });
      var max = niceMax(Math.max.apply(null, steps.map(function (s) { return Math.max(s.from, s.to); })) * 1.08), y = function (v) { return M.t + ih - (v / max) * ih; }, band = iw / n, bw = band * 0.6;
      var r = svg("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "img", "aria-label": o.label || "Gráfico em cascata" });
      for (var q = 0; q <= 4; q++) { var gy = M.t + (ih / 4) * q; r.appendChild(svg("line", { x1: M.l, x2: W - M.r, y1: gy, y2: gy }, "stroke:var(--dvc-grid,#8884)")); var t = svg("text", { x: M.l - 8, y: gy + 4, "text-anchor": "end" }, "fill:var(--dvc-axis,#888);font-size:11px"); t.textContent = fmt(max - (max / 4) * q); r.appendChild(t); }
      steps.forEach(function (s, i) {
        var x = M.l + band * i + (band - bw) / 2, top = y(Math.max(s.from, s.to)), h = Math.abs(y(s.from) - y(s.to)), col = s.total ? o.total : s.v >= 0 ? o.up : o.down;
        var rect = svg("rect", { x: x, y: top, width: bw, height: Math.max(1, h), rx: 3 }, "fill:" + col);
        if (!reduce) rect.style.animation = "dvc-grow .6s " + i * 70 + "ms both cubic-bezier(.2,.7,.2,1)";
        rect.style.transformOrigin = "center bottom"; rect.style.transformBox = "fill-box";
        rect.addEventListener("pointerenter", function () { showTip(el, tip, '<span class="dvc-tip-h">' + s.label + "</span><div><b>" + (s.total ? "" : s.v >= 0 ? "+ " : "− ") + fmt(Math.abs(s.v)) + "</b></div>", x + bw / 2, top); });
        rect.addEventListener("pointerleave", function () { hideTip(tip); });
        r.appendChild(rect);
        if (i < steps.length - 1) r.appendChild(svg("line", { x1: x + bw, x2: x + band, y1: y(s.to), y2: y(s.to) }, "stroke:var(--dvc-axis,#888);stroke-dasharray:2 3"));
        var t = svg("text", { x: x + bw / 2, y: H - 8, "text-anchor": "middle" }, "fill:var(--dvc-axis,#888);font-size:11px"); t.textContent = s.label; r.appendChild(t);
      });
      wrap.innerHTML = ""; wrap.appendChild(r);
    }
    var ro = observe(wrap, draw);
    return { update: function (nd) { o = Object.assign(o, nd); draw(); }, destroy: function () { ro.disconnect(); } };
  }

  /* -------- Bullet (meta x realizado) -------- */
  function bullet(el, o) {
    var max = o.max || Math.max(o.value, o.target) * 1.2, fmt = fmtFactory(o.format);
    el.classList.add("dvc", "dvc-bullet");
    el.innerHTML = '<div class="dvc-bullet-track" role="meter" aria-valuemin="0" aria-valuemax="' + max + '" aria-valuenow="' + o.value + '" aria-label="' + (o.label || "Meta") + '">' +
      (o.ranges || []).map(function (r, i) { return '<span class="dvc-bullet-range" style="width:' + (r / max) * 100 + "%;opacity:" + (0.16 + i * 0.1) + '"></span>'; }).join("") +
      '<span class="dvc-bullet-bar" style="background:' + o.color + '"></span><span class="dvc-bullet-target" style="left:' + (o.target / max) * 100 + '%" title="Meta ' + fmt(o.target) + '"></span></div>';
    var bar = el.querySelector(".dvc-bullet-bar");
    tween(900, function (k) { bar.style.width = (o.value / max) * 100 * k + "%"; });
    return { update: function (v) { o.value = v; bullet(el, o); }, destroy: function () {} };
  }

  g.DVCharts = { area: area, bars: bars, sparkline: sparkline, donut: donut, gauge: gauge, heatmap: heatmap, candles: candles, waterfall: waterfall, bullet: bullet, format: fmtFactory, reducedMotion: reduce };
})(window);

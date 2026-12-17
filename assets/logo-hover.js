/* Header logo, on hover (17 Dec 2026): the small version of the tree that becomes the logo.
   The mark rolls back until it lies flat, a tree grows up out of it, the trunk is cut, the tree hops over "Quarr" and lands
   as the "i", and the stump rolls forward: light lines draw the mark on its orange cut
   face, then the orange closes in and leaves the mark dark. Black and white apart from the cut.
   Mouse only. Starts and ends on the normal header logo, so nothing is different until you hover.
   The mark's outline is the canonical path in Design elements\Logo\quarri-mark.svg: never redraw it.
   Units are the header's own pixels: x = 0 is the left of the logo link, y = 0 is the baseline of the word. */
(function () {
  var link = document.querySelector(".nav-logo"), img = link && link.querySelector("img"), word = link && link.querySelector("span");
  if (!word || word.textContent !== "Quarri" || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  var MARK = "M804.44 232.22 L804.44 450.92 L402.22 683.14 L264.82 603.82 L264.82 666.64 L402.22 745.97 L804.44 513.75 L804.44 573.79 L402.22 806.02 L264.82 726.69 L264.82 789.51 L402.22 868.84 L804.44 636.62 L804.44 696.67 L402.22 928.89 L212.82 819.54 L212.82 355.09 L350.22 275.77 L295.81 244.35 L158.41 323.68 L158.41 788.12 L106.41 758.1 L106.41 293.66 L243.81 214.33 L189.4 182.92 L52 262.24 L52 726.69 L0 696.67 L0 232.22 L189.4 122.87 L591.62 355.09 L591.62 513.75 L646.03 482.34 L646.03 323.68 L243.81 91.46 L295.81 61.44 L698.03 293.66 L698.03 452.31 L752.44 420.9 L752.44 262.24 L350.22 30.02 L402.22 0 Z M264.82 385.12 L264.82 543.77 L402.22 623.1 L539.62 543.77 L539.62 385.12 L402.22 305.79 Z";
  // the nine lines the mark is drawn with, and the stump's turn, growth and bark, are the ones in stump-reveal.js
  var LINES = [
    [[402.22, 275.8], [238.82, 370.1], [238.82, 804.53]], [[295.76, 214.36], [132.41, 308.67], [132.41, 773.11]], [[189.4, 152.9], [26, 247.23], [26, 711.68]],
    [[238.82, 558.8], [402.22, 653.1], [778.44, 435.9]], [[238.82, 681.66], [402.22, 776], [804.44, 543.77]], [[238.82, 804.53], [402.22, 898.87], [804.44, 666.65]],
    [[565.62, 558.8], [565.62, 370.1], [189.4, 152.9]], [[672.03, 497.33], [672.03, 308.67], [269.81, 76.45]], [[778.44, 435.9], [778.44, 247.23], [376.22, 15.01]],
  ].map(function (p) {
    var a = p[1], b = p[2], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    var q = [p[0], a, [b[0] + ((b[0] - a[0]) / l) * 34, b[1] + ((b[1] - a[1]) / l) * 34]];
    return { d: q.map(function (c) { return c.join(","); }).join(" "), len: Math.hypot(a[0] - p[0][0], a[1] - p[0][1]) + l + 34 };
  });
  var INK = [17, 17, 17], GREY = [96, 96, 96], T = Math.tan(Math.PI / 6), C30 = Math.cos(Math.PI / 6), DEG = Math.PI / 180;
  var cl = function (x) { return Math.max(0, Math.min(1, x)); }, seg = function (t, a, b) { return cl((t - a) / (b - a)); };
  var mix = function (a, b, k) { return a + (b - a) * k; }, soft = function (x) { return x * x * x * (x * (6 * x - 15) + 10); };
  var out = function (x) { return 1 - Math.pow(1 - x, 3); }, sin = Math.sin, PI = Math.PI;
  var col = function (k) { return "rgb(" + INK.map(function (v, i) { return Math.round(mix(v, GREY[i], k)); }) + ")"; };
  var BARK = 0.07, grain = function (k) { return "rgb(" + INK.map(function (v, i) { return Math.round(mix(mix(v, GREY[i], k), 247, 0.34)); }) + ")"; };
  var poly = function (p, f) { return '<polygon points="' + p.map(function (q) { return q[0].toFixed(2) + "," + q[1].toFixed(2); }).join(" ") + '" fill="' + f + '"/>'; };

  /* timeline, seconds */
  var BACK = [0, 0.38], SHRINK = [0, 0.5], GROW = [0.26, 0.7], CUT = [0.74, 0.88], JUMP = 0.95, F1 = 0.42, PUSH = 0.07, F2 = 0.3, F3 = 0.34;
  var A = JUMP + F1, B = A + PUSH + F2, LAND = B + PUSH + F3;
  var RISE = [0.97, 1.7], SIZE = [1.02, 2.28], TURN = [1.2, 2.6], DRAW = [1.72, 2.72], IRIS = [2.74, 3.12], END = 3.25;
  // Every proportion below is the big animation's (stump-reveal.js), scaled: its letters are 9 units to one of our pixels.
  // BIG = the standing tree, 19.4 units tall on a stump of 52 / 540 of that. SMALL = the finished "i", tip level with the r. Theo, 17 Dec:
  // exactly the big one's proportions, so never resize the tree on its own. To make it sharper, make the whole logo larger.
  var BIG = 1.222, SMALL = 7.6 / 9, HI = 12.37, SIDE = 19.4 * 52 / 540 * BIG, H = 19.4 * BIG + SIDE, XH = 12.37, HW = 1.2 * BIG; // HW = half the trunk = half the stump
  var PH0 = 24 * DEG, DIP = 1.8, CORAL = "#da7756", LIGHT = "#f7f6f3", RIM = 1.13;
  var LIP = HW / C30 * sin(PH0), FOOT = -SIDE - LIP; // where the saw goes through
  var APEX = 18.4; // the highest the foot goes: just enough to clear the Q
  // EXACT = the big one's "i" to scale. FITTED = the same tree on an ordinary screen at today's logo size, where those gaps are
  // under a pixel: the steps become 3 whole pixels and the branches 1.4, as a font is fitted to the grid at small sizes.
  var EXACT = { h: HI, V: 1.66 * SMALL, G: 1.04 * SMALL, b0: 1.85 * SMALL, b1: 3.5 * SMALL, W: 0.83 * SMALL, up: 0 };
  var FITTED = { h: 13, V: 1.4, G: 1.6, b0: 1.5, b1: 3.5, W: 0.5, up: 1.1 };
  var CRISP = 1.2, fin, U = 1, m, raf, on = false, busy = false, svg, L;

  function tree(x, y, k, rot, sy, flat, grow, root) { // k: 0 = full tree, 1 = the "i". Base at x,y. root = trunk still below the cut
    var f = m.f, h = mix(H - SIDE, f.h, k) * sy + root, W = mix(HW, f.W, k) * (2 - sy), V = mix(1.66 * BIG, f.V, k) * sy, G = mix(1.04 * BIG, f.G, k) * sy, N = 6 - 2 * k;
    var b0 = mix(1.75 * BIG, f.b0, k), b1 = mix(5.6 * BIG, f.b1, k), c = Math.cos(rot * DEG), s = sin(rot * DEG), r = "", lap = 0.1 * flat;
    var add = function (p, side) { r += poly(p.map(function (q) { return [x + q[0] * c + q[1] * s, y + q[0] * s - q[1] * c]; }), col(side < 0 ? 0 : 1 - flat)); };
    var up = out(seg(grow, 0, 0.6)), top = (h - N * (V + G) + f.up * k * sy) * up, e = -W * T * sin(PH0) * (1 - flat);
    [-1, 1].forEach(function (d) { add([[d * W, e], [0, 2 * e], [-d * lap, 2 * e], [-d * lap, top], [0, top], [d * W, top + (grow < 1 ? e * (1 - up) : 0) - W * T * up]], d); });
    if (flat < 1 && top > 3) [-1, 1].forEach(function (d) { // bark
      [[0.3, 0.1, 0.7], [0.65, 0.4, 1]].forEach(function (b) {
        var at = function (q, w) { return [d * W * q, mix(e * (2 - q), top - q * W * T, w)]; }, p = [at(b[0], b[1]), at(b[0] + 0.14, b[1]), at(b[0] + 0.14, b[2]), at(b[0], b[2])];
        r += poly(p.map(function (q) { return [x + q[0] * c + q[1] * s, y + q[0] * s - q[1] * c]; }), grain(d < 0 ? 0 : 1 - flat));
      });
    });
    for (var i = 0; i < 6; i++) { // the lower branches open first
      var g = out(seg(grow, 0.2 + (5 - i) * 0.08, 0.6 + (5 - i) * 0.08)) * cl(N - i); if (g < 0.02) continue;
      var a = mix(top, h - i * (V + G), grow < 1 ? g : 1), b = mix(b0, b1, Math.min(1, i / (N - 1))) * g;
      [-1, 1].forEach(function (d) { add([[0, a], [d * b, a - b * T], [d * b, a - b * T - V * g], [0, a - V * g], [-d * lap, a - V * g], [-d * lap, a]], d); });
    }
    return r;
  }
  function mark(cy, hw, sp, roll, drawn, iris) { // hw = half the hexagon face; the mark sits just inside its edge, as on the big one
    var R = hw / C30, f = "", i, p = [], z = 'transform="scale(' + (2 * hw / RIM / 804.44).toFixed(5) + ') translate(-402.22 -464.445)"';
    for (i = 0; i < 6; i++) p.push([R * iris * sin(i * 60 * DEG), -R * iris * Math.cos(i * 60 * DEG)]);
    var lines = function (c) {
      return drawn >= 1 ? "<path " + z + ' d="' + MARK + '" fill="' + c + '" fill-rule="evenodd"/>' : drawn <= 0 ? "" : '<g ' + z + '><g clip-path="url(#qlh)" fill="none" stroke="' + c + '" stroke-width="54" stroke-miterlimit="4">'
        + LINES.map(function (l) { return '<polyline points="' + l.d + '" stroke-dasharray="' + l.len.toFixed(1) + '" stroke-dashoffset="' + (l.len * (1 - drawn)).toFixed(1) + '"/>'; }).join("") + "</g></g>";
    };
    if (iris < 1) f += lines("#000"); // the dark mark is what the closing orange leaves behind
    if (iris > 0.01) f += '<clipPath id="qlh"><path d="' + MARK + '" clip-rule="evenodd"/></clipPath><clipPath id="qli">' + poly(p, "#000") + '</clipPath><g clip-path="url(#qli)">' + poly(p, CORAL) + lines(LIGHT) + "</g>";
    return '<g transform="translate(' + m.cx + " " + cy.toFixed(3) + ") scale(1 " + sp.toFixed(4) + ") rotate(" + roll.toFixed(2) + ')">' + f + "</g>";
  }
  function back(t) { // the mark rolls back, lies flat on the ground and draws in to the width of the trunk
    var k = soft(seg(t, BACK[0], BACK[1]));
    return mark(mix(m.cy, -LIP, k), RIM * mix(m.w / 2, HW / RIM, soft(seg(t, SHRINK[0], SHRINK[1]))), sin(mix(PI / 2, PH0, k)), 60 * k, 1, 0);
  }
  function stump(t) { // a slice of the trunk: rises, grows out, and rolls forward until the cut faces you
    var tu = soft(seg(t, TURN[0], TURN[1])), hw = HW * Math.pow(m.w / 2 * RIM / HW, soft(seg(t, SIZE[0], SIZE[1]))), R = hw / C30, ph = mix(PH0, PI / 2, tu), sp = sin(ph), roll = -120 * (1 - tu);
    var side = SIDE * Math.pow(hw / HW, 0.84) * Math.cos(ph) / Math.cos(PH0), v = [], s = "", i;
    var cy = mix(FOOT, m.cy - side * 0.4, soft(seg(t, RISE[0], RISE[1]))); // the whole log stays level with the word
    for (i = 0; i < 6; i++) v.push([R * sin((i * 60 + roll) * DEG), -R * Math.cos((i * 60 + roll) * DEG)]);
    if (side > 0.05) v.forEach(function (p, i) {
      var q = v[(i + 1) % 6], f = cl((p[0] + q[0]) / (2 * hw) + 0.5); if (p[1] + q[1] <= 0.001) return; // only the faces towards us
      var at = function (u, w) { return [m.cx + mix(q[0], p[0], u), cy + mix(q[1], p[1], u) * sp + side * w]; };
      s += poly([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], col(f)) + [[0.18, 0.3, 1], [0.4, 0, 0.62], [0.64, 0.42, 1], [0.84, 0, 0.5]].map(function (b) {
        return poly([at(b[0], b[1]), at(b[0] + BARK, b[1]), at(b[0] + BARK, b[2]), at(b[0], b[2])], grain(f)); }).join("");
    });
    return s + mark(cy, hw, sp, roll, 1 - Math.pow(1 - seg(t, DRAW[0], DRAW[1]), 1.5), 1 - soft(seg(t, IRIS[0], IRIS[1])));
  }
  function chips(t) { // the big one's sawdust: same pieces, same throw, drawn larger than scale or they would be under half a pixel
    for (var i = 0, s = ""; i < 9; i++) {
      var q = t - CUT[0] - i * 0.018; if (q < 0 || q > 0.5) continue;
      var x = m.cx - HW - (13 + ((i * 73) % 210) * 0.09) * q, y = Math.min(-0.5, FOOT - (20 + ((i * 137) % 230) * 0.11) * q + 105 * q * q), z = (0.95 + (i % 3) * 0.3) * (1 - seg(q, 0.32, 0.5));
      s += poly([[x - z, y + z * T], [x, y], [x, y + z], [x - z, y + z * T + z]], CORAL);
    }
    return s;
  }
  /* The finished "i", once it has settled. Chrome often draws SVG with the graphics card, which gives each edge pixel only a
     few shades, and at this size that leaves the branches ragged. So the same outline is worked out here, pixel by pixel. */
  function settle() {
    var d = window.devicePixelRatio || 1, k = U * d, P = [], x, y, i, j, n = 8, half = 6 * k;
    tree(0, 0, 1, 0, 1, 1, 1, 0).replace(/points="([^"]+)"/g, function (_, p) { P.push(p.split(" ").map(function (q) { return q.split(",").map(Number); })); });
    var at = m.ix * k, left = Math.floor(at - half), w = Math.ceil(2 * half) + 1, h = Math.ceil(14 * k), g, im;
    var hit = function (X, Y) { return P.some(function (p) { for (var c = false, a = 0, b = p.length - 1; a < p.length; b = a++) if (p[a][1] > Y !== p[b][1] > Y && X < (p[b][0] - p[a][0]) * (Y - p[a][1]) / (p[b][1] - p[a][1]) + p[a][0]) c = !c; return c; }); };
    if (!fin) { fin = document.createElement("canvas"); fin.setAttribute("aria-hidden", "true"); link.appendChild(fin); }
    fin.width = w; fin.height = h; g = fin.getContext("2d"); im = g.createImageData(w, h);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      var c = 0; for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (hit((left + x + (i + 0.5) / n - at) / k, (y - h + (j + 0.5) / n) / k)) c++;
      var o = 4 * (y * w + x); im.data[o] = im.data[o + 1] = im.data[o + 2] = INK[0]; im.data[o + 3] = Math.round(255 * cl((c / n / n - 0.5) * CRISP + 0.5));
    }
    g.putImageData(im, 0, 0);
    fin.style.cssText = "position:absolute;pointer-events:none;visibility:hidden;width:" + w / d + "px;height:" + h / d + "px;left:" + (parseFloat(svg.style.left) + left / d) + "px;top:" + (parseFloat(svg.style.top) - h / d) + "px";
  }
  var spring = function (q) { return q < 0 ? 0 : q < PUSH ? DIP * sin(q / PUSH * PI / 2) : DIP * Math.cos((q - PUSH) * 22) * Math.exp(-(q - PUSH) * 9); };
  var fly = function (y0, y1, T, q) { var g = 420; return y0 + ((y1 - y0) / T - g * T / 2) * q + g * q * q / 2; };

  function draw(t) {
    var s = t < SHRINK[1] ? back(t) : t < CUT[1] || t >= IRIS[1] ? "" : stump(t), TOP = -XH, gi = [0, 0.2 * spring(t - A), spring(t - A), 0.2 * spring(t - A) + spring(t - B), spring(t - B)];
    if (t < CUT[1]) { if (t > GROW[0]) s += tree(m.cx, -LIP, 0, 0, 1, 0, seg(t, GROW[0], GROW[1]), SIDE); }
    else if (t < JUMP) {
      s += tree(m.cx, FOOT, 0, 0, 1 - 0.12 * sin(PI * Math.min(1, seg(t, CUT[1], JUMP) * 1.1)), 0, 1, 0);
    } else if (t < A) { // a small hop, then down on to the a
      var u = (t - JUMP) / F1, k = soft(seg(u, 0.05, 0.95)), up = -APEX - FOOT, dn = TOP + APEX;
      var pk = 1 / (1 + Math.sqrt(dn / -up)), e = u < pk ? 1 - u / pk : (u - pk) / (1 - pk); // the foot clears the Q, then drops
      s += tree(mix(m.cx, m.ax, 1 - Math.pow(1 - u, 1.7)), -APEX + (u < pk ? -up : dn) * e * e, k, 9 * sin(PI * u), 1, 0, 1, 0);
    } else if (t < A + PUSH) s += tree(m.ax, TOP + gi[2], 1, 0, 1 - 0.2 * sin((t - A) / PUSH * PI / 2), 0, 1, 0);
    else if (t < B) { var q = t - A - PUSH; s += tree(mix(m.ax, m.rx, q / F2), fly(TOP + DIP, TOP, F2, q), 1, 10 * sin(PI * q / F2), mix(0.8, 1, out(seg(q / F2, 0, 0.35))), 0, 1, 0); }
    else if (t < B + PUSH) s += tree(m.rx, TOP + gi[4], 1, 0, 1 - 0.2 * sin((t - B) / PUSH * PI / 2), 0, 1, 0);
    else {
      var p = Math.min(t - B - PUSH, F3), w = p / F3, d = t - LAND;
      if (d < 0.45) s += tree(mix(m.rx, m.ix, w), fly(TOP + DIP, 0, F3, p), 1, 10 * sin(PI * w), d < 0 ? mix(0.8, 1, out(seg(w, 0, 0.35))) : 1 - 0.16 * sin(d * 24) * Math.exp(-d * 10), soft(w), 1, 0);
    }
    if (t > CUT[0] && t < JUMP) { // the saw cut, left to right, round the two faces of the trunk
      var KW = HW + 0.5, x = mix(-KW, KW, soft(seg(t, CUT[0], CUT[1]))), yc = function (q) { return FOOT + LIP * (1 - Math.abs(q) / HW / 2); }, xs = x > 0 ? [-KW, 0, x] : [-KW, x];
      s += poly(xs.map(function (q) { return [m.cx + q, yc(q) - 0.6]; }).concat(xs.slice().reverse().map(function (q) { return [m.cx + q, yc(q) + 0.6]; })), CORAL);
    }
    fin.style.visibility = t >= LAND + 0.45 ? "visible" : "hidden";
    img.style.opacity = t >= IRIS[1] ? 1 : 0; // it ends on the real header logo, not a drawing of it
    svg.innerHTML = '<g transform="scale(' + U + ')">' + s + chips(t) + "</g>";
    for (var i = 1; i < 5; i++) L[i].style.transform = gi[i] ? "translateY(" + (gi[i] * U).toFixed(2) + "px)" : "";
    L[5].style.opacity = cl(1 - t / 0.12);
  }

  function setup() { // split the word so the letters can give and the "i" can step aside; widths do not change
    if (!L) {
      word.innerHTML = "Quarri".split("").map(function (c) { return '<b style="display:inline-block;font:inherit">' + c + "</b>"; }).join("");
      L = [].slice.call(word.children);
    }
    if (!svg) {
      link.style.position = "relative";
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "position:absolute;left:0;width:1px;height:1px;overflow:visible;pointer-events:none;display:none"; link.appendChild(svg);
    }
    var o = link.getBoundingClientRect(), im = img.getBoundingClientRect(), z = im.height / 1024;
    var mk = document.createElement("b"); mk.style.cssText = "display:inline-block;width:0;height:0"; word.appendChild(mk); var base = mk.getBoundingClientRect().bottom - o.top; mk.remove();
    var r = L.map(function (e) { var q = e.getBoundingClientRect(); return [q.left - o.left, q.right - o.left]; });
    // Places along the word are the big one's too: the a, the two r's, and the "i" 15 / 9 of a pixel clear of the r.
    // All in letter units, so it follows the size of the header logo: U = screen pixels per unit (1 at the 23px word).
    var d = window.devicePixelRatio || 1, ox = Math.round(o.left * d) / d, oy = Math.floor((o.top + base) * d) / d, x0, half;
    U = parseFloat(getComputedStyle(word).fontSize) / 23; x0 = (r[0][0] + o.left - ox) / U; half = 0.5 / d / U;
    svg.style.left = ox - o.left + "px"; svg.style.top = oy - o.top + "px";
    m = { w: 804.44 / 928.89 * 935 * z / U, cx: (im.left - ox + 498 * z) / U, cy: (im.top + 500.5 * z - oy + 0.3) / U, ax: x0 + 36.2, rx: x0 + 49.3, ix: x0 + 55.31 + 15 / 9 + 3.5 * SMALL };
    m.f = d * U > 0.9 && d * U < 1.2 ? FITTED : EXACT;
    m.ix = m.f === FITTED ? (Math.floor(m.ix * U * d) + 0.5) / d / U : Math.round(m.ix / half) * half; // on the pixel grid: keeps its two sides alike
    settle();
  }
  function rest() { // the finished tree steps back to the ordinary "i"
    busy = false; if (on) return;
    L[5].style.transition = svg.style.transition = "opacity .25s"; L[5].style.opacity = 1; img.style.opacity = ""; svg.style.opacity = 0; fin.style.visibility = "hidden";
    raf = setTimeout(function () { svg.style.display = "none"; svg.style.opacity = ""; svg.style.transition = ""; word.textContent = "Quarri"; L = null; }, 260);
  }
  function play() {
    clearTimeout(raf); setup(); busy = true; svg.style.transition = L[5].style.transition = ""; svg.style.opacity = ""; svg.style.display = "block"; img.style.opacity = 0;
    var t0; requestAnimationFrame(function f(now) { t0 = t0 || now; var t = (now - t0) / 1000; draw(Math.min(t, END)); t < END ? requestAnimationFrame(f) : setTimeout(rest, 350); });
  }
  var wait;
  link.addEventListener("pointerenter", function () { on = true; clearTimeout(wait); if (!busy && !matchMedia("(prefers-reduced-motion:reduce)").matches) wait = setTimeout(play, 90); });
  link.addEventListener("pointerleave", function () { on = false; clearTimeout(wait); if (L && !busy) rest(); });
  window.QuarriLogoHover = { END: END, at: function (t) { setup(); svg.style.display = "block"; img.style.opacity = 0; draw(t); } };
})();

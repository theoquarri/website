/* Quarri stump reveal (17 Dec 2026). A tree is cut, the stump tilts up and its cut face is the Quarri mark,
   while the tree jumps off it, bounces on the a and the two r's, and drops in as the "i" of Quarri.
   One pure function of time, scene(t), returns the SVG; the web page and the video are both made from it.
   The mark's outline is the canonical path in ..\quarri-mark.svg and the letters are from ..\quarri-lockup.svg: never redraw either.
   The tree uses the mark's axes only (30, 90, 150 degrees). Stage units: x = 0 is the centre, y = 0 is the ground and the baseline. */
(function (root) {
  const MARK = "M804.44 232.22 L804.44 450.92 L402.22 683.14 L264.82 603.82 L264.82 666.64 L402.22 745.97 L804.44 513.75 L804.44 573.79 L402.22 806.02 L264.82 726.69 L264.82 789.51 L402.22 868.84 L804.44 636.62 L804.44 696.67 L402.22 928.89 L212.82 819.54 L212.82 355.09 L350.22 275.77 L295.81 244.35 L158.41 323.68 L158.41 788.12 L106.41 758.1 L106.41 293.66 L243.81 214.33 L189.4 182.92 L52 262.24 L52 726.69 L0 696.67 L0 232.22 L189.4 122.87 L591.62 355.09 L591.62 513.75 L646.03 482.34 L646.03 323.68 L243.81 91.46 L295.81 61.44 L698.03 293.66 L698.03 452.31 L752.44 420.9 L752.44 262.24 L350.22 30.02 L402.22 0 Z M264.82 385.12 L264.82 543.77 L402.22 623.1 L539.62 543.77 L539.62 385.12 L402.22 305.79 Z";
  const LETTERS = ["M13.42 2.99 10.5 0.18Q10.16 0.23 9.81 0.25Q9.46 0.28 9.09 0.28Q6.64 0.28 4.89 -0.63Q3.13 -1.54 2.19 -3.36Q1.25 -5.18 1.25 -7.89Q1.25 -10.63 2.19 -12.43Q3.13 -14.24 4.89 -15.15Q6.64 -16.05 9.09 -16.05Q11.55 -16.05 13.31 -15.15Q15.06 -14.24 16 -12.43Q16.94 -10.63 16.94 -7.89Q16.94 -4.86 15.75 -2.95Q14.56 -1.05 12.44 -0.26L15.77 2.99ZM9.09 -1.29Q10.44 -1.29 11.54 -1.65Q12.64 -2.01 13.43 -2.78Q14.21 -3.56 14.63 -4.76Q15.06 -5.96 15.06 -7.64V-8.12Q15.06 -9.81 14.63 -11.02Q14.21 -12.22 13.43 -12.99Q12.64 -13.77 11.54 -14.13Q10.44 -14.49 9.09 -14.49Q7.73 -14.49 6.64 -14.13Q5.54 -13.77 4.76 -12.99Q3.98 -12.22 3.56 -11.02Q3.14 -9.81 3.14 -8.12V-7.64Q3.14 -5.96 3.56 -4.76Q3.98 -3.56 4.76 -2.78Q5.54 -2.01 6.64 -1.65Q7.73 -1.29 9.09 -1.29Z", "M22.95 0.28Q21.22 0.28 20.17 -0.6Q19.11 -1.48 19.11 -3.65V-12.1H20.77V-3.82Q20.77 -3.02 20.97 -2.51Q21.18 -2 21.54 -1.71Q21.91 -1.42 22.41 -1.31Q22.91 -1.19 23.49 -1.19Q24.41 -1.19 25.22 -1.64Q26.03 -2.08 26.54 -2.93Q27.05 -3.78 27.05 -4.95V-12.1H28.71V0H27.41L27.24 -1.91H27.08Q26.57 -1.09 25.94 -0.61Q25.31 -0.13 24.55 0.07Q23.8 0.28 22.95 0.28Z", "M34.39 0.28Q33.67 0.28 32.98 0.1Q32.3 -0.07 31.75 -0.45Q31.2 -0.84 30.88 -1.48Q30.56 -2.12 30.56 -3.05Q30.56 -4.31 31.17 -5.1Q31.79 -5.89 32.89 -6.33Q33.99 -6.78 35.5 -6.94Q37.01 -7.1 38.77 -7.1V-8.65Q38.77 -9.38 38.51 -9.91Q38.25 -10.43 37.59 -10.71Q36.93 -10.99 35.74 -10.99Q34.59 -10.99 33.93 -10.7Q33.27 -10.4 33 -9.93Q32.73 -9.45 32.73 -8.88V-8.51H31.13Q31.11 -8.62 31.11 -8.74Q31.11 -8.86 31.11 -9.02Q31.11 -10.16 31.72 -10.9Q32.32 -11.65 33.42 -12.01Q34.51 -12.37 35.95 -12.37Q37.4 -12.37 38.39 -11.95Q39.39 -11.53 39.91 -10.75Q40.43 -9.97 40.43 -8.86V-1.91Q40.43 -1.48 40.6 -1.31Q40.78 -1.14 41.08 -1.14H42.05V-0.08Q41.69 0.08 41.32 0.17Q40.94 0.25 40.53 0.25Q39.92 0.25 39.57 -0Q39.22 -0.26 39.06 -0.72Q38.91 -1.17 38.86 -1.72H38.71Q38.27 -1.1 37.6 -0.65Q36.92 -0.2 36.11 0.04Q35.31 0.28 34.39 0.28ZM34.73 -1.14Q35.48 -1.14 36.2 -1.38Q36.92 -1.63 37.5 -2.08Q38.07 -2.52 38.42 -3.15Q38.77 -3.78 38.77 -4.54V-5.78Q36.64 -5.78 35.2 -5.55Q33.77 -5.32 33.04 -4.74Q32.32 -4.16 32.32 -3.12Q32.32 -2.43 32.63 -1.99Q32.94 -1.55 33.49 -1.34Q34.04 -1.14 34.73 -1.14Z", "M43.2 0V-12.1H44.52L44.68 -10.06H44.82Q44.99 -10.62 45.31 -11.15Q45.63 -11.68 46.19 -12.02Q46.75 -12.37 47.58 -12.37Q47.92 -12.37 48.19 -12.32Q48.46 -12.27 48.59 -12.21V-10.7H47.88Q47.07 -10.7 46.5 -10.41Q45.92 -10.11 45.56 -9.59Q45.2 -9.06 45.03 -8.39Q44.86 -7.71 44.86 -6.96V0Z", "M49.92 0V-12.1H51.24L51.39 -10.06H51.54Q51.71 -10.62 52.02 -11.15Q52.34 -11.68 52.9 -12.02Q53.46 -12.37 54.3 -12.37Q54.63 -12.37 54.91 -12.32Q55.18 -12.27 55.31 -12.21V-10.7H54.6Q53.79 -10.7 53.22 -10.41Q52.64 -10.11 52.28 -9.59Q51.91 -9.06 51.74 -8.39Q51.58 -7.71 51.58 -6.96V0Z"];
  // The approved nine-line draw (MarkSnake.tsx): all nine start and finish together.
  const LINES = [
    [[402.22, 275.8], [238.82, 370.1], [238.82, 804.53]], [[295.76, 214.36], [132.41, 308.67], [132.41, 773.11]], [[189.4, 152.9], [26, 247.23], [26, 711.68]],
    [[238.82, 558.8], [402.22, 653.1], [778.44, 435.9]], [[238.82, 681.66], [402.22, 776], [804.44, 543.77]], [[238.82, 804.53], [402.22, 898.87], [804.44, 666.65]],
    [[565.62, 558.8], [565.62, 370.1], [189.4, 152.9]], [[672.03, 497.33], [672.03, 308.67], [269.81, 76.45]], [[778.44, 435.9], [778.44, 247.23], [376.22, 15.01]],
  ].map((p) => {
    const a = p[1], b = p[2], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const q = [p[0], a, [b[0] + ((b[0] - a[0]) / l) * 34, b[1] + ((b[1] - a[1]) / l) * 34]];
    return { d: q.map((c) => c.join(",")).join(" "), len: Math.hypot(a[0] - p[0][0], a[1] - p[0][1]) + l + 34 };
  });
  const THEMES = {
    forest: { bg: "#102a1c", a: "#f7f6f3", b: "#a8bdae", cut: "#da7756", line: "#102a1c", g1: "#1a3927", g2: "#163222", rule: "#48604f" },
    deep: { bg: "#0b1f14", a: "#f7f6f3", b: "#a8bdae", cut: "#da7756", line: "#0b1f14", g1: "#152f20", g2: "#11281a", rule: "#3d5446" }, // the site footer's green
    bone: { bg: "#f7f6f3", a: "#111111", b: "#555555", cut: "#da7756", line: "#111111", g1: "#e5e4e0", g2: "#edece8", rule: "#bdb9ae" },
  };
  const T = Math.tan(Math.PI / 6), C30 = Math.cos(Math.PI / 6), DEG = Math.PI / 180;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, k) => a + (b - a) * k;
  const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const out = (x) => 1 - Math.pow(1 - x, 4);
  const soft = (x) => x * x * x * (x * (6 * x - 15) + 10); // no jolt at either end
  const back = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  const n = (v) => +v.toFixed(2);
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const blend = (a, b, k) => { const x = hex(a), y = hex(b); return "#" + x.map((v, i) => Math.round(mix(v, y[i], k)).toString(16).padStart(2, "0")).join(""); };
  const poly = (p, f) => `<polygon points="${p.map((q) => n(q[0]) + "," + n(q[1])).join(" ")}" fill="${f}"/>`;

  /* ---- the tree, in letter units, base at 0,0, y up ---- */
  const W0 = 1.2, W = 0.83, V = 1.66, G = 1.04, H = 19.4, N = 6; const B0 = 1.75, B1 = 5.6, BARK = 0.05; // band = the letters' stem weight; crown half-widths, top and bottom tier
  // The finished "i" is a smaller tree: FOLD of the lower tiers have closed into the trunk, and its tip is level with
  // the top of the r (12.37 letter units).
  const S = 9, RTOP = 12.37 * S, FOLD = 2, S1 = 7.6, B2 = 3.5, HI = RTOP / S1;
  function tree(o) {
    const slim = o.slim, fold = (o.fold || 0) * FOLD, W = mix(W0, 0.83, slim), b0 = mix(B0, 1.85, slim), b1 = mix(B1, B2, slim), h = mix(H, HI, o.fold || 0), parts = [];
    const foot = -W * T * Math.sin(PH0 * DEG) * (1 - o.flat), lap = 0.12 * o.flat; // once it is one colour the halves overlap, so no hairline shows
    const add = (pts, side, i) => parts.push({ pts, side, i });
    const trunkTop = h - (N - fold) * (V + G), gt = o.grow ? o.grow(0) : 1, top = mix(0, trunkTop, gt);
    if (top > 0.05) [-1, 1].forEach((s) => add([[s * W, foot], [0, 2 * foot], [-s * lap, 2 * foot], [-s * lap, top - lap * T], [0, top], [s * W, top - W * T * gt]], s, -1));
    if (o.flat < 1 && top > 0.3) [-1, 1].forEach((s) => [[0.2, 0.25, 0.8], [0.42, 0, 0.4], [0.66, 0.45, 1], [0.84, 0, 0.62]].forEach(([u, a, b]) => { // bark, running on from the stump's
      const at = (q, v) => { const x = s < 0 ? (q - 1) * W : q * W, e = Math.abs(x) / W; return [x, mix(foot * (2 - e), top - e * W * T * gt, v)]; };
      parts.push({ pts: [at(u, a), at(u + BARK, a), at(u + BARK, b), at(u, b)], side: s, i: -1, bark: true });
    }));
    for (let i = 0; i < N; i++) {
      const k = (o.grow ? o.grow(N - i) : 1) * (1 - clamp(fold - (N - 1 - i))); if (k <= 0.01) continue;
      const a = h - i * (V + G) - Math.max(0, 1 - k) * (V + G) * 0.8, b = mix(b0, b1, Math.min(1, i / (N - 1 - fold))) * k, dx = (o.sway || 0) * (N - i) * (4 / N);
      [-1, 1].forEach((s) => add([[dx, a], [s * b + dx, a - b * T], [s * b + dx, a - b * T - V * k], [dx, a - V * k], [dx - s * lap, a - lap * T - V * k], [dx - s * lap, a - lap * T]], s, i));
    }
    return parts;
  }
  // place: rotate (degrees clockwise) and scale about the base, then move to x,y
  const place = (parts, x, y, k, th, sx, sy) => {
    const c = Math.cos(th * DEG), s = Math.sin(th * DEG);
    return parts.map((p) => ({ ...p, pts: p.pts.map(([u, v]) => { const X = u * k * sx, Y = -v * k * sy; return [x + X * c - Y * s, y + X * s + Y * c]; }) }));
  };
  const bark = (face) => blend(face, "#102a1c", 0.2); // the same grain on the trunk and on every face of the stump
  const paint = (parts, l, r) => parts.map((p) => poly(p.pts, p.bark ? bark(p.side < 0 ? l : r) : p.side < 0 ? l : r)).join("");

  /* ---- timeline, seconds ---- */
  const K0 = 540 / H, X0 = -200, SH = 52, PH0 = 24;       // tree scale, letter scale, stump x, stump height, camera pitch
  const WX = -286, IX = WX + 55.31 * S + 15 + B2 * S1;                             // word origin, and the centre of the "i"
  const CUT = [0.62, 0.86];
  // The tree: crouches, jumps off the stump, drops onto the a, bounces to the two r's, then into the slot.
  // The first jump is a small hop at full size: it only shrinks once it is on the way down. HOPUP is how far
  // the foot of the trunk rises. That hop and the two small bounces all rise and fall at one rate (GR, px per second
  // squared), the big one measured at the middle of the tree.
  const CROUCH = 0.8, JUMP = 0.99, HOPUP = 112, GR = 5200, PUSH = 0.09, KR = S1 * 1.16;
  const DROP = (SH + HOPUP + H * K0 / 2) - (RTOP + HI * KR * 1.07 / 2); // how far the tree's middle falls
  const UP = Math.sqrt(2 * HOPUP / GR), F1 = UP + Math.sqrt(2 * DROP / GR), F2 = 0.36, F3 = 0.42, A = JUMP + F1, B = A + PUSH + F2, LAND = B + PUSH + F3;
  const AX = WX + 36.2 * S, RX = WX + 49.3 * S, TOP = -RTOP, DIP = 18; // the middle of the a, and of the two r's
  // The stump: lifts clear of the word, then rolls and turns its cut face up to the viewer.
  const RISE = [1.0, 1.8], SIZE = [1.22, 2.72], MID = [1.62, 2.72], TURN = [1.32, 3.02], DRAW = [1.77, 2.97], IRIS = [2.92, 3.37];
  const WORD = 0.96, COME = 0.46, DUR = 5;

  const ghosts = [[-860, 15], [-700, 21], [-560, 12], [-420, 17], [-40, 13], [110, 20], [265, 14], [420, 18], [575, 12], [720, 22], [875, 16],
    [-1075, 17], [1070, 15], [-1215, 13], [1225, 20], [-1370, 21], [1375, 13], [-1530, 15], [1530, 18], [-1680, 19], [1690, 14]];

  // how far each letter gives when the tree lands: first the a, then the two r's
  const spring = (q) => (q < 0 ? 0 : q < PUSH ? DIP * Math.sin((q / PUSH) * Math.PI / 2) : DIP * Math.cos((q - PUSH) * 21) * Math.exp(-(q - PUSH) * 8));
  const give = (t, i) => spring(t - A) * [0, 0.2, 1, 0.2, 0][i] + spring(t - B) * [0, 0, 0.2, 1, 1][i];
  const fly = (y0, y1, T, q) => y0 + ((y1 - y0) / T - (GR * T) / 2) * q + (GR * q * q) / 2; // thrown from y0, lands on y1 after T
  function kerf(t, th) { // the saw cut runs left to right
    const e = W0 * T * K0 * Math.sin(PH0 * DEG), r = W0 * K0, c = inOut(seg(t, CUT[0], CUT[1])), z = 6; if (c <= 0) return "";
    const yAt = (x) => -SH + e * (2 - Math.abs(x) / r), xe = -r + 2 * r * c, xs = [-r, ...(xe > 0 ? [0] : []), xe];
    return poly([...xs.map((x) => [X0 + x, yAt(x) - z / 2]), ...xs.slice().reverse().map((x) => [X0 + x, yAt(x) + z / 2])], th.cut);
  }
  function heroTree(t, th) {
    if (t < CROUCH) {
      const grow = (i) => back(seg(t, i * 0.05, 0.36 + i * 0.05));
      return paint(place(tree({ slim: 0, flat: 0, grow }), X0, -SH * out(seg(t, 0, 0.4)) + (t < CUT[0] ? 1.5 : 0), K0, 0, 1, 1), th.a, th.b) + kerf(t, th);
    }
    let x = X0, y = -SH, k = KR, rot = 0, sy = 1, z = 0, fold = 1;
    const stretch = (u) => 0.08 * Math.sin(Math.PI * seg(u, 0, 0.4)) + 0.07 * soft(seg(u, 0.55, 1)); // longer at speed
    if (t < JUMP) { k = K0; fold = 0; sy = 1 - 0.13 * Math.sin(Math.PI * Math.min(1, seg(t, CROUCH, JUMP) * 1.12)); }
    else if (t < A) { // up and across first, then almost straight down
      const q = t - JUMP, u = q / F1, v = Math.min(1, q / UP), c = seg(q, UP, F1);
      fold = soft(seg(c, 0, 0.95)); sy = 1 + 0.05 * Math.sin(Math.PI * v) + 0.07 * soft(seg(c, 0.3, 1));
      const tall = mix(H * K0, HI * KR * 1.07, Math.pow(c, 1.35)); // starts shrinking the moment it heads down, and does not ease off
      k = q < UP ? K0 : tall / (mix(H, HI, fold) * sy);
      x = mix(X0, AX, 1 - Math.pow(1 - u, 2.2)); rot = 8 * Math.sin(Math.PI * Math.pow(seg(u, 0, 0.9), 0.75));
      y = -SH - HOPUP * (1 - (1 - v) * (1 - v)) + (TOP + SH + HOPUP) * c * c; // the foot goes up once and down once
    } else if (t < A + PUSH) { const q = (t - A) / PUSH; x = AX; y = TOP + give(t, 2); sy = 1.07 - 0.29 * Math.sin(q * Math.PI / 2); }
    else if (t < B) {
      const q = t - A - PUSH, u = q / F2; x = mix(AX, RX, u); y = fly(TOP + DIP, TOP, F2, q);
      rot = 9 * Math.sin(Math.PI * u); sy = mix(0.78, 1, out(seg(u, 0, 0.3))) + stretch(u) * 0.8;
    } else if (t < B + PUSH) { const q = (t - B) / PUSH; x = RX; y = TOP + give(t, 3); sy = 1.056 - 0.256 * Math.sin(q * Math.PI / 2); }
    else {
      const q = Math.min(t - B - PUSH, F3), u = q / F3, d = t - LAND; x = mix(RX, IX, u); y = fly(TOP + DIP, 0, F3, q); k = mix(KR, S1, soft(u)); z = soft(u);
      rot = 9 * Math.sin(Math.PI * u); sy = d < 0 ? mix(0.8, 1, out(seg(u, 0, 0.3))) + stretch(u) * 0.8 : 1 + (0.056 * Math.cos(d * 24) - 0.17 * Math.sin(d * 24)) * Math.exp(-d * 9);
    }
    const slim = clamp((K0 - k) / (K0 - S1));
    return paint(place(tree({ slim, flat: z, fold }), x, y, k, rot, 1 + (1 - sy) * 0.6, sy), th.a, blend(th.b, th.a, z)) + (t < CUT[1] ? kerf(t, th) : "");
  }

  function stump(t, th, id) {
    const kg = out(seg(t, 0, 0.4)), up = soft(seg(t, RISE[0], RISE[1]));
    const r0 = W0 * K0, r1 = (400 * 804.44 / 928.89 / 2) * 1.13, hw = r0 * Math.pow(r1 / r0, soft(seg(t, SIZE[0], SIZE[1]))), R = hw / C30;
    const tu = seg(t, TURN[0], TURN[1]), turn = soft(tu), ph = mix(PH0, 90, turn) * DEG, sp = Math.sin(ph), roll = -120 * (1 - turn); // a third of a turn: the mark lands upright
    const cx = mix(X0, 0, soft(seg(t, MID[0], MID[1]))), cy = mix(-SH * kg, -442, up);
    const side = SH * kg * Math.pow(hw / r0, 0.84) * Math.cos(ph) / Math.cos(PH0 * DEG); // the log keeps its depth, so it reads as turning
    let s = "";
    const vx = [0, 1, 2, 3, 4, 5].map((i) => { const a = (i * 60 + roll) * DEG; return [R * Math.sin(a), -R * Math.cos(a)]; });
    if (side > 0.5) vx.forEach((p, i) => {
      const q = vx[(i + 1) % 6], nx = (p[0] + q[0]) / (2 * hw), ny = (p[1] + q[1]) / (2 * hw); if (ny <= 0.001) return; // only the faces towards us
      const at = (u, v) => [cx + mix(q[0], p[0], u), cy + mix(q[1], p[1], u) * sp + side * v], f = clamp(nx + 0.5);
      s += poly([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], blend(th.a, th.b, f));
      [[0.2, 0.3, 1], [0.42, 0, 0.62], [0.66, 0.42, 1], [0.84, 0, 0.5]].forEach(([u, a, b]) => { // bark
        s += poly([at(u, a), at(u + BARK, a), at(u + BARK, b), at(u, b)], bark(blend(th.a, th.b, f)));
      });
    });
    const hx = (r) => [[0, -r], [r * C30, -r / 2], [r * C30, r / 2], [0, r], [-r * C30, r / 2], [-r * C30, -r / 2]];
    const iris = 1 - inOut(seg(t, IRIS[0], IRIS[1])), cut = seg(t, CUT[0], CUT[1]);
    const d = 1 - Math.pow(1 - seg(t, DRAW[0], DRAW[1]), 2.2), ms = (hw * 2) / 1.13 / 804.44;
    const lines = (c) => (d >= 1 ? `<path d="${MARK}" fill="${c}" fill-rule="evenodd"/>` : d <= 0 ? "" : `<g clip-path="url(#${id}m)" fill="none" stroke="${c}" stroke-width="54" stroke-miterlimit="4">${LINES.map((l) => `<polyline points="${l.d}" stroke-dasharray="${n(l.len)}" stroke-dashoffset="${n(l.len * (1 - d))}"/>`).join("")}</g>`);
    const mk = (c) => `<g transform="scale(${ms.toFixed(5)}) translate(-402.22 -464.445)">${lines(c)}</g>`;
    if (t < CUT[0]) return s;
    s += `<g transform="translate(${n(cx)} ${n(cy)}) scale(1 ${sp.toFixed(4)}) rotate(${n(roll)})">`;
    if (iris < 1) s += mk(th.a);
    if (iris > 0.002) {
      const open = t < CUT[1] ? `<clipPath id="${id}c"><rect x="${-R}" y="${-R}" width="${n(R * 2 * cut)}" height="${n(R * 2)}"/></clipPath>` : "";
      s += `${open}<clipPath id="${id}i"><polygon points="${hx(R * iris).map((q) => n(q[0]) + "," + n(q[1])).join(" ")}"/></clipPath>`
        + `<g${open ? ` clip-path="url(#${id}c)"` : ""}><g clip-path="url(#${id}i)">${poly(hx(R + 1), th.cut)}${mk(th.line)}</g></g>`;
    }
    return s + "</g>";
  }

  function chips(t, th) { // sawdust: small pieces of the same 30 degree band
    let s = "";
    for (let i = 0; i < 9; i++) {
      const q = t - CUT[0] - i * 0.022; if (q < 0 || q > 0.5) continue;
      const vx = -150 - ((i * 73) % 210), vy = -230 - ((i * 137) % 230), x = X0 - 20 + vx * q, y = Math.min(-4, -SH + vy * q + 1150 * q * q), z = (5 + (i % 3) * 2.5) * (1 - seg(q, 0.3, 0.5));
      s += poly([[x - z, y + z * T], [x, y], [x, y + z], [x - z, y + z * T + z]], th.cut);
    }
    return s;
  }

  function scene(t, opt) {
    opt = opt || {};
    const th = THEMES[opt.theme || "forest"], w = opt.w || 1920, h = opt.h || 1080, id = opt.id || "qs";
    const x = -w / 2, y = -290 - h / 2;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="100%" height="100%" role="img" aria-label="Quarri"><defs><clipPath id="${id}m"><path d="${MARK}" clip-rule="evenodd"/></clipPath><clipPath id="${id}g"><rect x="${x}" y="${y}" width="${w}" height="${-y}"/></clipPath></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${th.bg}"/>`;
    s += `<g>`;
    s += `<g clip-path="url(#${id}g)">` + ghosts.map(([gx, gk], i) => {
      const up = out(seg(t, i * 0.02, 0.5 + i * 0.02)), dn = soft(seg(t, 0.95 + ((i * 5) % 11) * 0.02, 1.6 + ((i * 5) % 11) * 0.02));
      const gone = (1 - up + dn) * gk * (H + 1.1);
      return up === 0 || dn === 1 ? "" : paint(place(tree({ slim: 0, flat: 1 }), gx, gone, gk, 0, 1, 1), th.g1, th.g2);
    }).join("") + "</g>";
    const gl = out(seg(t, 0, 0.45)) * (1 - soft(seg(t, 2.3, 2.95))), half = (w / 2) * gl;
    if (gl > 0.001) s += `<rect x="${n(-half)}" y="-1" width="${n(half * 2)}" height="2" fill="${th.rule}"/>`;
    // the letters come up out of the ground, which is now their baseline
    LETTERS.forEach((d, i) => {
      const u = seg(t, WORD + (4 - i) * 0.07, WORD + COME + (4 - i) * 0.07), e = out(u); if (u <= 0) return;
      s += `<clipPath id="${id}l${i}"><rect x="-400" y="-400" width="800" height="${n(400 + 34 * seg(u, 0.45, 0.8))}"/></clipPath><g clip-path="url(#${id}l${i})"><path transform="translate(${WX} ${n((1 - e) * 175 + give(t, i))}) scale(${S})" d="${d}" fill="${th.a}"/></g>`;
    });
    s += stump(t, th, id) + heroTree(t, th) + chips(t, th);
    return s + "</g></svg>";
  }

  // mount(el, {theme, w, h}) plays once and holds, as the site's scenes do. Reduced motion shows the finished logo.
  function mount(el, opt) {
    let raf; const still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (t) => { el.innerHTML = scene(t, opt); };
    const play = () => { cancelAnimationFrame(raf); if (still) return draw(DUR); let t0; const f = (now) => { t0 = t0 || now; const t = (now - t0) / 1000; draw(Math.min(t, DUR)); if (t < DUR) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    play(); return { play, draw };
  }
  root.QuarriStump = { scene, mount, DUR };
})(typeof window !== "undefined" ? window : globalThis);

/* On the page: the HTML ships with the finished logo. When most of it is on screen this plays it once and leaves it finished.
   It waits while out of view. No script or reduced motion = the finished logo. */
(function () {
  var el = document.querySelector("[data-stump]");
  if (!el || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  var END = 3.6, at = 0, seen = false, last = 0, raf = 0;
  function draw() { var r = el.getBoundingClientRect(); if (r.height) el.innerHTML = QuarriStump.scene(at, { id: "sr", theme: "deep", h: 1000, w: Math.max(760, 1000 * r.width / r.height) }); }
  function tick(now) {
    if (last) at += Math.min(0.1, (now - last) / 1000); last = now;
    if (at >= END) { at = QuarriStump.DUR; draw(); io.disconnect(); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  var io = new IntersectionObserver(function (e) {
    var on = e[e.length - 1].intersectionRatio;
    if (on >= 0.6) seen = true;
    cancelAnimationFrame(raf); last = 0;
    if (seen && on > 0.05) raf = requestAnimationFrame(tick);
  }, { threshold: [0, 0.1, 0.6] });
  draw(); io.observe(el); addEventListener("resize", draw);
})();

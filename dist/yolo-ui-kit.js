import { jsx as s, jsxs as x, Fragment as ve } from "react/jsx-runtime";
import z, { createContext as ye, useMemo as re, useContext as we } from "react";
import { createPortal as ke } from "react-dom";
const Ne = {
  colors: {
    primary: {
      DEFAULT: "#4a90e2",
      hover: "#357abd",
      foreground: "#ffffff"
    },
    secondary: {
      DEFAULT: "#e7f3ff",
      hover: "#d0e8ff",
      foreground: "#364b69"
    },
    destructive: {
      DEFAULT: "#d83f0d",
      foreground: "#ffffff"
    },
    success: {
      DEFAULT: "#11db25",
      foreground: "#ffffff"
    },
    warning: {
      DEFAULT: "#edbd14",
      foreground: "#ffffff"
    },
    background: "#ffffff",
    surface: "#f1f1f1",
    border: "#c7d2df",
    foreground: "#364b69",
    muted: "#94a0af"
  },
  typography: {
    fontFamily: {
      sans: "Quicksand, sans-serif",
      mono: "JetBrains Mono, monospace"
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem"
    },
    fontWeight: {
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700"
    },
    lineHeight: {
      tight: "1.25",
      normal: "1.5",
      relaxed: "1.75"
    }
  },
  spacing: {
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem"
  },
  radius: {
    sm: "0.25rem",
    md: "0.75rem",
    // 12px – input
    lg: "1rem",
    // 16px – card
    xl: "1.5rem",
    full: "9999px"
    // pill – button
  },
  shadow: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"
  },
  duration: {
    fast: "100ms",
    normal: "200ms",
    slow: "300ms"
  }
};
function le(e, r) {
  if (!r) return e;
  const t = { ...e };
  for (const o in r) {
    const n = o;
    r[n] !== void 0 && typeof r[n] == "object" && !Array.isArray(r[n]) && typeof e[n] == "object" ? t[n] = le(e[n], r[n]) : r[n] !== void 0 && (t[n] = r[n]);
  }
  return t;
}
function Ce(e) {
  var b, f;
  const r = {}, { colors: t } = e, o = ["primary", "secondary", "destructive", "success", "warning"];
  for (const g of o) {
    const p = t[g];
    r[`--yolo-color-${g}`] = p.DEFAULT, p.hover && (r[`--yolo-color-${g}-hover`] = p.hover), p.foreground && (r[`--yolo-color-${g}-foreground`] = p.foreground);
  }
  r["--yolo-color-background"] = t.background, r["--yolo-color-surface"] = t.surface, r["--yolo-color-border"] = t.border, r["--yolo-color-foreground"] = t.foreground, r["--yolo-color-muted"] = t.muted, (b = e.typography.fontFamily) != null && b.sans && (r["--yolo-font-family-sans"] = e.typography.fontFamily.sans), (f = e.typography.fontFamily) != null && f.mono && (r["--yolo-font-family-mono"] = e.typography.fontFamily.mono);
  const n = e.typography.fontSize ?? {};
  for (const [g, p] of Object.entries(n))
    p && (r[`--yolo-font-size-${g}`] = p);
  const i = e.typography.fontWeight ?? {};
  for (const [g, p] of Object.entries(i))
    p && (r[`--yolo-font-weight-${g}`] = p);
  const a = e.typography.lineHeight ?? {};
  for (const [g, p] of Object.entries(a))
    p && (r[`--yolo-line-height-${g}`] = p);
  const l = e.spacing ?? {};
  for (const [g, p] of Object.entries(l))
    p && (r[`--yolo-spacing-${g}`] = p);
  const d = e.radius ?? {};
  for (const [g, p] of Object.entries(d))
    p && (r[`--yolo-radius-${g}`] = p);
  const c = e.shadow ?? {};
  for (const [g, p] of Object.entries(c))
    p && (r[`--yolo-shadow-${g}`] = p);
  const u = e.duration ?? {};
  for (const [g, p] of Object.entries(u))
    p && (r[`--yolo-duration-${g}`] = p);
  return r;
}
function ze(e) {
  const r = le(Ne, e), t = Ce(r);
  return { theme: r, cssVars: t };
}
const ce = ye(null);
function Er({ theme: e, className: r, children: t }) {
  const { theme: o, cssVars: n } = re(() => ze(e), [e]), i = re(
    () => n,
    [n]
  );
  return /* @__PURE__ */ s(ce.Provider, { value: { theme: o }, children: /* @__PURE__ */ s(
    "div",
    {
      "data-yolo-provider": !0,
      className: r,
      style: i,
      children: t
    }
  ) });
}
function Rr() {
  const e = we(ce);
  if (!e)
    throw new Error("useYoloTheme must be used inside <YoloProvider>");
  return e.theme;
}
function de(e) {
  var r, t, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (r = 0; r < n; r++) e[r] && (t = de(e[r])) && (o && (o += " "), o += t);
  } else for (t in e) e[t] && (o && (o += " "), o += t);
  return o;
}
function ue() {
  for (var e, r, t = 0, o = "", n = arguments.length; t < n; t++) (e = arguments[t]) && (r = de(e)) && (o && (o += " "), o += r);
  return o;
}
const te = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, oe = ue, F = (e, r) => (t) => {
  var o;
  if ((r == null ? void 0 : r.variants) == null) return oe(e, t == null ? void 0 : t.class, t == null ? void 0 : t.className);
  const { variants: n, defaultVariants: i } = r, a = Object.keys(n).map((c) => {
    const u = t == null ? void 0 : t[c], b = i == null ? void 0 : i[c];
    if (u === null) return null;
    const f = te(u) || te(b);
    return n[c][f];
  }), l = t && Object.entries(t).reduce((c, u) => {
    let [b, f] = u;
    return f === void 0 || (c[b] = f), c;
  }, {}), d = r == null || (o = r.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((c, u) => {
    let { class: b, className: f, ...g } = u;
    return Object.entries(g).every((p) => {
      let [v, y] = p;
      return Array.isArray(y) ? y.includes({
        ...i,
        ...l
      }[v]) : {
        ...i,
        ...l
      }[v] === y;
    }) ? [
      ...c,
      b,
      f
    ] : c;
  }, []);
  return oe(e, a, d, t == null ? void 0 : t.class, t == null ? void 0 : t.className);
}, H = "-", Me = (e) => {
  const r = je(e), {
    conflictingClassGroups: t,
    conflictingClassGroupModifiers: o
  } = e;
  return {
    getClassGroupId: (a) => {
      const l = a.split(H);
      return l[0] === "" && l.length !== 1 && l.shift(), fe(l, r) || Se(a);
    },
    getConflictingClassGroupIds: (a, l) => {
      const d = t[a] || [];
      return l && o[a] ? [...d, ...o[a]] : d;
    }
  };
}, fe = (e, r) => {
  var a;
  if (e.length === 0)
    return r.classGroupId;
  const t = e[0], o = r.nextPart.get(t), n = o ? fe(e.slice(1), o) : void 0;
  if (n)
    return n;
  if (r.validators.length === 0)
    return;
  const i = e.join(H);
  return (a = r.validators.find(({
    validator: l
  }) => l(i))) == null ? void 0 : a.classGroupId;
}, ne = /^\[(.+)\]$/, Se = (e) => {
  if (ne.test(e)) {
    const r = ne.exec(e)[1], t = r == null ? void 0 : r.substring(0, r.indexOf(":"));
    if (t)
      return "arbitrary.." + t;
  }
}, je = (e) => {
  const {
    theme: r,
    prefix: t
  } = e, o = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Ie(Object.entries(e.classGroups), t).forEach(([i, a]) => {
    q(a, o, i, r);
  }), o;
}, q = (e, r, t, o) => {
  e.forEach((n) => {
    if (typeof n == "string") {
      const i = n === "" ? r : se(r, n);
      i.classGroupId = t;
      return;
    }
    if (typeof n == "function") {
      if (Le(n)) {
        q(n(o), r, t, o);
        return;
      }
      r.validators.push({
        validator: n,
        classGroupId: t
      });
      return;
    }
    Object.entries(n).forEach(([i, a]) => {
      q(a, se(r, i), t, o);
    });
  });
}, se = (e, r) => {
  let t = e;
  return r.split(H).forEach((o) => {
    t.nextPart.has(o) || t.nextPart.set(o, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), t = t.nextPart.get(o);
  }), t;
}, Le = (e) => e.isThemeGetter, Ie = (e, r) => r ? e.map(([t, o]) => {
  const n = o.map((i) => typeof i == "string" ? r + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([a, l]) => [r + a, l])) : i);
  return [t, n];
}) : e, Ae = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let r = 0, t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  const n = (i, a) => {
    t.set(i, a), r++, r > e && (r = 0, o = t, t = /* @__PURE__ */ new Map());
  };
  return {
    get(i) {
      let a = t.get(i);
      if (a !== void 0)
        return a;
      if ((a = o.get(i)) !== void 0)
        return n(i, a), a;
    },
    set(i, a) {
      t.has(i) ? t.set(i, a) : n(i, a);
    }
  };
}, me = "!", $e = (e) => {
  const {
    separator: r,
    experimentalParseClassName: t
  } = e, o = r.length === 1, n = r[0], i = r.length, a = (l) => {
    const d = [];
    let c = 0, u = 0, b;
    for (let y = 0; y < l.length; y++) {
      let C = l[y];
      if (c === 0) {
        if (C === n && (o || l.slice(y, y + i) === r)) {
          d.push(l.slice(u, y)), u = y + i;
          continue;
        }
        if (C === "/") {
          b = y;
          continue;
        }
      }
      C === "[" ? c++ : C === "]" && c--;
    }
    const f = d.length === 0 ? l : l.substring(u), g = f.startsWith(me), p = g ? f.substring(1) : f, v = b && b > u ? b - u : void 0;
    return {
      modifiers: d,
      hasImportantModifier: g,
      baseClassName: p,
      maybePostfixModifierPosition: v
    };
  };
  return t ? (l) => t({
    className: l,
    parseClassName: a
  }) : a;
}, Te = (e) => {
  if (e.length <= 1)
    return e;
  const r = [];
  let t = [];
  return e.forEach((o) => {
    o[0] === "[" ? (r.push(...t.sort(), o), t = []) : t.push(o);
  }), r.push(...t.sort()), r;
}, Ee = (e) => ({
  cache: Ae(e.cacheSize),
  parseClassName: $e(e),
  ...Me(e)
}), Re = /\s+/, Ge = (e, r) => {
  const {
    parseClassName: t,
    getClassGroupId: o,
    getConflictingClassGroupIds: n
  } = r, i = [], a = e.trim().split(Re);
  let l = "";
  for (let d = a.length - 1; d >= 0; d -= 1) {
    const c = a[d], {
      modifiers: u,
      hasImportantModifier: b,
      baseClassName: f,
      maybePostfixModifierPosition: g
    } = t(c);
    let p = !!g, v = o(p ? f.substring(0, g) : f);
    if (!v) {
      if (!p) {
        l = c + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (v = o(f), !v) {
        l = c + (l.length > 0 ? " " + l : l);
        continue;
      }
      p = !1;
    }
    const y = Te(u).join(":"), C = b ? y + me : y, M = C + v;
    if (i.includes(M))
      continue;
    i.push(M);
    const A = n(v, p);
    for (let k = 0; k < A.length; ++k) {
      const $ = A[k];
      i.push(C + $);
    }
    l = c + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function Pe() {
  let e = 0, r, t, o = "";
  for (; e < arguments.length; )
    (r = arguments[e++]) && (t = pe(r)) && (o && (o += " "), o += t);
  return o;
}
const pe = (e) => {
  if (typeof e == "string")
    return e;
  let r, t = "";
  for (let o = 0; o < e.length; o++)
    e[o] && (r = pe(e[o])) && (t && (t += " "), t += r);
  return t;
};
function We(e, ...r) {
  let t, o, n, i = a;
  function a(d) {
    const c = r.reduce((u, b) => b(u), e());
    return t = Ee(c), o = t.cache.get, n = t.cache.set, i = l, l(d);
  }
  function l(d) {
    const c = o(d);
    if (c)
      return c;
    const u = Ge(d, t);
    return n(d, u), u;
  }
  return function() {
    return i(Pe.apply(null, arguments));
  };
}
const w = (e) => {
  const r = (t) => t[e] || [];
  return r.isThemeGetter = !0, r;
}, be = /^\[(?:([a-z-]+):)?(.+)\]$/i, Be = /^\d+\/\d+$/, Fe = /* @__PURE__ */ new Set(["px", "full", "screen"]), Ve = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Oe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Ue = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, _e = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Ye = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, j = (e) => T(e) || Fe.has(e) || Be.test(e), L = (e) => E(e, "length", De), T = (e) => !!e && !Number.isNaN(Number(e)), Y = (e) => E(e, "number", T), G = (e) => !!e && Number.isInteger(Number(e)), qe = (e) => e.endsWith("%") && T(e.slice(0, -1)), h = (e) => be.test(e), I = (e) => Ve.test(e), He = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Je = (e) => E(e, He, ge), Ke = (e) => E(e, "position", ge), Qe = /* @__PURE__ */ new Set(["image", "url"]), Xe = (e) => E(e, Qe, rr), Ze = (e) => E(e, "", er), P = () => !0, E = (e, r, t) => {
  const o = be.exec(e);
  return o ? o[1] ? typeof r == "string" ? o[1] === r : r.has(o[1]) : t(o[2]) : !1;
}, De = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Oe.test(e) && !Ue.test(e)
), ge = () => !1, er = (e) => _e.test(e), rr = (e) => Ye.test(e), tr = () => {
  const e = w("colors"), r = w("spacing"), t = w("blur"), o = w("brightness"), n = w("borderColor"), i = w("borderRadius"), a = w("borderSpacing"), l = w("borderWidth"), d = w("contrast"), c = w("grayscale"), u = w("hueRotate"), b = w("invert"), f = w("gap"), g = w("gradientColorStops"), p = w("gradientColorStopPositions"), v = w("inset"), y = w("margin"), C = w("opacity"), M = w("padding"), A = w("saturate"), k = w("scale"), $ = w("sepia"), J = w("skew"), K = w("space"), Q = w("translate"), V = () => ["auto", "contain", "none"], O = () => ["auto", "hidden", "clip", "visible", "scroll"], U = () => ["auto", h, r], N = () => [h, r], X = () => ["", j, L], W = () => ["auto", T, h], Z = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], B = () => ["solid", "dashed", "dotted", "double", "none"], D = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], _ = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], R = () => ["", "0", h], ee = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], S = () => [T, h];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [P],
      spacing: [j, L],
      blur: ["none", "", I, h],
      brightness: S(),
      borderColor: [e],
      borderRadius: ["none", "", "full", I, h],
      borderSpacing: N(),
      borderWidth: X(),
      contrast: S(),
      grayscale: R(),
      hueRotate: S(),
      invert: R(),
      gap: N(),
      gradientColorStops: [e],
      gradientColorStopPositions: [qe, L],
      inset: U(),
      margin: U(),
      opacity: S(),
      padding: N(),
      saturate: S(),
      scale: S(),
      sepia: R(),
      skew: S(),
      space: N(),
      translate: N()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", h]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [I]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": ee()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": ee()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...Z(), h]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: O()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": O()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": O()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: V()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": V()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": V()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [v]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [v]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [v]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [v]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [v]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [v]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [v]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [v]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [v]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", G, h]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: U()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", h]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: R()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: R()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", G, h]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [P]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", G, h]
        }, h]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": W()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": W()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [P]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [G, h]
        }, h]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": W()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": W()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", h]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", h]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [f]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [f]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [f]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ..._()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ..._(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [..._(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [M]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [M]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [M]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [M]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [M]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [M]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [M]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [M]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [M]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [y]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [y]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [y]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [y]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [y]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [y]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [y]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [y]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [y]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [K]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [K]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", h, r]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [h, r, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [h, r, "none", "full", "min", "max", "fit", "prose", {
          screen: [I]
        }, I]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [h, r, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [h, r, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [h, r, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [h, r, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", I, L]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Y]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [P]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", h]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", T, Y]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", j, h]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", h]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", h]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [C]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [C]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...B(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", j, L]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", j, h]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: N()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", h]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", h]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [C]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...Z(), Ke]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", Je]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Xe]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [p]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [p]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [p]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [g]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [g]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [g]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [i]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [i]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [i]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [i]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [i]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [i]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [i]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [i]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [i]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [i]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [i]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [i]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [i]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [i]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [i]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [l]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [l]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [l]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [l]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [l]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [l]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [l]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [l]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [l]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [C]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...B(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [l]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [l]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [C]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: B()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [n]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [n]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [n]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [n]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [n]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [n]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [n]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [n]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [n]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [n]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...B()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [j, h]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [j, L]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: X()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [C]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [j, L]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", I, Ze]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [P]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [C]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...D(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": D()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [t]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [o]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [d]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", I, h]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [c]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [u]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [b]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [A]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [$]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [t]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [o]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [d]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [c]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [u]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [b]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [C]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [A]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [$]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [a]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [a]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [a]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", h]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: S()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", h]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: S()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", h]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [k]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [k]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [k]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [G, h]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [Q]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [Q]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [J]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [J]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", h]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", h]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": N()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": N()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": N()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": N()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": N()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": N()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": N()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": N()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": N()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": N()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": N()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": N()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": N()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": N()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": N()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": N()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": N()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": N()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", h]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [j, L, Y]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, or = /* @__PURE__ */ We(tr);
function m(...e) {
  return or(ue(e));
}
const nr = F(
  [
    "inline-flex items-center justify-center gap-2",
    "font-bold tracking-wide select-none cursor-pointer",
    "border border-transparent",
    "transition-all duration-[var(--yolo-duration-normal)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    "disabled:pointer-events-none",
    "uppercase text-[16px] leading-[18px]"
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-primary text-primary-foreground rounded-full",
          "hover:bg-primary-hover",
          "disabled:bg-[#c7d2df]"
        ],
        secondary: [
          "bg-transparent text-primary border-primary rounded-full",
          "hover:bg-secondary",
          "disabled:border-[#c7d2df] disabled:text-[#c7d2df]"
        ],
        white: [
          "bg-white text-primary rounded-full",
          "hover:bg-secondary",
          "shadow-sm",
          "disabled:text-[#c7d2df]"
        ],
        text: [
          "bg-transparent text-primary",
          "hover:opacity-80",
          "normal-case text-[16px]",
          "disabled:text-[#c7d2df]"
        ],
        "text-underlined": [
          "bg-transparent text-primary underline underline-offset-2",
          "hover:opacity-80",
          "normal-case text-[16px]",
          "disabled:text-[#c7d2df]"
        ]
      },
      size: {
        large: "w-[300px] h-12 px-6",
        medium: "w-[250px] h-12 px-5",
        small: "w-[200px] h-12 px-4",
        icon: "w-12 h-12 p-0 rounded-full",
        auto: "h-12 px-6"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "medium"
    }
  }
), sr = z.forwardRef(
  ({ className: e, variant: r, size: t, loading: o = !1, leftIcon: n, rightIcon: i, disabled: a, children: l, ...d }, c) => /* @__PURE__ */ x(
    "button",
    {
      ref: c,
      disabled: a || o,
      "aria-busy": o,
      className: m(nr({ variant: r, size: t }), e),
      ...d,
      children: [
        o ? /* @__PURE__ */ s(ir, {}) : n,
        l,
        !o && i
      ]
    }
  )
);
sr.displayName = "Button";
function ir() {
  return /* @__PURE__ */ x("svg", { className: "animate-spin h-4 w-4", xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
    /* @__PURE__ */ s("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
    /* @__PURE__ */ s("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" })
  ] });
}
const ar = z.forwardRef(
  ({ className: e, label: r, hint: t, error: o, warning: n, leftAddon: i, rightAddon: a, id: l, disabled: d, readOnly: c, ...u }, b) => {
    const f = l ?? `yolo-input-${Math.random().toString(36).slice(2)}`, g = d || c, p = o ? "error" : n ? "warning" : "none";
    return /* @__PURE__ */ x("div", { className: "flex flex-col gap-1 w-full", children: [
      r && /* @__PURE__ */ s("label", { htmlFor: f, className: "text-sm font-semibold text-foreground mb-1", children: r }),
      /* @__PURE__ */ x("div", { className: "relative flex items-center", children: [
        i && /* @__PURE__ */ s("span", { className: "absolute left-3 flex items-center text-muted pointer-events-none", children: i }),
        /* @__PURE__ */ s(
          "input",
          {
            ref: b,
            id: f,
            disabled: d,
            readOnly: c,
            "aria-invalid": !!o,
            "aria-describedby": o ? `${f}-error` : n ? `${f}-warning` : t ? `${f}-hint` : void 0,
            className: m(
              "w-full h-12 rounded-md bg-background text-foreground text-base font-medium",
              "px-4 py-3",
              "border border-border",
              "placeholder:text-muted",
              "transition-colors duration-[var(--yolo-duration-fast)]",
              "focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
              // alert states
              p === "error" && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
              p === "warning" && "border-warning focus-visible:border-warning focus-visible:ring-warning/20",
              // locked state
              g && "bg-surface cursor-not-allowed opacity-75",
              i && "pl-10",
              a && "pr-10",
              e
            ),
            ...u
          }
        ),
        a && /* @__PURE__ */ s("span", { className: "absolute right-3 flex items-center text-muted pointer-events-none", children: a })
      ] }),
      t && !o && !n && /* @__PURE__ */ s("p", { id: `${f}-hint`, className: "text-xs text-muted mt-1", children: t }),
      o && /* @__PURE__ */ s("p", { id: `${f}-error`, className: "text-xs text-destructive mt-1 font-semibold", role: "alert", children: o }),
      n && !o && /* @__PURE__ */ s("p", { id: `${f}-warning`, className: "text-xs text-warning mt-1 font-semibold", role: "alert", children: n })
    ] });
  }
);
ar.displayName = "Input";
const lr = F(
  "inline-flex items-center gap-1 rounded-full border font-medium transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground border-transparent",
        secondary: "bg-secondary text-secondary-foreground border-transparent",
        outline: "bg-transparent text-foreground border-border",
        success: "bg-success text-success-foreground border-transparent",
        warning: "bg-warning text-warning-foreground border-transparent",
        destructive: "bg-destructive text-destructive-foreground border-transparent"
      },
      size: {
        sm: "text-xs px-2 py-0.5",
        md: "text-sm px-2.5 py-0.5"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);
function Gr({ className: e, variant: r, size: t, dot: o, children: n, ...i }) {
  return /* @__PURE__ */ x("span", { className: m(lr({ variant: r, size: t }), e), ...i, children: [
    o && /* @__PURE__ */ s("span", { className: "inline-block w-1.5 h-1.5 rounded-full bg-current opacity-70" }),
    n
  ] });
}
function Pr({ className: e, hoverable: r, ...t }) {
  return /* @__PURE__ */ s(
    "div",
    {
      className: m(
        "rounded-lg border border-border bg-surface shadow-sm",
        r && "transition-shadow duration-[var(--yolo-duration-normal)] hover:shadow-md cursor-pointer",
        e
      ),
      ...t
    }
  );
}
function Wr({ className: e, ...r }) {
  return /* @__PURE__ */ s(
    "div",
    {
      className: m("flex flex-col gap-1.5 p-6", e),
      ...r
    }
  );
}
function Br({ className: e, ...r }) {
  return /* @__PURE__ */ s(
    "h3",
    {
      className: m("text-lg font-semibold text-foreground leading-tight", e),
      ...r
    }
  );
}
function Fr({ className: e, ...r }) {
  return /* @__PURE__ */ s(
    "p",
    {
      className: m("text-sm text-muted", e),
      ...r
    }
  );
}
function Vr({ className: e, ...r }) {
  return /* @__PURE__ */ s(
    "div",
    {
      className: m("p-6 pt-0", e),
      ...r
    }
  );
}
function Or({ className: e, ...r }) {
  return /* @__PURE__ */ s(
    "div",
    {
      className: m("flex items-center p-6 pt-0 gap-3", e),
      ...r
    }
  );
}
function Ur({
  checked: e,
  defaultChecked: r = !1,
  onChange: t,
  disabled: o,
  label: n,
  labelPosition: i = "right",
  color: a = "blue",
  id: l,
  className: d
}) {
  const [c, u] = z.useState(r), b = e !== void 0, f = b ? e : c, g = l ?? `yolo-toggle-${Math.random().toString(36).slice(2)}`, p = () => {
    if (o) return;
    const y = !f;
    b || u(y), t == null || t(y);
  }, v = /* @__PURE__ */ s(
    "button",
    {
      role: "switch",
      "aria-checked": f,
      "aria-labelledby": n ? `${g}-label` : void 0,
      disabled: o,
      onClick: p,
      className: m(
        "relative inline-flex items-center w-10 h-6 rounded-full shrink-0",
        "transition-colors duration-[var(--yolo-duration-normal)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
        f && a === "blue" && "bg-primary",
        f && a === "white" && "bg-white border border-border",
        !f && "bg-[#c7d2df]",
        d
      ),
      children: /* @__PURE__ */ s(
        "span",
        {
          className: m(
            "absolute top-0.5 w-5 h-5 rounded-full shadow-sm",
            "transition-transform duration-[var(--yolo-duration-normal)]",
            f ? "translate-x-4" : "translate-x-0.5",
            a === "white" && f ? "bg-primary" : "bg-white"
          )
        }
      )
    }
  );
  return n ? /* @__PURE__ */ x("div", { className: "inline-flex items-center gap-3", children: [
    i === "left" && /* @__PURE__ */ s("span", { id: `${g}-label`, className: "text-sm font-medium text-foreground", children: n }),
    v,
    i === "right" && /* @__PURE__ */ s("span", { id: `${g}-label`, className: "text-sm font-medium text-foreground", children: n })
  ] }) : v;
}
function cr({ checked: e, defaultChecked: r = !1, onChange: t, disabled: o, color: n = "blue", id: i, className: a }) {
  const [l, d] = z.useState(r), c = e !== void 0, u = c ? e : l, b = i ?? `yolo-radio-${Math.random().toString(36).slice(2)}`;
  return /* @__PURE__ */ s(
    "button",
    {
      role: "radio",
      id: b,
      "aria-checked": u,
      disabled: o,
      onClick: () => {
        o || u || (c || d(!0), t == null || t(!0));
      },
      className: m(
        "w-6 h-6 rounded-full shrink-0 border-2 flex items-center justify-center",
        "transition-colors duration-[var(--yolo-duration-fast)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
        u && n === "blue" && "border-primary",
        u && n === "white" && "border-white",
        !u && "border-border",
        a
      ),
      children: u && /* @__PURE__ */ s(
        "span",
        {
          className: m(
            "w-3 h-3 rounded-full",
            n === "blue" ? "bg-primary" : "bg-white"
          )
        }
      )
    }
  );
}
function dr({
  label: e,
  checked: r,
  defaultChecked: t,
  onChange: o,
  disabled: n,
  color: i = "blue",
  labelPosition: a = "right",
  id: l,
  className: d
}) {
  const c = l ?? `yolo-radio-${Math.random().toString(36).slice(2)}`;
  return /* @__PURE__ */ x("div", { className: m("inline-flex items-center gap-3 cursor-pointer", n && "opacity-50 cursor-not-allowed", d), children: [
    a === "left" && /* @__PURE__ */ s("label", { htmlFor: c, className: "text-sm font-medium text-foreground cursor-pointer", children: e }),
    /* @__PURE__ */ s(
      cr,
      {
        id: c,
        checked: r,
        defaultChecked: t,
        onChange: o,
        disabled: n,
        color: i
      }
    ),
    a === "right" && /* @__PURE__ */ s("label", { htmlFor: c, className: "text-sm font-medium text-foreground cursor-pointer", children: e })
  ] });
}
function _r({
  options: e,
  value: r,
  defaultValue: t,
  onChange: o,
  color: n = "blue",
  labelPosition: i = "right",
  className: a
}) {
  const [l, d] = z.useState(t ?? ""), c = r !== void 0, u = c ? r : l;
  return /* @__PURE__ */ s("div", { role: "radiogroup", className: m("flex flex-col gap-3", a), children: e.map((b) => /* @__PURE__ */ s(
    dr,
    {
      label: b.label,
      checked: u === b.value,
      onChange: () => {
        c || d(b.value), o == null || o(b.value);
      },
      disabled: b.disabled,
      color: n,
      labelPosition: i
    },
    b.value
  )) });
}
function Yr({ status: e = "enabled", children: r, onClick: t, className: o, disabled: n, ...i }) {
  return /* @__PURE__ */ s(
    "button",
    {
      onClick: t,
      disabled: e === "disabled" || n,
      className: m(
        "inline-flex items-center justify-center px-4 h-8 rounded-full text-sm font-semibold",
        "transition-colors duration-[var(--yolo-duration-fast)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        "cursor-pointer select-none",
        e === "active" && "bg-secondary text-primary border border-primary/20",
        e === "enabled" && "bg-transparent border border-border text-foreground hover:bg-secondary hover:border-primary hover:text-primary",
        (e === "disabled" || n) && "bg-surface text-muted border border-transparent cursor-not-allowed pointer-events-none",
        o
      ),
      ...i,
      children: r
    }
  );
}
const ur = {
  error: {
    bg: "bg-[#fff3f0]",
    accent: "border-l-[#d83f0d]",
    icon: /* @__PURE__ */ s(fr, {})
  },
  "high-warning": {
    bg: "bg-[#fff3f0]",
    accent: "border-l-[#ff7448]",
    icon: /* @__PURE__ */ s(ie, { color: "#ff7448" })
  },
  "light-warning": {
    bg: "bg-[#f3eed9]",
    accent: "border-l-[#edbd14]",
    icon: /* @__PURE__ */ s(ie, { color: "#edbd14" })
  },
  confirm: {
    bg: "bg-[#def2e0]",
    accent: "border-l-[#11db25]",
    icon: /* @__PURE__ */ s(mr, {})
  }
};
function qr({ type: e, message: r, onClose: t, className: o, ...n }) {
  const { bg: i, accent: a, icon: l } = ur[e];
  return /* @__PURE__ */ x(
    "div",
    {
      role: "alert",
      className: m(
        "flex items-center gap-2 min-h-[40px] rounded-xl border-l-4 px-3 py-1",
        i,
        a,
        o
      ),
      ...n,
      children: [
        /* @__PURE__ */ s("span", { className: "shrink-0", children: l }),
        /* @__PURE__ */ s("p", { className: "text-sm font-medium text-foreground flex-1", children: r }),
        t && /* @__PURE__ */ s(
          "button",
          {
            onClick: t,
            "aria-label": "Chiudi",
            className: "shrink-0 text-muted hover:text-foreground transition-colors ml-1",
            children: /* @__PURE__ */ s(pr, {})
          }
        )
      ]
    }
  );
}
function fr() {
  return /* @__PURE__ */ x("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "10", stroke: "#d83f0d", strokeWidth: "2" }),
    /* @__PURE__ */ s("path", { d: "M12 7v6M12 17h.01", stroke: "#d83f0d", strokeWidth: "2", strokeLinecap: "round" })
  ] });
}
function ie({ color: e }) {
  return /* @__PURE__ */ x("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ s("path", { d: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ s("path", { d: "M12 9v4M12 17h.01", stroke: e, strokeWidth: "2", strokeLinecap: "round" })
  ] });
}
function mr() {
  return /* @__PURE__ */ x("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "10", stroke: "#11db25", strokeWidth: "2" }),
    /* @__PURE__ */ s("path", { d: "M9 12l2 2 4-4", stroke: "#11db25", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function pr() {
  return /* @__PURE__ */ s("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M18 6L6 18M6 6l12 12", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }) });
}
const he = z.createContext(null);
function xe() {
  const e = z.useContext(he);
  if (!e) throw new Error("Tab components must be used inside <TabGroup>");
  return e;
}
function Hr({ defaultValue: e = "", value: r, onValueChange: t, color: o = "blue", children: n, className: i }) {
  const [a, l] = z.useState(e), d = r !== void 0, c = d ? r : a, u = (b) => {
    d || l(b), t == null || t(b);
  };
  return /* @__PURE__ */ s(he.Provider, { value: { selected: c, onSelect: u, color: o }, children: /* @__PURE__ */ s("div", { className: m("flex flex-col w-full", i), children: n }) });
}
function Jr({ children: e, className: r }) {
  return /* @__PURE__ */ s("div", { role: "tablist", className: m("flex items-end gap-6 border-b border-border", r), children: e });
}
function Kr({ value: e, children: r, icon: t, size: o = "medium", disabled: n, className: i }) {
  const { selected: a, onSelect: l, color: d } = xe(), c = a === e;
  return /* @__PURE__ */ x(
    "button",
    {
      role: "tab",
      "aria-selected": c,
      disabled: n,
      onClick: () => !n && l(e),
      className: m(
        "flex flex-col items-center justify-between gap-2 shrink-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded-t-sm",
        "transition-colors duration-[var(--yolo-duration-fast)]",
        "disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
        o === "medium" && "h-12 pb-2",
        o === "big" && "h-20 p-2 min-w-[130px]",
        i
      ),
      children: [
        /* @__PURE__ */ x("span", { className: m(
          "flex items-center gap-2 font-semibold text-sm",
          c && d === "blue" && "text-primary",
          c && d === "white" && "text-white",
          !c && "text-muted"
        ), children: [
          t && /* @__PURE__ */ s("span", { className: "w-5 h-5", children: t }),
          r
        ] }),
        /* @__PURE__ */ s("span", { className: m(
          "w-full h-0.5 rounded-full transition-colors duration-[var(--yolo-duration-fast)]",
          c && d === "blue" && "bg-primary",
          c && d === "white" && "bg-white",
          !c && "bg-transparent"
        ) })
      ]
    }
  );
}
function Qr({ value: e, children: r, className: t }) {
  const { selected: o } = xe();
  return o !== e ? null : /* @__PURE__ */ s("div", { role: "tabpanel", className: m("py-4", t), children: r });
}
function Xr({
  options: e,
  value: r,
  defaultValue: t,
  onChange: o,
  placeholder: n = "Seleziona...",
  label: i,
  error: a,
  disabled: l,
  id: d,
  className: c
}) {
  const [u, b] = z.useState(t ?? ""), [f, g] = z.useState(!1), p = r !== void 0, v = p ? r : u, y = d ?? `yolo-select-${Math.random().toString(36).slice(2)}`, C = z.useRef(null), M = e.find((k) => k.value === v);
  z.useEffect(() => {
    const k = ($) => {
      C.current && !C.current.contains($.target) && g(!1);
    };
    return document.addEventListener("mousedown", k), () => document.removeEventListener("mousedown", k);
  }, []);
  const A = (k) => {
    k.disabled || (p || b(k.value), o == null || o(k.value), g(!1));
  };
  return /* @__PURE__ */ x("div", { className: m("flex flex-col gap-1 w-full", c), ref: C, children: [
    i && /* @__PURE__ */ s("label", { htmlFor: y, className: "text-sm font-semibold text-foreground mb-1", children: i }),
    /* @__PURE__ */ x("div", { className: "relative", children: [
      /* @__PURE__ */ x(
        "button",
        {
          id: y,
          type: "button",
          "aria-haspopup": "listbox",
          "aria-expanded": f,
          disabled: l,
          onClick: () => !l && g(!f),
          className: m(
            "w-full h-12 flex items-center justify-between px-4 rounded-md",
            "border border-border bg-background text-base font-medium",
            "transition-colors duration-[var(--yolo-duration-fast)]",
            "focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
            f && "border-primary ring-2 ring-primary/20",
            a && "border-destructive focus-visible:ring-destructive/20",
            l && "bg-surface cursor-not-allowed opacity-75",
            !M && "text-muted"
          ),
          children: [
            /* @__PURE__ */ s("span", { className: "truncate", children: M ? M.label : n }),
            /* @__PURE__ */ s(
              br,
              {
                className: m(
                  "shrink-0 w-5 h-5 text-muted transition-transform duration-[var(--yolo-duration-normal)]",
                  f && "rotate-180"
                )
              }
            )
          ]
        }
      ),
      f && /* @__PURE__ */ s(
        "ul",
        {
          role: "listbox",
          className: m(
            "absolute z-50 top-full mt-1 w-full",
            "bg-background border border-border rounded-md shadow-md",
            "overflow-y-auto max-h-60",
            "py-1"
          ),
          children: e.map((k) => /* @__PURE__ */ x(
            "li",
            {
              role: "option",
              "aria-selected": v === k.value,
              onClick: () => A(k),
              className: m(
                "flex items-center px-4 py-3 text-sm font-medium cursor-pointer",
                "transition-colors duration-[var(--yolo-duration-fast)]",
                v === k.value ? "bg-secondary text-primary" : "text-foreground hover:bg-surface",
                k.disabled && "text-muted cursor-not-allowed"
              ),
              children: [
                k.label,
                v === k.value && /* @__PURE__ */ s(gr, { className: "ml-auto w-4 h-4 text-primary" })
              ]
            },
            k.value
          ))
        }
      )
    ] }),
    a && /* @__PURE__ */ s("p", { className: "text-xs text-destructive mt-1 font-semibold", role: "alert", children: a })
  ] });
}
function br({ className: e }) {
  return /* @__PURE__ */ s("svg", { className: e, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M6 9l6 6 6-6" }) });
}
function gr({ className: e }) {
  return /* @__PURE__ */ s("svg", { className: e, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M20 6L9 17l-5-5" }) });
}
function hr({ question: e, answer: r, defaultOpen: t = !1, open: o, onOpenChange: n, className: i }) {
  const [a, l] = z.useState(t), d = o !== void 0, c = d ? o : a, u = () => {
    d || l(!c), n == null || n(!c);
  };
  return /* @__PURE__ */ x(
    "div",
    {
      className: m(
        "bg-white rounded-lg shadow-sm border border-border overflow-hidden",
        "transition-all duration-[var(--yolo-duration-normal)]",
        i
      ),
      children: [
        /* @__PURE__ */ x(
          "button",
          {
            onClick: u,
            "aria-expanded": c,
            className: m(
              "w-full flex items-center justify-between gap-4 p-4 text-left",
              "font-semibold text-foreground text-sm",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
              "cursor-pointer transition-colors duration-[var(--yolo-duration-fast)]",
              "hover:bg-surface/50"
            ),
            children: [
              /* @__PURE__ */ s("span", { className: "flex-1", children: e }),
              /* @__PURE__ */ s(
                xr,
                {
                  className: m(
                    "shrink-0 w-5 h-5 text-primary transition-transform duration-[var(--yolo-duration-normal)]",
                    c && "rotate-180"
                  )
                }
              )
            ]
          }
        ),
        c && /* @__PURE__ */ x(ve, { children: [
          /* @__PURE__ */ s("div", { className: "h-px bg-border mx-4" }),
          /* @__PURE__ */ s("div", { className: "p-4 text-sm text-foreground font-medium leading-relaxed", children: r })
        ] })
      ]
    }
  );
}
function Zr({ items: e, mode: r = "multiple", className: t }) {
  const [o, n] = z.useState(
    new Set(e.filter((a) => a.defaultOpen).map((a) => a.id))
  ), i = (a, l) => {
    n((d) => {
      const c = new Set(d);
      return l ? (r === "single" && c.clear(), c.add(a)) : c.delete(a), c;
    });
  };
  return /* @__PURE__ */ s("div", { className: m("flex flex-col gap-3", t), children: e.map((a) => /* @__PURE__ */ s(
    hr,
    {
      question: a.question,
      answer: a.answer,
      open: o.has(a.id),
      onOpenChange: (l) => i(a.id, l)
    },
    a.id
  )) });
}
function xr({ className: e }) {
  return /* @__PURE__ */ s("svg", { className: e, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M6 9l6 6 6-6" }) });
}
function Dr({
  label: e,
  checked: r,
  defaultChecked: t = !1,
  indeterminate: o = !1,
  onChange: n,
  disabled: i,
  labelPosition: a = "right",
  id: l,
  className: d
}) {
  const [c, u] = z.useState(t), b = r !== void 0, f = b ? r : c, g = l ?? `yolo-checkbox-${Math.random().toString(36).slice(2)}`, v = /* @__PURE__ */ s(
    "button",
    {
      role: "checkbox",
      id: g,
      "aria-checked": o ? "mixed" : f,
      disabled: i,
      onClick: () => {
        i || (b || u(!f), n == null || n(!f));
      },
      className: m(
        "w-6 h-6 rounded-md shrink-0 border-2 flex items-center justify-center",
        "transition-colors duration-[var(--yolo-duration-fast)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
        f || o ? "bg-primary border-primary" : "bg-background border-border",
        d
      ),
      children: o ? /* @__PURE__ */ s("span", { className: "w-4 h-0.4 rounded-full bg-primary-foreground" }) : f ? /* @__PURE__ */ s(vr, { className: "w-4 h-4 text-primary-foreground" }) : null
    }
  );
  return e ? /* @__PURE__ */ x("div", { className: m("inline-flex items-center gap-3", i && "opacity-50", d), children: [
    a === "left" && /* @__PURE__ */ s("label", { htmlFor: g, className: "text-sm font-medium text-foreground cursor-pointer select-none", children: e }),
    v,
    a === "right" && /* @__PURE__ */ s("label", { htmlFor: g, className: "text-sm font-medium text-foreground cursor-pointer select-none", children: e })
  ] }) : v;
}
function vr({ className: e }) {
  return /* @__PURE__ */ s("svg", { className: e, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M20 6L9 17l-5-5" }) });
}
const yr = z.forwardRef(
  ({ className: e, label: r, hint: t, error: o, id: n, disabled: i, readOnly: a, rows: l = 4, ...d }, c) => {
    const u = n ?? `yolo-textarea-${Math.random().toString(36).slice(2)}`, b = i || a;
    return /* @__PURE__ */ x("div", { className: "flex flex-col gap-1 w-full", children: [
      r && /* @__PURE__ */ s("label", { htmlFor: u, className: "text-sm font-semibold text-foreground mb-1", children: r }),
      /* @__PURE__ */ s(
        "textarea",
        {
          ref: c,
          id: u,
          rows: l,
          disabled: i,
          readOnly: a,
          "aria-invalid": !!o,
          "aria-describedby": o ? `${u}-error` : t ? `${u}-hint` : void 0,
          className: m(
            "w-full rounded-md bg-background text-foreground text-base font-medium",
            "px-4 py-3 resize-y",
            "border border-border",
            "placeholder:text-muted",
            "transition-colors duration-[var(--yolo-duration-fast)]",
            "focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
            o && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
            b && "bg-surface cursor-not-allowed opacity-75",
            e
          ),
          ...d
        }
      ),
      t && !o && /* @__PURE__ */ s("p", { id: `${u}-hint`, className: "text-xs text-muted mt-1", children: t }),
      o && /* @__PURE__ */ s("p", { id: `${u}-error`, className: "text-xs text-destructive mt-1 font-semibold", role: "alert", children: o })
    ] });
  }
);
yr.displayName = "Textarea";
const wr = F(
  "relative inline-flex items-center justify-center shrink-0 rounded-full overflow-hidden bg-secondary text-secondary-foreground font-semibold select-none",
  {
    variants: {
      size: {
        sm: "w-8 h-8 text-xs",
        md: "w-10 h-10 text-sm",
        lg: "w-12 h-12 text-base",
        xl: "w-16 h-16 text-lg"
      }
    },
    defaultVariants: { size: "md" }
  }
), kr = {
  online: "bg-success",
  offline: "bg-muted",
  busy: "bg-destructive"
};
function et({ className: e, size: r, src: t, alt: o, name: n, status: i, ...a }) {
  const [l, d] = z.useState(!1), c = n ? n.trim().split(/\s+/).slice(0, 2).map((u) => {
    var b;
    return (b = u[0]) == null ? void 0 : b.toUpperCase();
  }).join("") : null;
  return /* @__PURE__ */ x("span", { className: m(wr({ size: r }), e), ...a, children: [
    t && !l ? /* @__PURE__ */ s("img", { src: t, alt: o ?? n ?? "", onError: () => d(!0), className: "w-full h-full object-cover" }) : c ? /* @__PURE__ */ s("span", { children: c }) : /* @__PURE__ */ s(Nr, { className: "w-1/2 h-1/2 text-muted" }),
    i && /* @__PURE__ */ s(
      "span",
      {
        className: m(
          "absolute bottom-0 right-0 block rounded-full ring-2 ring-background",
          "w-1/4 h-1/4",
          kr[i]
        ),
        "aria-label": i
      }
    )
  ] });
}
function Nr({ className: e }) {
  return /* @__PURE__ */ s("svg", { className: e, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z" }) });
}
const Cr = F("animate-spin", {
  variants: {
    size: {
      sm: "w-4 h-4",
      md: "w-6 h-6",
      lg: "w-8 h-8"
    },
    tone: {
      primary: "text-primary",
      muted: "text-muted",
      white: "text-white"
    }
  },
  defaultVariants: { size: "md", tone: "primary" }
});
function rt({ className: e, size: r, tone: t, label: o = "Caricamento…", ...n }) {
  return /* @__PURE__ */ x(
    "svg",
    {
      role: "status",
      "aria-label": o,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className: m(Cr({ size: r, tone: t }), e),
      ...n,
      children: [
        /* @__PURE__ */ s("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
        /* @__PURE__ */ s("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" })
      ]
    }
  );
}
const zr = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2"
};
function tt({ content: e, children: r, side: t = "top", className: o }) {
  const [n, i] = z.useState(!1);
  return /* @__PURE__ */ x(
    "span",
    {
      className: "relative inline-flex",
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onFocus: () => i(!0),
      onBlur: () => i(!1),
      children: [
        r,
        n && /* @__PURE__ */ s(
          "span",
          {
            role: "tooltip",
            className: m(
              "absolute z-50 whitespace-nowrap rounded-md px-2.5 py-1.5",
              "bg-foreground text-background text-xs font-medium shadow-md",
              "pointer-events-none",
              zr[t],
              o
            ),
            children: e
          }
        )
      ]
    }
  );
}
const Mr = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg"
};
function ot({
  open: e,
  onClose: r,
  title: t,
  children: o,
  footer: n,
  closeOnBackdrop: i = !0,
  size: a = "md",
  className: l
}) {
  return z.useEffect(() => {
    if (!e) return;
    const d = (u) => u.key === "Escape" && r();
    document.addEventListener("keydown", d);
    const c = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.removeEventListener("keydown", d), document.body.style.overflow = c;
    };
  }, [e, r]), !e || typeof document > "u" ? null : ke(
    /* @__PURE__ */ x("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
      /* @__PURE__ */ s(
        "div",
        {
          className: "absolute inset-0 bg-black/40",
          onClick: i ? r : void 0,
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ x(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": t,
          className: m(
            "relative w-full bg-background rounded-lg shadow-lg",
            "flex flex-col max-h-[90vh]",
            Mr[a],
            l
          ),
          children: [
            t && /* @__PURE__ */ x("div", { className: "flex items-center justify-between gap-4 p-6 pb-4", children: [
              /* @__PURE__ */ s("h2", { className: "text-lg font-semibold text-foreground", children: t }),
              /* @__PURE__ */ s(
                "button",
                {
                  onClick: r,
                  "aria-label": "Chiudi",
                  className: "shrink-0 text-muted hover:text-foreground transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  children: /* @__PURE__ */ s(Sr, {})
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: m("px-6 overflow-y-auto text-sm text-foreground", t ? "pb-2" : "py-6"), children: o }),
            n && /* @__PURE__ */ s("div", { className: "flex items-center justify-end gap-3 p-6 pt-4", children: n })
          ]
        }
      )
    ] }),
    document.body
  );
}
function Sr() {
  return /* @__PURE__ */ s("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M18 6L6 18M6 6l12 12", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }) });
}
const jr = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive"
};
function nt({ value: e, max: r = 100, tone: t = "primary", showValue: o, label: n, className: i, ...a }) {
  const l = Math.min(100, Math.max(0, e / r * 100));
  return /* @__PURE__ */ x("div", { className: m("w-full", i), ...a, children: [
    (n || o) && /* @__PURE__ */ x("div", { className: "flex items-center justify-between mb-1", children: [
      n && /* @__PURE__ */ s("span", { className: "text-sm font-medium text-foreground", children: n }),
      o && /* @__PURE__ */ x("span", { className: "text-sm font-medium text-muted", children: [
        Math.round(l),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ s(
      "div",
      {
        role: "progressbar",
        "aria-valuenow": e,
        "aria-valuemin": 0,
        "aria-valuemax": r,
        className: "h-2 w-full rounded-full bg-surface overflow-hidden",
        children: /* @__PURE__ */ s(
          "div",
          {
            className: m("h-full rounded-full transition-[width] duration-[var(--yolo-duration-normal)]", jr[t]),
            style: { width: `${l}%` }
          }
        )
      }
    )
  ] });
}
function st({ variant: e = "text", width: r, height: t, className: o, style: n, ...i }) {
  return /* @__PURE__ */ s(
    "div",
    {
      "aria-hidden": "true",
      className: m(
        "animate-pulse bg-surface",
        e === "text" && "h-4 rounded",
        e === "circle" && "rounded-full",
        e === "rect" && "rounded-lg",
        o
      ),
      style: { width: r, height: t, ...n },
      ...i
    }
  );
}
function it({ orientation: e = "horizontal", label: r, className: t, ...o }) {
  return e === "vertical" ? /* @__PURE__ */ s(
    "div",
    {
      role: "separator",
      "aria-orientation": "vertical",
      className: m("inline-block w-px self-stretch bg-border", t),
      ...o
    }
  ) : r ? /* @__PURE__ */ x("div", { role: "separator", className: m("flex items-center gap-3", t), ...o, children: [
    /* @__PURE__ */ s("span", { className: "h-px flex-1 bg-border" }),
    /* @__PURE__ */ s("span", { className: "text-xs font-medium text-muted whitespace-nowrap", children: r }),
    /* @__PURE__ */ s("span", { className: "h-px flex-1 bg-border" })
  ] }) : /* @__PURE__ */ s(
    "div",
    {
      role: "separator",
      "aria-orientation": "horizontal",
      className: m("h-px w-full bg-border", t),
      ...o
    }
  );
}
function at({ items: e, separator: r, className: t, ...o }) {
  return /* @__PURE__ */ s("nav", { "aria-label": "Breadcrumb", className: m("flex", t), ...o, children: /* @__PURE__ */ s("ol", { className: "flex items-center gap-2 flex-wrap", children: e.map((n, i) => {
    const a = i === e.length - 1;
    return /* @__PURE__ */ x("li", { className: "flex items-center gap-2", children: [
      a ? /* @__PURE__ */ s("span", { "aria-current": "page", className: "text-sm font-semibold text-foreground", children: n.label }) : /* @__PURE__ */ s(
        "a",
        {
          href: n.href,
          onClick: n.onClick,
          className: "text-sm font-medium text-muted hover:text-primary transition-colors cursor-pointer",
          children: n.label
        }
      ),
      !a && /* @__PURE__ */ s("span", { className: "text-muted", "aria-hidden": "true", children: r ?? /* @__PURE__ */ s(Lr, {}) })
    ] }, i);
  }) }) });
}
function Lr() {
  return /* @__PURE__ */ s("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: "M9 18l6-6-6-6" }) });
}
function Ir(e, r, t) {
  const o = [], n = Math.max(2, e - t), i = Math.min(r - 1, e + t);
  o.push(1), n > 2 && o.push("dots");
  for (let a = n; a <= i; a++) o.push(a);
  return i < r - 1 && o.push("dots"), r > 1 && o.push(r), o;
}
function lt({ page: e, total: r, onPageChange: t, siblings: o = 1, className: n, ...i }) {
  if (r <= 1) return null;
  const a = Ir(e, r, o), l = (d) => {
    const c = Math.min(r, Math.max(1, d));
    c !== e && t(c);
  };
  return /* @__PURE__ */ x("nav", { "aria-label": "Paginazione", className: m("flex items-center gap-1", n), ...i, children: [
    /* @__PURE__ */ s(ae, { direction: "prev", disabled: e === 1, onClick: () => l(e - 1) }),
    a.map(
      (d, c) => d === "dots" ? /* @__PURE__ */ s("span", { className: "px-2 text-muted select-none", children: "…" }, `dots-${c}`) : /* @__PURE__ */ s(
        "button",
        {
          "aria-current": d === e ? "page" : void 0,
          onClick: () => l(d),
          className: m(
            "min-w-9 h-9 px-2 rounded-md text-sm font-semibold",
            "transition-colors duration-[var(--yolo-duration-fast)] cursor-pointer",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            d === e ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-surface"
          ),
          children: d
        },
        d
      )
    ),
    /* @__PURE__ */ s(ae, { direction: "next", disabled: e === r, onClick: () => l(e + 1) })
  ] });
}
function ae({ direction: e, disabled: r, onClick: t }) {
  return /* @__PURE__ */ s(
    "button",
    {
      disabled: r,
      onClick: t,
      "aria-label": e === "prev" ? "Pagina precedente" : "Pagina successiva",
      className: m(
        "w-9 h-9 flex items-center justify-center rounded-md text-foreground",
        "transition-colors duration-[var(--yolo-duration-fast)] cursor-pointer",
        "hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      ),
      children: /* @__PURE__ */ s("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: e === "prev" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6" }) })
    }
  );
}
export {
  Zr as Accordion,
  hr as AccordionItem,
  et as Avatar,
  Gr as Badge,
  at as Breadcrumb,
  sr as Button,
  Pr as Card,
  Vr as CardContent,
  Fr as CardDescription,
  Or as CardFooter,
  Wr as CardHeader,
  Br as CardTitle,
  Dr as Checkbox,
  Yr as Chip,
  it as Divider,
  qr as Feedback,
  ar as Input,
  ot as Modal,
  lt as Pagination,
  nt as Progress,
  cr as RadioButton,
  _r as RadioGroup,
  dr as RadioLabel,
  Xr as Select,
  st as Skeleton,
  rt as Spinner,
  Kr as Tab,
  Hr as TabGroup,
  Jr as TabList,
  Qr as TabPanel,
  yr as Textarea,
  Ur as Toggle,
  tt as Tooltip,
  Er as YoloProvider,
  m as cn,
  Ne as defaultTheme,
  ze as resolveTheme,
  Ce as themeToCSSVars,
  Rr as useYoloTheme
};

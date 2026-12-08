/* @ds-bundle: {"format":3,"namespace":"WiseDesignSystem_03c07a","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Pathogen","sourcePath":"components/illustration/Pathogen.jsx"},{"name":"PATHOGENS","sourcePath":"components/illustration/Pathogen.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"5cd56af833d9","components/core/Button.jsx":"aefce86357ce","components/core/Card.jsx":"e43a6ac7492f","components/core/IconButton.jsx":"501767784770","components/core/Input.jsx":"05392f14953d","components/illustration/Pathogen.jsx":"ec11a37b9d58","zrikademia/InfoCenter.jsx":"5c9625ac1ea3","zrikademia/InfoCenterTools.jsx":"32e20d5dc53d","zrikademia/InfoHub.jsx":"45c54d8ca290","zrikademia/MentorMatcher.jsx":"0fd88557dc48","zrikademia/SectionsBottom.jsx":"80b61ec01fdc","zrikademia/SectionsTop.jsx":"41a25f752f3c","zrikademia/Zriki.jsx":"8643829c05fe"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WiseDesignSystem_03c07a = window.WiseDesignSystem_03c07a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  positive: {
    background: "var(--color-primary-pale)",
    color: "var(--color-positive-deep)"
  },
  negative: {
    background: "var(--color-negative-bg)",
    color: "#ffffff"
  },
  warning: {
    background: "var(--color-warning)",
    color: "var(--color-warning-content)"
  },
  neutral: {
    background: "var(--color-canvas-soft)",
    color: "var(--color-ink)"
  }
};

/**
 * Status pill — full-radius, 14/600 label.
 */
function Badge({
  tone = "neutral",
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--body-sm-size)",
      lineHeight: "var(--body-sm-line)",
      fontWeight: "var(--body-sm-strong-weight)",
      padding: "var(--space-xs) var(--space-md)",
      borderRadius: "var(--rounded-pill)",
      background: t.background,
      color: t.color,
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  primary: {
    background: "var(--color-primary)",
    color: "var(--color-on-primary)",
    border: "1px solid transparent"
  },
  secondary: {
    background: "var(--color-canvas-soft)",
    color: "var(--color-ink)",
    border: "1px solid transparent"
  },
  tertiary: {
    background: "var(--color-canvas)",
    color: "var(--color-ink)",
    border: "1px solid var(--color-ink)"
  }
};
const HOVER = {
  primary: "var(--color-primary-active)",
  secondary: "var(--color-primary-pale)",
  tertiary: "var(--color-canvas-soft)"
};

/**
 * The canonical Zrikademia button — 24px pill, weight-600 label.
 */
function Button({
  variant = "primary",
  block = false,
  leadingIcon,
  children,
  style,
  disabled,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  return /*#__PURE__*/React.createElement("button", _extends({}, rest, {
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: block ? "flex" : "inline-flex",
      width: block ? "100%" : undefined,
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-sm)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--button-md-size)",
      lineHeight: "var(--button-md-line)",
      fontWeight: "var(--button-md-weight)",
      padding: "var(--space-md) var(--space-xl)",
      borderRadius: "var(--rounded-xl)",
      background: hover && !disabled ? HOVER[variant] : v.background,
      color: v.color,
      border: v.border,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.4 : 1,
      transition: "background 150ms ease",
      ...style
    }
  }), leadingIcon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  content: {
    background: "var(--color-canvas)",
    color: "var(--color-ink)"
  },
  sage: {
    background: "var(--color-canvas-soft)",
    color: "var(--color-ink)"
  },
  green: {
    background: "var(--color-primary-pale)",
    color: "var(--color-ink)"
  },
  dark: {
    background: "var(--color-ink)",
    color: "var(--color-primary)"
  }
};

/**
 * The universally pill-rounded (24px) Zrikademia card.
 */
function Card({
  variant = "content",
  children,
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.content;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      background: v.background,
      color: v.color,
      padding: "var(--space-xl)",
      borderRadius: "var(--rounded-xl)",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Circular icon button — white fill, ink icon, full radius.
 */
function IconButton({
  children,
  size = 44,
  style,
  disabled,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({}, rest, {
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: "var(--rounded-full)",
      background: hover && !disabled ? "var(--color-canvas-soft)" : "var(--color-canvas)",
      color: "var(--color-ink)",
      border: "1px solid var(--color-ink)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.4 : 1,
      transition: "background 150ms ease",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Canonical text input — white fill, 1px ink hairline, 12px radius.
 */
function Input({
  label,
  trailing,
  error,
  style,
  id,
  ...rest
}) {
  const inputId = id || React.useId();
  const borderColor = error ? "var(--color-negative)" : "var(--color-ink)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-xs)"
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--body-sm-size)",
      lineHeight: "var(--body-sm-line)",
      fontWeight: "var(--body-sm-strong-weight)",
      color: "var(--color-ink)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-sm)",
      background: "var(--color-canvas)",
      border: `1px solid ${borderColor}`,
      borderRadius: "var(--rounded-md)",
      padding: "var(--space-md) var(--space-lg)"
    }
  }, /*#__PURE__*/React.createElement("input", _extends({}, rest, {
    id: inputId,
    style: {
      flex: 1,
      minWidth: 0,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--body-md-size)",
      lineHeight: "var(--body-md-line)",
      color: "var(--color-ink)",
      ...style
    }
  })), trailing), error && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--caption-size)",
      lineHeight: "var(--caption-line)",
      color: "var(--color-negative-darkest)"
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/illustration/Pathogen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Zrikademia pathogen mascots — one cute, instantly-recognisable character per
   pathogen in Israel's routine childhood vaccination schedule. They share a single
   "face" language (the angry-germ eyes + brows we use across the brand) so the set
   reads as one family; each pathogen then carries ONE signature trait that makes it
   unmistakable (measles = spots, mumps = swollen cheeks, rotavirus = a wheel, …).

   Shape encodes biology: viruses are round blobs / spiky coronas; bacteria are rods
   or paired cocci. Colour + signature trait encode identity. */

const INK = "#15235c";
const WHITE = "#ffffff";

/* ---------- shared face parts ---------- */
function Eyes({
  cx = 50,
  cy = 49,
  gap = 10,
  r = 3.4,
  look = 0
}) {
  cx = +cx;
  cy = +cy;
  gap = +gap;
  r = +r;
  look = +look;
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
    cx: cx - gap,
    cy: cy,
    rx: "7.5",
    ry: "8.5",
    fill: WHITE
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: cx + gap,
    cy: cy,
    rx: "7.5",
    ry: "8.5",
    fill: WHITE
  }), /*#__PURE__*/React.createElement("circle", {
    cx: cx - gap + look,
    cy: cy + 1.5,
    r: r,
    fill: INK
  }), /*#__PURE__*/React.createElement("circle", {
    cx: cx + gap + look,
    cy: cy + 1.5,
    r: r,
    fill: INK
  }));
}
function Brows({
  cx = 50,
  cy = 38,
  gap = 11,
  type = "angry"
}) {
  cx = +cx;
  cy = +cy;
  gap = +gap;
  if (type === "none") return null;
  if (type === "sad") {
    return /*#__PURE__*/React.createElement("g", {
      stroke: INK,
      strokeWidth: "3.4",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("line", {
      x1: cx - gap - 7,
      y1: cy - 2,
      x2: cx - gap + 6,
      y2: cy + 3
    }), /*#__PURE__*/React.createElement("line", {
      x1: cx + gap + 7,
      y1: cy - 2,
      x2: cx + gap - 6,
      y2: cy + 3
    }));
  }
  // angry: inner-down V
  return /*#__PURE__*/React.createElement("g", {
    stroke: INK,
    strokeWidth: "3.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: cx - gap - 8,
    y1: cy - 3,
    x2: cx - gap + 7,
    y2: cy + 4
  }), /*#__PURE__*/React.createElement("line", {
    x1: cx + gap + 8,
    y1: cy - 3,
    x2: cx + gap - 7,
    y2: cy + 4
  }));
}
function Mouth({
  cx = 50,
  cy = 65,
  type = "open"
}) {
  cx = +cx;
  cy = +cy;
  const s = {
    fill: "none",
    stroke: INK,
    strokeWidth: 3.6,
    strokeLinecap: "round"
  };
  switch (type) {
    case "grit":
      // clenched teeth — a rounded rect with vertical bars (lockjaw)
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
        x: cx - 12,
        y: cy - 4,
        width: "24",
        height: "11",
        rx: "3",
        fill: WHITE,
        stroke: INK,
        strokeWidth: "2.4"
      }), /*#__PURE__*/React.createElement("g", {
        stroke: INK,
        strokeWidth: "2"
      }, /*#__PURE__*/React.createElement("line", {
        x1: cx - 6,
        y1: cy - 4,
        x2: cx - 6,
        y2: cy + 7
      }), /*#__PURE__*/React.createElement("line", {
        x1: cx,
        y1: cy - 4,
        x2: cx,
        y2: cy + 7
      }), /*#__PURE__*/React.createElement("line", {
        x1: cx + 6,
        y1: cy - 4,
        x2: cx + 6,
        y2: cy + 7
      })));
    case "fang":
      // open angry mouth with two little fangs
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
        d: `M${cx - 11} ${cy + 2} Q${cx} ${cy - 6} ${cx + 11} ${cy + 2}`
      }, s)), /*#__PURE__*/React.createElement("path", {
        d: `M${cx - 6} ${cy + 0.5} l2.4 5 l2.4 -5 z`,
        fill: WHITE
      }), /*#__PURE__*/React.createElement("path", {
        d: `M${cx + 1.2} ${cy + 0.5} l2.4 5 l2.4 -5 z`,
        fill: WHITE
      }));
    case "queasy":
      // wavy nauseous mouth
      return /*#__PURE__*/React.createElement("path", _extends({
        d: `M${cx - 11} ${cy} q5 -6 10 0 q5 6 10 0`
      }, s));
    case "gasp":
      // small round open mouth (choking / O)
      return /*#__PURE__*/React.createElement("ellipse", {
        cx: cx,
        cy: cy + 1,
        rx: "6",
        ry: "7.5",
        fill: INK
      });
    case "smirk":
      return /*#__PURE__*/React.createElement("path", _extends({
        d: `M${cx - 9} ${cy} q9 7 18 -2`
      }, s));
    case "flat":
      return /*#__PURE__*/React.createElement("line", _extends({
        x1: cx - 9,
        y1: cy,
        x2: cx + 9,
        y2: cy
      }, s));
    case "open":
    default:
      return /*#__PURE__*/React.createElement("path", _extends({
        d: `M${cx - 11} ${cy + 2} Q${cx} ${cy - 6} ${cx + 11} ${cy + 2}`
      }, s));
  }
}

/* small reusable spot/blister */
function dots(list, fill) {
  return list.map(([x, y, r], i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: x,
    cy: y,
    r: r,
    fill: fill
  }));
}

/* a hypnotic spiral path, for dizzy/sick eyes */
function spiral(cx, cy, maxR = 4.6, turns = 2.3, steps = 30) {
  let d = `M${cx} ${cy}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const r = t * maxR;
    d += ` L${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`;
  }
  return d;
}

/* sea squill (חצב) — a tall green stalk topped with a spike of small white florets.
   A visual pun on "חצבת" (measles); sits beside / rising above the head. */
function Squill() {
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M79 80 Q87 48 84 12",
    fill: "none",
    stroke: "#3f8a3f",
    strokeWidth: "3.5",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M80 74 q-11 -5 -15 -15",
    fill: "none",
    stroke: "#3f8a3f",
    strokeWidth: "3",
    strokeLinecap: "round"
  }), [[84, 11], [80, 15], [88, 15], [82, 20], [89, 21], [79, 22], [85, 26], [91, 27], [81, 29], [87, 32], [83, 36], [89, 37], [85, 42]].map(([x, y], i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: x,
    cy: y,
    r: "3",
    fill: "#ffffff",
    stroke: "#d2e8d2",
    strokeWidth: "0.8"
  })));
}

/* little tornado funnel that sits on the head like a hat — a visual pun on
   "אבעבועות רוח" (chickenpox = "wind blisters"). Tapers down to the crown. */
function TornadoHat() {
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M23 1 Q50 -4 77 1 Q69 6 50 6 Q31 6 23 1 Z",
    fill: "#dbe7f1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M28 5 Q51 1 72 5 Q65 9 50 9 Q36 9 28 5 Z",
    fill: "#c8dae9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M33 9 Q51 5 66 9 Q60 13 49 13 Q39 13 33 9 Z",
    fill: "#b0cae0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M38 13 Q50 10 60 13 Q55 17 49 17 Q43 17 38 13 Z",
    fill: "#99b9d6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M43 17 Q49 15 55 17 Q52 21 49 21 Q46 21 43 17 Z",
    fill: "#83a8cd"
  }), /*#__PURE__*/React.createElement("g", {
    stroke: WHITE,
    strokeWidth: "1.3",
    fill: "none",
    strokeLinecap: "round",
    opacity: "0.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M30 0 Q51 -3 70 0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M35 5 Q51 2 65 5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M40 10 Q50 7 59 10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M44 15 Q49 13 55 15"
  })));
}

/* underarm crutch — a rounded underarm pad on top, an A-frame of two rails out to a
   handgrip crossbar, then converging to a single shaft and a rubber foot (matches a
   real aluminium crutch). `cx` is the centre column. Props up the polio character. */
function Crutch({
  cx
}) {
  const pad = "#6f7b8e",
    tube = "#aab4c2",
    foot = "#525c6b";
  return /*#__PURE__*/React.createElement("g", {
    fill: "none",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${cx - 3.5} 31 L${cx - 6.5} 53 L${cx} 71`,
    stroke: tube,
    strokeWidth: "2.8"
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${cx + 3.5} 31 L${cx + 6.5} 53 L${cx} 71`,
    stroke: tube,
    strokeWidth: "2.8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: cx,
    y1: 69,
    x2: cx,
    y2: 89,
    stroke: tube,
    strokeWidth: "3.2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: cx - 8,
    y: 26,
    width: "16",
    height: "6.5",
    rx: "3.2",
    fill: pad
  }), /*#__PURE__*/React.createElement("line", {
    x1: cx - 6.5,
    y1: 53,
    x2: cx + 6.5,
    y2: 53,
    stroke: pad,
    strokeWidth: "3.4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: cx - 3,
    y1: 90,
    x2: cx + 3,
    y2: 90,
    stroke: foot,
    strokeWidth: "4"
  }));
}

/* a little sneaker — navy upper with a pale sole. `dir` = +1 toe points right /
   -1 toe points left. Caps the polio leg-spikes. */
function Shoe({
  x,
  y,
  dir
}) {
  return /*#__PURE__*/React.createElement("g", {
    transform: dir < 0 ? `translate(${2 * x} 0) scale(-1 1)` : undefined
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${x - 7} ${y - 7} L${x + 2} ${y - 7} Q${x + 11} ${y - 7} ${x + 11} ${y - 1} Q${x + 11} ${y + 2} ${x + 7} ${y + 2} L${x - 7} ${y + 2} Q${x - 9} ${y + 2} ${x - 9} ${y - 1} Q${x - 9} ${y - 7} ${x - 7} ${y - 7} Z`,
    fill: INK
  }), /*#__PURE__*/React.createElement("rect", {
    x: x - 9,
    y: y + 1.5,
    width: "20",
    height: "3",
    rx: "1.5",
    fill: "#dfe7f0"
  }));
}

/* ---------- body silhouettes ---------- */
function Blob({
  color
}) {
  return /*#__PURE__*/React.createElement("path", {
    d: "M50 12 C70 12 86 26 85 47 C84 67 72 86 51 87 C28 88 14 71 15 48 C16 28 30 12 50 12 Z",
    fill: color
  });
}
function Corona({
  color,
  knobs = 11,
  r1 = 29,
  r2 = 40
}) {
  return /*#__PURE__*/React.createElement("g", null, Array.from({
    length: knobs
  }).map((_, i) => {
    const a = i / knobs * Math.PI * 2;
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("line", {
      x1: 50 + Math.cos(a) * r1,
      y1: 50 + Math.sin(a) * r1,
      x2: 50 + Math.cos(a) * r2,
      y2: 50 + Math.sin(a) * r2,
      stroke: color,
      strokeWidth: "5",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 50 + Math.cos(a) * (r2 + 2),
      cy: 50 + Math.sin(a) * (r2 + 2),
      r: "3.4",
      fill: color
    }));
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: r1,
    fill: color
  }));
}
/* tiny skull motif for the diphtheria bandana. `s` scales it. */
function Skull({
  cx,
  cy,
  s = 1,
  fill = "#cfd3dc",
  ink = "#2c3242"
}) {
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: `M${cx - 3.4 * s} ${cy} Q${cx - 3.4 * s} ${cy - 4.6 * s} ${cx} ${cy - 4.6 * s} Q${cx + 3.4 * s} ${cy - 4.6 * s} ${cx + 3.4 * s} ${cy} Q${cx + 3.4 * s} ${cy + 1.8 * s} ${cx + 1.7 * s} ${cy + 2.2 * s} L${cx + 1.7 * s} ${cy + 3.8 * s} L${cx - 1.7 * s} ${cy + 3.8 * s} L${cx - 1.7 * s} ${cy + 2.2 * s} Q${cx - 3.4 * s} ${cy + 1.8 * s} ${cx - 3.4 * s} ${cy} Z`,
    fill: fill
  }), /*#__PURE__*/React.createElement("circle", {
    cx: cx - 1.5 * s,
    cy: cy - 1 * s,
    r: 1.1 * s,
    fill: ink
  }), /*#__PURE__*/React.createElement("circle", {
    cx: cx + 1.5 * s,
    cy: cy - 1 * s,
    r: 1.1 * s,
    fill: ink
  }), /*#__PURE__*/React.createElement("g", {
    stroke: ink,
    strokeWidth: 0.55 * s,
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: cx - 0.7 * s,
    y1: cy + 2.3 * s,
    x2: cx - 0.7 * s,
    y2: cy + 3.7 * s
  }), /*#__PURE__*/React.createElement("line", {
    x1: cx + 0.7 * s,
    y1: cy + 2.3 * s,
    x2: cx + 0.7 * s,
    y2: cy + 3.7 * s
  })));
}

/* a tiny cartoon bird for the "seeing birds" dizzy effect. dir +1 faces right. */
function DizzyBird({
  cx,
  cy,
  color,
  dir = 1
}) {
  const beak = "#f0913a";
  return /*#__PURE__*/React.createElement("g", {
    transform: dir < 0 ? `translate(${2 * cx} 0) scale(-1 1)` : undefined
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${cx - 4.5} ${cy} l-4 -2.4 l0 4.8 z`,
    fill: color
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: cx,
    cy: cy,
    rx: "4.6",
    ry: "3.7",
    fill: color
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${cx - 1} ${cy - 1.2} q4 -3 6.5 0.6 q-3.2 2.4 -6.5 -0.6 z`,
    fill: "#ffffff",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${cx + 4.2} ${cy - 0.6} l3.2 1.1 l-3.2 1.6 z`,
    fill: beak
  }), /*#__PURE__*/React.createElement("circle", {
    cx: cx + 2.2,
    cy: cy - 1,
    r: "0.95",
    fill: INK
  }));
}
function Rod({
  color,
  flagella = true
}) {
  return /*#__PURE__*/React.createElement("g", null, flagella && /*#__PURE__*/React.createElement("g", {
    stroke: color,
    strokeWidth: "4",
    strokeLinecap: "round",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M38 70 q-7 10 -3 19"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M50 72 q0 11 6 18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M62 70 q7 10 3 19"
  })), /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "24",
    width: "60",
    height: "52",
    rx: "26",
    fill: color
  }));
}

/* ---------- the registry: one entry per pathogen ---------- */
/* Each render() draws the body + signature trait; the shared face sits on top. */
const P = {
  measles: {
    he: "חצבת",
    vaccine: "MMRV",
    kind: "virus",
    color: "#e87fa3",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Squill, null), /*#__PURE__*/React.createElement(Blob, {
      color: "#e87fa3"
    }), dots([[33, 30, 3.2], [68, 32, 3.6], [30, 58, 3], [71, 60, 3.4], [50, 72, 3.2], [40, 44, 2.6], [61, 46, 2.6], [52, 28, 2.6]], "#c25278"), /*#__PURE__*/React.createElement(Eyes, null), /*#__PURE__*/React.createElement(Brows, null), /*#__PURE__*/React.createElement(Mouth, {
      type: "fang"
    })),
    note: "מנוקד כולו ואוחז חצב פורח (משחק מילים על 'חצבת') — הפריחה האופיינית."
  },
  rubella: {
    he: "אדמת",
    vaccine: "MMRV",
    kind: "virus",
    color: "#d8323a",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Blob, {
      color: "#d8323a"
    }), dots([[36, 34, 2.6], [64, 36, 2.6], [34, 60, 2.4], [66, 62, 2.4], [50, 72, 2.4]], "#9c1f25"), /*#__PURE__*/React.createElement(Eyes, {
      look: 2
    }), /*#__PURE__*/React.createElement(Brows, {
      type: "sad"
    }), /*#__PURE__*/React.createElement(Mouth, {
      type: "smirk"
    })),
    note: "אדום עם פריחה דלילה וחיוך מתעתע — 'חצבת גרמנית', מתונה אך מדבקת."
  },
  mumps: {
    he: "חזרת",
    vaccine: "MMRV",
    kind: "virus",
    color: "#9b6dd6",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M80 54 q11 -1 11 -9 q0 -7 -7 -6 q-6 1 -4 7",
      fill: "none",
      stroke: "#7d4cbb",
      strokeWidth: "3.6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M30 20 L19 5 L42 15 Z",
      fill: "#7d4cbb"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M70 20 L81 5 L58 15 Z",
      fill: "#7d4cbb"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "22",
      cy: "52",
      r: "17",
      fill: "#9b6dd6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "78",
      cy: "52",
      r: "17",
      fill: "#9b6dd6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "22",
      cy: "52",
      r: "17",
      fill: "#000000",
      opacity: "0.06"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "78",
      cy: "52",
      r: "17",
      fill: "#000000",
      opacity: "0.06"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50 14 C68 14 82 27 81 46 C80 62 70 76 50 76 C30 76 20 62 19 46 C18 27 32 14 50 14 Z",
      fill: "#9b6dd6"
    }), /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
      cx: "40",
      cy: "43",
      rx: "7.5",
      ry: "8.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "43",
      rx: "7.5",
      ry: "8.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "40",
      cy: "44.5",
      r: "4",
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "44.5",
      r: "4",
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "41.4",
      cy: "43",
      r: "1.3",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "61.4",
      cy: "43",
      r: "1.3",
      fill: WHITE
    })), /*#__PURE__*/React.createElement("g", {
      stroke: INK,
      strokeWidth: "3",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "33",
      y1: "33",
      x2: "45",
      y2: "36"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "67",
      y1: "33",
      x2: "55",
      y2: "36"
    })), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "60",
      rx: "12",
      ry: "8.5",
      fill: "#caa6ec",
      stroke: "#a47fd0",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "45",
      cy: "60",
      rx: "2.2",
      ry: "3.2",
      fill: INK
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "55",
      cy: "60",
      rx: "2.2",
      ry: "3.2",
      fill: INK
    })),
    note: "לחיים תפוחות וענקיות (בלוטות הרוק) עם אוזניים, חרטום וזנב מסולסל — חזרזיר זועף."
  },
  polio: {
    he: "פוליו",
    vaccine: "IPV",
    kind: "virus",
    color: "#2bc4ba",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Corona, {
      color: "#2bc4ba"
    }), /*#__PURE__*/React.createElement("g", {
      stroke: "#2bc4ba",
      strokeWidth: "5",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "44",
      y1: "72",
      x2: "39",
      y2: "89"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "56",
      y1: "72",
      x2: "61",
      y2: "89"
    })), /*#__PURE__*/React.createElement(Shoe, {
      x: 37,
      y: 90,
      dir: -1
    }), /*#__PURE__*/React.createElement(Shoe, {
      x: 63,
      y: 90,
      dir: 1
    }), /*#__PURE__*/React.createElement(Crutch, {
      cx: 16
    }), /*#__PURE__*/React.createElement(Crutch, {
      cx: 84
    }), /*#__PURE__*/React.createElement(Eyes, null), /*#__PURE__*/React.createElement(Brows, {
      type: "sad"
    }), /*#__PURE__*/React.createElement(Mouth, {
      type: "queasy"
    })),
    note: "נישען על קביים משני הצדדים עם רגליים חלשות — נגיף הפוליו שפוגע ביכולת התנועה (שיתוק ילדים)."
  },
  rotavirus: {
    he: "רוטה-וירוס",
    vaccine: "Rotavirus",
    kind: "virus",
    color: "#8a5a3c",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "90",
      rx: "38",
      ry: "4",
      fill: "#000000",
      opacity: "0.07"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M13 88 Q13 60 50 60 Q87 60 87 88 Q87 90 81 90 L19 90 Q13 90 13 88 Z",
      fill: "#6f4429"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M24 62 Q20 40 50 40 Q80 40 76 62 Z",
      fill: "#83533a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M37 42 Q33 22 50 19 Q61 17 58 27 Q67 30 61 38 Q57 42 50 42 Z",
      fill: "#996445"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28 84 Q26 66 44 64",
      fill: "none",
      stroke: "#a87650",
      strokeWidth: "3",
      strokeLinecap: "round",
      opacity: "0.5"
    }), /*#__PURE__*/React.createElement(Eyes, {
      cx: 50,
      cy: 69
    }), /*#__PURE__*/React.createElement(Brows, {
      cx: 50,
      cy: 58,
      type: "angry"
    }), /*#__PURE__*/React.createElement(Mouth, {
      cx: 50,
      cy: 81,
      type: "fang"
    })),
    note: "ערימת קקי זועפת — רוטה-וירוס גורם לשלשול קשה ולהתייבשות בתינוקות."
  },
  hepB: {
    he: "צהבת B",
    vaccine: "Hepatitis B",
    kind: "virus",
    color: "#f2c200",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Blob, {
      color: "#f2c200"
    }), dots([[30, 56, 5], [70, 56, 5]], "#bfe87f"), /*#__PURE__*/React.createElement("g", {
      fill: "#2c2740",
      opacity: "0.32"
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: "40",
      cy: "53",
      rx: "7.5",
      ry: "4.5"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "53",
      rx: "7.5",
      ry: "4.5"
    })), /*#__PURE__*/React.createElement(Eyes, null), /*#__PURE__*/React.createElement(Mouth, {
      type: "queasy"
    }), /*#__PURE__*/React.createElement("g", {
      fill: "#2c2740",
      opacity: "0.5"
    }, [[34, 70], [40, 73], [46, 75], [52, 75], [58, 73], [64, 70], [37, 66], [43, 68], [50, 69], [57, 68], [63, 66]].map(([x, y], i) => /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: x,
      cy: y,
      r: "1.15"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M12 15 L22 40 L27 24 L31 37 L35 21 L38 54 L43 28 L47 45 L51 27 L54 50 L58 27 L62 36 L66 24 L70 39 L75 25 L80 34 L85 23 L88 15 Z",
      fill: "#2c2740"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M41 19 L36 52 L44 32 L46 19 Z",
      fill: "#e0508a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M18 24 Q16 2 50 4 Q84 2 82 24 Q60 16 18 24 Z",
      fill: "#3a3550"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 24 Q50 16 84 24 Q84 30 80 31 Q50 24 20 31 Q16 30 16 24 Z",
      fill: "#47425f"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "17",
      textAnchor: "middle",
      fontFamily: "Rubik, sans-serif",
      fontWeight: "900",
      fontSize: "13",
      fill: "#e0508a"
    }, "B")),
    note: "צהוב וחולה בסגנון אמו קשוח — פוני אלכסוני, איפור עיניים כהה, זיפים וכובע גרב עם B. נגיף הכבד הכרוני."
  },
  hepA: {
    he: "צהבת A",
    vaccine: "Hepatitis A",
    kind: "virus",
    color: "#f2c200",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Blob, {
      color: "#f2c200"
    }), dots([[30, 56, 5], [70, 56, 5]], "#bfe87f"), /*#__PURE__*/React.createElement(Eyes, null), /*#__PURE__*/React.createElement("circle", {
      cx: "41.6",
      cy: "47.5",
      r: "1.4",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "61.6",
      cy: "47.5",
      r: "1.4",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "66",
      rx: "9.5",
      ry: "6.5",
      fill: "#ffdbe6",
      stroke: "#eb9fb8",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "66",
      r: "3.6",
      fill: "#ffc0d6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "76",
      r: "5",
      fill: "none",
      stroke: "#ffc0d6",
      strokeWidth: "2.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M23 27 Q22 5 50 5 Q78 5 77 27 Q50 19 23 27 Z",
      fill: "#ffe7c4",
      stroke: "#f3cd96",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 27 Q50 19 79 27 Q79 32 75 33 Q50 26 25 33 Q21 32 21 27 Z",
      fill: "#fdd9a3"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "19",
      textAnchor: "middle",
      fontFamily: "Rubik, sans-serif",
      fontWeight: "900",
      fontSize: "13",
      fill: "#c79110"
    }, "A"), /*#__PURE__*/React.createElement("path", {
      d: "M47 6 q3 -7 8 -3 q4 3 0 7",
      fill: "none",
      stroke: "#c79110",
      strokeWidth: "3",
      strokeLinecap: "round"
    })),
    note: "צהוב וחולה אבל תמים ותינוקי — מוצץ, תלתל קטן וכובע רך עם A. נגיף כבד המועבר במזון ומים מזוהמים."
  },
  varicella: {
    he: "אבעבועות רוח",
    vaccine: "MMRV",
    kind: "virus",
    color: "#7fb8e0",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Blob, {
      color: "#7fb8e0"
    }), /*#__PURE__*/React.createElement(TornadoHat, null), [[33, 32], [67, 34], [30, 60], [70, 62], [50, 74], [44, 46], [60, 48]].map(([x, y], i) => /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: "5.8",
      fill: "#e65a60"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: "3",
      fill: "#fdecec"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x - 1,
      cy: y - 1,
      r: "1.1",
      fill: WHITE
    }))), /*#__PURE__*/React.createElement(Eyes, null), /*#__PURE__*/React.createElement(Brows, {
      type: "sad"
    }), /*#__PURE__*/React.createElement(Mouth, {
      type: "flat"
    })),
    note: "שלפוחיות אדומות מגרדות על כל הגוף, וכובע-טורנדו קטן (משחק מילים על 'רוח') — אבעבועות הרוח המוכרות."
  },
  hpv: {
    he: "HPV",
    vaccine: "HPV",
    kind: "virus",
    color: "#b5468a",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M50 5 C24 5 10 24 10 50 C10 66 12 79 18 85 C22 83 25 77 27 71 C30 63 33 61 40 61 L60 61 C67 61 70 63 73 71 C75 77 78 83 82 85 C88 79 90 66 90 50 C90 24 76 5 50 5 Z",
      fill: "#43283b"
    }), /*#__PURE__*/React.createElement(Blob, {
      color: "#b5468a"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "33",
      cy: "60",
      rx: "5.5",
      ry: "3.4",
      fill: "#ff9ec4",
      opacity: "0.5"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "67",
      cy: "60",
      rx: "5.5",
      ry: "3.4",
      fill: "#ff9ec4",
      opacity: "0.5"
    }), /*#__PURE__*/React.createElement(Eyes, {
      look: 1.5
    }), /*#__PURE__*/React.createElement("g", {
      stroke: INK,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "32.5",
      y1: "45",
      x2: "29.5",
      y2: "42.5"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "34",
      y1: "43",
      x2: "31.5",
      y2: "40"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "67.5",
      y1: "45",
      x2: "70.5",
      y2: "42.5"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "66",
      y1: "43",
      x2: "68.5",
      y2: "40"
    })), /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: INK,
      strokeWidth: "2.7",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M32 35.5 Q39 36 47 41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M68 35.5 Q61 36 53 41"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M40 64 Q50 72 60 64",
      fill: "none",
      stroke: INK,
      strokeWidth: "3.2",
      strokeLinecap: "round"
    })),
    note: "מתאר גבשושי כמו יבלת (papilloma) — דמות נשית שובבה עם תספורת קארה וחיוך מתוק. נגיף הפפילומה, ניתן בכיתות ו'–ח'."
  },
  influenza: {
    he: "שפעת",
    vaccine: "Influenza",
    kind: "virus",
    color: "#6a86d6",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Corona, {
      color: "#6a86d6"
    }), /*#__PURE__*/React.createElement("g", {
      transform: "rotate(-8 50 14)"
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "15",
      rx: "17",
      ry: "11",
      fill: "#d3e9f7",
      stroke: "#86bbe0",
      strokeWidth: "1.6"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "43",
      cy: "11",
      rx: "5",
      ry: "3",
      fill: "#eaf5fc",
      opacity: "0.85"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "45",
      y: "1.5",
      width: "10",
      height: "6",
      rx: "2",
      fill: "#9fc4dd",
      stroke: "#86bbe0",
      strokeWidth: "1"
    })), /*#__PURE__*/React.createElement("ellipse", {
      cx: "32",
      cy: "60",
      rx: "6",
      ry: "3.8",
      fill: "#ff8f8f",
      opacity: "0.55"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "68",
      cy: "60",
      rx: "6",
      ry: "3.8",
      fill: "#ff8f8f",
      opacity: "0.55"
    }), /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
      cx: "40",
      cy: "50",
      rx: "7",
      ry: "7.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "50",
      rx: "7",
      ry: "7.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "40",
      cy: "53",
      r: "3.2",
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "53",
      r: "3.2",
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "41.4",
      cy: "51.6",
      r: "1.1",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "61.4",
      cy: "51.6",
      r: "1.1",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("path", {
      d: "M32.6 50 Q33 42.5 40 42.5 Q47 42.5 47.4 50 Q40 46.5 32.6 50 Z",
      fill: "#6a86d6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52.6 50 Q53 42.5 60 42.5 Q67 42.5 67.4 50 Q60 46.5 52.6 50 Z",
      fill: "#6a86d6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M33 49.5 Q40 46.5 47 49.5",
      fill: "none",
      stroke: "#3f56a0",
      strokeWidth: "1.3",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M53 49.5 Q60 46.5 67 49.5",
      fill: "none",
      stroke: "#3f56a0",
      strokeWidth: "1.3",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M34 58 Q40 60 46 58",
      fill: "none",
      stroke: "#4f68b5",
      strokeWidth: "1.3",
      strokeLinecap: "round",
      opacity: "0.7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M54 58 Q60 60 66 58",
      fill: "none",
      stroke: "#4f68b5",
      strokeWidth: "1.3",
      strokeLinecap: "round",
      opacity: "0.7"
    })), /*#__PURE__*/React.createElement("g", {
      stroke: INK,
      strokeWidth: "3.2",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "32",
      y1: "40",
      x2: "46",
      y2: "36.5"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "68",
      y1: "40",
      x2: "54",
      y2: "36.5"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M73 35 q-3.5 5.5 0 8 q3.5 -2.5 0 -8 Z",
      fill: "#9fd0f0",
      stroke: "#6aaede",
      strokeWidth: "0.8"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "46",
      cy: "68",
      rx: "5",
      ry: "3.6",
      fill: "#7a2f3a"
    }), /*#__PURE__*/React.createElement("g", {
      transform: "translate(9 2) rotate(24 46 68)"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M36 68 L48 65.8 L48 70.2 Z",
      fill: "#b7bec7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "47",
      y: "64.5",
      width: "24",
      height: "7",
      rx: "3.2",
      fill: "#f6f8fa",
      stroke: "#cdd5de",
      strokeWidth: "0.9"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "51",
      y: "66.2",
      width: "8.5",
      height: "3.8",
      rx: "0.8",
      fill: "#cfe7d3",
      stroke: "#9cc3a4",
      strokeWidth: "0.5"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "64",
      cy: "68",
      r: "1.7",
      fill: "#cdd5de"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M68 64.5 L75 64.5 Q79 64.5 79 68 Q79 71.5 75 71.5 L68 71.5 Z",
      fill: "#3b4f9e"
    }))),
    note: "מדחום בפה ושקית קרח על הראש, מבט תשוש וחולה — נגיף השפעת, חיסון שנתי מומלץ לילדים."
  },
  pertussis: {
    he: "שעלת",
    vaccine: "DTaP",
    kind: "bact",
    color: "#5b7a99",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Rod, {
      color: "#5b7a99"
    }), /*#__PURE__*/React.createElement(Eyes, {
      cy: "44"
    }), /*#__PURE__*/React.createElement(Brows, {
      cy: "33"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "62",
      rx: "7",
      ry: "8.5",
      fill: INK
    }), /*#__PURE__*/React.createElement("g", {
      stroke: "#8ba3bb",
      strokeWidth: "2.6",
      strokeLinecap: "round",
      fill: "none"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "60",
      y1: "55",
      x2: "77",
      y2: "49"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "62",
      y1: "62",
      x2: "83",
      y2: "62"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "60",
      y1: "69",
      x2: "77",
      y2: "75"
    })), /*#__PURE__*/React.createElement("g", {
      fill: "#cdd9e6"
    }, dots([[85, 46, 5], [92, 60, 4], [86, 72, 3]], "#cdd9e6"))),
    note: "מתפרץ בשיעולים — ענני שיעול נפלטים הצידה. 'השעלת' (whooping cough)."
  },
  diphtheria: {
    he: "דיפתריה",
    vaccine: "DTaP",
    kind: "bact",
    color: "#5c6785",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Rod, {
      color: "#5c6785",
      flagella: false
    }), /*#__PURE__*/React.createElement(Eyes, {
      cy: "42"
    }), /*#__PURE__*/React.createElement(Brows, {
      cy: "31",
      type: "angry"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M17 49 Q50 45 83 49 Q86 63 75 73 Q62 88 50 89 Q38 88 25 73 Q14 63 17 49 Z",
      fill: "#3f4658"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M17 49 Q50 45 83 49 L83 53.5 Q50 49.5 17 53.5 Z",
      fill: "#2c3242"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 52 L9 47 L13 56 Z",
      fill: "#2c3242"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 60 L9 65 L13 56 Z",
      fill: "#2c3242"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "21",
      cy: "56",
      r: "3.2",
      fill: "#3f4658"
    }), /*#__PURE__*/React.createElement("g", {
      stroke: "#525a70",
      strokeWidth: "1.3",
      strokeLinecap: "round",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M36 56 Q42 70 40 84"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M64 56 Q58 70 60 84"
    })), /*#__PURE__*/React.createElement(Skull, {
      cx: 41,
      cy: 62,
      s: 1.05
    }), /*#__PURE__*/React.createElement(Skull, {
      cx: 59,
      cy: 62,
      s: 1.05
    }), /*#__PURE__*/React.createElement(Skull, {
      cx: 50,
      cy: 74,
      s: 0.92
    })),
    note: "בנדנת שודד אפורה-כהה עם גולגלות שחוסמת את הפה — ייצוג קרום הדיפתריה (פסאודו-ממברנה) החונק את הגרון."
  },
  tetanus: {
    he: "צפדת",
    vaccine: "DTaP",
    kind: "bact",
    color: "#b5651d",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "44",
      y: "5",
      width: "12",
      height: "3.5",
      rx: "1.2",
      fill: "#5c6785"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "48.4",
      y: "8",
      width: "3.2",
      height: "17",
      fill: "#9aa0ad"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "48.4",
      y: "8",
      width: "1.2",
      height: "17",
      fill: "#b6bcc7"
    })), /*#__PURE__*/React.createElement("g", {
      stroke: "#b5651d",
      strokeWidth: "5",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "22",
      y1: "50",
      x2: "5",
      y2: "50"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "78",
      y1: "50",
      x2: "95",
      y2: "50"
    })), /*#__PURE__*/React.createElement("circle", {
      cx: "5",
      cy: "50",
      r: "3.6",
      fill: "#9c5418"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "95",
      cy: "50",
      r: "3.6",
      fill: "#9c5418"
    }), /*#__PURE__*/React.createElement(Rod, {
      color: "#b5651d",
      flagella: false
    }), /*#__PURE__*/React.createElement("g", {
      fill: "#7d4715",
      opacity: "0.5"
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: "35",
      cy: "38",
      rx: "7",
      ry: "5",
      transform: "rotate(20 35 38)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "64",
      cy: "64",
      rx: "6",
      ry: "4.2"
    })), /*#__PURE__*/React.createElement("g", null, [[28, 31], [72, 31], [28, 69], [72, 69]].map(([x, y], i) => /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: "2.6",
      fill: "#9aa0ad"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: "1.1",
      fill: "#5f6470"
    })))), /*#__PURE__*/React.createElement(Eyes, {
      cy: 44
    }), /*#__PURE__*/React.createElement(Brows, {
      cy: 33
    }), /*#__PURE__*/React.createElement(Mouth, {
      cx: 50,
      cy: 62,
      type: "grit"
    })),
    note: "נוקשה וחלוד כמתכת, גוף מסומרר עם מסמר בראש, איברים שלוחים בעווית ושיניים חשוקות (נעילת לסת) — הצפדת."
  },
  hib: {
    he: "Hib",
    vaccine: "Hib",
    kind: "bact",
    color: "#e8843a",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement(Rod, {
      color: "#e8843a"
    }), /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: "#aab7c7",
      strokeWidth: "1.6"
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "13",
      rx: "34",
      ry: "8.5",
      transform: "rotate(17 50 13)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "13",
      rx: "34",
      ry: "8.5",
      transform: "rotate(-17 50 13)"
    })), /*#__PURE__*/React.createElement("g", {
      fill: "#f3c33f"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M24 4 L25 7 L28 8 L25 9 L24 12 L23 9 L20 8 L23 7 Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M76 4 L77 7 L80 8 L77 9 L76 12 L75 9 L72 8 L75 7 Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M40 19 L41 21.5 L43.5 22.5 L41 23.5 L40 26 L39 23.5 L36.5 22.5 L39 21.5 Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M60 19 L61 21.5 L63.5 22.5 L61 23.5 L60 26 L59 23.5 L56.5 22.5 L59 21.5 Z"
    })), /*#__PURE__*/React.createElement(DizzyBird, {
      cx: 15,
      cy: 15,
      color: "#f3c33f",
      dir: 1
    }), /*#__PURE__*/React.createElement(DizzyBird, {
      cx: 85,
      cy: 15,
      color: "#7cc49a",
      dir: -1
    }), /*#__PURE__*/React.createElement(DizzyBird, {
      cx: 50,
      cy: 4,
      color: "#f3c33f",
      dir: 1
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "40",
      cy: "46",
      rx: "7.5",
      ry: "8.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "46",
      rx: "7.5",
      ry: "8.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("path", {
      d: spiral(40, 46),
      fill: "none",
      stroke: INK,
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: spiral(60, 46),
      fill: "none",
      stroke: INK,
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement(Brows, {
      cy: 34,
      type: "sad"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "61",
      rx: "9",
      ry: "6.5",
      fill: "#7a2f3a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M42 62 Q42 79 50 81 Q58 79 58 62 Q58 59 50 59 Q42 59 42 62 Z",
      fill: "#e8788a",
      stroke: "#cf5f70",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "63",
      x2: "50",
      y2: "77",
      stroke: "#cf5f70",
      strokeWidth: "1.2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "74",
      cy: "71",
      r: "6.5",
      fill: INK
    }), /*#__PURE__*/React.createElement("text", {
      x: "74",
      y: "75",
      textAnchor: "middle",
      fontFamily: "Rubik, sans-serif",
      fontWeight: "900",
      fontSize: "9",
      fill: "#e8843a"
    }, "b")),
    note: "חיידק נפוח וסחרחר — לשון נפוחה בחוץ (אפיגלוטיטיס), עיניים מסוחררות וציפורי סחרחורת. Haemophilus influenzae type b — גורם לדלקת קרום המוח ולחנק גרון בתינוקות."
  },
  pneumococcus: {
    he: "פנאומוקוק",
    vaccine: "PCV",
    kind: "bact",
    color: "#a23a4a",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
      cx: "34",
      cy: "58",
      rx: "25",
      ry: "29",
      fill: "#8f3242",
      transform: "rotate(-12 34 58)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "62",
      cy: "46",
      rx: "27",
      ry: "31",
      fill: "#b34a5a",
      transform: "rotate(-12 62 46)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "20",
      cy: "59",
      rx: "5",
      ry: "6",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "31",
      cy: "59",
      rx: "5",
      ry: "6",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "22.4",
      cy: "60",
      r: "2.4",
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "33.4",
      cy: "60",
      r: "2.4",
      fill: INK
    }), /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: INK,
      strokeWidth: "2",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M15 51 Q20 47 25 50"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M27 50 Q32 47 37 51"
    })), /*#__PURE__*/React.createElement("ellipse", {
      cx: "26",
      cy: "70",
      rx: "2.8",
      ry: "3.4",
      fill: "#7a2f3a"
    }), /*#__PURE__*/React.createElement(Eyes, {
      cx: "60",
      cy: "44",
      gap: "9"
    }), /*#__PURE__*/React.createElement(Brows, {
      cx: "60",
      cy: "34",
      gap: "10"
    }), /*#__PURE__*/React.createElement(Mouth, {
      cx: "60",
      cy: "59",
      type: "open"
    })),
    note: "תמיד בזוג (דיפלוקוק) — שני תאים צמודים. גורם לדלקת ריאות ואוזניים."
  },
  meningococcus: {
    he: "מנינגוקוק",
    vaccine: "Men B (בקסרו)",
    kind: "bact",
    color: "#9a1f3a",
    render: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("g", {
      fill: "#7a1530"
    }, Array.from({
      length: 10
    }).map((_, i) => {
      const a = i / 10 * Math.PI * 2;
      return /*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: 50 + Math.cos(a) * 34,
        cy: 50 + Math.sin(a) * 34,
        r: "6"
      });
    })), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "34",
      fill: "#9a1f3a"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "23",
      rx: "15",
      ry: "6",
      fill: "#5e0f22"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M36 22 Q32 10 42 8 Q45 3 51 6 Q62 3 64 13 Q71 15 65 22 Q58 26 50 24 Q43 26 36 22 Z",
      fill: "#f4a6c0"
    }), /*#__PURE__*/React.createElement("g", {
      stroke: "#dd7fa0",
      strokeWidth: "1.5",
      fill: "none",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M50 7 Q47 14 50 23"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M43 10 Q39 14 44 18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M58 10 Q62 14 57 18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M37 17 Q41 19 44 22"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M63 17 Q59 19 56 22"
    })), /*#__PURE__*/React.createElement("ellipse", {
      cx: "40",
      cy: "50",
      rx: "7.5",
      ry: "8.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "50",
      rx: "7.5",
      ry: "8.5",
      fill: WHITE
    }), /*#__PURE__*/React.createElement("path", {
      d: spiral(40, 50),
      fill: "none",
      stroke: INK,
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: spiral(60, 50),
      fill: "none",
      stroke: INK,
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement(Brows, null), /*#__PURE__*/React.createElement(Mouth, {
      type: "fang"
    })),
    note: "כדור עם חור בגולגולת שממנו בולט מוח ורוד, עיניים מסוחררות — מנינגוקוק, גורם לדלקת קרום המוח האלימה."
  },
  rsv: {
    he: "RSV",
    vaccine: "RSV",
    kind: "virus",
    color: "#46a35e",
    render: () => /*#__PURE__*/React.createElement("g", null,
      /*#__PURE__*/React.createElement(Corona, { color: "#46a35e", knobs: 12, r1: 24, r2: 36 }),
      /*#__PURE__*/React.createElement("circle", { cx: "50", cy: "53", r: "34", fill: "#46a35e" }),
      /*#__PURE__*/React.createElement("path", {
        d: "M50 21 q-3 -13 7 -14 q9 -1 4 7 q-3 4 -7 2",
        fill: "none", stroke: "#2f7a45", strokeWidth: "4", strokeLinecap: "round"
      }),
      /*#__PURE__*/React.createElement("ellipse", { cx: "27", cy: "62", rx: "8", ry: "5.5", fill: "#ec8fa6", opacity: "0.55" }),
      /*#__PURE__*/React.createElement("ellipse", { cx: "73", cy: "62", rx: "8", ry: "5.5", fill: "#ec8fa6", opacity: "0.55" }),
      /*#__PURE__*/React.createElement("g", {
        stroke: "#46a35e", strokeWidth: "6", strokeLinecap: "round", fill: "none"
      }, /*#__PURE__*/React.createElement("path", { d: "M74 66 Q84 66 89 55" })),
      /*#__PURE__*/React.createElement("g", { transform: "rotate(28 89 46)" },
        /*#__PURE__*/React.createElement("path", {
          d: "M84 30 Q84 26 89 26 Q94 26 94 30 L92.5 33 L85.5 33 Z",
          fill: "#f0c98a", stroke: "#d9ab63", strokeWidth: "0.8"
        }),
        /*#__PURE__*/React.createElement("rect", { x: "83.5", y: "32.5", width: "11", height: "4", rx: "1", fill: "#7fb08a" }),
        /*#__PURE__*/React.createElement("rect", { x: "83", y: "36", width: "12", height: "24", rx: "4.5", fill: "#eef5f8", stroke: "#c6d7de", strokeWidth: "1" }),
        /*#__PURE__*/React.createElement("path", { d: "M83.4 48 L94.6 48 L94.6 55.5 Q94.6 60 89 60 Q83.4 60 83.4 55.5 Z", fill: "#fbeecb" }),
        /*#__PURE__*/React.createElement("g", { stroke: "#c6d7de", strokeWidth: "0.9", strokeLinecap: "round" },
          /*#__PURE__*/React.createElement("line", { x1: "91", y1: "40", x2: "94", y2: "40" }),
          /*#__PURE__*/React.createElement("line", { x1: "91", y1: "44", x2: "94", y2: "44" }))),
      /*#__PURE__*/React.createElement(Eyes, { cy: 49, look: 2 }),
      /*#__PURE__*/React.createElement(Brows, { cy: 38, type: "angry" }),
      /*#__PURE__*/React.createElement("path", {
        d: "M39 66 Q50 75 61 66 Q50 70 39 66 Z", fill: INK
      }),
      /*#__PURE__*/React.createElement("rect", { x: "47", y: "66", width: "6", height: "4.5", rx: "1", fill: "#ffffff" }),
      /*#__PURE__*/React.createElement("path", { d: "M23 78 Q50 88 77 78 L79 89 Q50 98 21 89 Z", fill: "#ffffff", stroke: "#d7e0e6", strokeWidth: "1.2" }),
      /*#__PURE__*/React.createElement("path", { d: "M23 78 Q50 88 77 78 L77 81.5 Q50 91 23 81.5 Z", fill: "#eef3f6" }),
      /*#__PURE__*/React.createElement("line", { x1: "44", y1: "86", x2: "56", y2: "86", stroke: "#c2ccd4", strokeWidth: "2.4", strokeLinecap: "round" }),
      /*#__PURE__*/React.createElement("circle", { cx: "44", cy: "86", r: "2", fill: "#aab7c2" }),
      /*#__PURE__*/React.createElement("circle", { cx: "56", cy: "86", r: "2.4", fill: "none", stroke: "#ffd166", strokeWidth: "1.8" })),
    note: "כדור נגיפי ירוק בדמות תינוק מרושע — ראש עגול וגדול עם תלתל שיער, לחיים ורודות, גבות זועפות וחיוך ערמומי עם שן חלב אחת, לבוש חיתול ומנופף בבקבוק תינוק. RSV, הגורם המוביל לאשפוז תינוקות בחורף."
  }
};
const ORDER = ["measles", "mumps", "rubella", "varicella", "polio", "rotavirus", "hepB", "hepA", "hpv", "influenza", "rsv", "pertussis", "diphtheria", "tetanus", "hib", "pneumococcus", "meningococcus"];

/**
 * One pathogen mascot from Israel's routine vaccination schedule.
 */
function Pathogen({
  name = "measles",
  size = 96,
  title,
  style,
  ...rest
}) {
  const def = P[name] || P.measles;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    role: "img",
    "aria-label": title || def.he,
    style: style
  }, rest), def.render());
}

/** Ordered list of every pathogen name + Hebrew label + the vaccine it belongs to. */
const PATHOGENS = ORDER.map(n => ({
  name: n,
  he: P[n].he,
  vaccine: P[n].vaccine,
  kind: P[n].kind,
  note: P[n].note
}));
Object.assign(__ds_scope, { Pathogen, PATHOGENS });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/illustration/Pathogen.jsx", error: String((e && e.message) || e) }); }

// zrikademia/InfoCenter.jsx
try { (() => {
// Zrikademia — Parent Information Center (מרכז המידע להורים).
// Frame sections: shared Icon, NavBar, Header (with search + quick questions),
// Trust band (navy polarity-flip), CTA band, Footer. Tools live in InfoCenterTools.jsx.
const DSI = () => window.WiseDesignSystem_03c07a;

/* ---------- Lucide-family outline icons (the DS icon set) ---------- */
const IC_ICONS = {
  search: ['<circle cx="11" cy="11" r="8"/>', '<path d="m21 21-4.3-4.3"/>'],
  upload: ['<path d="M12 13v8"/>', '<path d="m8 17 4-4 4 4"/>', '<path d="M20 16.7A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.3"/>'],
  shield: ['<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.5 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>', '<path d="m9 12 2 2 4-4"/>'],
  beaker: ['<path d="M14 2v6a2 2 0 0 0 .2 1l5.5 10A2 2 0 0 1 18 22H6a2 2 0 0 1-1.7-3l5.5-10a2 2 0 0 0 .2-1V2"/>', '<path d="M6.5 15h11"/>', '<path d="M8.5 2h7"/>'],
  calendar: ['<rect x="3" y="4" width="18" height="18" rx="2"/>', '<path d="M16 2v4"/>', '<path d="M8 2v4"/>', '<path d="M3 10h18"/>'],
  sparkles: ['<path d="m12 3 1.9 5.8L19.7 11l-5.8 1.9L12 18.7l-1.9-5.8L4.3 11l5.8-1.9z"/>', '<path d="M5 3v4"/>', '<path d="M3 5h4"/>', '<path d="M19 17v4"/>', '<path d="M17 19h4"/>'],
  arrow: ['<path d="M19 12H5"/>', '<path d="m12 19-7-7 7-7"/>'],
  check: ['<path d="M20 6 9 17l-5-5"/>'],
  alert: ['<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/>', '<path d="M12 9v4"/>', '<path d="M12 17h.01"/>'],
  x: ['<path d="M18 6 6 18"/>', '<path d="m6 6 12 12"/>'],
  book: ['<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>', '<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'],
  users: ['<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>', '<circle cx="9" cy="7" r="4"/>', '<path d="M22 21v-2a4 4 0 0 0-3-3.9"/>', '<path d="M16 3.1a4 4 0 0 1 0 7.8"/>'],
  scan: ['<path d="M3 7V5a2 2 0 0 1 2-2h2"/>', '<path d="M17 3h2a2 2 0 0 1 2 2v2"/>', '<path d="M21 17v2a2 2 0 0 1-2 2h-2"/>', '<path d="M7 21H5a2 2 0 0 1-2-2v-2"/>', '<path d="M7 12h10"/>'],
  spark: ['<path d="m12 3 1.9 5.8L19.7 11l-5.8 1.9L12 18.7l-1.9-5.8L4.3 11l5.8-1.9z"/>']
};
function ZIcon({
  name,
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  style
}) {
  return React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style,
    "aria-hidden": true,
    dangerouslySetInnerHTML: {
      __html: (IC_ICONS[name] || []).join("")
    }
  });
}
window.ZIcon = ZIcon;

/* ---------- small shared bits ---------- */
function ICWordmark() {
  return /*#__PURE__*/React.createElement("img", {
    alt: "\u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4",
    src: window.__resources && window.__resources.logoNavy || "../assets/logo-zriki-navy.svg",
    style: {
      height: 32,
      width: "auto",
      display: "block"
    }
  });
}
window.ICWordmark = ICWordmark;

// section eyebrow + title block (reused inside the tools file too)
function ICHead({
  eyebrow,
  title,
  sub,
  center,
  light
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      maxWidth: 660,
      margin: center ? "0 auto 36px" : "0 0 36px",
      textAlign: center ? "center" : "start"
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 1,
      color: light ? "var(--color-primary)" : "var(--color-ink-deep)",
      marginBottom: 10
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(30px,4.2vw,44px)",
      lineHeight: 1.1,
      letterSpacing: "-1px",
      margin: 0,
      color: light ? "var(--color-canvas)" : "var(--color-ink)"
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.6,
      margin: "14px 0 0",
      color: light ? "rgba(234,241,246,0.82)" : "var(--color-body)"
    }
  }, sub));
}
window.ICHead = ICHead;

/* ---------- Nav ---------- */
function ICNav() {
  const {
    Button
  } = DSI();
  const links = [["ספריית המחלות", "tool.html?tool=library"], ["מה בחיסון", "tool.html?tool=ingredients"], ["גלאי הפייק", "tool.html?tool=detector"], ["לוח חיסונים", "tool.html?tool=schedule"]];
  return /*#__PURE__*/React.createElement("nav", {
    className: "znav",
    style: {
      position: "sticky",
      top: 0,
      zIndex: 40,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      flexWrap: "wrap",
      background: "var(--color-ink)",
      padding: "13px 28px",
      borderBottom: "1px solid rgba(255,255,255,0.10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "znav-brand",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 26
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "index.html",
    style: {
      display: "block",
      lineHeight: 0
    }
  }, /*#__PURE__*/React.createElement(ICWordmark, null)), /*#__PURE__*/React.createElement("div", {
    className: "nav-links",
    style: {
      display: "flex",
      gap: 20
    }
  }, links.map(([l, href]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: href,
    style: {
      textDecoration: "none",
      color: "var(--color-canvas-soft)",
      fontSize: 14,
      fontWeight: 600,
      opacity: 0.82
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "znav-actions",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      flexWrap: "wrap",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "index.html",
    style: {
      textDecoration: "none",
      color: "var(--color-canvas-soft)",
      fontSize: 14,
      fontWeight: 600,
      opacity: 0.82
    }
  }, "\u05DC\u05E2\u05DE\u05D5\u05D3 \u05D4\u05D1\u05D9\u05EA"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "\u05DE\u05E6\u05D0\u05D5 \u05DE\u05DC\u05D5\u05D5\u05D4")));
}
window.ICNav = ICNav;

/* ---------- Header: title + search + quick questions + Zriki guide ---------- */
const QUICK_QS = [["אלומיניום בחיסון", "tool.html?tool=ingredients"], ["יש קשר לאוטיזם?", "tool.html?tool=detector"], ["חצבת", "tool.html?tool=library"], ["תופעות לוואי", "tool.html?tool=trainer"], ["מתי מחסנים?", "tool.html?tool=schedule"]];
function ICHeader() {
  const [q, setQ] = React.useState("");
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "52px 28px 40px",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      display: "flex",
      gap: 36,
      alignItems: "center",
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal in",
    style: {
      flex: "1 1 460px",
      minWidth: 300
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 14,
      fontWeight: 700,
      color: "var(--color-ink-deep)",
      background: "var(--color-primary-pale)",
      padding: "7px 15px",
      borderRadius: 9999,
      marginBottom: 18
    }
  }, "\u05DE\u05E8\u05DB\u05D6 \u05D4\u05DE\u05D9\u05D3\u05E2 \u05DC\u05D4\u05D5\u05E8\u05D9\u05DD \xB7 \u05E4\u05EA\u05D5\u05D7 \u05D5\u05D7\u05D9\u05E0\u05DE\u05D9"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(40px,5.6vw,66px)",
      lineHeight: 1.05,
      letterSpacing: "-1.5px",
      margin: "0 0 18px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block"
    }
  }, "\u05DC\u05DC\u05DE\u05D5\u05D3 \u05E2\u05DC \u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD,"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      color: "var(--color-ink-deep)"
    }
  }, "\u05D1\u05E7\u05E6\u05D1 \u05E9\u05DC\u05DB\u05DD.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "0 0 26px",
      maxWidth: 520
    }
  }, "\u05DE\u05D9\u05D3\u05E2 \u05DE\u05D1\u05D5\u05E1\u05E1 \u05DE\u05D7\u05E7\u05E8\u05D9\u05DD, \u05DB\u05DC\u05D9\u05DD \u05DC\u05D6\u05D9\u05D4\u05D5\u05D9 \u05E4\u05D9\u05D9\u05E7 \u05E0\u05D9\u05D5\u05D6, \u05D5\u05D4\u05E1\u05D1\u05E8\u05D9\u05DD \u05D1\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E2\u05D9\u05E0\u05D9\u05D9\u05DD. \u05D1\u05DC\u05D9 \u05D4\u05E8\u05E6\u05D0\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9 \u05E4\u05D7\u05D3 \u2014 \u05E8\u05E7 \u05E2\u05D5\u05D1\u05D3\u05D5\u05EA \u05E9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D3\u05D5\u05E7."), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => e.preventDefault(),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--color-canvas)",
      border: "1px solid var(--color-ink)",
      borderRadius: 9999,
      padding: "6px 8px 6px 20px",
      maxWidth: 540
    }
  }, /*#__PURE__*/React.createElement(ZIcon, {
    name: "search",
    size: 22,
    color: "var(--color-mute)"
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "\u05D7\u05E4\u05E9\u05D5 \u05DE\u05D7\u05DC\u05D4, \u05D7\u05D9\u05E1\u05D5\u05DF, \u05DE\u05E8\u05DB\u05D9\u05D1 \u05D0\u05D5 \u05DE\u05D9\u05EA\u05D5\u05E1\u2026",
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      background: "transparent",
      minWidth: 0,
      fontFamily: "var(--font-sans)",
      fontSize: 17,
      color: "var(--color-ink)"
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    "aria-label": "\u05D7\u05D9\u05E4\u05D5\u05E9",
    style: {
      flexShrink: 0,
      border: "none",
      cursor: "pointer",
      width: 46,
      height: 46,
      borderRadius: 9999,
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(ZIcon, {
    name: "arrow",
    size: 22
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 9,
      marginTop: 16,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--color-mute)"
    }
  }, "\u05E0\u05E9\u05D0\u05DC \u05D4\u05E8\u05D1\u05D4:"), QUICK_QS.map(([t, href]) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: href,
    style: {
      textDecoration: "none",
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--color-ink)",
      background: "var(--color-canvas)",
      border: "1px solid rgba(21,35,92,0.12)",
      borderRadius: 9999,
      padding: "6px 13px"
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    className: "reveal in",
    style: {
      flex: "1 1 460px",
      minWidth: 260,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--color-canvas)",
      borderRadius: 18,
      padding: "12px 18px",
      boxShadow: "0 12px 30px rgba(15,35,92,0.12)",
      maxWidth: 260,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15.5,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, "\u05D4\u05D9\u05D9, \u05D0\u05E0\u05D9 \u05D6\u05E8\u05D9\u05E7\u05D9. \u05D1\u05D5\u05D0\u05D5 \u05E0\u05E4\u05E8\u05E7 \u05D0\u05EA \u05D6\u05D4 \u05D1\u05D9\u05D7\u05D3."), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      bottom: -6,
      insetInlineStart: "50%",
      width: 13,
      height: 13,
      background: "var(--color-canvas)",
      transform: "translateX(50%) rotate(45deg)"
    }
  })), /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.zrikiAlt || "zriki-alt.svg",
    alt: "\u05D6\u05E8\u05D9\u05E7\u05D9",
    style: {
      width: "min(520px, 100%)",
      height: "auto",
      display: "block",
      filter: "drop-shadow(0 18px 34px rgba(21,35,92,0.20))"
    }
  }))));
}
window.ICHeader = ICHeader;

/* ---------- Trust band (navy polarity-flip) ---------- */
function ICTrust() {
  const items = [{
    icon: "book",
    t: "כל טענה — עם מקור",
    d: "מה שתקראו כאן מבוסס על מחקרים שעברו ביקורת עמיתים וסוקרים מיליוני ילדים — לא על דעות ולא על תחושות בטן."
  }, {
    icon: "shield",
    t: "ללא מימון ממשלתי או מסחרי",
    d: "אנחנו עצמאיים לחלוטין. אין כסף מחברות תרופות ואין הזמנה מגוף ממשלתי. רק מתנדבים."
  }, {
    icon: "users",
    t: "תמיד יש בנאדם בצד השני",
    d: "המידע לא ענה על הכול? מלווה רפואי מתנדב יענה לכם אישית, באמפתיה ובלי שיפוט."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas)",
      padding: "16px 28px 76px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1140,
      margin: "0 auto",
      background: "var(--color-ink)",
      color: "var(--color-canvas-soft)",
      borderRadius: 24,
      padding: "clamp(32px,4.5vw,52px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 30,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(ZIcon, {
    name: "spark",
    size: 22,
    color: "var(--color-accent-gold)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 1,
      color: "var(--color-primary)"
    }
  }, "\u05D0\u05D9\u05DA \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
      gap: 26
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "reveal",
    style: {
      transitionDelay: `${i * 90}ms`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 16,
      background: "rgba(43,196,186,0.14)",
      border: "1px solid rgba(43,196,186,0.3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(ZIcon, {
    name: it.icon,
    size: 26,
    color: "var(--color-primary)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 21,
      color: "var(--color-canvas)",
      marginBottom: 8
    }
  }, it.t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15.5,
      lineHeight: 1.6,
      color: "var(--color-canvas-soft)",
      opacity: 0.78
    }
  }, it.d))))));
}
window.ICTrust = ICTrust;

/* ---------- Feedback band ---------- */
function ICCta() {
  const {
    Button
  } = DSI();
  const [txt, setTxt] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "16px 28px 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      maxWidth: 720,
      margin: "0 auto",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 14,
      fontWeight: 700,
      color: "var(--color-ink-deep)",
      background: "var(--color-primary-pale)",
      padding: "7px 15px",
      borderRadius: 9999,
      marginBottom: 16
    }
  }, "\u05E0\u05E9\u05DE\u05D7 \u05DC\u05E9\u05DE\u05D5\u05E2 \u05DE\u05DB\u05DD"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(28px,3.8vw,40px)",
      lineHeight: 1.12,
      letterSpacing: "-1px",
      margin: "0 0 12px"
    }
  }, "\u05E0\u05EA\u05E7\u05DC\u05EA\u05DD \u05D1\u05E9\u05D0\u05DC\u05D4 \u05D0\u05D5 \u05D1\u05E4\u05D7\u05D3 \u05E9\u05D0\u05D9\u05DF \u05DC\u05D5 \u05DE\u05E2\u05E0\u05D4 \u05DB\u05D0\u05DF?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "0 auto 24px",
      maxWidth: 540
    }
  }, "\u05D9\u05E9 \u05DC\u05DB\u05DD \u05E8\u05E2\u05D9\u05D5\u05DF \u05DC\u05E9\u05D9\u05E4\u05D5\u05E8? \u05DB\u05EA\u05D1\u05D5 \u05DC\u05E0\u05D5 \u2014 \u05D5\u05D4\u05E6\u05D5\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5 \u05D9\u05D3\u05D0\u05D2 \u05DC\u05D7\u05E7\u05D5\u05E8 \u05D0\u05EA \u05D4\u05E0\u05D5\u05E9\u05D0 \u05E2\u05D1\u05D5\u05E8\u05DB\u05DD \u05D5\u05DC\u05E9\u05E4\u05E8 \u05D0\u05EA \u05DE\u05E8\u05DB\u05D6 \u05D4\u05DE\u05D9\u05D3\u05E2."), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      justifyContent: "center",
      textAlign: "start",
      background: "var(--color-primary-pale)",
      borderRadius: 18,
      padding: "20px 24px",
      maxWidth: 560,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 40,
      height: 40,
      borderRadius: 9999,
      background: "var(--color-primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(ZIcon, {
    name: "check",
    size: 22,
    color: "var(--color-on-primary)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16.5,
      fontWeight: 700,
      lineHeight: 1.5,
      color: "var(--color-ink-deep)"
    }
  }, "\u05D4\u05E4\u05D9\u05D3\u05D1\u05E7 \u05E9\u05DC\u05DB\u05DD \u05D7\u05E9\u05D5\u05D1 \u05DC\u05E0\u05D5 (\u05D5\u05DC\u05D4\u05D5\u05E8\u05D9\u05DD \u05E9\u05E2\u05D5\u05D3 \u05D9\u05D2\u05D9\u05E2\u05D5 \u05D0\u05D7\u05E8\u05D9\u05DB\u05DD)! \u05DE\u05D1\u05D8\u05D9\u05D7\u05D9\u05DD \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E0\u05D5\u05E9\u05D0 \u05E2\u05D1\u05D5\u05E8\u05DB\u05DD :)")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      if (txt.trim()) setSent(true);
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: txt,
    onChange: e => setTxt(e.target.value),
    placeholder: "\u05DB\u05EA\u05D1\u05D5 \u05DC\u05E0\u05D5 \u05E9\u05D0\u05DC\u05D4, \u05D7\u05E9\u05E9, \u05D0\u05D5 \u05E8\u05E2\u05D9\u05D5\u05DF \u05DC\u05E9\u05D9\u05E4\u05D5\u05E8\u2026",
    style: {
      width: "100%",
      minHeight: 120,
      resize: "vertical",
      boxSizing: "border-box",
      border: "1px solid var(--color-ink)",
      borderRadius: 16,
      padding: "14px 16px",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      lineHeight: 1.5,
      color: "var(--color-ink)",
      background: "var(--color-canvas)",
      outline: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit"
  }, "\u05E9\u05DC\u05D9\u05D7\u05D4")))));
}
window.ICCta = ICCta;

/* ---------- Footer ---------- */
function ICFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--color-ink)",
      color: "var(--color-canvas-soft)",
      padding: "52px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "0 auto",
      display: "flex",
      gap: 28,
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 60,
      height: 60,
      borderRadius: 9999,
      flexShrink: 0,
      background: "var(--color-canvas-soft)",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      overflow: "hidden",
      boxShadow: "0 4px 14px rgba(0,0,0,0.25)"
    }
  }, /*#__PURE__*/React.createElement(window.Zriki, {
    size: 54
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ICWordmark, null), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: 14,
      opacity: 0.75
    }
  }, "\u05DE\u05D3\u05E2 \u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD, \u05D1\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E2\u05D9\u05E0\u05D9\u05D9\u05DD \u2014 \u05D1\u05E9\u05D1\u05D9\u05DC \u05D4\u05D9\u05DC\u05D3\u05D9\u05DD \u05E9\u05DC \u05DB\u05D5\u05DC\u05E0\u05D5."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      flexWrap: "wrap",
      fontSize: 14,
      fontWeight: 600
    }
  }, [["עמוד הבית", "index.html"], ["ספריית המחלות", "tool.html?tool=library"], ["גלאי הפייק", "tool.html?tool=detector"], ["שאלות", "index.html"], ["פרטיות", "#"]].map(([l, h]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: h,
    style: {
      textDecoration: "none",
      color: "var(--color-canvas-soft)",
      opacity: 0.8
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "26px auto 0",
      paddingTop: 18,
      borderTop: "1px solid rgba(255,255,255,0.12)",
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      fontSize: 12.5,
      opacity: 0.6
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 \u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4 \xB7 \u05DC\u05DC\u05D0 \u05DE\u05D9\u05DE\u05D5\u05DF \u05DE\u05DE\u05E9\u05DC\u05EA\u05D9 \u05D0\u05D5 \u05DE\u05E1\u05D7\u05E8\u05D9"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      border: "1px dashed rgba(255,255,255,0.4)",
      borderRadius: 9999,
      padding: "4px 12px",
      transform: "rotate(-1deg)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 9999,
      background: "var(--color-primary)"
    }
  }), "\u05E7\u05D4\u05D9\u05DC\u05EA \u05DE\u05EA\u05E0\u05D3\u05D1\u05D9\u05DD \u05D1\u05DC\u05EA\u05D9 \u05EA\u05DC\u05D5\u05D9\u05D4")));
}
window.ICFooter = ICFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/InfoCenter.jsx", error: String((e && e.message) || e) }); }

// zrikademia/InfoCenterTools.jsx
try { (() => {
// Zrikademia — Parent Information Center: individual tool bodies + the tool-page router.
// Each tool lives on its own page (tool.html?tool=detector|ingredients|trainer|library|schedule).
const DST = () => window.WiseDesignSystem_03c07a;

/* a tool card's header: icon tile + eyebrow + title */
function ToolHead({
  icon,
  eyebrow,
  title
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 50,
      height: 50,
      borderRadius: 15,
      flexShrink: 0,
      background: "var(--color-primary-pale)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: icon,
    size: 25,
    color: "var(--color-ink-deep)"
  })), /*#__PURE__*/React.createElement("div", null, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: 0.6,
      color: "var(--color-ink-deep)",
      marginBottom: 2
    }
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 25,
      lineHeight: 1.1,
      color: "var(--color-ink)"
    }
  }, title)));
}

/* ============================ Fake detector ============================ */
const FAKE_SEGMENTS = [{
  t: "מצאתי מחקר מזעזע! ",
  flag: null
}, {
  t: "החיסון מכיל רעל מסוכן",
  flag: "false"
}, {
  t: " ש",
  flag: null
}, {
  t: "גורם לאוטיזם",
  flag: "false"
}, {
  t: ". וכמובן, ",
  flag: null
}, {
  t: "הרופאים מקבלים בונוסים",
  flag: "warn"
}, {
  t: " על כל ילד שמחסנים. אל תתנו להם להחליט בשבילכם!",
  flag: null
}];
const FAKE_FINDINGS = [{
  tone: "false",
  claim: "״החיסון מכיל רעל מסוכן״",
  why: "המרכיבים נמצאים בכמויות זעירות ובטוחות, ונבדקו במיליוני ילדים. ראו את חוקר המרכיבים."
}, {
  tone: "false",
  claim: "״גורם לאוטיזם״",
  why: "נשלל שוב ושוב במחקרים על מיליוני ילדים. המחקר המקורי משנת 1998 זויף, נמשך, ומחברו איבד את רישיונו."
}, {
  tone: "warn",
  claim: "״הרופאים מקבלים בונוסים״",
  why: "אין תמריץ כזה. זו טקטיקה נפוצה — להחשיד את אנשי המקצוע כדי לערער את האמון."
}];
const FLAG_STYLE = {
  false: {
    bg: "rgba(208,50,56,0.12)",
    line: "var(--color-negative)"
  },
  warn: {
    bg: "rgba(184,103,0,0.15)",
    line: "var(--color-warning-deep)"
  }
};
function DetectorCard() {
  const {
    Card,
    Button
  } = DST();
  const [tab, setTab] = React.useState("upload");
  const TabBtn = ({
    id,
    children
  }) => {
    const active = tab === id;
    return /*#__PURE__*/React.createElement("button", {
      onClick: () => setTab(id),
      style: {
        border: "none",
        cursor: "pointer",
        borderRadius: 9999,
        padding: "9px 18px",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 700,
        transition: "background 150ms ease",
        background: active ? "var(--color-primary)" : "transparent",
        color: active ? "var(--color-on-primary)" : "var(--color-ink)"
      }
    }, children);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "content"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 16,
      flexWrap: "wrap",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(ToolHead, {
    icon: "scan",
    eyebrow: "\u05DB\u05DC\u05D9 \u05D7\u05DB\u05DD",
    title: "\u05D2\u05DC\u05D0\u05D9 \u05D4\u05E4\u05D9\u05D9\u05E7"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      padding: 4,
      borderRadius: 9999,
      gap: 4,
      background: "var(--color-canvas-soft)"
    }
  }, /*#__PURE__*/React.createElement(TabBtn, {
    id: "upload"
  }, "\u05D4\u05E2\u05DC\u05D0\u05EA \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA"), /*#__PURE__*/React.createElement(TabBtn, {
    id: "example"
  }, "\u05D3\u05D5\u05D2\u05DE\u05D4 \u05DC\u05E0\u05D9\u05EA\u05D5\u05D7"))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "0 0 22px",
      maxWidth: 640
    }
  }, "\u05E0\u05EA\u05E7\u05DC\u05EA\u05DD \u05D1\u05E4\u05D5\u05E1\u05D8 \u05DE\u05E4\u05D7\u05D9\u05D3 \u05D1\u05E8\u05E9\u05EA? \u05D4\u05E2\u05DC\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA, \u05D5\u05D4\u05DE\u05E2\u05E8\u05DB\u05EA \u05EA\u05E1\u05DE\u05DF \u05DE\u05D4 \u05DE\u05D1\u05D5\u05E1\u05E1, \u05DE\u05D4 \u05DE\u05D8\u05E2\u05D4 \u05D5\u05DE\u05D4 \u05E4\u05E9\u05D5\u05D8 \u05E9\u05E7\u05E8 \u2014 \u05E2\u05DD \u05D4\u05E1\u05D1\u05E8 \u05D5\u05DE\u05E7\u05D5\u05E8 \u05DC\u05DB\u05DC \u05D8\u05E2\u05E0\u05D4."), tab === "upload" ? /*#__PURE__*/React.createElement("div", {
    style: {
      border: "2px dashed rgba(21,35,92,0.22)",
      borderRadius: 16,
      padding: "clamp(28px,4vw,46px)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14,
      textAlign: "center",
      background: "var(--color-canvas-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 9999,
      background: "var(--color-canvas)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 6px 18px rgba(15,35,92,0.1)"
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: "upload",
    size: 30,
    color: "var(--color-ink-deep)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 20,
      color: "var(--color-ink)"
    }
  }, "\u05D2\u05E8\u05E8\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA \u05E9\u05DC \u05E4\u05D5\u05E1\u05D8 \u05DC\u05DB\u05D0\u05DF"), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    onClick: () => setTab("example")
  }, "\u05D0\u05D5 \u05D1\u05D7\u05E8\u05D5 \u05E7\u05D5\u05D1\u05E5"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-mute)"
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: "shield",
    size: 16,
    color: "var(--color-mute)"
  }), "\u05D4\u05E0\u05D9\u05EA\u05D5\u05D7 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9 \u05D5\u05E4\u05E8\u05D8\u05D9 \u2014 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8\u05EA \u05D0\u05E6\u05DC\u05E0\u05D5.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 320px",
      minWidth: 280,
      background: "var(--color-canvas-soft)",
      borderRadius: 16,
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 9999,
      background: "#c9d3e2"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, "\u05D7\u05E9\u05D1\u05D5\u05DF \u05D0\u05E0\u05D5\u05E0\u05D9\u05DE\u05D9 \xB7 \u05E7\u05D1\u05D5\u05E6\u05EA \u05D4\u05D5\u05E8\u05D9\u05DD"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--color-mute)"
    }
  }, "\u05DC\u05E4\u05E0\u05D9 3 \u05E9\u05E2\u05D5\u05EA \xB7 \u05E9\u05D5\u05EA\u05E3 4,812 \u05E4\u05E2\u05DE\u05D9\u05DD"))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16.5,
      lineHeight: 1.7,
      color: "var(--color-ink)"
    }
  }, FAKE_SEGMENTS.map((s, i) => s.flag ? /*#__PURE__*/React.createElement("mark", {
    key: i,
    style: {
      background: FLAG_STYLE[s.flag].bg,
      color: "var(--color-ink)",
      borderBottom: `2px solid ${FLAG_STYLE[s.flag].line}`,
      borderRadius: 3,
      padding: "0 1px"
    }
  }, s.t) : /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, s.t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 320px",
      minWidth: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--color-negative-bg)",
      color: "#ffd9da",
      borderRadius: 14,
      padding: "12px 16px",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: "alert",
    size: 22,
    color: "#ff9ea2"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700
    }
  }, "\u05D4\u05E4\u05D5\u05E1\u05D8 \u05D4\u05D6\u05D4 \u05DE\u05DB\u05D9\u05DC \u05DE\u05D9\u05D3\u05E2 \u05E9\u05D2\u05D5\u05D9 \u05D5\u05DE\u05D8\u05E2\u05D4")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, FAKE_FINDINGS.map((f, i) => {
    const isFalse = f.tone === "false";
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        gap: 11,
        background: "var(--color-canvas-soft)",
        borderRadius: 12,
        padding: "12px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flexShrink: 0,
        width: 26,
        height: 26,
        borderRadius: 9999,
        marginTop: 1,
        background: isFalse ? "var(--color-negative)" : "var(--color-warning-deep)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(window.ZIcon, {
      name: isFalse ? "x" : "alert",
      size: 15,
      color: "#fff"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        fontWeight: 700,
        color: "var(--color-ink)",
        marginBottom: 2
      }
    }, isFalse ? "שגוי · " : "מטעה · ", f.claim), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        lineHeight: 1.5,
        color: "var(--color-body)"
      }
    }, f.why)));
  }))))));
}
window.DetectorCard = DetectorCard;

/* ============================ Ingredients explorer ============================ */
const INGREDIENTS = [{
  k: "אלומיניום",
  amount: "כמויות זעירות (מיליגרם בודדים)",
  d: "מסייע (אדג'ובנט) שעוזר לגוף לבנות תגובה חיסונית חזקה יותר ממנה קטנה יותר. תינוק סופג יותר אלומיניום מחלב אם או מתחליף לאורך חצי שנה, מאשר מכלל חיסוני השגרה."
}, {
  k: "פורמלדהיד",
  amount: "שאריות מזעריות",
  d: "משמש לנטרל רעלנים בתהליך הייצור, ורק שאריות זעירות נשארות. הגוף שלנו מייצר פורמלדהיד באופן טבעי — בדם של תינוק יש ממנו פי כמה מהכמות שבחיסון."
}, {
  k: "כספית (תימרוסל)",
  amount: "לא קיים בחיסוני השגרה לילדים",
  d: "כבר אינו נמצא בחיסוני השגרה לילדים בישראל. בעבר שימש כחומר משמר, והוסר כצעד זהירות — לא בגלל נזק שהוכח."
}, {
  k: "חלבון ביצה",
  amount: "שאריות זעירות (בחלק מהחיסונים)",
  d: "חלק מהחיסונים מיוצרים על בסיס ביצים ומשאירים שארית זעירה. רוב הילדים עם רגישות לביצה יכולים להתחסן בבטחה — תמיד אפשר להתייעץ."
}, {
  k: "ז׳לטין וייצוב",
  amount: "כמות קטנה",
  d: "מייצב ששומר על יציבות החיסון ועל יעילותו גם בשינויי טמפרטורה בדרך מהמפעל אליכם."
}, {
  k: "מים ומלח",
  amount: "רוב הנוזל",
  d: "רוב הנוזל בחיסון הוא פשוט מים מזוקקים ומלחים — בדיוק כמו בנוזל עירוי רגיל בבית החולים."
}];
function IngredientsCard() {
  const {
    Card
  } = DST();
  const [active, setActive] = React.useState(0);
  const it = INGREDIENTS[active];
  return /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "content"
  }, /*#__PURE__*/React.createElement(ToolHead, {
    icon: "beaker",
    eyebrow: "\u05D7\u05D5\u05E7\u05E8 \u05DE\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD",
    title: "\u05DE\u05D4 \u05D1\u05D0\u05DE\u05EA \u05D9\u05E9 \u05D1\u05D7\u05D9\u05E1\u05D5\u05DF?"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "0 0 16px"
    }
  }, "\u05DB\u05DC \u05DE\u05D9\u05DC\u05D4 \u05E9\u05E0\u05E9\u05DE\u05E2\u05EA \u05DE\u05E4\u05D7\u05D9\u05D3\u05D4 \u05D1\u05E8\u05E9\u05D9\u05DE\u05EA \u05D4\u05DE\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD \u2014 \u05D1\u05DC\u05E9\u05D5\u05DF \u05E4\u05E9\u05D5\u05D8\u05D4. \u05DC\u05D7\u05E6\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05E8\u05D0\u05D5\u05EA."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 16
    }
  }, INGREDIENTS.map((g, i) => {
    const on = i === active;
    return /*#__PURE__*/React.createElement("button", {
      key: g.k,
      onClick: () => setActive(i),
      style: {
        border: on ? "1px solid var(--color-primary)" : "1px solid rgba(21,35,92,0.14)",
        cursor: "pointer",
        borderRadius: 9999,
        padding: "7px 13px",
        fontFamily: "var(--font-sans)",
        fontSize: 13.5,
        fontWeight: 700,
        background: on ? "var(--color-primary-pale)" : "var(--color-canvas)",
        color: "var(--color-ink)",
        transition: "all 150ms ease"
      }
    }, g.k);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-canvas-soft)",
      borderRadius: 16,
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 19,
      color: "var(--color-ink)",
      marginBottom: 6
    }
  }, it.k), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-block",
      fontSize: 12.5,
      fontWeight: 700,
      color: "var(--color-ink-deep)",
      background: "var(--color-primary-pale)",
      borderRadius: 9999,
      padding: "4px 11px",
      marginBottom: 10
    }
  }, it.amount), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--color-body)"
    }
  }, it.d))));
}
window.IngredientsCard = IngredientsCard;

/* ============================ Spot-the-fake trainer ============================ */
const TRAIN_ROUNDS = [{
  author: "חשבון אנונימי",
  meta: "שותף אלפי פעמים",
  isFake: true,
  text: "🚨 דחוף! רופאים מסתירים מחקר שמוכיח שחיסון החצבת מסוכן ב‑1 מכל 3 ילדים. שתפו לפני שימחקו!!",
  signs: ["כותרת מבוהלת עם המון סימני קריאה ואימוג׳י של אזעקה", "״רופאים מסתירים״ — קונספירציה קלאסית בלי שמות ובלי מקור", "סטטיסטיקה דרמטית (1 מ‑3) בלי הפניה למחקר", "לחץ לשתף ״לפני שימחקו״ — יצירת דחיפות מלאכותית"]
}, {
  author: "משרד הבריאות",
  meta: "עדכון רשמי",
  isFake: false,
  text: "חיסון ה‑MMR יעיל בכ‑97% במניעת חצבת לאחר שתי מנות. הורים שהחמיצו מנה מוזמנים להשלים בטיפת חלב או בקופה.",
  signs: ["מקור רשמי ומזוהה", "נתון מדויק שתואם את הספרות המדעית", "טון ענייני, בלי הפחדה ובלי קריאה לשתף", "קריאה לפעולה מעשית ושקופה"]
}, {
  author: "״אמא טבעית״ · בלוג",
  meta: "1.2 אלף לייקים",
  isFake: true,
  text: "החיסונים מעמיסים על מערכת החיסון של התינוק. עדיף לחזק חסינות טבעית עם תזונה נכונה ולדחות הכול בכמה שנים 🌿",
  signs: ["״מעמיסים על המערכת״ — מיתוס; תינוק נחשף ליותר אנטיגנים ביום רגיל", "מציב ״טבעי״ מול ״חיסון״ כאילו צריך לבחור", "דחייה ״בכמה שנים״ משאירה את הילד חשוף דווקא בגיל המסוכן", "אין מקור — רק תחושה ואסתטיקה"]
}];
function TrainerCard() {
  const {
    Card
  } = DST();
  const [round, setRound] = React.useState(0);
  const [answer, setAnswer] = React.useState(null);
  const r = TRAIN_ROUNDS[round];
  const answered = answer !== null;
  const correct = answered && answer === "fake" === r.isFake;
  const guess = a => {
    if (!answered) setAnswer(a);
  };
  const next = () => {
    setAnswer(null);
    setRound((round + 1) % TRAIN_ROUNDS.length);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "content"
  }, /*#__PURE__*/React.createElement(ToolHead, {
    icon: "sparkles",
    eyebrow: "\u05EA\u05E8\u05D2\u05D5\u05DC",
    title: "\u05EA\u05D6\u05D4\u05D5 \u05D0\u05EA \u05D4\u05E4\u05D9\u05D9\u05E7"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "0 0 16px"
    }
  }, "\u05E4\u05D5\u05E1\u05D8 \u05D0\u05DE\u05D9\u05EA\u05D9 \u05D0\u05D5 \u05DE\u05D6\u05D5\u05D9\u05E3? \u05E0\u05D7\u05E9\u05D5 \u2014 \u05D5\u05E0\u05E8\u05D0\u05D4 \u05DC\u05DB\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD. \u05DB\u05DB\u05D4 \u05DC\u05D5\u05DE\u05D3\u05D9\u05DD \u05DC\u05D6\u05D4\u05D5\u05EA \u05D1\u05E2\u05E6\u05DE\u05DB\u05DD."), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-canvas-soft)",
      borderRadius: 14,
      padding: 16,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9,
      marginBottom: 9
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 9999,
      background: "#c9d3e2"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, r.author), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--color-mute)"
    }
  }, r.meta))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15.5,
      lineHeight: 1.6,
      color: "var(--color-ink)"
    }
  }, r.text)), !answered ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => guess("real"),
    style: {
      flex: 1,
      cursor: "pointer",
      border: "1px solid rgba(21,35,92,0.16)",
      background: "var(--color-canvas)",
      borderRadius: 14,
      padding: "12px 0",
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, "\u05DE\u05D1\u05D5\u05E1\u05E1"), /*#__PURE__*/React.createElement("button", {
    onClick: () => guess("fake"),
    style: {
      flex: 1,
      cursor: "pointer",
      border: "1px solid rgba(21,35,92,0.16)",
      background: "var(--color-canvas)",
      borderRadius: 14,
      padding: "12px 0",
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, "\u05E4\u05D9\u05D9\u05E7")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9,
      borderRadius: 12,
      padding: "10px 14px",
      marginBottom: 12,
      background: correct ? "rgba(46,173,75,0.12)" : "rgba(208,50,56,0.1)"
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: correct ? "check" : "x",
    size: 20,
    color: correct ? "var(--color-positive)" : "var(--color-negative)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, correct ? "יפה! זיהיתם נכון." : "כמעט. ", r.isFake ? "זה פייק." : "זה דווקא מבוסס.")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-ink-deep)",
      marginBottom: 6
    }
  }, "\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D6\u05D9\u05D4\u05D9\u05E0\u05D5:"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: "0 0 14px",
      paddingInlineStart: 18,
      fontSize: 13.5,
      lineHeight: 1.55,
      color: "var(--color-body)"
    }
  }, r.signs.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      marginBottom: 3
    }
  }, s))), /*#__PURE__*/React.createElement("button", {
    onClick: next,
    style: {
      cursor: "pointer",
      border: "none",
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      borderRadius: 9999,
      padding: "10px 20px",
      fontFamily: "var(--font-sans)",
      fontSize: 14.5,
      fontWeight: 700,
      display: "inline-flex",
      alignItems: "center",
      gap: 7
    }
  }, "\u05D4\u05E4\u05D5\u05E1\u05D8 \u05D4\u05D1\u05D0", /*#__PURE__*/React.createElement(window.ZIcon, {
    name: "arrow",
    size: 17,
    color: "var(--color-on-primary)"
  })))));
}
window.TrainerCard = TrainerCard;

/* ============================ tool-page router ============================ */
function ToolBreadcrumb() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "18px 28px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "info-center.html",
    style: {
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      fontSize: 14,
      fontWeight: 700,
      color: "var(--color-ink-deep)"
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: "arrow",
    size: 16,
    color: "var(--color-ink-deep)"
  }), "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05E8\u05DB\u05D6 \u05D4\u05DE\u05D9\u05D3\u05E2")));
}
const TOOL_PAGE = {
  detector: {
    maxW: 1000,
    body: () => /*#__PURE__*/React.createElement(DetectorCard, null)
  },
  ingredients: {
    maxW: 760,
    body: () => /*#__PURE__*/React.createElement(IngredientsCard, null)
  },
  trainer: {
    maxW: 760,
    body: () => /*#__PURE__*/React.createElement(TrainerCard, null)
  }
};
function ToolPage({
  tool
}) {
  if (tool === "library") return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ToolBreadcrumb, null), /*#__PURE__*/React.createElement(window.RoguesGallery, {
    standalone: true
  }));
  if (tool === "schedule") return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ToolBreadcrumb, null), /*#__PURE__*/React.createElement(window.WideSchedule, {
    standalone: true
  }));
  const cfg = TOOL_PAGE[tool] || TOOL_PAGE.detector;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ToolBreadcrumb, null), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "22px 28px 64px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: cfg.maxW,
      margin: "0 auto"
    }
  }, cfg.body())));
}
window.ToolPage = ToolPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/InfoCenterTools.jsx", error: String((e && e.message) || e) }); }

// zrikademia/InfoHub.jsx
try { (() => {
// Zrikademia — Parent Information Center HUB widgets.
// A clean directory: big navigation cards + "rogues' gallery" quick-access + a wide schedule.
// RoguesGallery and WideSchedule double as the bodies of the library / schedule tool pages.
const DSH = () => window.WiseDesignSystem_03c07a;
const PATHOGEN_COLOR = {
  measles: "#e87fa3",
  rubella: "#d8323a",
  mumps: "#9b6dd6",
  polio: "#2bc4ba",
  rotavirus: "#8a5a3c",
  hepB: "#f2c200",
  hepA: "#f2c200",
  varicella: "#7fb8e0",
  hpv: "#b5468a",
  influenza: "#6a86d6",
  rsv: "#46a35e",
  pertussis: "#5b7a99",
  diphtheria: "#5c6785",
  tetanus: "#b5651d",
  hib: "#e8843a",
  pneumococcus: "#a23a4a",
  meningococcus: "#9a1f3a"
};

/* ---------- big navigation cards (the directory) ---------- */
const NAV_CARDS = [{
  icon: "book",
  t: "ספריית המחלות והחיסונים",
  d: "הכירו כל מחלה שחיסון מונע — מה היא עושה, איך היא מתפשטת, ומה החיסון באמת מונע.",
  href: "tool.html?tool=library"
}, {
  icon: "scan",
  t: "גלאי הפייק",
  d: "נתקלתם בפוסט מפחיד? העלו צילום מסך ונסמן לכם מה מבוסס, מה מטעה ומה פשוט שקר.",
  href: "tool.html?tool=detector"
}, {
  icon: "beaker",
  t: "מה באמת יש בחיסון?",
  d: "אלומיניום, פורמלדהיד, כספית? כל מרכיב שנשמע מפחיד — בלשון פשוטה.",
  href: "tool.html?tool=ingredients"
}, {
  icon: "sparkles",
  t: "תרגול: תזהו את הפייק",
  d: "משחק קצר שמלמד אתכם לזהות פוסט מזויף בעצמכם — סימן אחרי סימן.",
  href: "tool.html?tool=trainer"
}, {
  icon: "calendar",
  t: "לוח החיסונים",
  d: "מה ניתן ומתי, מהלידה ועד גיל ההתבגרות — בלי הז׳רגון.",
  href: "tool.html?tool=schedule"
}, {
  icon: "users",
  t: "מצאו מלווה",
  d: "המידע לא הספיק? מלווה רפואי מתנדב יקשיב, יבין את החשש, ויענה לכם אישית — בלי שיפוט.",
  href: "index.html"
}];
function NavCards() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "8px 28px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(window.ICHead, {
    eyebrow: "\u05DC\u05D0\u05DF \u05EA\u05E8\u05E6\u05D5 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA?",
    title: "\u05D4\u05DB\u05D5\u05DC \u05DE\u05EA\u05D7\u05D9\u05DC \u05DE\u05DB\u05D0\u05DF",
    sub: "\u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA \u05E9\u05DC\u05DB\u05DD. \u05DB\u05DC \u05D0\u05D6\u05D5\u05E8 \u05E2\u05D5\u05DE\u05D3 \u05D1\u05E4\u05E0\u05D9 \u05E2\u05E6\u05DE\u05D5 \u2014 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05DE\u05D0\u05D9\u05E4\u05D4 \u05E9\u05DE\u05E8\u05D2\u05D9\u05E9 \u05E0\u05DB\u05D5\u05DF."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(310px,1fr))",
      gap: 18
    }
  }, NAV_CARDS.map((c, i) => /*#__PURE__*/React.createElement("a", {
    key: c.t,
    href: c.href,
    className: "nav-card reveal",
    style: {
      transitionDelay: `${i * 70}ms`,
      textDecoration: "none",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      background: "var(--color-canvas)",
      borderRadius: 24,
      padding: 26,
      border: "1px solid rgba(21,35,92,0.06)",
      transition: "transform 160ms ease, box-shadow 160ms ease"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 16,
      background: "var(--color-primary-pale)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(window.ZIcon, {
    name: c.icon,
    size: 28,
    color: "var(--color-ink-deep)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 24,
      lineHeight: 1.15,
      color: "var(--color-ink)"
    }
  }, c.t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.6,
      color: "var(--color-body)",
      flex: 1
    }
  }, c.d), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      fontSize: 15.5,
      fontWeight: 700,
      color: "var(--color-ink-deep)"
    }
  }, "\u05DB\u05E0\u05D9\u05E1\u05D4", /*#__PURE__*/React.createElement(window.ZIcon, {
    name: "arrow",
    size: 18,
    color: "var(--color-ink-deep)"
  })))))));
}
window.NavCards = NavCards;

/* ---------- Rogues' gallery: every pathogen as a clickable button ---------- */
function RoguesGallery({
  standalone
}) {
  const {
    PATHOGENS,
    Pathogen
  } = DSH();
  const gridRef = React.useRef(null);
  // Every pathogen tracks the cursor with its pupils (pupil-only movement, subtle).
  React.useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = gridRef.current;
    if (!root) return;
    const pupils = [];
    root.querySelectorAll("svg").forEach(svg => {
      svg.querySelectorAll("circle").forEach(c => {
        const f = (c.getAttribute("fill") || "").toLowerCase();
        const r = parseFloat(c.getAttribute("r") || "0");
        if (f === "#15235c" && r >= 2.5 && r <= 4.8) {
          c.style.willChange = "transform";
          pupils.push(c);
        }
      });
      // dizzy-spiral eyes (Hib, meningococcus): thin ink stroked paths, no fill — move them too
      svg.querySelectorAll("path").forEach(p => {
        const s = (p.getAttribute("stroke") || "").toLowerCase();
        const fill = (p.getAttribute("fill") || "").toLowerCase();
        const sw = parseFloat(p.getAttribute("stroke-width") || "0");
        if (s === "#15235c" && fill === "none" && sw > 0 && sw <= 2.2) {
          p.style.willChange = "transform";
          pupils.push(p);
        }
      });
    });
    if (!pupils.length) return;
    let raf = null,
      mx = window.innerWidth / 2,
      my = window.innerHeight / 2;
    const MAX = 2.4; // SVG user units (~1.5px on screen)
    const tick = () => {
      raf = null;
      for (const p of pupils) p.style.transform = "";
      for (const p of pupils) {
        const b = p.getBoundingClientRect();
        const cx = b.left + b.width / 2,
          cy = b.top + b.height / 2;
        const dx = mx - cx,
          dy = my - cy,
          d = Math.hypot(dx, dy) || 1;
        p.style.transform = `translate(${dx / d * MAX}px, ${dy / d * MAX}px)`;
      }
    };
    const onMove = e => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: standalone ? "var(--color-canvas-soft)" : "var(--color-canvas)",
      padding: standalone ? "40px 28px 56px" : "56px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(window.ICHead, {
    eyebrow: "\u05E0\u05D1\u05D7\u05E8\u05EA \u05D4\u05E8\u05E9\u05E2\u05D9\u05DD",
    title: "\u05D4\u05DB\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D9\u05E8\u05D9\u05D1\u05D9\u05DD",
    sub: "\u05DB\u05DC \u05D3\u05DE\u05D5\u05EA \u05D4\u05D9\u05D0 \u05DE\u05D7\u05DC\u05D4 \u05E9\u05D7\u05D9\u05E1\u05D5\u05DF \u05DE\u05D5\u05E0\u05E2. \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05DE\u05D9 \u05E9\u05DE\u05E1\u05E7\u05E8\u05DF \u05D0\u05EA\u05DB\u05DD \u2014 \u05D5\u05EA\u05D2\u05DC\u05D5 \u05DE\u05D4 \u05D4\u05D9\u05D0 \u05E2\u05D5\u05E9\u05D4 \u05D5\u05DE\u05D4 \u05DE\u05D2\u05DF \u05DE\u05E4\u05E0\u05D9\u05D4.",
    center: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "rogue-grid",
    ref: gridRef
  }, PATHOGENS.map((p, i) => /*#__PURE__*/React.createElement("a", {
    key: p.name,
    href: "tool.html?tool=library#" + p.name,
    className: "rogue-tile reveal",
    style: {
      transitionDelay: `${i % 8 * 40}ms`,
      textDecoration: "none",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 7,
      background: "var(--color-canvas)",
      borderRadius: 18,
      padding: "18px 10px 14px",
      border: "1px solid rgba(21,35,92,0.07)",
      borderTop: `3px solid ${PATHOGEN_COLOR[p.name] || "var(--color-ink)"}`,
      transition: "transform 150ms ease, box-shadow 150ms ease"
    }
  }, /*#__PURE__*/React.createElement(Pathogen, {
    name: p.name,
    size: 64
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 15.5,
      color: "var(--color-ink)",
      textAlign: "center",
      lineHeight: 1.1
    }
  }, p.he), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: "var(--color-ink-deep)",
      background: "var(--color-primary-pale)",
      borderRadius: 9999,
      padding: "3px 10px",
      whiteSpace: "nowrap"
    }
  }, p.vaccine))))));
}
window.RoguesGallery = RoguesGallery;

/* ---------- Schedule as a horizontal timeline (Hebrew vaccine names, clickable) ---------- */
// each vaccine = [short Hebrew nickname, full description shown on hover]
const SCHEDULE = [{
  age: "לידה",
  v: [["צהבת B", "מנה ראשונה מתוך שלוש"], ["RSV", "נוגדן בייפורטוס — רוב התינוקות מקבלים בבית החולים לאחר הלידה"]]
}, {
  age: "חודש",
  v: [["צהבת B", "מנה שנייה מתוך שלוש"]]
}, {
  age: "חודשיים",
  v: [["המחומשת", "דיפתריה, טטנוס, שעלת, פוליו ו‑Hib"], ["פנאומוקוק", "PCV — דלקת ריאות וקרום המוח"], ["רוטה‑וירוס", "חיסון בטיפות נגד שלשול נגיפי"], ["בקסרו*", "מנינגוקוק B — מומלץ מגיל חודשיים, בתשלום בקופת חולים (לא בשגרה הממומנת)"]]
}, {
  age: "4 חודשים",
  v: [["המחומשת", "מנה שנייה"], ["פנאומוקוק", "מנה שנייה"], ["רוטה‑וירוס", "מנה שנייה"], ["בקסרו*", "מנינגוקוק B — מנה שנייה, בתשלום בקופת חולים"]]
}, {
  age: "6 חודשים",
  v: [["המחומשת", "מנה שלישית"], ["רוטה‑וירוס", "מנה שלישית"], ["צהבת B", "מנה שלישית"]]
}, {
  age: "גיל שנה",
  v: [["המחומשת", "מנה רביעית ומסכמת"], ["פנאומוקוק", "מנה מחזקת"], ["המרובעת", "חצבת, חזרת, אדמת ואבעבועות רוח (MMRV) — מנה ראשונה"], ["בקסרו*", "מנינגוקוק B — מנת דחף, בתשלום בקופת חולים"]]
}, {
  age: "גיל שנה וחצי",
  v: [["המרובעת", "מנה שנייה (הוקדמה מכיתה א׳ ב‑2026)"], ["צהבת A", "מנה ראשונה"]]
}, {
  age: "גיל שנתיים",
  v: [["צהבת A", "מנה שנייה ומסכמת"]]
}, {
  age: "כיתה ב׳",
  v: [["המרובעונת", "דיפתריה, טטנוס, שעלת ופוליו — מנת דחף"], ["שפעת", "מומלץ מדי שנה לקראת החורף"]]
}, {
  age: "כיתה ח׳",
  v: [["המשולשת", "דיפתריה, טטנוס ושעלת (Tdap) — מנת דחף"], ["HPV", "נגיף הפפילומה — מונע סוגי סרטן"]]
}];
function WideSchedule({
  standalone
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "schedule",
    style: {
      background: "var(--color-canvas-soft)",
      padding: standalone ? "40px 28px 64px" : "8px 28px 64px",
      scrollMarginTop: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(window.ICHead, {
    eyebrow: "\u05DC\u05D5\u05D7 \u05D4\u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD",
    title: "\u05E6\u05D9\u05E8 \u05D4\u05D6\u05DE\u05DF \u05E9\u05DC \u05D4\u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD",
    sub: "\u05DC\u05D5\u05D7 \u05D7\u05D9\u05E1\u05D5\u05E0\u05D9 \u05D4\u05E9\u05D2\u05E8\u05D4 \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC, \u05DE\u05D4\u05DC\u05D9\u05D3\u05D4 \u05D5\u05E2\u05D3 \u05D4\u05D4\u05EA\u05D1\u05D2\u05E8\u05D5\u05EA. \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05D7\u05D9\u05E1\u05D5\u05DF \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DE\u05D5\u05D3 \u05DE\u05D4 \u05D4\u05D5\u05D0 \u05DE\u05D5\u05E0\u05E2.",
    center: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: "auto",
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tl-track",
    style: {
      position: "relative",
      display: "flex",
      minWidth: 820,
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 11,
      insetInlineStart: "6%",
      insetInlineEnd: "6%",
      height: 3,
      background: "rgba(21,35,92,0.12)",
      borderRadius: 9999
    }
  }), SCHEDULE.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "reveal",
    style: {
      flex: "1 1 0",
      minWidth: 96,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      position: "relative",
      transitionDelay: `${i * 60}ms`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 9999,
      background: "var(--color-primary)",
      border: "3px solid var(--color-canvas)",
      boxShadow: "0 0 0 2px var(--color-primary)",
      zIndex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 15.5,
      color: "var(--color-ink)",
      margin: "12px 0 10px"
    }
  }, s.age), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      alignItems: "center",
      width: "100%"
    }
  }, s.v.map(([short, full], j) => /*#__PURE__*/React.createElement("a", {
    key: j,
    href: "tool.html?tool=library",
    title: full,
    style: {
      textDecoration: "none",
      fontSize: 12.5,
      fontWeight: 600,
      color: "var(--color-ink-deep)",
      background: "var(--color-primary-pale)",
      borderRadius: 9999,
      padding: "5px 12px",
      whiteSpace: "nowrap",
      transition: "background 150ms ease"
    }
  }, short))))))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--color-mute)",
      marginTop: 14,
      textAlign: "center"
    }
  }, "* \u05D1\u05E7\u05E1\u05E8\u05D5 (\u05DE\u05E0\u05D9\u05E0\u05D2\u05D5\u05E7\u05D5\u05E7 B): \u05DE\u05D5\u05DE\u05DC\u05E5 \u05DE\u05D2\u05D9\u05DC \u05D7\u05D5\u05D3\u05E9\u05D9\u05D9\u05DD \u05D0\u05DA \u05D0\u05D9\u05E0\u05D5 \u05D1\u05E9\u05D2\u05E8\u05D4 \u05D4\u05DE\u05DE\u05D5\u05DE\u05E0\u05EA \u2014 \u05E0\u05D9\u05EA\u05DF \u05D1\u05E7\u05D5\u05E4\u05EA \u05D7\u05D5\u05DC\u05D9\u05DD \u05D1\u05EA\u05E9\u05DC\u05D5\u05DD. \u05D4\u05DC\u05D5\u05D7 \u05DE\u05E7\u05D5\u05E6\u05E8 \u05DC\u05D4\u05DE\u05D7\u05E9\u05D4; \u05D4\u05DC\u05D5\u05D7 \u05D4\u05DE\u05DC\u05D0 \u05D5\u05D4\u05DE\u05D3\u05D5\u05D9\u05E7 \u05EA\u05DC\u05D5\u05D9 \u05D1\u05D4\u05DE\u05DC\u05E6\u05D5\u05EA \u05DE\u05E9\u05E8\u05D3 \u05D4\u05D1\u05E8\u05D9\u05D0\u05D5\u05EA \u05D4\u05E2\u05D3\u05DB\u05E0\u05D9\u05D5\u05EA \u05D5\u05D1\u05D4\u05EA\u05D0\u05DE\u05D4 \u05D0\u05D9\u05E9\u05D9\u05EA.")));
}
window.WideSchedule = WideSchedule;

/* ---------- the hub body ---------- */
function HubSection() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(NavCards, null), /*#__PURE__*/React.createElement(RoguesGallery, null), /*#__PURE__*/React.createElement(WideSchedule, null));
}
window.HubSection = HubSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/InfoHub.jsx", error: String((e && e.message) || e) }); }

// zrikademia/MentorMatcher.jsx
try { (() => {
// Zrikademia — the signature interactive widget: a mentor matcher (parent mode) /
// volunteer application teaser (pro mode). The brand's hero interactive surface.
const DSM = () => window.WiseDesignSystem_03c07a;
const MENTORS = [{
  name: "ד״ר נועה לביא",
  role: "רופאת ילדים · 12 שנות ניסיון",
  langs: ["עברית", "אנגלית"],
  topics: ["safety", "schedule", "side"],
  line: "אמא בעצמי. אני מבינה את ההתלבטות — בואו נדבר עליה ברוגע."
}, {
  name: "ד״ר אמיר חדאד",
  role: "אפידמיולוג · בריאות הציבור",
  langs: ["עברית", "ערבית"],
  topics: ["fakenews", "ethics", "safety"],
  line: "אני אוהב לפרק מידע מבלבל לחתיכות קטנות והגיוניות."
}, {
  name: "מיכל רוזן",
  role: "סטודנטית שנה ו׳ לרפואה",
  langs: ["עברית", "רוסית"],
  topics: ["side", "schedule", "fakenews"],
  line: "שאלות זה דבר טוב. אין שאלה טיפשית, באמת."
}];
const TOPICS = [["safety", "בטיחות החיסונים"], ["side", "תופעות לוואי"], ["schedule", "לוח החיסונים"], ["fakenews", "מידע סותר ברשת"], ["ethics", "שאלות אתיות מורכבות"]];
const LANGS = ["עברית", "אנגלית", "ערבית", "רוסית"];
function Field({
  label,
  value,
  onChange,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: e => onChange(e.target.value),
    style: {
      width: "100%",
      appearance: "none",
      WebkitAppearance: "none",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      color: "var(--color-ink)",
      background: "var(--color-canvas)",
      border: "1px solid var(--color-ink)",
      borderRadius: 12,
      padding: "12px 16px",
      paddingInlineStart: 40,
      cursor: "pointer"
    }
  }, children), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--color-ink)",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      position: "absolute",
      insetInlineStart: 14,
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "6 9 12 15 18 9"
  }))));
}
function MentorCard({
  m
}) {
  const {
    Badge,
    Button
  } = DSM();
  const initials = m.name.replace("ד״ר ", "").trim()[0];
  return /*#__PURE__*/React.createElement("div", {
    className: "reveal in",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      background: "var(--color-primary-pale)",
      borderRadius: 20,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 9999,
      flexShrink: 0,
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: 22
    }
  }, initials), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--color-ink)"
    }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "var(--color-body)"
    }
  }, m.role))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--color-ink-deep)"
    }
  }, "\u05F4", m.line, "\u05F4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, m.langs.map(l => /*#__PURE__*/React.createElement(Badge, {
    key: l,
    tone: "neutral"
  }, l))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    block: true
  }, "\u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05E9\u05D9\u05D7\u05D4 \u05E2\u05DD ", m.name.split(" ").slice(-1)[0]));
}
function MentorMatcher() {
  const {
    Button
  } = DSM();
  const [topic, setTopic] = React.useState("safety");
  const [lang, setLang] = React.useState("עברית");
  const [match, setMatch] = React.useState(null);
  const find = () => {
    const ranked = MENTORS.map(m => ({
      m,
      s: (m.topics.includes(topic) ? 2 : 0) + (m.langs.includes(lang) ? 1 : 0)
    })).sort((a, b) => b.s - a.s);
    setMatch(ranked[0].m);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "\u05DE\u05D4 \u05D4\u05DB\u05D9 \u05DE\u05D8\u05E8\u05D9\u05D3 \u05D0\u05EA\u05DB\u05DD?",
    value: topic,
    onChange: v => {
      setTopic(v);
      setMatch(null);
    }
  }, TOPICS.map(([k, l]) => /*#__PURE__*/React.createElement("option", {
    key: k,
    value: k
  }, l))), /*#__PURE__*/React.createElement(Field, {
    label: "\u05E9\u05E4\u05D4 \u05DE\u05D5\u05E2\u05D3\u05E4\u05EA \u05DC\u05E9\u05D9\u05D7\u05D4",
    value: lang,
    onChange: v => {
      setLang(v);
      setMatch(null);
    }
  }, LANGS.map(l => /*#__PURE__*/React.createElement("option", {
    key: l,
    value: l
  }, l))), match ? /*#__PURE__*/React.createElement(MentorCard, {
    m: match
  }) : /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    block: true,
    onClick: find
  }, "\u05DE\u05E6\u05D0\u05D5 \u05DC\u05D9 \u05D4\u05EA\u05D0\u05DE\u05D4"), match && /*#__PURE__*/React.createElement("button", {
    onClick: () => setMatch(null),
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--color-body)"
    }
  }, "\u05DC\u05D4\u05EA\u05D0\u05DE\u05D4 \u05D0\u05D7\u05E8\u05EA \u21BB"));
}
function VolunteerForm() {
  const {
    Button
  } = DSM();
  const [sent, setSent] = React.useState(false);
  const [spec, setSpec] = React.useState("רופא/ת ילדים");
  const [hours, setHours] = React.useState("שעה בשבוע");
  if (sent) {
    return /*#__PURE__*/React.createElement("div", {
      className: "reveal in",
      style: {
        textAlign: "center",
        padding: "20px 8px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 56,
        height: 56,
        borderRadius: 9999,
        background: "var(--color-primary)",
        color: "var(--color-on-primary)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 28
      }
    }, "\u2713"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 900,
        fontSize: 24
      }
    }, "\u05E7\u05D9\u05D1\u05DC\u05E0\u05D5, \u05EA\u05D5\u05D3\u05D4."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: "var(--color-body)",
        fontSize: 15,
        lineHeight: 1.6,
        maxWidth: 300
      }
    }, "\u05E0\u05D9\u05E6\u05D5\u05E8 \u05E7\u05E9\u05E8 \u05E2\u05DD \u05E4\u05E8\u05D8\u05D9\u05DD \u05E2\u05DC \u05D0\u05DE\u05E0\u05EA \u05D4\u05DE\u05EA\u05E0\u05D3\u05D1 \u05D5\u05D4\u05D4\u05DB\u05E9\u05E8\u05D4 \u05D4\u05E7\u05E6\u05E8\u05D4. \u05D0\u05D9\u05DF \u05DE\u05D7\u05D5\u05D9\u05D1\u05D5\u05EA \u05E2\u05D3 \u05E9\u05EA\u05E8\u05D2\u05D9\u05E9\u05D5 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD."));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "\u05D4\u05EA\u05D7\u05D5\u05DD \u05E9\u05DC\u05DA",
    value: spec,
    onChange: setSpec
  }, ["רופא/ה", "סטודנט/ית לרפואה", "אפידמיולוג/ית", "אימונולוג/ית", "בריאות הציבור"].map(s => /*#__PURE__*/React.createElement("option", {
    key: s
  }, s))), /*#__PURE__*/React.createElement(Field, {
    label: "\u05DB\u05DE\u05D4 \u05D6\u05DE\u05DF \u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05EA\u05E8\u05D5\u05DD?",
    value: hours,
    onChange: setHours
  }, ["שעה בשבוע", "2–3 שעות בשבוע", "כמה שעות בחודש", "גמיש"].map(s => /*#__PURE__*/React.createElement("option", {
    key: s
  }, s))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    block: true,
    onClick: () => setSent(true)
  }, "\u05E9\u05DC\u05D9\u05D7\u05EA \u05D1\u05E7\u05E9\u05EA \u05D4\u05EA\u05E0\u05D3\u05D1\u05D5\u05EA"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 12.5,
      color: "var(--color-mute)",
      textAlign: "center"
    }
  }, "\u05D0\u05E4\u05E1 \u05DE\u05D7\u05D5\u05D9\u05D1\u05D5\u05EA \u05D1\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4 \u2014 \u05E8\u05E7 \u05E0\u05DB\u05D9\u05E8."));
}
function CentralWidget({
  mode
}) {
  const isParent = mode === "parent";
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas)",
      padding: "64px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      display: "flex",
      gap: 48,
      alignItems: "flex-start",
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      flex: "1 1 460px",
      minWidth: 280
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(34px,4.5vw,48px)",
      lineHeight: 1.08,
      letterSpacing: "-1px",
      margin: "0 0 16px"
    }
  }, isParent ? "מצאו את המלווה שלכם" : "ההתנדבות מתחילה כאן"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.65,
      color: "var(--color-body)",
      margin: 0,
      maxWidth: 520,
      whiteSpace: "pre-line"
    }
  }, isParent ? `בעולם שבו המילה "חיסון" הפכה בפיד הפייסבוק של הורים ל-"חיסול", ומידע רפואי מבוסס ראיות מתערבב עם קונספירציות ואי-אמון שהשאירה אחריה מגיפת הקורונה — יש קרעים שצריך לאחות, בזהירות ובכבוד.

זריקדמיה מושתתת על שני עמודי תווך: ליווי הורים אישי מרגע קבלת פנקס החיסונים, על ידי רופאים, סטודנטים לרפואה ומומחי בריאות הציבור ואפידמיולוגיה — ולצידו מרכז מידע אינטראקטיבי שלוחם בפייק ניוז ומנגיש את הנס שהוא החיסון המודרני.

מגנים על הילדים של כולנו מתוך הבנה אמיתית של הידע המדעי הזמין לנו ושיח ישיר ומכבד. בלי נפנופי ידיים או קיצורי דרך — ועם אפס שיפוטיות. אין שאלה לא נכונה.

ספרו לנו מה מפריע לכם, ונחבר אתכם לסטודנט לרפואה, רופא, אפידמיולוג או מומחה לבריאות הציבור (כולם מתנדבים), שמדבר את השפה שלכם ומבין את החששות.
משאירים בקשה קצרה, בלי פתיחת חשבון ובלי התחייבות.` : "ספרו לנו מי אתם וכמה זמן יש לכם.\nההתאמה, ההכשרה הקצרה ואמנת המתנדב — עלינו.\nהליווי — עליכם.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "0 1 420px",
      minWidth: 300,
      width: "100%",
      maxWidth: 440,
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-canvas)",
      border: "1px solid var(--color-ink)",
      borderRadius: 24,
      padding: 24
    }
  }, isParent ? /*#__PURE__*/React.createElement(MentorMatcher, null) : /*#__PURE__*/React.createElement(VolunteerForm, null)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, (isParent ? ["מלווה מתנדב, לא נציגי ממשלה או פארמה", "שיחה בקצב שלכם", "המידע נשאר אצלכם"] : ["קהילת מתנדבים תומכת", "תשובות מוכנות ומבוססות־מחקר במרכז מידע צומח", "הזמן שלכם יקר, אתם קובעים את מידת המעורבות שלכם"]).map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontSize: 15.5,
      color: "var(--color-ink)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 22,
      height: 22,
      flexShrink: 0,
      borderRadius: 9999,
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 13,
      fontWeight: 800
    }
  }, "\u2713"), t))), isParent && /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.findMentor || "../assets/find-mentor.svg",
    alt: "\u05D6\u05E8\u05D9\u05E7\u05D9 \u05DE\u05D7\u05E4\u05E9 \u05DC\u05DB\u05DD \u05DE\u05DC\u05D5\u05D5\u05D4",
    style: {
      width: "100%",
      maxWidth: 320,
      height: "auto",
      display: "block",
      margin: "8px auto 0"
    }
  }))));
}
window.CentralWidget = CentralWidget;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/MentorMatcher.jsx", error: String((e && e.message) || e) }); }

// zrikademia/SectionsBottom.jsx
try { (() => {
// Zrikademia — bottom sections: HowItWorks, GermStrip, Stories, VolunteerCharter, FAQ, Footer.
const DSB = () => window.WiseDesignSystem_03c07a;
function SectionHead({
  eyebrow,
  title,
  sub,
  center
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      maxWidth: 640,
      margin: center ? "0 auto 40px" : "0 0 40px",
      textAlign: center ? "center" : "start"
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 1,
      color: "var(--color-ink-deep)",
      marginBottom: 12
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(32px,4.5vw,46px)",
      lineHeight: 1.1,
      letterSpacing: "-1px",
      margin: 0
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "14px 0 0"
    }
  }, sub));
}
function StepVisual({
  step
}) {
  if (step.char === "mentor") return /*#__PURE__*/React.createElement(window.Germ, {
    kind: "mentor",
    mood: "happy",
    size: 64,
    color: step.c
  });
  if (step.char === "phonebadge") return /*#__PURE__*/React.createElement(window.Germ, {
    kind: "phonebadge",
    size: 64,
    color: step.c
  });
  return /*#__PURE__*/React.createElement(window.Germ, {
    kind: "virus",
    mood: "angry",
    size: 64,
    color: step.c
  });
}

// Renders a step description: plain lines as paragraphs, "•"-prefixed lines as real bullets.
function StepDesc({
  text
}) {
  const lines = text.split("\n");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 1.6,
      color: "var(--color-body)"
    }
  }, lines.map((ln, i) => {
    const t = ln.trim();
    if (!t) return null;
    if (t.startsWith("•")) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          display: "flex",
          gap: 8,
          alignItems: "flex-start",
          margin: "4px 0"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: "var(--color-primary)",
          fontWeight: 800,
          lineHeight: 1.6
        }
      }, "\u2022"), /*#__PURE__*/React.createElement("span", null, t.replace(/^•\s*/, "")));
    }
    return /*#__PURE__*/React.createElement("p", {
      key: i,
      style: {
        margin: "0 0 6px"
      }
    }, t);
  }));
}
function HowItWorks({
  mode
}) {
  const proSteps = [{
    n: "1",
    t: "ההורה מציף את החשש",
    d: "בעולם בו חיסון הפך לשנוי במחלוקת וכל אדם זר ברשת נראה כמו מומחה, הורים רבים נתונים להשפעה בלתי פוסקת של פייק ניוז, שקרים וקונספירציות.",
    char: "virus",
    c: "var(--z-cyan)"
  }, {
    n: "2",
    t: "כאן אתם נכנסים לתמונה",
    d: "אתם כאן כדי לתת מקום לחשש אך לאשש את האמת - חיסוני השגרה הם, באופן שקל מאוד להוכיח, בטוחים ויעילים, וטובת הילד צריכה להיות מעל כל תיאוריית קונספירציה.\nכל תשובה מלווה במקור, זה הזמן שלנו להנגיש את הראיות הכמעט בלתי נדלות של המחקר הרפואי להורים שצריכים אותן יותר מתמיד.",
    char: "mentor",
    c: "var(--color-primary)"
  }, {
    n: "3",
    t: "מעורבות נוספת",
    d: "במקביל לליווי, העבודה שלנו לא מסתיימת לעולם.\nאנחנו זקוקים גם ל...\n• עורכים שיבנו תוכן למרכז המידע להורים ויכתבו כתבות תוכן המפרקות לגורמים שקרים נפוצים\n• מעצבים לאלמנטים החזותיים באתר\n• סיירת מתנדבים ברשתות החברתיות למתן פייט למפיצי קונספירציה\nועוד... אנחנו תמיד שמחים לעוד מתנדבים ורעיונות חדשים.",
    char: "phonebadge",
    c: "var(--z-peach)"
  }];
  const parentSteps = [{
    n: "1",
    t: "ספרו לנו מה מטריד אתכם",
    d: "בוחרים נושא ושפה. זהו — בלי רישום ארוך ובלי טפסים.\nמרכז המידע האינטראקטיבי שלנו, גם הוא פתוח וזמין לכולם - ובחינם.",
    char: "virus",
    c: "var(--z-cyan)"
  }, {
    n: "2",
    t: "נחבר אתכם למלווה",
    d: "אדם אמיתי מהתחום, מתנדב, שמדבר את השפה שלכם ומבין את החשש.\nליווי אישי ומענה על שאלות בנושא חיסונים ובטיחותם.",
    char: "mentor",
    c: "var(--color-primary)"
  }, {
    n: "3",
    t: "שיחה בקצב שלכם",
    d: "שואלים הכל. מקבלים מדע בגובה העיניים, באמפתיה ובלי שיפוט.\nקהילה תומכת של הורים שוחרי מדע ואנשי מקצוע גם בפייסבוק, בטיקטוק ובאינסטגרם (בקרוב!)",
    char: "phonebadge",
    c: "var(--z-peach)"
  }];
  const steps = mode === "pro" ? proSteps : parentSteps;
  const {
    Card
  } = DSB();
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "72px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05E4\u05E9\u05D5\u05D8 \u05D5\u05E9\u05E7\u05D5\u05E3",
    title: "\u05D0\u05D9\u05DA \u05D6\u05D4 \u05E2\u05D5\u05D1\u05D3",
    center: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
      gap: 20
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    className: "reveal",
    style: {
      transitionDelay: `${i * 90}ms`
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "content",
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: 40,
      color: "var(--color-primary)",
      WebkitTextStroke: "1px var(--color-ink)"
    }
  }, s.n), /*#__PURE__*/React.createElement(StepVisual, {
    step: s
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, s.t), /*#__PURE__*/React.createElement(StepDesc, {
    text: s.d
  })))))));
}
function Stories() {
  const {
    Card,
    Badge
  } = DSB();
  const items = [{
    q: "זה מטורף לקבל מידע מאדם שלמד את הנושא לעומק, תודה על המענה המפורט, בזמינות כזו גבוהה. זה מדהים!",
    a: "א׳, חששה מחיסון כנגד חצבת"
  }, {
    q: "תודה רבה על המענה, הסבלנות והזמינות! הלוואי שיהיו עוד כמוכם שמסבירים ופתוחים לשאלות",
    a: "ש׳, תהתה לגבי תהליכי פיתוח חיסונים"
  }, {
    q: "תודה רבה!! \nכל הכבוד לך שמסביר בצורה כה מובנת.\nהחלטתי לחסן :) ",
    a: "א׳, חששה מתופעות לוואי של החיסון לשפעת"
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas)",
      padding: "72px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05DE\u05D7\u05D6\u05D9\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05DE\u05D5\u05DF \u05D1\u05E8\u05E4\u05D5\u05D0\u05D4 \u05D4\u05DE\u05D5\u05D3\u05E8\u05E0\u05D9\u05EA",
    title: "\u05DE\u05D4 \u05D4\u05D5\u05E8\u05D9\u05DD \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD..."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
      gap: 20
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "reveal",
    style: {
      transitionDelay: `${i * 90}ms`
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: i === 1 ? "green" : "sage",
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "positive"
  }, "\u05E1\u05D9\u05E4\u05D5\u05E8 \u05D0\u05DE\u05D9\u05EA\u05D9"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 500,
      fontSize: 21,
      lineHeight: 1.45,
      color: "var(--color-ink)",
      whiteSpace: "pre-line"
    }
  }, "\u05F4", it.q, "\u05F4"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      fontSize: 14.5,
      fontWeight: 700,
      color: "var(--color-body)"
    }
  }, it.a))))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--color-mute)",
      marginTop: 16
    }
  }, "* \u05EA\u05D2\u05D5\u05D1\u05D5\u05EA \u05D0\u05DE\u05D9\u05EA\u05D9\u05D5\u05EA \u05DE\u05D4\u05DC\u05D9\u05D5\u05D5\u05D9 \u05D1\u05E4\u05D9\u05D9\u05E1\u05D1\u05D5\u05E7.")));
}
function VolunteerCharter() {
  const {
    Button
  } = DSB();
  const values = [["צניעות", "אנחנו לא יודעי-כול. אנחנו מלווים.\nמבטיחים תמיד לחזור עם תשובה עם מקור ברור, אמין ומדעי."], ["כבוד הדדי", "ההורה הוא שותף, וברור לנו שרוצה בטובת ילדיו, בדיוק כמונו."], ["אמפתיה", "הפחד אמיתי — מתחילים ממנו ומפרקים אותו, חשש אחר חשש."], ["אפס שיפוטיות", "אין שאלה טיפשית, באמת.\nנסו אותנו."]];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas)",
      padding: "0 28px 72px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "0 auto",
      background: "var(--color-ink)",
      color: "var(--color-canvas-soft)",
      borderRadius: 24,
      padding: "clamp(32px,5vw,56px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 40,
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      flex: "1 1 320px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary)",
      letterSpacing: 1
    }
  }, "\u05DC\u05D0\u05E0\u05E9\u05D9 \u05DE\u05E7\u05E6\u05D5\u05E2"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(32px,4.5vw,46px)",
      lineHeight: 1.08,
      letterSpacing: "-1px",
      margin: "12px 0 16px",
      color: "var(--color-primary)"
    }
  }, "\u05D0\u05DE\u05E0\u05EA \u05D4\u05DE\u05EA\u05E0\u05D3\u05D1"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17.5,
      lineHeight: 1.6,
      color: "var(--color-canvas-soft)",
      opacity: 0.85,
      margin: "0 0 24px",
      maxWidth: 380
    }
  }, "\u05DB\u05DC \u05DE\u05EA\u05E0\u05D3\u05D1 \u05D7\u05D5\u05EA\u05DD \u05E2\u05DC\u05D9\u05D4. \u05D4\u05D9\u05D0 \u05DC\u05D0 \u05E0\u05D9\u05E1\u05D5\u05D7 \u05DE\u05E9\u05E4\u05D8\u05D9 \u2014 \u05D4\u05D9\u05D0 \u05D4\u05D3\u05E8\u05DA \u05E9\u05D1\u05D4 \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05DC\u05E9\u05D9\u05D7\u05D4 \u05E2\u05DD \u05DE\u05E9\u05E4\u05D7\u05D4 \u05DE\u05EA\u05DC\u05D1\u05D8\u05EA."), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "\u05DC\u05D4\u05EA\u05E0\u05D3\u05D1 \u05D0\u05D9\u05EA\u05E0\u05D5")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 320px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 14
    }
  }, values.map(([t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    className: "reveal",
    style: {
      transitionDelay: `${i * 80}ms`,
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(159,232,112,0.25)",
      borderRadius: 16,
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--color-primary)",
      marginBottom: 6
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.5,
      color: "var(--color-canvas-soft)",
      opacity: 0.8,
      whiteSpace: "pre-line"
    }
  }, d)))))));
}
function FAQ() {
  const qs = [["אתם נגד הורים שמתלבטים?", "ממש לא. נקודת המוצא היחידה שלנו — גם מתנגדי חיסונים נוקשים רוצים בטובת הילדים שלהם, אנחנו פשוט חושבים שהם טועים. לא כולנו למדנו רפואה ואימונולוגיה באקדמיה ובעולם בו הורים מוצפים במידע סותר אין לנו ספק שהחיסון הוא לא פעולה אוטומטית עבור חלק מההורים.\nההתלבטות שלכם נקודת הפתיחה שלנו — תרשו לנו לנסות לשכנע אתכם שחיסונים הם ההחלטה האקטיבית הרפואית הכי נכונה שאתם יכולים לעשות עבור הקטנטנים שלכם. כל המידע שלנו מגיע ממקורות אמינים, ממחקרים המקיפים מיליוני ילדים מחוסנים ברחבי העולם.\nלא נברח מסטטיסטיקות על תופעות לוואי ולא ניתן תחושה שיש שאלה שאין לה מקום."], ["מי מממן אתכם?", "אף גורם חיצוני. אין מימון ממשלתי ואין כסף מחברות תרופות. מתנדבים, ותו לא."], ["אתם עוסקים במדיניות בריאות? סגרים? תו ירוק?", "אנחנו יודעים מגיפת הקורונה גררה בעקבותיה גל אי-אמון במערכת בגלל מדיניות בריאות ממשלתית. אנחנו מסרבים לעסוק בזה.\nלא כי אין מחקר מעניין או שיח לקיים בנושא, פשוט כי אנחנו כאן למנוע תחלואה ומוות מיותר של ילדים ולא להתפלפל על תו ירוק או מדיניות סגרים.\nנתמקד במה שאנחנו כולנו, אנחנו מקווים, נוכל להסכים עליו אם נסתכל ברצינות על המידע הזמין לנו."], ["ומה אם בסוף אחליט שלא לחסן?", "ההחלטה תמיד שלכם.\nלא נשקר, כנראה שלא נסכים עם ההחלטה שלכם. ובכל זאת היא החלטה שלכם.\nאנחנו כאן כדי לבנות איתכם ביחד את הגשר שיעזור לחבר מחדש את העובדות והאמת המדעית הפשוטה, אליכם ההורים. מוכנים להושיט יד תמיד בידיעה שכנראה שלא תמיד נצליח."], ["המידע שלי נשאר פרטי?", "השיחות פרטיות. לא מוכרים את הפרטים שלכם, והם עוברים רק למתנדב/ת שידברו איתכם.\nייתכן ששאלות ותכנים שיעלו בשיחה ישמשו אותנו בשיח פנימי לעיבוי מרכז המידע שלנו ובשיפור מתן מענה להורים שיבואו אחריכם, לעולם ללא הפרטים האישיים שלכם."]];
  const [open, setOpen] = React.useState(-1);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "72px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05DC\u05DE\u05E7\u05E8\u05D4 \u05D5\u05E2\u05D5\u05D3 \u05DC\u05D0 \u05D4\u05E9\u05EA\u05DB\u05E0\u05E2\u05EA\u05DD \u05DC\u05E0\u05E1\u05D5\u05EA...",
    title: "\u05E9\u05D0\u05DC\u05D5\u05EA \u05E0\u05E4\u05D5\u05E6\u05D5\u05EA",
    center: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, qs.map(([q, a], i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: "var(--color-canvas)",
        borderRadius: 16,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(isOpen ? -1 : i),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        cursor: "pointer",
        border: "none",
        background: "none",
        padding: "18px 22px",
        textAlign: "start",
        fontFamily: "var(--font-sans)",
        fontSize: 17,
        fontWeight: 700,
        color: "var(--color-ink)"
      }
    }, q, /*#__PURE__*/React.createElement("span", {
      style: {
        flexShrink: 0,
        width: 26,
        height: 26,
        borderRadius: 9999,
        background: isOpen ? "var(--color-primary)" : "var(--color-canvas-soft)",
        color: "var(--color-ink)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 18,
        fontWeight: 700,
        transition: "background 150ms"
      }
    }, isOpen ? "–" : "+")), /*#__PURE__*/React.createElement("div", {
      style: {
        maxHeight: isOpen ? 760 : 0,
        transition: "max-height 320ms ease",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        padding: "0 22px 20px",
        fontSize: 16,
        lineHeight: 1.65,
        color: "var(--color-body)",
        whiteSpace: "pre-line"
      }
    }, a)));
  }))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--color-ink)",
      color: "var(--color-canvas-soft)",
      padding: "56px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "0 auto",
      display: "flex",
      gap: 28,
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 9999,
      flexShrink: 0,
      background: "var(--color-canvas-soft)",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      overflow: "hidden",
      boxShadow: "0 4px 14px rgba(0,0,0,0.25)"
    }
  }, /*#__PURE__*/React.createElement(window.Zriki, {
    size: 58
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(window.Wordmark, {
    green: true
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: 14.5,
      opacity: 0.75
    }
  }, "\u05DE\u05D3\u05E2 \u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD, \u05D1\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E2\u05D9\u05E0\u05D9\u05D9\u05DD \u2014 \u05D1\u05E9\u05D1\u05D9\u05DC \u05D4\u05D9\u05DC\u05D3\u05D9\u05DD \u05E9\u05DC \u05DB\u05D5\u05DC\u05E0\u05D5."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22,
      flexWrap: "wrap",
      fontSize: 14,
      fontWeight: 600
    }
  }, ["איך זה עובד", "מתנדבים", "שאלות", "פרטיות", "צרו קשר"].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      textDecoration: "none",
      color: "var(--color-canvas-soft)",
      opacity: 0.8
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "28px auto 0",
      paddingTop: 20,
      borderTop: "1px solid rgba(255,255,255,0.12)",
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      fontSize: 12.5,
      opacity: 0.6
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 \u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4 \xB7 \u05DC\u05DC\u05D0 \u05DE\u05D9\u05DE\u05D5\u05DF \u05DE\u05DE\u05E9\u05DC\u05EA\u05D9 \u05D0\u05D5 \u05DE\u05E1\u05D7\u05E8\u05D9"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      border: "1px dashed rgba(255,255,255,0.4)",
      borderRadius: 9999,
      padding: "4px 12px",
      transform: "rotate(-1deg)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 9999,
      background: "var(--color-primary)"
    }
  }), "\u05E7\u05D4\u05D9\u05DC\u05EA \u05DE\u05EA\u05E0\u05D3\u05D1\u05D9\u05DD \u05D1\u05DC\u05EA\u05D9 \u05EA\u05DC\u05D5\u05D9\u05D4")));
}

// Goal banner: a small number counts down fast to a festive 0; the punch line
// then wipes in like a brushstroke. Local (Israel) framing, gentle wording.
function GoalBanner() {
  const START = 30;
  const [n, setN] = React.useState(START);
  const [revealed, setRevealed] = React.useState(false);
  const ref = React.useRef(null);
  const fired = React.useRef(false);
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(0);
      setRevealed(true);
      fired.current = true;
      return;
    }
    const el = ref.current;
    const io = new IntersectionObserver(ents => {
      ents.forEach(e => {
        if (e.isIntersecting && !fired.current) {
          fired.current = true;
          const dur = 1300,
            t0 = performance.now();
          const tick = t => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 4);
            setN(Math.round(START * (1 - eased)));
            if (p < 1) requestAnimationFrame(tick);else {
              setN(0);
              setTimeout(() => setRevealed(true), 180);
            }
          };
          requestAnimationFrame(tick);
        }
      });
    }, {
      threshold: 0.5
    });
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);
  const isZero = n === 0;
  return /*#__PURE__*/React.createElement("section", {
    ref: ref,
    style: {
      background: "var(--color-ink)",
      padding: "72px 28px",
      textAlign: "center",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 2,
      color: "var(--color-primary)",
      marginBottom: 8
    }
  }, "\u05D4\u05DE\u05D8\u05E8\u05D4 \u05E9\u05DC\u05E0\u05D5"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(72px, 11vw, 128px)",
      lineHeight: 1,
      letterSpacing: "-2px",
      color: isZero ? "var(--color-primary)" : "var(--color-canvas)",
      textShadow: isZero ? "0 0 32px rgba(43,196,186,0.5)" : "none",
      transform: isZero ? "scale(1.05)" : "scale(1)",
      transition: "color 260ms ease, transform 340ms cubic-bezier(.2,1.4,.5,1), text-shadow 260ms ease"
    }
  }, n), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      lineHeight: 1.55,
      color: "var(--color-canvas-soft)",
      opacity: 0.85,
      margin: "12px auto 0",
      maxWidth: 460
    }
  }, "\u05D9\u05DC\u05D3\u05D9\u05DD \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC \u05D1\u05DB\u05DC \u05E9\u05E0\u05D4 \u05E0\u05E4\u05D2\u05E2\u05D9\u05DD \u05DE\u05DE\u05D7\u05DC\u05D5\u05EA \u05E9\u05D7\u05D9\u05E1\u05D5\u05DF \u05D4\u05D9\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05DE\u05E0\u05D5\u05E2. \u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD \u05DC\u05D0\u05E4\u05E1."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(24px, 3.4vw, 38px)",
      color: "var(--color-accent-gold)",
      margin: "18px 0 0",
      display: "inline-block",
      clipPath: revealed ? "inset(0 0 0 0)" : "inset(0 0 0 100%)",
      opacity: revealed ? 1 : 0,
      transition: "clip-path 700ms cubic-bezier(.2,.7,.2,1), opacity 350ms ease"
    }
  }, "\u05D6\u05D4 \u05D1\u05D9\u05D3\u05D9\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5.")));
}
window.GoalBanner = GoalBanner;
window.HowItWorks = HowItWorks;
window.Stories = Stories;
window.VolunteerCharter = VolunteerCharter;
window.FAQ = FAQ;
window.ZFooter = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/SectionsBottom.jsx", error: String((e && e.message) || e) }); }

// zrikademia/SectionsTop.jsx
try { (() => {
// Zrikademia — top sections: NavBar (with parent/volunteer toggle), Hero, CentralWidget.
const DS = () => window.WiseDesignSystem_03c07a;

// Segmented parent / volunteer toggle
function ModeToggle({
  mode,
  setMode,
  light
}) {
  const opts = [["parent", "אני הורה"], ["pro", "אני איש מקצוע/סטודנט"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "znav-toggle",
    style: {
      display: "inline-flex",
      padding: 4,
      borderRadius: 9999,
      gap: 4,
      background: light ? "rgba(255,255,255,0.12)" : "var(--color-canvas-soft)",
      border: light ? "1px solid rgba(255,255,255,0.18)" : "1px solid transparent"
    }
  }, opts.map(([k, label]) => {
    const active = mode === k;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: () => setMode(k),
      style: {
        border: "none",
        cursor: "pointer",
        borderRadius: 9999,
        padding: "8px 18px",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 700,
        background: active ? "var(--color-primary)" : "transparent",
        color: active ? "var(--color-on-primary)" : light ? "#fff" : "var(--color-ink)",
        transition: "background 150ms ease"
      }
    }, label);
  }));
}
function Wordmark({
  green
}) {
  // On the navy nav use the white+teal logo; on light surfaces the navy+teal original.
  return /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources[green ? "logoNavy" : "logoLight"] || (green ? "../assets/logo-zriki-navy.svg" : "../assets/logo-zriki-transparent.svg"),
    alt: "\u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4",
    style: {
      height: 36,
      width: "auto",
      display: "block"
    }
  });
}
function NavBar({
  mode,
  setMode
}) {
  const {
    Button
  } = DS();
  const links = ["איך זה עובד", "סיפורים", "שאלות", "מתנדבים"];
  return /*#__PURE__*/React.createElement("nav", {
    className: "znav",
    style: {
      position: "sticky",
      top: 0,
      zIndex: 30,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      flexWrap: "wrap",
      background: "var(--color-ink)",
      padding: "14px 28px",
      borderBottom: "1px solid rgba(255,255,255,0.10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "znav-brand",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    green: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22
    },
    className: "nav-links"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      textDecoration: "none",
      color: "var(--color-canvas-soft)",
      fontSize: 14,
      fontWeight: 600,
      opacity: 0.85
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "znav-actions",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      flexWrap: "wrap",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(ModeToggle, {
    mode: mode,
    setMode: setMode,
    light: true
  }), mode === "parent" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "\u05DE\u05E8\u05DB\u05D6 \u05D4\u05DE\u05D9\u05D3\u05E2"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "\u05DE\u05E6\u05D0\u05D5 \u05DE\u05DC\u05D5\u05D5\u05D4")) : /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "\u05D1\u05D5\u05D0\u05D5 \u05DC\u05D4\u05EA\u05E0\u05D3\u05D1 \u05D0\u05D9\u05EA\u05E0\u05D5")));
}
const HERO = {
  parent: {
    eyebrow: "מוצפים ממידע סותר?",
    lines: ["מפסיקים לפחד", "מחיסונים.", "ביחד."],
    accent: "ביחד.",
    body: ["מידע מדעי מאומת מחקרית. ליווי אנושי ואמפתי.", "בלי שיפוטיות. בלי בולשיט."],
    cta: "מצאו מלווה",
    sub: "איך זה עובד"
  },
  pro: {
    eyebrow: "לרופאים, סטודנטים, אפידמיולוגים ואימונולוגים",
    lines: ["אנחנו מאמינים", "שהידע שלכם", "יכול להציל ילד/ה."],
    accent: "יכול להציל ילד/ה.",
    body: ["התנדבו ללוות הורים מתלבטים — באמפתיה, בכבוד ובלי שיפוטיות.", "בואו להיות חלק מקהילה שמושתתת על מדע מבוסס ראיות, קהילה תומכת ומרכז מידע מתפתח."],
    cta: "להצטרף כמתנדבים",
    sub: "אמנת המתנדב"
  }
};
const HERO_QUESTIONS = ["למה בחיסון יש אלומיניום?", "יש קשר בין חיסונים לאוטיזם?", "נכון שהחיסון לא נבדק במחקר רציני?", "למה לפחד ממחלות שחליתי בהן בעצמי?", "למה פתאום יש כל כך הרבה חולי חצבת?", "אפשר פשוט לחזק את החיסון הטבעי?", "לא נותנים יותר מדי חיסונים בבת אחת?", "מה הסכנה בלדחות בכמה שנים?", "באמת בדקו את זה לאורך זמן?"];

// One floating question bubble: a reliable CSS keyframe drives the fade in/out loop;
// the question text advances on each animation iteration (while it's invisible).
function QBubble({
  slot,
  pool,
  delay,
  idx,
  tail
}) {
  const [qi, setQi] = React.useState(() => Math.floor(Math.random() * pool.length));
  const tailUp = tail === "top";
  return /*#__PURE__*/React.createElement("div", {
    className: "qb qb-" + idx,
    onAnimationIteration: () => setQi(q => (q + 1) % pool.length),
    style: {
      position: "absolute",
      ...slot,
      maxWidth: 210,
      pointerEvents: "none",
      background: "var(--color-canvas)",
      color: "var(--color-ink)",
      border: "1px solid rgba(15,35,92,0.08)",
      borderRadius: 16,
      padding: "10px 15px",
      fontSize: 14.5,
      fontWeight: 600,
      lineHeight: 1.35,
      boxShadow: "0 10px 28px rgba(15,35,92,0.16)",
      animationDelay: `${delay}ms`,
      zIndex: 3
    }
  }, pool[qi], /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      insetInlineStart: 22,
      width: 12,
      height: 12,
      background: "var(--color-canvas)",
      transform: "rotate(45deg)",
      ...(tailUp ? {
        top: -5,
        borderInlineStart: "1px solid rgba(15,35,92,0.08)",
        borderBlockStart: "1px solid rgba(15,35,92,0.08)"
      } : {
        bottom: -5,
        borderInlineEnd: "1px solid rgba(15,35,92,0.08)",
        borderBlockEnd: "1px solid rgba(15,35,92,0.08)"
      })
    }
  }));
}
function QuestionBubbles() {
  // top two point down (they sit above Zriki); bottom two point up (they sit below him)
  const slots = [{
    top: "0%",
    insetInlineEnd: "2%",
    tail: "bottom"
  }, {
    top: "20%",
    insetInlineStart: "-8%",
    tail: "bottom"
  }, {
    bottom: "20%",
    insetInlineStart: "-4%",
    tail: "top"
  }, {
    bottom: "4%",
    insetInlineEnd: "6%",
    tail: "top"
  }];
  const delays = [0, 3000, 6000, 9000];
  // each slot gets its own disjoint pool so two bubbles never show the same question
  const pools = [[], [], [], []];
  HERO_QUESTIONS.forEach((q, i) => pools[i % 4].push(q));
  return /*#__PURE__*/React.createElement("div", {
    className: "q-bubbles",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      pointerEvents: "none"
    }
  }, slots.map(({
    tail,
    ...s
  }, i) => /*#__PURE__*/React.createElement(QBubble, {
    key: i,
    idx: i,
    slot: s,
    tail: tail,
    delay: delays[i],
    pool: pools[i]
  })));
}
function BgManifesto() {
  const phrases = ["NO LIES · NO CONSPIRACIES · NO FAKE NEWS · ", "RECONNECTING TRUST · REAL SCIENCE · NO JUDGMENT · ", "EVIDENCE OVER FEAR · EYE TO EYE · PROTECT OUR KIDS · ", "NO LIES · NO CONSPIRACIES · NO FAKE NEWS · ", "RECONNECTING TRUST · REAL SCIENCE · NO JUDGMENT · ", "EVIDENCE OVER FEAR · EYE TO EYE · PROTECT OUR KIDS · ", "NO LIES · NO CONSPIRACIES · NO FAKE NEWS · ", "RECONNECTING TRUST · REAL SCIENCE · NO JUDGMENT · ", "EVIDENCE OVER FEAR · EYE TO EYE · PROTECT OUR KIDS · "];
  return /*#__PURE__*/React.createElement("div", {
    className: "hero-bg",
    "aria-hidden": "true"
  }, phrases.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row " + (i % 2 ? "b" : "a")
  }, p.repeat(6))));
}
function Hero({
  mode
}) {
  const {
    Button
  } = DS();
  const h = HERO[mode];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-canvas-soft)",
      padding: "48px 28px",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "clamp(560px, 80vh, 820px)"
    }
  }, /*#__PURE__*/React.createElement(BgManifesto, null), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      width: "100%",
      display: "flex",
      gap: 40,
      alignItems: "center",
      flexWrap: "wrap",
      justifyContent: "center",
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal in",
    style: {
      flex: "1 1 380px",
      minWidth: 280
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 15,
      fontWeight: 700,
      color: "var(--color-ink-deep)",
      background: "var(--color-primary-pale)",
      padding: "7px 15px",
      borderRadius: 9999,
      marginBottom: 20
    }
  }, h.eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(46px, 7vw, 80px)",
      lineHeight: 1.05,
      letterSpacing: "-1.5px",
      margin: "0 0 24px"
    }
  }, h.lines.map((ln, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: "block",
      color: ln === h.accent ? "var(--color-ink-deep)" : "var(--color-ink)"
    }
  }, ln))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 22,
      lineHeight: 1.6,
      color: "var(--color-body)",
      margin: "0 0 28px",
      maxWidth: 500
    }
  }, Array.isArray(h.body) ? h.body.map((ln, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("br", null), ln)) : h.body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, h.cta), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary"
  }, h.sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      border: "1.5px dashed var(--color-mute)",
      color: "var(--color-body)",
      borderRadius: 12,
      padding: "8px 14px",
      fontSize: 12.5,
      fontWeight: 600,
      transform: "rotate(-1.2deg)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 9999,
      background: "var(--color-primary)"
    }
  }), "\u05DC\u05DC\u05D0 \u05DE\u05D9\u05DE\u05D5\u05DF \u05DE\u05DE\u05E9\u05DC\u05EA\u05D9 \u05D0\u05D5 \u05DE\u05D8\u05E2\u05DD \u05D7\u05D1\u05E8\u05D5\u05EA \u05D4\u05EA\u05E8\u05D5\u05E4\u05D5\u05EA")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 420px",
      minWidth: 260,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(window.Zriki, {
    size: 440,
    className: "bob"
  }), mode === "parent" && /*#__PURE__*/React.createElement(QuestionBubbles, null))));
}
window.NavBar = NavBar;
window.Hero = Hero;
window.ModeToggle = ModeToggle;
window.Wordmark = Wordmark;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/SectionsTop.jsx", error: String((e && e.message) || e) }); }

// zrikademia/Zriki.jsx
try { (() => {
// Zriki — the Zrikademia mascot (navy+teal ampoule wizard). Final brand art lives in
// zriki-trim.png (transparent padding trimmed so the character box centers visually).
// Germ characters stay as simple palette-aware SVGs for illustration.

function Zriki({
  size = 280,
  className = ""
}) {
  return /*#__PURE__*/React.createElement("img", {
    className: className,
    src: window.__resources && window.__resources.zriki || "zriki-trim.png",
    alt: "\u05D6\u05E8\u05D9\u05E7\u05D9, \u05E7\u05DE\u05E2 \u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4",
    width: size,
    height: size,
    style: {
      width: size,
      height: "auto",
      maxWidth: "100%",
      display: "block",
      objectFit: "contain",
      filter: "drop-shadow(0 18px 34px rgba(21,35,92,0.20))"
    }
  });
}

// Abstract, childish pathogen characters — each gets a distinct body shape and a
// mean/angry face by default (these represent the threat). `mood="happy"` softens it.
// This is the seed of the pathogen-character language (rubella, mumps, …) that the
// product will expand — every pathogen its own creature.
function Germ({
  kind = "virus",
  size = 84,
  color = "var(--z-cyan)",
  mood = "angry"
}) {
  const angry = mood === "angry";
  const ink = "#15235c";
  const Face = () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
    cx: "40",
    cy: "49",
    rx: "7.5",
    ry: "8.5",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "60",
    cy: "49",
    rx: "7.5",
    ry: "8.5",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: angry ? 42 : 40,
    cy: angry ? 51 : 49,
    r: "3.4",
    fill: ink
  }), /*#__PURE__*/React.createElement("circle", {
    cx: angry ? 62 : 60,
    cy: angry ? 51 : 49,
    r: "3.4",
    fill: ink
  }), angry && /*#__PURE__*/React.createElement("g", {
    stroke: ink,
    strokeWidth: "3.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "31",
    y1: "36",
    x2: "46",
    y2: "43"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "69",
    y1: "36",
    x2: "54",
    y2: "43"
  })), angry ? /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M39 67 Q50 59 61 67",
    fill: "none",
    stroke: ink,
    strokeWidth: "3.6",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M44 65.5 l2.4 5 l2.4 -5 z",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M51.2 65.5 l2.4 5 l2.4 -5 z",
    fill: "#fff"
  })) : /*#__PURE__*/React.createElement("path", {
    d: "M40 61 q10 9 20 0",
    fill: "none",
    stroke: ink,
    strokeWidth: "3.6",
    strokeLinecap: "round"
  }));
  if (kind === "blob") {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 100 100",
      role: "img",
      "aria-label": "\u05D7\u05D9\u05D9\u05D3\u05E7"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M50 12 C70 12 86 26 85 47 C84 67 72 86 51 87 C28 88 14 71 15 48 C16 28 30 12 50 12 Z",
      fill: color
    }), /*#__PURE__*/React.createElement(Face, null));
  }
  if (kind === "mentor") {
    // friendly round companion (the doctor/mentor) — same face language, no spikes,
    // just a warm smile. Pass mood="happy".
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 100 100",
      role: "img",
      "aria-label": "\u05DE\u05DC\u05D5\u05D5\u05D4"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "34",
      fill: color
    }), /*#__PURE__*/React.createElement(Face, null));
  }
  if (kind === "phonebadge") {
    // a plain round badge in the same circle language, with a phone glyph inside
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 100 100",
      role: "img",
      "aria-label": "\u05E9\u05D9\u05D7\u05D4"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "34",
      fill: color
    }), /*#__PURE__*/React.createElement("g", {
      transform: "translate(28,28) scale(1.85)",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
    })));
  }
  if (kind === "rod") {
    // a rod-shaped bacterium with little flagella
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 100 100",
      role: "img",
      "aria-label": "\u05D7\u05D9\u05D9\u05D3\u05E7"
    }, /*#__PURE__*/React.createElement("g", {
      stroke: color,
      strokeWidth: "4",
      strokeLinecap: "round",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M22 80 q-8 6 -4 14"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50 86 q0 8 6 12"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 80 q8 6 4 14"
    })), /*#__PURE__*/React.createElement("rect", {
      x: "20",
      y: "26",
      width: "60",
      height: "50",
      rx: "25",
      fill: color
    }), /*#__PURE__*/React.createElement(Face, null));
  }
  // default: virus with corona knobs
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    role: "img",
    "aria-label": "\u05E0\u05D2\u05D9\u05E3"
  }, /*#__PURE__*/React.createElement("g", null, Array.from({
    length: 11
  }).map((_, i) => {
    const a = i / 11 * Math.PI * 2;
    const x1 = 50 + Math.cos(a) * 29,
      y1 = 50 + Math.sin(a) * 29;
    const x2 = 50 + Math.cos(a) * 41,
      y2 = 50 + Math.sin(a) * 41;
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("line", {
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      stroke: color,
      strokeWidth: "6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x2,
      cy: y2,
      r: "5.2",
      fill: color
    }));
  })), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "30",
    fill: color
  }), /*#__PURE__*/React.createElement(Face, null));
}
window.Zriki = Zriki;
window.Germ = Germ;
})(); } catch (e) { __ds_ns.__errors.push({ path: "zrikademia/Zriki.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Pathogen = __ds_scope.Pathogen;

__ds_ns.PATHOGENS = __ds_scope.PATHOGENS;

})();

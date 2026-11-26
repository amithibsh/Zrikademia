/* landing bundle: compiled from Zriki.jsx, SectionsTop.jsx, MentorMatcher.jsx, SectionsBottom.jsx and the inline App. Edit the .jsx sources and rebuild. */

/* ---- Zriki.jsx ---- */
// Zriki - the Zrikademia mascot (navy+teal ampoule wizard). Final brand art lives in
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

// Abstract, childish pathogen characters - each gets a distinct body shape and a
// mean/angry face by default (these represent the threat). `mood="happy"` softens it.
// This is the seed of the pathogen-character language (rubella, mumps, …) that the
// product will expand - every pathogen its own creature.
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
    // friendly round companion (the doctor/mentor) - same face language, no spikes,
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

/* ---- SectionsTop.jsx ---- */
// Zrikademia - top sections: NavBar (with parent/volunteer toggle), Hero, CentralWidget.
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
    src: window.__resources && window.__resources[green ? "logoNavy" : "logoLight"] || (green ? "assets/logo-zriki-navy.svg" : "assets/logo-zriki-transparent.svg"),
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
  const links = [["איך זה עובד", "#how"], ["סיפורים", "#stories"], ["מתנדבים", "volunteers.dc.html"]];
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
  }, links.map(([l, href]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: href,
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
    variant: "secondary",
    onClick: () => {
      window.location.href = "info-center.dc.html";
    }
  }, "\u05DE\u05E8\u05DB\u05D6 \u05D4\u05DE\u05D9\u05D3\u05E2"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => {
      window.location.href = "find-mentor.dc.html";
    }
  }, "\u05DE\u05E6\u05D0\u05D5 \u05DE\u05DC\u05D5\u05D5\u05D4")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => {
      window.location.href = "volunteer-apply.dc.html";
    }
  }, "\u05D1\u05D5\u05D0\u05D5 \u05DC\u05D4\u05EA\u05E0\u05D3\u05D1 \u05D0\u05D9\u05EA\u05E0\u05D5"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => {
      window.location.href = "volunteer-hub.dc.html";
    }
  }, "\u05DB\u05E0\u05D9\u05E1\u05EA \u05DE\u05EA\u05E0\u05D3\u05D1\u05D9\u05DD"))));
}
const HERO = {
  parent: {
    eyebrow: "מוצפים ממידע סותר?",
    lines: ["מפסיקים לפחד", "מחיסונים.", "ביחד."],
    accent: "ביחד.",
    body: ["מידע מדעי המאומת על ידי המחקרים המקיפים בתחום. ליווי אנושי ואמפתי.", "בלי שיפוטיות. בלי בולשיט."],
    cta: "מצאו מלווה",
    sub: "איך זה עובד",
    ctaHref: "find-mentor.dc.html",
    subHref: "#how"
  },
  pro: {
    eyebrow: "לרופאים, סטודנטים, אפידמיולוגים ואימונולוגים",
    lines: ["אנחנו מאמינים", "שהידע שלכם", "יכול להציל ילד/ה."],
    accent: "יכול להציל ילד/ה.",
    body: ["התנדבו ללוות הורים מתלבטים - באמפתיה, בכבוד ובלי שיפוטיות.", "בואו להיות חלק מקהילה שמושתתת על מדע מבוסס ראיות, קהילה תומכת ומרכז מידע מתפתח."],
    cta: "להצטרף כמתנדבים",
    sub: "אמנת המתנדב",
    ctaHref: "volunteer-apply.dc.html",
    subHref: "#charter"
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
    variant: "primary",
    onClick: () => {
      if (h.ctaHref[0] === "#") {
        const el = document.querySelector(h.ctaHref);
        if (el) el.scrollIntoView({
          behavior: "smooth"
        });
      } else {
        window.location.href = h.ctaHref;
      }
    }
  }, h.cta), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    onClick: () => {
      if (h.subHref[0] === "#") {
        const el = document.querySelector(h.subHref);
        if (el) el.scrollIntoView({
          behavior: "smooth"
        });
      } else {
        window.location.href = h.subHref;
      }
    }
  }, h.sub), mode === "pro" && /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => {
      window.location.href = "volunteer-hub.dc.html";
    }
  }, "\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05DE\u05EA\u05E0\u05D3\u05D1\u05D9\u05DD \u05E8\u05E9\u05D5\u05DE\u05D9\u05DD")), /*#__PURE__*/React.createElement("div", {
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

// Premise band - the first, prominent statement of what Zrikademia is, so the
// site's dual value prop (evidence-based info + human guidance) is clear up front.
function Premise() {
  return /*#__PURE__*/React.createElement("section", {
    "aria-label": "\u05DE\u05D4 \u05D6\u05D5 \u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4",
    style: {
      background: "var(--color-ink)",
      padding: "clamp(40px, 6vw, 66px) 28px",
      borderBottom: "1px solid rgba(255,255,255,0.08)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1000,
      margin: "0 auto",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontSize: 13.5,
      fontWeight: 700,
      letterSpacing: "0.6px",
      color: "var(--color-primary)",
      background: "rgba(43,196,186,0.14)",
      border: "1px solid rgba(43,196,186,0.28)",
      padding: "6px 15px",
      borderRadius: 9999,
      marginBottom: 22
    }
  }, "\u05D6\u05E8\u05D9\u05E7... \u05DE\u05D4?"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      color: "#fff",
      fontSize: "clamp(28px, 4.4vw, 52px)",
      lineHeight: 1.14,
      letterSpacing: "-1px",
      margin: 0
    }
  }, "\u05DE\u05E2\u05E8\u05DB\u05EA \u05DE\u05D9\u05D3\u05E2 \u05DE\u05E4\u05D5\u05E8\u05D8\u05EA \u05D5", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-primary)"
    }
  }, "\u05DE\u05D1\u05D5\u05E1\u05E1\u05EA \u05E8\u05D0\u05D9\u05D5\u05EA"), " - \u05D5\u05DC\u05E6\u05D9\u05D3\u05D4, ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-primary)"
    }
  }, "\u05DC\u05D9\u05D5\u05D5\u05D9 \u05D0\u05D9\u05E9\u05D9"), "."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "clamp(17px, 2.2vw, 22px)",
      lineHeight: 1.6,
      color: "var(--color-canvas-soft)",
      margin: "20px auto 0",
      maxWidth: 730
    }
  }, "\u05E2\u05DC \u05D9\u05D3\u05D9 \u05D0\u05E0\u05E9\u05D9 \u05DE\u05E7\u05E6\u05D5\u05E2 - \u05E8\u05D5\u05E4\u05D0\u05D9\u05DD, \u05D0\u05E4\u05D9\u05D3\u05DE\u05D9\u05D5\u05DC\u05D5\u05D2\u05D9\u05DD, \u05D0\u05D9\u05DE\u05D5\u05E0\u05D5\u05DC\u05D5\u05D2\u05D9\u05DD \u05D5\u05E1\u05D8\u05D5\u05D3\u05E0\u05D8\u05D9\u05DD \u05DC\u05E8\u05E4\u05D5\u05D0\u05D4 - \u05E9\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC\u05E2\u05E0\u05D5\u05EA \u05DC\u05DB\u05DD \u05E2\u05DC \u05DB\u05DC \u05E9\u05D0\u05DC\u05D4, \u05D1\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E2\u05D9\u05E0\u05D9\u05D9\u05DD.")));
}
window.NavBar = NavBar;
window.Premise = Premise;
window.Hero = Hero;
window.ModeToggle = ModeToggle;
window.Wordmark = Wordmark;

/* ---- MentorMatcher.jsx ---- */
// Zrikademia - the signature interactive widget: a mentor matcher (parent mode) /
// volunteer application teaser (pro mode). The brand's hero interactive surface.
const DSM = () => window.WiseDesignSystem_03c07a;
const MENTORS = [{
  name: "ד״ר נועה לביא",
  role: "רופאת ילדים · 12 שנות ניסיון",
  langs: ["עברית", "אנגלית"],
  topics: ["safety", "schedule", "side"],
  line: "אמא בעצמי. אני מבינה את ההתלבטות - בואו נדבר עליה ברוגע."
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
  const [agreed, setAgreed] = React.useState(false);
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
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("label", {
    onClick: () => setAgreed(a => !a),
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 10,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "0 0 auto",
      width: 22,
      height: 22,
      borderRadius: 6,
      marginTop: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 150ms ease",
      border: agreed ? "1px solid var(--color-primary)" : "1.5px solid rgba(21,35,92,0.28)",
      background: agreed ? "var(--color-primary)" : "var(--color-canvas)"
    }
  }, agreed && /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--color-on-primary)",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.5,
      color: "var(--color-ink)"
    }
  }, "\u05D0\u05E0\u05D9 \u05DE\u05D0\u05E9\u05E8/\u05EA \u05D0\u05EA ", /*#__PURE__*/React.createElement("a", {
    href: "terms.dc.html",
    onClick: e => e.stopPropagation(),
    style: {
      fontWeight: 700,
      color: "var(--color-ink-deep)"
    }
  }, "\u05EA\u05E0\u05D0\u05D9 \u05D4\u05E9\u05D9\u05DE\u05D5\u05E9"), ", \u05D5\u05DE\u05D1\u05D9\u05DF/\u05D4 \u05E9\u05D0\u05D9\u05DF \u05D1\u05DB\u05DA \u05D9\u05D9\u05E2\u05D5\u05E5 \u05E8\u05E4\u05D5\u05D0\u05D9 \u05D0\u05D9\u05E9\u05D9.")), agreed ? /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    block: true,
    onClick: () => {
      window.location.href = "find-mentor.dc.html";
    }
  }, "\u05DC\u05E9\u05DC\u05D9\u05D7\u05EA \u05D1\u05E7\u05E9\u05EA \u05DC\u05D9\u05D5\u05D5\u05D9") : /*#__PURE__*/React.createElement("button", {
    disabled: true,
    style: {
      width: "100%",
      border: "none",
      borderRadius: 24,
      padding: "13px 22px",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      fontWeight: 700,
      cursor: "not-allowed",
      background: "var(--color-canvas-soft)",
      color: "var(--color-mute)"
    }
  }, "\u05DC\u05E9\u05DC\u05D9\u05D7\u05EA \u05D1\u05E7\u05E9\u05EA \u05DC\u05D9\u05D5\u05D5\u05D9")), match && /*#__PURE__*/React.createElement("button", {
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, [["רופאים, סטודנטים לרפואה, אפידמיולוגים ומומחי בריאות הציבור", "מי מתאים"], ["הכשרה קצרה ואמנת מתנדב - עלינו", "מה צריך"], ["", "הצלת חיים במינימום מאמץ."]].map(([t, tag]) => /*#__PURE__*/React.createElement("div", {
    key: tag,
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      marginTop: 2,
      width: 22,
      height: 22,
      borderRadius: 9999,
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 13,
      fontWeight: 800
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15.5,
      lineHeight: 1.5,
      color: "var(--color-body)"
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--color-ink)"
    }
  }, tag, t ? ":" : ""), t ? " " + t : "")))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    block: true,
    onClick: () => {
      window.location.href = "volunteer-apply.dc.html";
    }
  }, "\u05DC\u05DE\u05D9\u05DC\u05D5\u05D9 \u05D1\u05E7\u05E9\u05EA \u05D4\u05EA\u05E0\u05D3\u05D1\u05D5\u05EA"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 12.5,
      color: "var(--color-mute)",
      textAlign: "center"
    }
  }, "\u05D8\u05D5\u05E4\u05E1 \u05D0\u05D7\u05D3 \u05E7\u05E6\u05E8, \u05D5\u05D0\u05E0\u05D7\u05E0\u05D5 \u05D7\u05D5\u05D6\u05E8\u05D9\u05DD \u05D0\u05DC\u05D9\u05DB\u05DD. \u05D0\u05E4\u05E1 \u05DE\u05D7\u05D5\u05D9\u05D1\u05D5\u05EA \u05D1\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4."));
}
function CentralWidget({
  mode
}) {
  const isParent = mode === "parent";
  return /*#__PURE__*/React.createElement("section", {
    id: "mentor",
    style: {
      background: "var(--color-canvas)",
      padding: "64px 28px",
      scrollMarginTop: "80px"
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
  }, isParent ? `בעולם שבו המילה "חיסון" הפכה בפיד הפייסבוק של הורים ל-"חיסול", ומידע רפואי מבוסס ראיות מתערבב עם קונספירציות ואי-אמון שהשאירה אחריה מגיפת הקורונה - יש קרעים שצריך לאחות, בזהירות ובכבוד.

זריקדמיה מושתתת על שני עמודי תווך: ליווי הורים אישי מרגע קבלת פנקס החיסונים, על ידי רופאים, סטודנטים לרפואה ומומחי בריאות הציבור ואפידמיולוגיה - ולצידו מרכז מידע אינטראקטיבי שלוחם בפייק ניוז ומנגיש את החיסון המודרני אליכם ההורים.

מגנים על הילדים של כולנו מתוך הבנה אמיתית של הידע המדעי הזמין לנו ושיח ישיר ומכבד. בלי נפנופי ידיים או קיצורי דרך - ועם אפס שיפוטיות. אין שאלה לא נכונה.

ספרו לנו מה מפריע לכם, ונחבר אתכם לסטודנט לרפואה, רופא, אפידימיולוג או מומחה לבריאות הציבור (כולם מתנדבים), שמדבר את השפה שלכם ומבין את החששות.
בלי טפסים אינסופיים, בלי התחייבות.` : "ספרו לנו מי אתם וכמה זמן יש לכם.\nההתאמה, ההכשרה הקצרה ואמנת המתנדב - עלינו.\nהליווי - עליכם."), !isParent && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-start",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "min(430px, 82vw)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.zrikiHero || "assets/zriki-hero.svg",
    alt: "\u05D6\u05E8\u05D9\u05E7\u05D9 \u05D2\u05D9\u05D1\u05D5\u05E8 \u05D4\u05E2\u05DC \u05DE\u05D2\u05DF \u05E2\u05DC \u05EA\u05D9\u05E0\u05D5\u05E7",
    className: "hero-float",
    style: {
      width: "100%",
      height: "auto",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      position: "absolute",
      left: -14,
      bottom: 2,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "46",
    height: "44",
    viewBox: "0 0 46 44",
    fill: "none",
    style: {
      marginInlineStart: 30
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M42 5 C 26 10, 13 18, 9 37",
    stroke: "var(--color-ink-deep)",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 37 L 5 26 M9 37 L 20 34",
    stroke: "var(--color-ink-deep)",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none"
  })), /*#__PURE__*/React.createElement("span", {
    dir: "rtl",
    style: {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: 17,
      lineHeight: 1.15,
      padding: "9px 16px",
      borderRadius: "14px 2px 14px 14px",
      transform: "rotate(-3deg)",
      boxShadow: "0 6px 18px rgba(21,35,92,0.22)",
      whiteSpace: "nowrap"
    }
  }, "\u05D0\u05EA/\u05D4 \u05D1\u05E7\u05E8\u05D5\u05D1!", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 11,
      fontWeight: 600,
      opacity: 0.85
    }
  }, "(\u05D0\u05D9\u05DC\u05D5\u05E1\u05D8\u05E8\u05E6\u05D9\u05D4)")))))), /*#__PURE__*/React.createElement("div", {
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
  }, (isParent ? ["מלווה מתנדב, לא נציגי ממשלה או פארמה", "שיחה בקצב שלכם", "רק הפרטים הדרושים לחיבור - שמורים, מאובטחים ונמחקים לפי מדיניות הפרטיות"] : ["קהילת מתנדבים תומכת", "תשובות מוכנות ומבוססות־מחקר במרכז מידע צומח", "הזמן שלכם יקר, אתם קובעים את מידת המעורבות שלכם"]).map(t => /*#__PURE__*/React.createElement("li", {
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
    src: window.__resources && window.__resources.findMentor || "assets/find-mentor.svg",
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

/* ---- SectionsBottom.jsx ---- */
// Zrikademia - bottom sections: HowItWorks, GermStrip, Stories, VolunteerCharter, FAQ, Footer.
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
    if (t.startsWith("**") && t.endsWith("**")) {
      return /*#__PURE__*/React.createElement("p", {
        key: i,
        style: {
          margin: "10px 0 0",
          fontWeight: 800,
          color: "var(--color-ink)"
        }
      }, t.replace(/^\*\*|\*\*$/g, ""));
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
    d: "אתם כאן כדי לתת מקום לחשש אך לאשש את האמת - חיסוני השגרה הם, באופן שקל מאוד להוכיח, בטוחים ויעילים, וטובת הילד צריכה להיות מעל כל תיאוריית קונספירציה.\nכל תשובה מלווה במקור, זה הזמן שלנו להנגיש את הראיות הכמעט בלתי נדלות של המחקר הרפואי להורים שצריכים אותן יותר מתמיד.\n**בשום שלב אין לתת המלצה רפואית קונקרטית הנוגעת לילד הספציפי של ההורה שעומד מולך. אנחנו מנגישים מידע מדעי ולא מחליפים את רופא הילדים.**",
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
    d: "בוחרים נושא ושפה. זהו - בלי רישום ארוך ובלי טפסים.\nמרכז המידע האינטראקטיבי שלנו, גם הוא פתוח וזמין לכולם - ובחינם.",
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
    d: "שואלים הכל. מקבלים מדע בגובה העיניים, באמפתיה ובלי שיפוט.\nקהילה תומכת של הורים שוחרי מדע ואנשי מקצוע גם בפייסבוק, בטיקטוק ובאינטסגרם (בקרוב!)",
    char: "phonebadge",
    c: "var(--z-peach)"
  }];
  const steps = mode === "pro" ? proSteps : parentSteps;
  const {
    Card
  } = DSB();
  return /*#__PURE__*/React.createElement("section", {
    id: "how",
    style: {
      background: "var(--color-canvas-soft)",
      padding: "72px 28px",
      scrollMarginTop: "70px"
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
    id: "stories",
    style: {
      background: "var(--color-canvas)",
      padding: "72px 28px",
      scrollMarginTop: "70px"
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
  }, it.a)))))));
}
function VolunteerCharter() {
  const {
    Button
  } = DSB();
  const values = [["צניעות", "אנחנו לא יודעי-כול. אנחנו מלווים.\nמבטיחים תמיד לחזור עם תשובה עם מקור ברור, אמין ומדעי."], ["כבוד הדדי", "ההורה הוא שותף, וברור לנו שרוצה בטובת ילדיו, בדיוק כמונו."], ["אמפתיה", "הפחד אמיתי - מתחילים ממנו ומפרקים אותו, חשש אחר חשש."], ["אפס שיפוטיות", "אין שאלה טיפשית, באמת.\nנסו אותנו."]];
  return /*#__PURE__*/React.createElement("section", {
    id: "charter",
    style: {
      background: "var(--color-canvas)",
      padding: "0 28px 72px",
      scrollMarginTop: "70px"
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
  }, "\u05D1\u05D5\u05D0\u05D5 \u05DC\u05D4\u05EA\u05E0\u05D3\u05D1 \u05D0\u05D9\u05EA\u05E0\u05D5!"), /*#__PURE__*/React.createElement("h2", {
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
      margin: "0 0 14px",
      maxWidth: 380
    }
  }, "\u05DB\u05DC \u05DE\u05EA\u05E0\u05D3\u05D1 \u05D7\u05D5\u05EA\u05DD \u05E2\u05DC\u05D9\u05D4. \u05D4\u05D9\u05D0 \u05DC\u05D0 \u05E0\u05D9\u05E1\u05D5\u05D7 \u05DE\u05E9\u05E4\u05D8\u05D9 - \u05D4\u05D9\u05D0 \u05D4\u05D3\u05E8\u05DA \u05E9\u05D1\u05D4 \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05DC\u05E9\u05D9\u05D7\u05D4 \u05E2\u05DD \u05DE\u05E9\u05E4\u05D7\u05D4 \u05DE\u05EA\u05DC\u05D1\u05D8\u05EA."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.55,
      color: "var(--color-canvas-soft)",
      opacity: 0.6,
      margin: "0 0 24px",
      maxWidth: 380
    }
  }, "* \u05D6\u05D4\u05D5 \u05E0\u05D5\u05E1\u05D7 \u05DE\u05E7\u05D5\u05E6\u05E8 \u05E9\u05DC \u05D0\u05E8\u05D1\u05E2\u05EA \u05E2\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05DC\u05D9\u05D1\u05D4. ", /*#__PURE__*/React.createElement("a", {
    href: "charter.dc.html",
    style: {
      color: "var(--color-primary)",
      fontWeight: 700
    }
  }, "\u05DC\u05E0\u05D5\u05E1\u05D7 \u05D4\u05DE\u05DC\u05D0 \u05D5\u05D4\u05E8\u05E9\u05DE\u05D9 \u05E9\u05DC \u05D0\u05DE\u05E0\u05EA \u05D4\u05DE\u05EA\u05E0\u05D3\u05D1"), "."), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => {
      const el = document.getElementById("mentor");
      if (el) el.scrollIntoView({
        behavior: "smooth"
      });
    }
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
  const qs = [["אתם נגד הורים שמתלבטים?", "ממש לא. נקודת המוצא היחידה שלנו - גם מתנגדי חיסונים נוקשים רוצים בטובת הילדים שלהם, אנחנו פשוט חושבים שהם טועים. לא כולנו למדנו רפואה ואימונולוגיה באקדמיה ובעולם בו הורים מוצפים במידע סותר אין לנו ספק שהחיסון הוא לא פעולה אוטומטית עבור חלקם.\nההתלבטות שלכם נקודת הפתיחה שלנו - תרשו לנו לנסות לשכנע אתכם שחיסונים הם ההחלטה האקטיבית הרפואית הכי נכונה שאתם יכולים לעשות עבור הקטנטנים שלכם. כל המידע שלנו מגיע ממקורות אמינים, ממחקרים המקיפים מיליוני ילדים מחוסנים ברחבי העולם.\nלא נברח מסטטיסטיקות על תופעות לוואי ולא ניתן תחושה שיש שאלה שאין לה מקום."], ["מי מממן אתכם?", "אף גורם חיצוני. אין מימון ממשלתי ואין כסף מחברות תרופות. מתנדבים, ותו לא."], ["אתם עוסקים במדיניות בריאות? סגרים? תו ירוק?", "אנחנו יודעים שמגיפת הקורונה גררה בעקבותיה גל אי-אמון במערכת בגלל מדיניות בריאות ממשלתית. אנחנו מסרבים לעסוק בזה.\nלא כי אין מחקר מעניין או שיח לקיים בנושא, פשוט כי אנחנו כאן למנוע תחלואה ומוות מיותר של ילדים ולא להתפלפל על תו ירוק או מדיניות סגרים.\nנתמקד במה שאנחנו כולנו, אנחנו מקווים, נוכל להסכים עליו אם נסתכל ברצינות על המידע הזמין לנו."], ["ומה אם בסוף אחליט שלא לחסן?", "ההחלטה תמיד שלכם.\nאנחנו כאן כדי לבנות איתכם ביחד את הגשר שיעזור לחבר מחדש את העובדות והאמת המדעית הפשוטה, אליכם ההורים. מוכנים להושיט יד תמיד בידיעה שכנראה שלא תמיד נצליח. חשוב גם לציין שאנחנו לא מכירים את הילד/ה הספציפי/ת שלכם (למרות שאנחנו בטוחים שהם הכי חמודים בעולם), ואנחנו מסרבים לעסוק בהמלצות אישיות. השיחות איתנו, כמו גם מרכז המידע, אינם מהווים תחליף להתייעצות עם רופא הילדים שלכם. נסכים לדבר רק על החיסונים עצמם, המחלות נגדן הם מחסנים, המחקר סביב החיסונים וקונצנזוס המדעי. לא בורחים גם מצדדים שליליים אם קיימים."], ["המידע שלי נשאר פרטי?", "השיחות פרטיות. לא מוכרים ולא משתפים את הפרטים שלכם. נקודה.\nייתכן ושאלות ותכנים שיעלו בשיחה ישמשו אותנו בשיח פנימי לעיבוי מרכז המידע שלנו ובשיפור מתן מענה להורים שיבואו אחריכם, לעולם ללא הפרטים האישיים שלכם."]];
  const [open, setOpen] = React.useState(-1);
  return /*#__PURE__*/React.createElement("section", {
    id: "faq",
    style: {
      background: "var(--color-canvas-soft)",
      padding: "72px 28px",
      scrollMarginTop: "70px"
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
    }, isOpen ? "-" : "+")), /*#__PURE__*/React.createElement("div", {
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
      border: "2px solid var(--color-primary)",
      background: "var(--color-canvas) url('zriki-trim.png') no-repeat 50% 13%",
      backgroundSize: "150%",
      boxShadow: "0 4px 14px rgba(0,0,0,0.25)"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(window.Wordmark, {
    green: true
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: 14.5,
      opacity: 0.75
    }
  }, "\u05DE\u05D3\u05E2 \u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD, \u05D1\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E2\u05D9\u05E0\u05D9\u05D9\u05DD - \u05D1\u05E9\u05D1\u05D9\u05DC \u05D4\u05D9\u05DC\u05D3\u05D9\u05DD \u05E9\u05DC \u05DB\u05D5\u05DC\u05E0\u05D5."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22,
      flexWrap: "wrap",
      fontSize: 14,
      fontWeight: 600
    }
  }, [["איך זה עובד", "#how"], ["מתנדבים", "volunteers.dc.html"], ["תנאי שימוש", "terms.dc.html"], ["צרו קשר", "contact.dc.html"]].map(([l, href]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: href,
    style: {
      textDecoration: "none",
      color: "var(--color-canvas-soft)",
      opacity: 0.8
    }
  }, l))), /*#__PURE__*/React.createElement(window.SocialRow, null))), /*#__PURE__*/React.createElement("div", {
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
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 \u05D6\u05E8\u05D9\u05E7\u05D3\u05DE\u05D9\u05D4 \xB7"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      border: "1px dashed rgba(255,255,255,0.4)",
      borderRadius: 9999,
      padding: "4px 12px",
      transform: "rotate(-1deg)",
      whiteSpace: "nowrap",
      flexShrink: 0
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
function SocialRow() {
  const socials = [["פייסבוק", /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.3C16.7.3 15.7.2 14.6.2 12.3.2 10.8 1.6 10.8 4.2V6H8v3h2.8v9h3.2z"
  }))], ["אינסטגרם", /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "20",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1.2",
    fill: "currentColor",
    stroke: "none"
  }))], ["טיקטוק", /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M16.5 3c.3 2 1.6 3.6 3.5 3.9v2.6c-1.3 0-2.5-.4-3.5-1.1v5.9c0 3-2.4 5.4-5.4 5.4S5.7 17.3 5.7 14.3c0-2.7 2-5 4.6-5.3v2.7a2.7 2.7 0 1 0 1.9 2.6V3z"
  }))]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap"
    }
  }, socials.map(([label, icon]) => /*#__PURE__*/React.createElement("span", {
    key: label,
    title: "\u05D1\u05E7\u05E8\u05D5\u05D1",
    style: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      border: "1px solid rgba(255,255,255,0.18)",
      borderRadius: 12,
      padding: "8px 13px 8px 32px",
      color: "rgba(234,241,246,0.45)",
      background: "rgba(255,255,255,0.03)",
      overflow: "hidden"
    }
  }, icon, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 700
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 5,
      left: -20,
      transform: "rotate(-35deg)",
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      fontSize: 8.5,
      fontWeight: 800,
      letterSpacing: 0.5,
      padding: "2px 22px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.2)"
    }
  }, "\u05D1\u05E7\u05E8\u05D5\u05D1"))));
}
window.SocialRow = SocialRow;
window.GoalBanner = GoalBanner;
window.HowItWorks = HowItWorks;
window.Stories = Stories;
window.VolunteerCharter = VolunteerCharter;
window.FAQ = FAQ;
window.ZFooter = Footer;

/* ---- landing_inline.jsx ---- */
function App() {
  const [mode, setMode] = React.useState("parent");
  React.useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, {
      threshold: 0.12
    });
    const t = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
    }, 30);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [mode]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(window.NavBar, {
    mode: mode,
    setMode: setMode
  }), /*#__PURE__*/React.createElement(window.Premise, null), /*#__PURE__*/React.createElement(window.Hero, {
    mode: mode
  }), /*#__PURE__*/React.createElement(window.CentralWidget, {
    mode: mode
  }), /*#__PURE__*/React.createElement(window.GoalBanner, null), /*#__PURE__*/React.createElement(window.HowItWorks, {
    mode: mode
  }), /*#__PURE__*/React.createElement(window.Stories, null), /*#__PURE__*/React.createElement(window.VolunteerCharter, null), /*#__PURE__*/React.createElement(window.FAQ, null), /*#__PURE__*/React.createElement(window.ZFooter, null));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));

// React renders async and images/fonts load late, so a landing.html#how
// deep-link from another page would otherwise land off-target. Poll for the
// element and keep re-aligning for a short window as the layout settles.
(function () {
  if (!location.hash) return;
  var id = location.hash,
    found = 0,
    tries = 0;
  var iv = setInterval(function () {
    var el = document.querySelector(id);
    if (el) {
      var y = el.getBoundingClientRect().top + window.pageYOffset - 64;
      window.scrollTo(0, y);
      found++;
    }
    // stop once we've re-aligned several times after first find, or give up
    if (found > 12 || ++tries > 50) clearInterval(iv);
  }, 90);
})();

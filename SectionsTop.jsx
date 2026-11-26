// Zrikademia - top sections: NavBar (with parent/volunteer toggle), Hero, CentralWidget.
const DS = () => window.WiseDesignSystem_03c07a;

// Segmented parent / volunteer toggle
function ModeToggle({ mode, setMode, light }) {
  const opts = [["parent", "אני הורה"], ["pro", "אני איש מקצוע/סטודנט"]];
  return (
    <div className="znav-toggle" style={{
      display: "inline-flex", padding: 4, borderRadius: 9999, gap: 4,
      background: light ? "rgba(255,255,255,0.12)" : "var(--color-canvas-soft)",
      border: light ? "1px solid rgba(255,255,255,0.18)" : "1px solid transparent",
    }}>
      {opts.map(([k, label]) => {
        const active = mode === k;
        return (
          <button key={k} onClick={() => setMode(k)} style={{
            border: "none", cursor: "pointer", borderRadius: 9999,
            padding: "8px 18px", fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700,
            background: active ? "var(--color-primary)" : "transparent",
            color: active ? "var(--color-on-primary)" : (light ? "#fff" : "var(--color-ink)"),
            transition: "background 150ms ease",
          }}>{label}</button>
        );
      })}
    </div>
  );
}

function Wordmark({ green }) {
  // On the navy nav use the white+teal logo; on light surfaces the navy+teal original.
  return (
    <img src={(window.__resources && window.__resources[green ? "logoNavy" : "logoLight"]) || (green ? "assets/logo-zriki-navy.svg" : "assets/logo-zriki-transparent.svg")} alt="זריקדמיה"
      style={{ height: 36, width: "auto", display: "block" }} />
  );
}

function NavBar({ mode, setMode }) {
  const { Button } = DS();
  const links = [["איך זה עובד", "#how"], ["סיפורים", "#stories"], ["מתנדבים", "volunteers.dc.html"]];
  return (
    <nav className="znav" style={{
      position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center",
      justifyContent: "space-between", gap: 16, flexWrap: "wrap",
      background: "var(--color-ink)", padding: "14px 28px",
      borderBottom: "1px solid rgba(255,255,255,0.10)",
    }}>
      <div className="znav-brand" style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <Wordmark green />
        <div style={{ display: "flex", gap: 22 }} className="nav-links">
          {links.map(([l, href]) => (
            <a key={l} href={href} style={{ textDecoration: "none", color: "var(--color-canvas-soft)", fontSize: 14, fontWeight: 600, opacity: 0.85 }}>{l}</a>
          ))}
        </div>
      </div>
      <div className="znav-actions" style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "flex-end" }}>
        <ModeToggle mode={mode} setMode={setMode} light />
        {mode === "parent" ? (
          <React.Fragment>
            <Button variant="secondary" onClick={() => { window.location.href = "info-center.dc.html"; }}>מרכז המידע</Button>
            <Button variant="primary" onClick={() => { window.location.href = "find-mentor.dc.html"; }}>מצאו מלווה</Button>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Button variant="primary" onClick={() => { window.location.href = "volunteer-apply.dc.html"; }}>בואו להתנדב איתנו</Button>
            <Button variant="secondary" onClick={() => { window.location.href = "volunteer-hub.dc.html"; }}>כניסת מתנדבים</Button>
          </React.Fragment>
        )}
      </div>
    </nav>
  );
}

const HERO = {
  parent: {
    eyebrow: "מוצפים ממידע סותר?",
    lines: ["מפסיקים לפחד", "מחיסונים.", "ביחד."],
    accent: "ביחד.",
    body: ["מידע מדעי המאומת על ידי המחקרים המקיפים בתחום. ליווי אנושי ואמפתי.", "בלי שיפוטיות. בלי בולשיט."],
    cta: "מצאו מלווה", sub: "איך זה עובד", ctaHref: "find-mentor.dc.html", subHref: "#how",
  },
  pro: {
    eyebrow: "לרופאים, סטודנטים, אפידמיולוגים ואימונולוגים",
    lines: ["אנחנו מאמינים", "שהידע שלכם", "יכול להציל ילד/ה."],
    accent: "יכול להציל ילד/ה.",
    body: ["התנדבו ללוות הורים מתלבטים - באמפתיה, בכבוד ובלי שיפוטיות.", "בואו להיות חלק מקהילה שמושתתת על מדע מבוסס ראיות, קהילה תומכת ומרכז מידע מתפתח."],
    cta: "להצטרף כמתנדבים", sub: "אמנת המתנדב", ctaHref: "volunteer-apply.dc.html", subHref: "#charter",
  },
};

const HERO_QUESTIONS = [
  "למה בחיסון יש אלומיניום?",
  "יש קשר בין חיסונים לאוטיזם?",
  "נכון שהחיסון לא נבדק במחקר רציני?",
  "למה לפחד ממחלות שחליתי בהן בעצמי?",
  "למה פתאום יש כל כך הרבה חולי חצבת?",
  "אפשר פשוט לחזק את החיסון הטבעי?",
  "לא נותנים יותר מדי חיסונים בבת אחת?",
  "מה הסכנה בלדחות בכמה שנים?",
  "באמת בדקו את זה לאורך זמן?",
];

// One floating question bubble: a reliable CSS keyframe drives the fade in/out loop;
// the question text advances on each animation iteration (while it's invisible).
function QBubble({ slot, pool, delay, idx, tail }) {
  const [qi, setQi] = React.useState(() => Math.floor(Math.random() * pool.length));
  const tailUp = tail === "top";
  return (
    <div className={"qb qb-" + idx} onAnimationIteration={() => setQi((q) => (q + 1) % pool.length)}
      style={{ position: "absolute", ...slot, maxWidth: 210, pointerEvents: "none",
      background: "var(--color-canvas)", color: "var(--color-ink)",
      border: "1px solid rgba(15,35,92,0.08)", borderRadius: 16,
      padding: "10px 15px", fontSize: 14.5, fontWeight: 600, lineHeight: 1.35,
      boxShadow: "0 10px 28px rgba(15,35,92,0.16)",
      animationDelay: `${delay}ms`, zIndex: 3 }}>
      {pool[qi]}
      <span style={{ position: "absolute", insetInlineStart: 22, width: 12, height: 12,
        background: "var(--color-canvas)", transform: "rotate(45deg)",
        ...(tailUp
          ? { top: -5, borderInlineStart: "1px solid rgba(15,35,92,0.08)", borderBlockStart: "1px solid rgba(15,35,92,0.08)" }
          : { bottom: -5, borderInlineEnd: "1px solid rgba(15,35,92,0.08)", borderBlockEnd: "1px solid rgba(15,35,92,0.08)" }) }} />
    </div>
  );
}

function QuestionBubbles() {
  // top two point down (they sit above Zriki); bottom two point up (they sit below him)
  const slots = [
    { top: "0%", insetInlineEnd: "2%", tail: "bottom" },
    { top: "20%", insetInlineStart: "-8%", tail: "bottom" },
    { bottom: "20%", insetInlineStart: "-4%", tail: "top" },
    { bottom: "4%", insetInlineEnd: "6%", tail: "top" },
  ];
  const delays = [0, 3000, 6000, 9000];
  // each slot gets its own disjoint pool so two bubbles never show the same question
  const pools = [[], [], [], []];
  HERO_QUESTIONS.forEach((q, i) => pools[i % 4].push(q));
  return (
    <div className="q-bubbles" aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {slots.map(({ tail, ...s }, i) => <QBubble key={i} idx={i} slot={s} tail={tail} delay={delays[i]} pool={pools[i]} />)}
    </div>
  );
}

function BgManifesto() {
  const phrases = [
    "NO LIES · NO CONSPIRACIES · NO FAKE NEWS · ",
    "RECONNECTING TRUST · REAL SCIENCE · NO JUDGMENT · ",
    "EVIDENCE OVER FEAR · EYE TO EYE · PROTECT OUR KIDS · ",
    "NO LIES · NO CONSPIRACIES · NO FAKE NEWS · ",
    "RECONNECTING TRUST · REAL SCIENCE · NO JUDGMENT · ",
    "EVIDENCE OVER FEAR · EYE TO EYE · PROTECT OUR KIDS · ",
    "NO LIES · NO CONSPIRACIES · NO FAKE NEWS · ",
    "RECONNECTING TRUST · REAL SCIENCE · NO JUDGMENT · ",
    "EVIDENCE OVER FEAR · EYE TO EYE · PROTECT OUR KIDS · ",
  ];
  return (
    <div className="hero-bg" aria-hidden="true">
      {phrases.map((p, i) => (
        <div key={i} className={"row " + (i % 2 ? "b" : "a")}>{p.repeat(6)}</div>
      ))}
    </div>
  );
}

function Hero({ mode }) {
  const { Button } = DS();
  const h = HERO[mode];
  return (
    <section style={{ background: "var(--color-canvas-soft)", padding: "48px 28px",
      position: "relative", overflow: "hidden", display: "flex", alignItems: "center",
      justifyContent: "center", minHeight: "clamp(560px, 80vh, 820px)" }}>
      <BgManifesto />
      <div style={{ maxWidth: 1200, width: "100%", display: "flex", gap: 40,
        alignItems: "center", flexWrap: "wrap", justifyContent: "center",
        position: "relative", zIndex: 1 }}>

        {/* copy (leads on the right in RTL) */}
        <div className="reveal in" style={{ flex: "1 1 380px", minWidth: 280 }}>
          <span style={{ display: "inline-block", fontSize: 15, fontWeight: 700, color: "var(--color-ink-deep)",
            background: "var(--color-primary-pale)", padding: "7px 15px", borderRadius: 9999, marginBottom: 20 }}>
            {h.eyebrow}
          </span>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(46px, 7vw, 80px)", lineHeight: 1.05, letterSpacing: "-1.5px", margin: "0 0 24px" }}>
            {h.lines.map((ln, i) => (
              <span key={i} style={{ display: "block",
                color: ln === h.accent ? "var(--color-ink-deep)" : "var(--color-ink)" }}>{ln}</span>
            ))}
          </h1>
          <p style={{ fontSize: 22, lineHeight: 1.6, color: "var(--color-body)", margin: "0 0 28px", maxWidth: 500 }}>
            {Array.isArray(h.body)
              ? h.body.map((ln, i) => <React.Fragment key={i}>{i > 0 && <br />}{ln}</React.Fragment>)
              : h.body}
          </p>
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <Button variant="primary" onClick={() => { if (h.ctaHref[0] === "#") { const el = document.querySelector(h.ctaHref); if (el) el.scrollIntoView({ behavior: "smooth" }); } else { window.location.href = h.ctaHref; } }}>{h.cta}</Button>
            <Button variant="tertiary" onClick={() => { if (h.subHref[0] === "#") { const el = document.querySelector(h.subHref); if (el) el.scrollIntoView({ behavior: "smooth" }); } else { window.location.href = h.subHref; } }}>{h.sub}</Button>
            {mode === "pro" && <Button variant="secondary" onClick={() => { window.location.href = "volunteer-hub.dc.html"; }}>כניסה למתנדבים רשומים</Button>}
          </div>
          <div style={{ marginTop: 30, display: "inline-flex", alignItems: "center", gap: 10,
            border: "1.5px dashed var(--color-mute)", color: "var(--color-body)", borderRadius: 12,
            padding: "8px 14px", fontSize: 12.5, fontWeight: 600, transform: "rotate(-1.2deg)" }}>
            <span style={{ width: 8, height: 8, borderRadius: 9999, background: "var(--color-primary)" }} />
            ללא מימון ממשלתי או מטעם חברות התרופות
          </div>
        </div>

        {/* mascot (left in RTL) - scales to the full copy height */}
        <div style={{ flex: "1 1 420px", minWidth: 260, display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
          <window.Zriki size={440} className="bob" />
          {mode === "parent" && <QuestionBubbles />}
        </div>
      </div>
    </section>
  );
}

// Premise band - the first, prominent statement of what Zrikademia is, so the
// site's dual value prop (evidence-based info + human guidance) is clear up front.
function Premise() {
  return (
    <section aria-label="מה זו זריקדמיה" style={{ background: "var(--color-ink)",
      padding: "clamp(40px, 6vw, 66px) 28px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
        <span style={{ display: "inline-block", fontSize: 13.5, fontWeight: 700, letterSpacing: "0.6px",
          color: "var(--color-primary)", background: "rgba(43,196,186,0.14)",
          border: "1px solid rgba(43,196,186,0.28)", padding: "6px 15px", borderRadius: 9999, marginBottom: 22 }}>
          זריק... מה?
        </span>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, color: "#fff",
          fontSize: "clamp(28px, 4.4vw, 52px)", lineHeight: 1.14, letterSpacing: "-1px", margin: 0 }}>
          מערכת מידע מפורטת ו<span style={{ color: "var(--color-primary)" }}>מבוססת ראיות</span> - ולצידה, <span style={{ color: "var(--color-primary)" }}>ליווי אישי</span>.
        </h2>
        <p style={{ fontSize: "clamp(17px, 2.2vw, 22px)", lineHeight: 1.6, color: "var(--color-canvas-soft)",
          margin: "20px auto 0", maxWidth: 730 }}>
          על ידי אנשי מקצוע - רופאים, אפידמיולוגים, אימונולוגים וסטודנטים לרפואה - שמחכים לענות לכם על כל שאלה, בגובה העיניים.
        </p>
      </div>
    </section>
  );
}

window.NavBar = NavBar;
window.Premise = Premise;
window.Hero = Hero;
window.ModeToggle = ModeToggle;
window.Wordmark = Wordmark;

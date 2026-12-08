// Zrikademia - bottom sections: HowItWorks, GermStrip, Stories, VolunteerCharter, FAQ, Footer.
const DSB = () => window.WiseDesignSystem_03c07a;

function SectionHead({ eyebrow, title, sub, center }) {
  return (
    <div className="reveal" style={{ maxWidth: 640, margin: center ? "0 auto 40px" : "0 0 40px", textAlign: center ? "center" : "start" }}>
      {eyebrow && <span style={{ display: "inline-block", fontSize: 13, fontWeight: 700, letterSpacing: 1,
        color: "var(--color-ink-deep)", marginBottom: 12 }}>{eyebrow}</span>}
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900,
        fontSize: "clamp(32px,4.5vw,46px)", lineHeight: 1.1, letterSpacing: "-1px", margin: 0 }}>{title}</h2>
      {sub && <p style={{ fontSize: 18, lineHeight: 1.6, color: "var(--color-body)", margin: "14px 0 0" }}>{sub}</p>}
    </div>
  );
}

function StepVisual({ step }) {
  if (step.char === "mentor") return <window.Germ kind="mentor" mood="happy" size={64} color={step.c} />;
  if (step.char === "phonebadge") return <window.Germ kind="phonebadge" size={64} color={step.c} />;
  return <window.Germ kind="virus" mood="angry" size={64} color={step.c} />;
}

// Renders a step description: plain lines as paragraphs, "•"-prefixed lines as real bullets.
function StepDesc({ text }) {
  const lines = text.split("\n");
  return (
    <div style={{ fontSize: 16, lineHeight: 1.6, color: "var(--color-body)" }}>
      {lines.map((ln, i) => {
        const t = ln.trim();
        if (!t) return null;
        if (t.startsWith("•")) {
          return (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", margin: "4px 0" }}>
              <span style={{ color: "var(--color-primary)", fontWeight: 800, lineHeight: 1.6 }}>•</span>
              <span>{t.replace(/^•\s*/, "")}</span>
            </div>
          );
        }
        if (t.startsWith("**") && t.endsWith("**")) {
          return <p key={i} style={{ margin: "10px 0 0", fontWeight: 800, color: "var(--color-ink)" }}>{t.replace(/^\*\*|\*\*$/g, "")}</p>;
        }
        return <p key={i} style={{ margin: "0 0 6px" }}>{t}</p>;
      })}
    </div>
  );
}

function HowItWorks({ mode }) {
  const proSteps = [
    { n: "1", t: "ההורה מציף את החשש", d: "בעולם בו חיסון הפך לשנוי במחלוקת וכל אדם זר ברשת נראה כמו מומחה, הורים רבים נתונים להשפעה בלתי פוסקת של פייק ניוז, שקרים וקונספירציות.", char: "virus", c: "var(--z-cyan)" },
    { n: "2", t: "כאן אתם נכנסים לתמונה", d: "אתם כאן כדי לתת מקום לחשש אך לאשש את האמת - חיסוני השגרה הם, באופן שקל מאוד להוכיח, בטוחים ויעילים, וטובת הילד צריכה להיות מעל כל תיאוריית קונספירציה.\nכל תשובה מלווה במקור, זה הזמן שלנו להנגיש את הראיות הכמעט בלתי נדלות של המחקר הרפואי להורים שצריכים אותן יותר מתמיד.\n**בשום שלב אין לתת המלצה רפואית קונקרטית הנוגעת לילד הספציפי של ההורה שעומד מולך. אנחנו מנגישים מידע מדעי ולא מחליפים את רופא הילדים.**", char: "mentor", c: "var(--color-primary)" },
    { n: "3", t: "מעורבות נוספת", d: "במקביל לליווי, העבודה שלנו לא מסתיימת לעולם.\nאנחנו זקוקים גם ל...\n• עורכים שיבנו תוכן למרכז המידע להורים ויכתבו כתבות תוכן המפרקות לגורמים שקרים נפוצים\n• מעצבים לאלמנטים החזותיים באתר\n• סיירת מתנדבים ברשתות החברתיות למתן פייט למפיצי קונספירציה\nועוד... אנחנו תמיד שמחים לעוד מתנדבים ורעיונות חדשים.", char: "phonebadge", c: "var(--z-peach)" },
  ];
  const parentSteps = [
    { n: "1", t: "ספרו לנו מה מטריד אתכם", d: "בוחרים נושא ושפה ומשאירים בקשה קצרה, בלי פתיחת חשבון.\nמרכז המידע האינטראקטיבי שלנו, גם הוא פתוח וזמין לכולם - ובחינם.", char: "virus", c: "var(--z-cyan)" },
    { n: "2", t: "נחבר אתכם למלווה", d: "אדם אמיתי מהתחום, מתנדב, שמדבר את השפה שלכם ומבין את החשש.\nליווי אישי ומענה על שאלות בנושא חיסונים ובטיחותם.", char: "mentor", c: "var(--color-primary)" },
    { n: "3", t: "שיחה בקצב שלכם", d: "שואלים הכל. מקבלים מדע בגובה העיניים, באמפתיה ובלי שיפוט.\nקהילה תומכת של הורים שוחרי מדע ואנשי מקצוע גם בפייסבוק, בטיקטוק ובאינסטגרם (בקרוב!)", char: "phonebadge", c: "var(--z-peach)" },
  ];
  const steps = mode === "pro" ? proSteps : parentSteps;
  const { Card } = DSB();
  return (
    <section id="how" style={{ background: "var(--color-canvas-soft)", padding: "72px 28px", scrollMarginTop: "70px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHead eyebrow="פשוט ושקוף" title="איך זה עובד" center />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
          {steps.map((s, i) => (
            <div key={s.n} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <Card variant="content" style={{ height: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 40,
                    color: "var(--color-primary)", WebkitTextStroke: "1px var(--color-ink)" }}>{s.n}</span>
                  <StepVisual step={s} />
                </div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{s.t}</div>
                <StepDesc text={s.d} />
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  const { Card, Badge } = DSB();
  const items = [
    { q: "זה מטורף לקבל מידע מאדם שלמד את הנושא לעומק, תודה על המענה המפורט, בזמינות כזו גבוהה. זה מדהים!", a: "א׳, חששה מחיסון כנגד חצבת" },
    { q: "תודה רבה על המענה, הסבלנות והזמינות! הלוואי שיהיו עוד כמוכם שמסבירים ופתוחים לשאלות", a: "ש׳, תהתה לגבי תהליכי פיתוח חיסונים" },
    { q: "תודה רבה!! \nכל הכבוד לך שמסביר בצורה כה מובנת.\nהחלטתי לחסן :) ", a: "א׳, חששה מתופעות לוואי של החיסון לשפעת" },
  ];
  return (
    <section id="stories" style={{ background: "var(--color-canvas)", padding: "72px 28px", scrollMarginTop: "70px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHead eyebrow="מחזירים את האמון ברפואה המודרנית" title="מה הורים מספרים..." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
          {items.map((it, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <Card variant={i === 1 ? "green" : "sage"} style={{ height: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
                <Badge tone="positive">סיפור אמיתי</Badge>
                <p style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 21,
                  lineHeight: 1.45, color: "var(--color-ink)", whiteSpace: "pre-line" }}>״{it.q}״</p>
                <div style={{ marginTop: "auto", fontSize: 14.5, fontWeight: 700, color: "var(--color-body)" }}>{it.a}</div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VolunteerCharter() {
  const { Button } = DSB();
  const values = [
    ["צניעות", "אנחנו לא יודעי-כול. אנחנו מלווים.\nמבטיחים תמיד לחזור עם תשובה עם מקור ברור, אמין ומדעי."],
    ["כבוד הדדי", "ההורה הוא שותף, וברור לנו שרוצה בטובת ילדיו, בדיוק כמונו."],
    ["אמפתיה", "הפחד אמיתי - מתחילים ממנו ומפרקים אותו, חשש אחר חשש."],
    ["אפס שיפוטיות", "אין שאלה טיפשית, באמת.\nנסו אותנו."],
  ];
  return (
    <section id="charter" style={{ background: "var(--color-canvas)", padding: "0 28px 72px", scrollMarginTop: "70px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", background: "var(--color-ink)", color: "var(--color-canvas-soft)",
        borderRadius: 24, padding: "clamp(32px,5vw,56px)" }}>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap", alignItems: "center" }}>
          <div className="reveal" style={{ flex: "1 1 320px" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--color-primary)", letterSpacing: 1 }}>בואו להתנדב איתנו!</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(32px,4.5vw,46px)",
              lineHeight: 1.08, letterSpacing: "-1px", margin: "12px 0 16px", color: "var(--color-primary)" }}>
              אמנת המתנדב
            </h2>
            <p style={{ fontSize: 17.5, lineHeight: 1.6, color: "var(--color-canvas-soft)", opacity: 0.85, margin: "0 0 14px", maxWidth: 380 }}>
              כל מתנדב חותם עליה. היא לא ניסוח משפטי - היא הדרך שבה אנחנו נכנסים לשיחה עם משפחה מתלבטת.
            </p>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--color-canvas-soft)", opacity: 0.6, margin: "0 0 24px", maxWidth: 380 }}>
              * זהו נוסח מקוצר של ארבעת עקרונות הליבה. <a href="charter.dc.html" style={{ color: "var(--color-primary)", fontWeight: 700 }}>לנוסח המלא והרשמי של אמנת המתנדב</a>.
            </p>
            <Button variant="primary" onClick={() => { const el = document.getElementById("mentor"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}>להתנדב איתנו</Button>
          </div>
          <div style={{ flex: "1 1 320px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {values.map(([t, d], i) => (
              <div key={t} className="reveal" style={{ transitionDelay: `${i * 80}ms`,
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(159,232,112,0.25)",
                borderRadius: 16, padding: 18 }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "var(--color-primary)", marginBottom: 6 }}>{t}</div>
                <div style={{ fontSize: 14, lineHeight: 1.5, color: "var(--color-canvas-soft)", opacity: 0.8, whiteSpace: "pre-line" }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const qs = [
    ["אתם נגד הורים שמתלבטים?", "ממש לא. נקודת המוצא היחידה שלנו - גם מתנגדי חיסונים נוקשים רוצים בטובת הילדים שלהם, אנחנו פשוט חושבים שהם טועים. לא כולנו למדנו רפואה ואימונולוגיה באקדמיה ובעולם בו הורים מוצפים במידע סותר אין לנו ספק שהחיסון הוא לא פעולה אוטומטית עבור חלקם.\nההתלבטות שלכם נקודת הפתיחה שלנו - תרשו לנו לנסות לשכנע אתכם שחיסונים הם ההחלטה האקטיבית הרפואית הכי נכונה שאתם יכולים לעשות עבור הקטנטנים שלכם. כל המידע שלנו מגיע ממקורות אמינים, ממחקרים המקיפים מיליוני ילדים מחוסנים ברחבי העולם.\nלא נברח מסטטיסטיקות על תופעות לוואי ולא ניתן תחושה שיש שאלה שאין לה מקום."],
    ["מי מממן אתכם?", "אף גורם חיצוני. אין מימון ממשלתי ואין כסף מחברות תרופות. מתנדבים, ותו לא."],
    ["אתם עוסקים במדיניות בריאות? סגרים? תו ירוק?", "אנחנו יודעים שמגיפת הקורונה גררה בעקבותיה גל אי-אמון במערכת בגלל מדיניות בריאות ממשלתית. אנחנו מסרבים לעסוק בזה.\nלא כי אין מחקר מעניין או שיח לקיים בנושא, פשוט כי אנחנו כאן למנוע תחלואה ומוות מיותר של ילדים ולא להתפלפל על תו ירוק או מדיניות סגרים.\nנתמקד במה שאנחנו כולנו, אנחנו מקווים, נוכל להסכים עליו אם נסתכל ברצינות על המידע הזמין לנו."],
    ["ומה אם בסוף אחליט שלא לחסן?", "ההחלטה תמיד שלכם.\nאנחנו כאן כדי לבנות איתכם ביחד את הגשר שיעזור לחבר מחדש את העובדות והאמת המדעית הפשוטה, אליכם ההורים. מוכנים להושיט יד תמיד בידיעה שכנראה שלא תמיד נצליח. חשוב גם לציין שאנחנו לא מכירים את הילד/ה הספציפי/ת שלכם (למרות שאנחנו בטוחים שהם הכי חמודים בעולם), ואנחנו מסרבים לעסוק בהמלצות אישיות. השיחות איתנו והתכנים במרכז המידע אינם מהווים תחליף להתייעצות עם רופא הילדים שלכם. נסכים לדבר רק על החיסונים עצמם, המחלות שהם מגנים מפניהן, המחקר סביב החיסונים והקונצנזוס המדעי. לא בורחים גם מצדדים שליליים אם קיימים."],
    ["המידע שלי נשאר פרטי?", "השיחות פרטיות. לא מוכרים את הפרטים שלכם, והם עוברים רק למתנדב/ת שידברו איתכם.\nייתכן ששאלות ותכנים שיעלו בשיחה ישמשו אותנו בשיח פנימי לעיבוי מרכז המידע שלנו ובשיפור מתן מענה להורים שיבואו אחריכם, לעולם ללא הפרטים האישיים שלכם."],
  ];
  const [open, setOpen] = React.useState(-1);
  return (
    <section id="faq" style={{ background: "var(--color-canvas-soft)", padding: "72px 28px", scrollMarginTop: "70px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <SectionHead eyebrow="למקרה שעדיין לא השתכנעתם לנסות..." title="שאלות נפוצות" center />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {qs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ background: "var(--color-canvas)", borderRadius: 16, overflow: "hidden" }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: "100%", display: "flex",
                  alignItems: "center", justifyContent: "space-between", gap: 14, cursor: "pointer",
                  border: "none", background: "none", padding: "18px 22px", textAlign: "start",
                  fontFamily: "var(--font-sans)", fontSize: 17, fontWeight: 700, color: "var(--color-ink)" }}>
                  {q}
                  <span style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 9999,
                    background: isOpen ? "var(--color-primary)" : "var(--color-canvas-soft)",
                    color: "var(--color-ink)", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, fontWeight: 700, transition: "background 150ms" }}>{isOpen ? "-" : "+"}</span>
                </button>
                <div style={{ maxHeight: isOpen ? 760 : 0, transition: "max-height 320ms ease", overflow: "hidden" }}>
                  <p style={{ margin: 0, padding: "0 22px 20px", fontSize: 16, lineHeight: 1.65, color: "var(--color-body)", whiteSpace: "pre-line" }}>{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "var(--color-ink)", color: "var(--color-canvas-soft)", padding: "56px 28px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 28, flexWrap: "wrap",
        alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 64, height: 64, borderRadius: 9999, flexShrink: 0,
            border: "2px solid var(--color-primary)",
            background: "var(--color-canvas) url('zriki-trim.png') no-repeat 50% 13%",
            backgroundSize: "150%",
            boxShadow: "0 4px 14px rgba(0,0,0,0.25)" }} />
          <div>
            <window.Wordmark green />
            <p style={{ margin: "6px 0 0", fontSize: 14.5, opacity: 0.75 }}>מדע חיסונים, בגובה העיניים - בשביל הילדים של כולנו.</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 22, flexWrap: "wrap", fontSize: 14, fontWeight: 600 }}>
            {[["איך זה עובד", "#how"], ["מתנדבים", "volunteers.dc.html"], ["תנאי שימוש", "terms.dc.html"], ["הצהרת נגישות", "accessibility.dc.html"], ["צרו קשר", "contact.dc.html"], ["מפת האתר", "sitemap.dc.html"]].map(([l, href]) => (
              <a key={l} href={href} style={{ textDecoration: "none", color: "var(--color-canvas-soft)", opacity: 0.8 }}>{l}</a>
            ))}
          </div>
          <window.SocialRow />
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "28px auto 0", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.12)",
        display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between",
        fontSize: 12.5, opacity: 0.6 }}>
        <span>© 2026 זריקדמיה ·</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1px dashed rgba(255,255,255,0.4)",
          borderRadius: 9999, padding: "4px 12px", transform: "rotate(-1deg)", whiteSpace: "nowrap", flexShrink: 0 }}>
          <span style={{ width: 7, height: 7, borderRadius: 9999, background: "var(--color-primary)" }} />
          קהילת מתנדבים בלתי תלויה
        </span>
      </div>
    </footer>
  );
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
    if (reduce) { setN(0); setRevealed(true); fired.current = true; return; }
    const el = ref.current;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting && !fired.current) {
          fired.current = true;
          const dur = 1300, t0 = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 4);
            setN(Math.round(START * (1 - eased)));
            if (p < 1) requestAnimationFrame(tick);
            else { setN(0); setTimeout(() => setRevealed(true), 180); }
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.5 });
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);
  const isZero = n === 0;
  return (
    <section ref={ref} style={{ background: "var(--color-ink)", padding: "72px 28px", textAlign: "center", overflow: "hidden" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <span style={{ display: "inline-block", fontSize: 13, fontWeight: 700, letterSpacing: 2,
          color: "var(--color-primary)", marginBottom: 8 }}>המטרה שלנו</span>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "clamp(72px, 11vw, 128px)", lineHeight: 1, letterSpacing: "-2px",
          color: isZero ? "var(--color-primary)" : "var(--color-canvas)",
          textShadow: isZero ? "0 0 32px rgba(43,196,186,0.5)" : "none",
          transform: isZero ? "scale(1.05)" : "scale(1)",
          transition: "color 260ms ease, transform 340ms cubic-bezier(.2,1.4,.5,1), text-shadow 260ms ease" }}>
          {n}
        </div>
        <p style={{ fontSize: 17, lineHeight: 1.55, color: "var(--color-canvas-soft)", opacity: 0.85,
          margin: "12px auto 0", maxWidth: 460 }}>
          ילדים בישראל בכל שנה נפגעים ממחלות שחיסון היה יכול למנוע. אנחנו מכוונים לאפס.
        </p>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(24px, 3.4vw, 38px)",
          color: "var(--color-accent-gold)", margin: "18px 0 0", display: "inline-block",
          clipPath: revealed ? "inset(0 0 0 0)" : "inset(0 0 0 100%)",
          opacity: revealed ? 1 : 0,
          transition: "clip-path 700ms cubic-bezier(.2,.7,.2,1), opacity 350ms ease" }}>
          זה בידיים שלנו.
        </p>
      </div>
    </section>
  );
}

function SocialRow() {
  const socials = [
    ["פייסבוק", <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.3C16.7.3 15.7.2 14.6.2 12.3.2 10.8 1.6 10.8 4.2V6H8v3h2.8v9h3.2z" /></svg>],
    ["אינסטגרם", <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></svg>],
    ["טיקטוק", <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2 1.6 3.6 3.5 3.9v2.6c-1.3 0-2.5-.4-3.5-1.1v5.9c0 3-2.4 5.4-5.4 5.4S5.7 17.3 5.7 14.3c0-2.7 2-5 4.6-5.3v2.7a2.7 2.7 0 1 0 1.9 2.6V3z" /></svg>],
  ];
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {socials.map(([label, icon]) => (
        <span key={label} title="בקרוב" style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 7,
          border: "1px solid rgba(255,255,255,0.18)", borderRadius: 12, padding: "8px 13px 8px 32px",
          color: "rgba(234,241,246,0.82)", background: "rgba(255,255,255,0.03)", overflow: "hidden" }}>
          {icon}
          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{label}</span>
          <span style={{ position: "absolute", top: 5, left: -20, transform: "rotate(-35deg)",
            background: "var(--color-primary)", color: "var(--color-on-primary)", fontSize: 8.5, fontWeight: 800,
            letterSpacing: 0.5, padding: "2px 22px", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>בקרוב</span>
        </span>
      ))}
    </div>
  );
}
window.SocialRow = SocialRow;

window.GoalBanner = GoalBanner;
window.HowItWorks = HowItWorks;
window.Stories = Stories;
window.VolunteerCharter = VolunteerCharter;
window.FAQ = FAQ;
window.ZFooter = Footer;

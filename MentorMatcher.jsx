// Zrikademia — the signature interactive widget: a mentor matcher (parent mode) /
// volunteer application teaser (pro mode). The brand's hero interactive surface.
const DSM = () => window.WiseDesignSystem_03c07a;

const MENTORS = [
  { name: "ד״ר נועה לביא", role: "רופאת ילדים · 12 שנות ניסיון", langs: ["עברית", "אנגלית"],
    topics: ["safety", "schedule", "side"], line: "אמא בעצמי. אני מבינה את ההתלבטות — בואו נדבר עליה ברוגע." },
  { name: "ד״ר אמיר חדאד", role: "אפידמיולוג · בריאות הציבור", langs: ["עברית", "ערבית"],
    topics: ["fakenews", "ethics", "safety"], line: "אני אוהב לפרק מידע מבלבל לחתיכות קטנות והגיוניות." },
  { name: "מיכל רוזן", role: "סטודנטית שנה ו׳ לרפואה", langs: ["עברית", "רוסית"],
    topics: ["side", "schedule", "fakenews"], line: "שאלות זה דבר טוב. אין שאלה טיפשית, באמת." },
];

const TOPICS = [
  ["safety", "בטיחות החיסונים"], ["side", "תופעות לוואי"], ["schedule", "לוח החיסונים"],
  ["fakenews", "מידע סותר ברשת"], ["ethics", "שאלות אתיות מורכבות"],
];
const LANGS = ["עברית", "אנגלית", "ערבית", "רוסית"];

function Field({ label, value, onChange, children }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--color-ink)" }}>{label}</span>
      <div style={{ position: "relative" }}>
        <select value={value} onChange={(e) => onChange(e.target.value)} style={{
          width: "100%", appearance: "none", WebkitAppearance: "none",
          fontFamily: "var(--font-sans)", fontSize: 16, color: "var(--color-ink)",
          background: "var(--color-canvas)", border: "1px solid var(--color-ink)",
          borderRadius: 12, padding: "12px 16px", paddingInlineStart: 40, cursor: "pointer",
        }}>{children}</select>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink)"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          style={{ position: "absolute", insetInlineStart: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </label>
  );
}

function MentorCard({ m }) {
  const { Badge, Button } = DSM();
  const initials = m.name.replace("ד״ר ", "").trim()[0];
  return (
    <div className="reveal in" style={{ display: "flex", flexDirection: "column", gap: 14,
      background: "var(--color-primary-pale)", borderRadius: 20, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: 9999, flexShrink: 0,
          background: "var(--color-primary)", color: "var(--color-on-primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22 }}>{initials}</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--color-ink)" }}>{m.name}</div>
          <div style={{ fontSize: 13.5, color: "var(--color-body)" }}>{m.role}</div>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--color-ink-deep)" }}>״{m.line}״</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {m.langs.map((l) => <Badge key={l} tone="neutral">{l}</Badge>)}
      </div>
      <Button variant="primary" block>התחילו שיחה עם {m.name.split(" ").slice(-1)[0]}</Button>
    </div>
  );
}

function MentorMatcher() {
  const { Button } = DSM();
  const [topic, setTopic] = React.useState("safety");
  const [lang, setLang] = React.useState("עברית");
  const [match, setMatch] = React.useState(null);
  const [agreed, setAgreed] = React.useState(false);

  const find = () => {
    const ranked = MENTORS
      .map((m) => ({ m, s: (m.topics.includes(topic) ? 2 : 0) + (m.langs.includes(lang) ? 1 : 0) }))
      .sort((a, b) => b.s - a.s);
    setMatch(ranked[0].m);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Field label="מה הכי מטריד אתכם?" value={topic} onChange={(v) => { setTopic(v); setMatch(null); }}>
        {TOPICS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </Field>
      <Field label="שפה מועדפת לשיחה" value={lang} onChange={(v) => { setLang(v); setMatch(null); }}>
        {LANGS.map((l) => <option key={l} value={l}>{l}</option>)}
      </Field>
      {match ? <MentorCard m={match} /> : (
        <React.Fragment>
          <label onClick={() => setAgreed((a) => !a)} style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer" }}>
            <span style={{ flex: "0 0 auto", width: 22, height: 22, borderRadius: 6, marginTop: 1,
              display: "flex", alignItems: "center", justifyContent: "center", transition: "all 150ms ease",
              border: agreed ? "1px solid var(--color-primary)" : "1.5px solid rgba(21,35,92,0.28)",
              background: agreed ? "var(--color-primary)" : "var(--color-canvas)" }}>
              {agreed && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-on-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>}
            </span>
            <span style={{ fontSize: 13.5, lineHeight: 1.5, color: "var(--color-ink)" }}>
              אני מאשר/ת את <a href="terms.dc.html" onClick={(e) => e.stopPropagation()} style={{ fontWeight: 700, color: "var(--color-ink-deep)" }}>תנאי השימוש</a>, ומבין/ה שאין בכך ייעוץ רפואי אישי.
            </span>
          </label>
          {agreed
            ? <Button variant="primary" block onClick={() => { window.location.href = "find-mentor.dc.html"; }}>לשליחת בקשת ליווי</Button>
            : <button disabled style={{ width: "100%", border: "none", borderRadius: 24, padding: "13px 22px",
                fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 700, cursor: "not-allowed",
                background: "var(--color-canvas-soft)", color: "var(--color-mute)" }}>לשליחת בקשת ליווי</button>}
        </React.Fragment>
      )}
      {match && (
        <button onClick={() => setMatch(null)} style={{ border: "none", background: "none", cursor: "pointer",
          fontFamily: "var(--font-sans)", fontSize: 13.5, fontWeight: 600, color: "var(--color-body)" }}>
          להתאמה אחרת ↻
        </button>
      )}
    </div>
  );
}

function VolunteerForm() {
  const { Button } = DSM();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["רופאים, סטודנטים לרפואה, אפידמיולוגים ומומחי בריאות הציבור", "מי מתאים"],
          ["הכשרה קצרה ואמנת מתנדב — עלינו", "מה צריך"],
          ["", "הצלת חיים במינימום מאמץ."]
        ].map(([t, tag]) => (
          <div key={tag} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ flexShrink: 0, marginTop: 2, width: 22, height: 22, borderRadius: 9999,
              background: "var(--color-primary)", color: "var(--color-on-primary)", display: "flex",
              alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800 }}>✓</span>
            <span style={{ fontSize: 15.5, lineHeight: 1.5, color: "var(--color-body)" }}>
              <strong style={{ color: "var(--color-ink)" }}>{tag}{t ? ":" : ""}</strong>{t ? " " + t : ""}
            </span>
          </div>
        ))}
      </div>
      <Button variant="primary" block onClick={() => { window.location.href = "volunteer-apply.dc.html"; }}>
        למילוי בקשת התנדבות
      </Button>
      <p style={{ margin: 0, fontSize: 12.5, color: "var(--color-mute)", textAlign: "center" }}>
        טופס אחד קצר, ואנחנו חוזרים אליכם. אפס מחויבות בשלב הזה.
      </p>
    </div>
  );
}

function CentralWidget({ mode }) {
  const isParent = mode === "parent";
  return (
    <section id="mentor" style={{ background: "var(--color-canvas)", padding: "64px 28px", scrollMarginTop: "80px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 48,
        alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
        <div className="reveal" style={{ flex: "1 1 460px", minWidth: 280 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(34px,4.5vw,48px)", lineHeight: 1.08, letterSpacing: "-1px", margin: "0 0 16px" }}>
            {isParent ? "מצאו את המלווה שלכם" : "ההתנדבות מתחילה כאן"}
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--color-body)", margin: 0, maxWidth: 520, whiteSpace: "pre-line" }}>
            {isParent
              ? `בעולם שבו המילה "חיסון" הפכה בפיד הפייסבוק של הורים ל-"חיסול", ומידע רפואי מבוסס ראיות מתערבב עם קונספירציות ואי-אמון שהשאירה אחריה מגיפת הקורונה — יש קרעים שצריך לאחות, בזהירות ובכבוד.

זריקדמיה מושתתת על שני עמודי תווך: ליווי הורים אישי מרגע קבלת פנקס החיסונים, על ידי רופאים, סטודנטים לרפואה ומומחי בריאות הציבור ואפידמיולוגיה — ולצידו מרכז מידע אינטראקטיבי שלוחם בפייק ניוז ומנגיש את החיסון המודרני אליכם ההורים.

מגנים על הילדים של כולנו מתוך הבנה אמיתית של הידע המדעי הזמין לנו ושיח ישיר ומכבד. בלי נפנופי ידיים או קיצורי דרך — ועם אפס שיפוטיות. אין שאלה לא נכונה.

ספרו לנו מה מפריע לכם, ונחבר אתכם לסטודנט לרפואה, רופא, אפידימיולוג או מומחה לבריאות הציבור (כולם מתנדבים), שמדבר את השפה שלכם ומבין את החששות.
בלי טפסים אינסופיים, בלי התחייבות.`
              : "ספרו לנו מי אתם וכמה זמן יש לכם.\nההתאמה, ההכשרה הקצרה ואמנת המתנדב — עלינו.\nהליווי — עליכם."}
          </p>
          {!isParent && (
            <div style={{ display: "flex", justifyContent: "flex-start", marginTop: 4 }}>
              <div style={{ position: "relative", width: "min(430px, 82vw)" }}>
                <img src={(window.__resources && window.__resources.zrikiHero) || "assets/zriki-hero.svg"} alt="זריקי גיבור העל מגן על תינוק"
                  className="hero-float"
                  style={{ width: "100%", height: "auto", display: "block" }} />
                <div className="reveal" style={{ position: "absolute", left: -14, bottom: 2,
                  display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0 }}>
                  <svg width="46" height="44" viewBox="0 0 46 44" fill="none" style={{ marginInlineStart: 30 }}>
                    <path d="M42 5 C 26 10, 13 18, 9 37" stroke="var(--color-ink-deep)" strokeWidth="2.4"
                      strokeLinecap="round" fill="none" />
                    <path d="M9 37 L 5 26 M9 37 L 20 34" stroke="var(--color-ink-deep)" strokeWidth="2.4"
                      strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  <span dir="rtl" style={{ background: "var(--color-primary)", color: "var(--color-on-primary)",
                    fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 17, lineHeight: 1.15,
                    padding: "9px 16px", borderRadius: "14px 2px 14px 14px", transform: "rotate(-3deg)",
                    boxShadow: "0 6px 18px rgba(21,35,92,0.22)", whiteSpace: "nowrap" }}>
                    את/ה בקרוב!
                    <span style={{ display: "block", fontSize: 11, fontWeight: 600, opacity: 0.85 }}>(אילוסטרציה)</span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ flex: "0 1 420px", minWidth: 300, width: "100%", maxWidth: 440,
          display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "var(--color-canvas)", border: "1px solid var(--color-ink)",
            borderRadius: 24, padding: 24 }}>
            {isParent ? <MentorMatcher /> : <VolunteerForm />}
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            {(isParent
              ? ["מלווה מתנדב, לא נציגי ממשלה או פארמה", "שיחה בקצב שלכם", "רק הפרטים הדרושים לחיבור — שמורים, מאובטחים ונמחקים לפי מדיניות הפרטיות"]
              : ["קהילת מתנדבים תומכת", "תשובות מוכנות ומבוססות־מחקר במרכז מידע צומח", "הזמן שלכם יקר, אתם קובעים את מידת המעורבות שלכם"]
            ).map((t) => (
              <li key={t} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15.5, color: "var(--color-ink)" }}>
                <span style={{ display: "inline-flex", width: 22, height: 22, flexShrink: 0, borderRadius: 9999,
                  background: "var(--color-primary)", color: "var(--color-on-primary)",
                  alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800 }}>✓</span>
                {t}
              </li>
            ))}
          </ul>
          {isParent && (
            <img src={(window.__resources && window.__resources.findMentor) || "assets/find-mentor.svg"} alt="זריקי מחפש לכם מלווה"
              style={{ width: "100%", maxWidth: 320, height: "auto", display: "block", margin: "8px auto 0" }} />
          )}
        </div>
      </div>
    </section>
  );
}

window.CentralWidget = CentralWidget;

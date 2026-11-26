// Zriki - the Zrikademia mascot (navy+teal ampoule wizard). Final brand art lives in
// zriki-trim.png (transparent padding trimmed so the character box centers visually).
// Germ characters stay as simple palette-aware SVGs for illustration.

function Zriki({ size = 280, className = "" }) {
  return (
    <img
      className={className}
      src={(window.__resources && window.__resources.zriki) || "zriki-trim.png"}
      alt="זריקי, קמע זריקדמיה"
      width={size}
      height={size}
      style={{ width: size, height: "auto", maxWidth: "100%", display: "block", objectFit: "contain",
        filter: "drop-shadow(0 18px 34px rgba(21,35,92,0.20))" }}
    />
  );
}

// Abstract, childish pathogen characters - each gets a distinct body shape and a
// mean/angry face by default (these represent the threat). `mood="happy"` softens it.
// This is the seed of the pathogen-character language (rubella, mumps, …) that the
// product will expand - every pathogen its own creature.
function Germ({ kind = "virus", size = 84, color = "var(--z-cyan)", mood = "angry" }) {
  const angry = mood === "angry";
  const ink = "#15235c";
  const Face = () => (
    <g>
      {/* eyes */}
      <ellipse cx="40" cy="49" rx="7.5" ry="8.5" fill="#fff" />
      <ellipse cx="60" cy="49" rx="7.5" ry="8.5" fill="#fff" />
      <circle cx={angry ? 42 : 40} cy={angry ? 51 : 49} r="3.4" fill={ink} />
      <circle cx={angry ? 62 : 60} cy={angry ? 51 : 49} r="3.4" fill={ink} />
      {/* angry eyebrows */}
      {angry && (
        <g stroke={ink} strokeWidth="3.6" strokeLinecap="round">
          <line x1="31" y1="36" x2="46" y2="43" />
          <line x1="69" y1="36" x2="54" y2="43" />
        </g>
      )}
      {/* mouth */}
      {angry ? (
        <g>
          <path d="M39 67 Q50 59 61 67" fill="none" stroke={ink} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M44 65.5 l2.4 5 l2.4 -5 z" fill="#fff" />
          <path d="M51.2 65.5 l2.4 5 l2.4 -5 z" fill="#fff" />
        </g>
      ) : (
        <path d="M40 61 q10 9 20 0" fill="none" stroke={ink} strokeWidth="3.6" strokeLinecap="round" />
      )}
    </g>
  );

  if (kind === "blob") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="חיידק">
        <path d="M50 12 C70 12 86 26 85 47 C84 67 72 86 51 87 C28 88 14 71 15 48 C16 28 30 12 50 12 Z" fill={color} />
        <Face />
      </svg>
    );
  }
  if (kind === "mentor") {
    // friendly round companion (the doctor/mentor) - same face language, no spikes,
    // just a warm smile. Pass mood="happy".
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="מלווה">
        <circle cx="50" cy="50" r="34" fill={color} />
        <Face />
      </svg>
    );
  }
  if (kind === "phonebadge") {
    // a plain round badge in the same circle language, with a phone glyph inside
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="שיחה">
        <circle cx="50" cy="50" r="34" fill={color} />
        <g transform="translate(28,28) scale(1.85)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </g>
      </svg>
    );
  }
  if (kind === "rod") {
    // a rod-shaped bacterium with little flagella
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="חיידק">
        <g stroke={color} strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M22 80 q-8 6 -4 14" /><path d="M50 86 q0 8 6 12" /><path d="M78 80 q8 6 4 14" />
        </g>
        <rect x="20" y="26" width="60" height="50" rx="25" fill={color} />
        <Face />
      </svg>
    );
  }
  // default: virus with corona knobs
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="נגיף">
      <g>
        {Array.from({ length: 11 }).map((_, i) => {
          const a = (i / 11) * Math.PI * 2;
          const x1 = 50 + Math.cos(a) * 29, y1 = 50 + Math.sin(a) * 29;
          const x2 = 50 + Math.cos(a) * 41, y2 = 50 + Math.sin(a) * 41;
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="6" strokeLinecap="round" />
              <circle cx={x2} cy={y2} r="5.2" fill={color} />
            </g>
          );
        })}
      </g>
      <circle cx="50" cy="50" r="30" fill={color} />
      <Face />
    </svg>
  );
}

window.Zriki = Zriki;
window.Germ = Germ;

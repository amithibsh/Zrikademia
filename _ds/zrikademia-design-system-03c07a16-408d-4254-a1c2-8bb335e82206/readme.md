# Zrikademia Design System

The design system for **Zrikademia** — a Hebrew RTL platform that gives hesitant parents
a digital portal to learn about vaccines and pathogens, dispel fears, and learn to spot
fake news; and connects them with **volunteer medical mentors** (doctors, med students,
epidemiologists, immunologists) who commit to a charter of modesty, mutual respect,
empathy and zero judgment.

The visual language is adapted from a calm, friendly fintech aesthetic (generous
whitespace, large 24px-rounded cards, a single confident accent, heavy display type) and
re-skinned to a **navy + teal** palette derived from the brand mascot, **Zriki**.

> This is **not** a medical-policy or fear-amplifying site. It is a trust-rebuilding,
> pro-science, empathetic experience that respects a parent's doubt while gently moving
> them toward the scientific consensus — purely vaccine science to protect children, no
> public-health policy (no lockdowns etc.), independent and unfunded.

## Provenance
- Reconstructed from a written brand brief ("The Living Canvas") plus the Zriki mascot art
  and final wordmark logo the user provided. No source repo or Figma was attached.
- The visual foundations (single accent, surface-contrast elevation, heavy display type,
  24px radius) were adapted from a calm fintech reference and fully re-skinned to
  Zrikademia's own navy+teal identity. Every brand specific here is Zrikademia's.

> **Internal note:** the generated runtime namespace is `WiseDesignSystem_03c07a` (frozen
> from the project's original placeholder name). It is an internal identifier only — it is
> not shown to users and does not affect any output. Consuming code reads components via
> `window.WiseDesignSystem_03c07a`.

---

## Content Fundamentals

**Voice — empathetic, plain, pro-science, never judgmental.** Writes like a calm, informed
friend, not an institution. Acknowledges that the world is full of contradictory
information and fear, and meets the parent there.

- **Person:** Second person, to *you* ("השאלות שלכם ראויות לתשובה אמיתית"). "We" for what
  Zrikademia does.
- **Casing:** Sentence case. Hebrew throughout, RTL.
- **Stance:** Respect the doubt as legitimate ("ההתלבטות שלכם לגיטימית"), never lecture,
  never reinforce conspiracies — refute them from a place of understanding.
- **Honesty:** Blunt about independence ("ללא מימון ממשלתי או מטעם חברות התרופות") and
  about the parent's autonomy ("ההחלטה תמיד שלכם").
- **Emoji:** Not used in copy. Germ/pathogen illustrations and a friendly mascot carry the
  warmth instead.

Example hero:
> **השאלות שלכם ראויות לתשובה אמיתית.** בלי שיפוט ובלי הרצאות — מנטור רפואי מתנדב שמקשיב,
> ומדע שמוסבר בגובה העיניים.

---

## Visual Foundations

**Color.** A single **teal** accent (`#2BC4BA` — Zriki's potion/star) for every primary
CTA. Page surfaces cycle **cool sky canvas `#EAF1F6` → white cards** — surface contrast is
the elevation, shadows are minimal. Ink is **navy `#15235C`** (Zriki's cape). Pale teal
`#D6F3F0` (with deep-teal `#0B5A55` text) for eyebrows/soft tags so they read as a softer
relative of the CTA, not a duplicate. **Gold `#FFD166`** is decorative only (stars), never
a CTA. Full semantic palette (positive green / warning yellow / negative red) for
in-product status. Pathogen illustrations use distinct non-teal hues (cyan, peach, purple)
so teal always = "the good guys / Zriki".

**Typography.** Two faces. **Rubik Black 900** for hero displays (the brand voice — always
heavy). **Heebo** 400/600 for sub-displays, body, labels. Both are open Google Fonts with
full Hebrew + Latin coverage.

**Spacing.** 4px base. Bands pad 48px+ top/bottom; cards 24px interior. Container ~1200px.

**Shape.** 24px (`--rounded-xl`) is the canonical button + card radius — the friendliness
signature. 12px inputs; full radius for pills/avatars. Never sharp.

**Backgrounds.** Flat color fields — sky canvas, white, navy. No gradients or photographic
backgrounds. Imagery is illustrative: the Zriki mascot and abstract childish germ
characters, each pathogen a distinct shape + color.

**Elevation.** Flat default; 1px navy hairline on inputs and the mentor-matcher card;
white-on-canvas "soft card" contrast as lift. The dark **navy card with teal text** (e.g.
the volunteer charter) is the polarity-flip moment, used for emphasis.

**Animation & states.** Restrained. Zriki bobs gently in the hero; content reveals on
scroll with a short slide-in (RTL = from the right). Hover lightens the teal; transitions
~150ms. Reduced-motion is fully honored.

---

## Iconography
- **Lucide** (CDN) outline icons — clean, ~2px stroke — as the substitute set. Flag and
  swap for a bespoke set if one exists.
- **Zriki** mascot + **germ characters** are the brand's signature illustration. Current
  versions are clean SVG stand-ins; replace with final art when ready.
- No emoji or unicode glyphs as icons.

## Font note
Rubik + Heebo are loaded from Google Fonts (`tokens/fonts.css`). No proprietary font is
required.

---

## Index — what's in this project
- `styles.css` — global entry point (link this one file). `@import`s all tokens + fonts.
- `tokens/` — `colors.css` (navy+teal), `typography.css` (Rubik/Heebo), `spacing.css`, `fonts.css`.
- `assets/` — `logo.svg` (זריקדמיה wordmark).
- `components/core/` — `Button`, `IconButton`, `Input`, `Card`, `Badge`.
- `components/illustration/` — `Pathogen` (16 mascot characters for Israel's routine
  vaccination schedule — measles, mumps, rubella, varicella, polio, rotavirus, hepB,
  hepA, HPV, influenza, pertussis, diphtheria, tetanus, Hib, pneumococcus, meningococcus),
  plus the `PATHOGENS` metadata list. Shown in the **Pathogens** group of the Design System tab.
- `zrikademia/` — the reference landing page (`index.html`, RTL), the `Zriki` mascot +
  germ illustrations, the mentor-matcher widget, and `palette-options.html`.
- Foundation specimen cards (`foundations/*.card.html`) populate the **Design System** tab.
- `SKILL.md` — makes this downloadable as a Claude Agent Skill.

The compiler generates `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` —
do not edit those.

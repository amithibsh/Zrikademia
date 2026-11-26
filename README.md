# זריקדמיה - Zrikademia

פלטפורמה בעברית (RTL) שנותנת להורים מתלבטים פורטל ללמוד על חיסונים ופתוגנים,
לפוגג פחדים, לזהות פייק ניוז - ומחברת אותם עם מנטורים רפואיים מתנדבים.

**זהו דמו אינטראקטיבי (אב-טיפוס) לצורך הדגמה, שיתוף וגיוס מתנדבים.**
המידע באתר הוא בחלקו placeholder וטרם עבר בקרה מדעית סופית.

## הרצה מקומית
זהו אתר סטטי - כל קובץ הוא HTML שנטען בדפדפן. אין צורך ב-build.
כדי לראות אותו מקומית, הריצו שרת סטטי מתיקיית השורש, למשל:

```
python3 -m http.server 8000
```

ואז פתחו http://localhost:8000

> חשוב: יש לפתוח דרך שרת (http), לא בלחיצה כפולה על הקובץ (file://) -
> חלק מהעמודים טוענים קבצים נלווים דרך fetch, שחסום ב-file://.

## פרסום ב-GitHub Pages
Settings → Pages → Source: `main` branch, תיקייה `/ (root)`.
העמוד הראשי `index.html` מפנה אוטומטית ל-`landing.html`.

## מבנה
- `index.html` - כניסה (redirect ל-landing)
- `landing.html` - עמוד הנחיתה (הורים / אנשי מקצוע)
- `info-center.dc.html` - מרכז המידע להורים
- `Pathogen Library.dc.html` - ספריית המחלות והחיסונים
- `ingredients.dc.html` - מה מכיל החיסון
- `fake-detector.dc.html` - מרכז זיהוי הפייק
- `find-mentor.dc.html` - חיבור למנטור
- `volunteer-apply.dc.html` - הרשמה להתנדבות
- `volunteer-hub.dc.html` - מרכז המתנדבים (הדרכה, כלים, יומן)
- `charter.dc.html` - אמנת המתנדב (נוסח מלא)
- `volunteers.dc.html` - נבחרת המלווים / היכל התהילה
- `contact.dc.html`, `terms.dc.html`
- `_ds/` - מערכת העיצוב · `assets/` - נכסים · `*.jsx`, `theme.css`, `support.js`, `site-footer.js` - קוד תומך

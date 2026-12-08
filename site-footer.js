(function () {
  const soc = [
    ['פייסבוק', '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.3C16.7.3 15.7.2 14.6.2 12.3.2 10.8 1.6 10.8 4.2V6H8v3h2.8v9h3.2z"/></svg>'],
    ['אינסטגרם', '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>'],
    ['טיקטוק', '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2 1.6 3.6 3.5 3.9v2.6c-1.3 0-2.5-.4-3.5-1.1v5.9c0 3-2.4 5.4-5.4 5.4S5.7 17.3 5.7 14.3c0-2.7 2-5 4.6-5.3v2.7a2.7 2.7 0 1 0 1.9 2.6V3z"/></svg>'],
  ];
  const socHtml = soc.map(([label, icon]) =>
    '<span title="בקרוב" style="position:relative;display:inline-flex;align-items:center;gap:7px;border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:8px 13px 8px 32px;color:rgba(234,241,246,0.82);background:rgba(255,255,255,0.03);overflow:hidden;">'
    + icon + '<span style="font-size:13.5px;font-weight:700;">' + label + '</span>'
    + '<span style="position:absolute;top:5px;left:-20px;transform:rotate(-35deg);background:var(--color-primary);color:var(--color-on-primary);font-size:8.5px;font-weight:800;letter-spacing:0.5px;padding:2px 22px;box-shadow:0 1px 4px rgba(0,0,0,0.2);">בקרוב</span></span>'
  ).join('');

  const links = [
    ['landing.html#how', 'איך זה עובד'],
    ['volunteers.dc.html', 'מתנדבים'],
    ['terms.dc.html', 'תנאי שימוש'],
    ['accessibility.dc.html', 'הצהרת נגישות'],
    ['contact.dc.html', 'צרו קשר'],
    ['sitemap.dc.html', 'מפת האתר'],
  ].map(([h, l]) => '<a href="' + h + '" style="text-decoration:none;color:var(--color-canvas-soft);opacity:0.8;">' + l + '</a>').join('');

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      if (this._done) return;
      this._done = true;
      this.setAttribute('dir', 'rtl');
      this.style.display = 'block';
      this.attachShadow({ mode: 'open' }).innerHTML =
        '<style>:host{display:block;direction:rtl;text-align:right}a{text-decoration:none}a:focus-visible{outline:3px solid #2bc4ba;outline-offset:2px;border-radius:4px}'
        + '@media(max-width:600px){.sf-top{flex-direction:column !important;text-align:center}.sf-brand{flex-direction:column;text-align:center}.sf-bottom{justify-content:center !important}}'
        + '</style>'
        + '<footer style="background:var(--color-ink,#15235c);color:var(--color-canvas-soft,#eaf1f6);padding:56px 28px;font-family:var(--font-sans,Heebo,sans-serif);">'
        + '<div class="sf-top" style="max-width:1100px;margin:0 auto;display:flex;gap:28px;flex-wrap:wrap;align-items:center;justify-content:space-between;">'
        + '<div class="sf-brand" style="display:flex;align-items:center;gap:16px;">'
        + '<a href="landing.html" aria-label="זריקדמיה" style="width:64px;height:64px;border-radius:9999px;flex-shrink:0;border:2px solid var(--color-primary);background:var(--color-canvas,#fff) url(\'zriki-trim.png\') no-repeat 50% 13%;background-size:150%;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:block;"></a>'
        + '<div>'
        + '<a href="landing.html" style="display:block;"><img src="assets/logo-zriki-navy.svg" alt="זריקדמיה" style="height:32px;width:auto;display:block;"></a>'
        + '<p style="margin:6px 0 0;font-size:14.5px;opacity:0.75;">מדע חיסונים, בגובה העיניים - בשביל הילדים של כולנו.</p>'
        + '</div></div>'
        + '<div style="display:flex;flex-direction:column;gap:16px;">'
        + '<div style="display:flex;gap:22px;flex-wrap:wrap;font-size:14px;font-weight:600;">' + links + '</div>'
        + '<div style="display:flex;gap:10px;flex-wrap:wrap;">' + socHtml + '</div>'
        + '</div>'
        + '</div>'
        + '<div class="sf-bottom" style="max-width:1100px;margin:28px auto 0;padding-top:20px;border-top:1px solid rgba(255,255,255,0.12);display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;font-size:12.5px;opacity:0.6;">'
        + '<span>© 2026 זריקדמיה ·</span>'
        + '<span style="display:inline-flex;align-items:center;gap:8px;border:1px dashed rgba(255,255,255,0.4);border-radius:9999px;padding:4px 12px;transform:rotate(-1deg);white-space:nowrap;flex-shrink:0;">'
        + '<span style="width:7px;height:7px;border-radius:9999px;background:var(--color-primary);"></span>קהילת מתנדבים בלתי תלויה</span>'
        + '</div>'
        + '</footer>';
    }
  }
  if (!customElements.get('site-footer')) customElements.define('site-footer', SiteFooter);
})();

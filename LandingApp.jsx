
  function App() {
    const [mode, setMode] = React.useState("parent");

    React.useEffect(() => {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      const t = setTimeout(() => {
        document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
      }, 30);
      return () => { clearTimeout(t); io.disconnect(); };
    }, [mode]);

    return (
      <>
        <window.NavBar mode={mode} setMode={setMode} />
        <main id="main">
        <window.Premise />
        <window.Hero mode={mode} />
        <window.CentralWidget mode={mode} />
        <window.GoalBanner />
        <window.HowItWorks mode={mode} />
        <window.Stories />
        <window.VolunteerCharter />
        <window.FAQ />
        </main>
        <window.ZFooter />
      </>
    );
  }
  ReactDOM.createRoot(document.getElementById("root")).render(<App />);

  // React renders async and images/fonts load late, so a landing.html#how
  // deep-link from another page would otherwise land off-target. Poll for the
  // element and keep re-aligning for a short window as the layout settles.
  (function () {
    if (!location.hash) return;
    var id = location.hash, found = 0, tries = 0;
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

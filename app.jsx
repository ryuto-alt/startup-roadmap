// ============ App shell ============
const { useEffect: useEff, useState: useSt } = React;

function TopNav({ accent }) {
  const [scrolled, setScrolled] = useSt(false);
  useEff(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { id: "why",      label: "Why now" },
    { id: "product",  label: "Product" },
    { id: "roadmap",  label: "Roadmap" },
    { id: "growth",   label: "Growth" },
    { id: "vr",       label: "VR" },
    { id: "cta",      label: "一緒に" },
  ];
  return (
    <header className="no-print" style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "color-mix(in oklch, var(--bg) 88%, transparent)" : "transparent",
      backdropFilter: scrolled ? "saturate(140%) blur(12px)" : "none",
      WebkitBackdropFilter: scrolled ? "saturate(140%) blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      transition: "background .2s ease, border-color .2s ease",
    }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px" }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "inherit" }}>
          <span style={{ width: 26, height: 26, borderRadius: 7, background: "var(--ink)", display: "grid", placeItems: "center", color: "var(--bg)", fontWeight: 900, fontFamily: "Inter", fontSize: 14 }}>個</span>
          <span style={{ fontWeight: 800, fontSize: 14, letterSpacing: "-0.01em" }}>個 → エンタメ</span>
        </a>
        <nav style={{ display: "flex", gap: 22, alignItems: "center" }} className="topnav-links">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-2)", textDecoration: "none" }}>{l.label}</a>
          ))}
        </nav>
        <a href="#cta" className="btn btn-primary" style={{ padding: "10px 16px", fontSize: 13 }}>
          連絡する <Icon name="arrow" size={14} />
        </a>
      </div>
      <style>{`
        @media (max-width: 820px) { .topnav-links { display: none !important; } }
      `}</style>
    </header>
  );
}

// ===== Tweaks =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#1E3A8A",
  "accent2": "#10B981",
  "dark": false,
  "density": "comfortable",
  "showGrid": false
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  ["#1E3A8A", "#10B981"], // deep blue + emerald (default)
  ["#1F2937", "#10B981"], // graphite + emerald
  ["#7C3AED", "#F59E0B"], // violet + amber
  ["#0E7490", "#F97316"], // teal + orange
];

function TweaksUI() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEff(() => {
    document.documentElement.style.setProperty("--blue", t.accent);
    document.documentElement.style.setProperty("--emerald", t.accent2);
    document.documentElement.classList.toggle("dark", !!t.dark);
  }, [t.accent, t.accent2, t.dark]);

  return (
    <TweaksPanel>
      <TweakSection label="Theme">
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak("dark", v)} />
        <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.65)", marginTop: 8, marginBottom: 6 }}>Color pair</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          {ACCENT_OPTIONS.map(([a, b], i) => {
            const active = t.accent === a && t.accent2 === b;
            return (
              <button key={i} onClick={() => { setTweak({ accent: a, accent2: b }); }}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: 10, borderRadius: 10,
                  background: active ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.05)",
                  border: active ? "1px solid rgba(255,255,255,.5)" : "1px solid rgba(255,255,255,.08)",
                  color: "white", cursor: "pointer", fontFamily: "inherit", textAlign: "left", fontSize: 11,
                }}>
                <span style={{ display: "flex" }}>
                  <span style={{ width: 18, height: 18, borderRadius: 5, background: a, border: "1px solid rgba(255,255,255,.15)" }} />
                  <span style={{ width: 18, height: 18, borderRadius: 5, background: b, marginLeft: -6, border: "1px solid rgba(255,255,255,.15)" }} />
                </span>
                <span style={{ fontWeight: 700 }}>{["Blue × Emerald","Graphite × Emerald","Violet × Amber","Teal × Orange"][i]}</span>
              </button>
            );
          })}
        </div>
      </TweakSection>

      <TweakSection label="Layout">
        <TweakToggle label="Show background grid" value={t.showGrid} onChange={(v) => setTweak("showGrid", v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

// ===== Root =====
function App() {
  // resolve tweak values from the persisted defaults so non-tweak mode still shows the right colors
  const accent = TWEAK_DEFAULTS.accent;
  const accent2 = TWEAK_DEFAULTS.accent2;

  useEff(() => {
    document.documentElement.style.setProperty("--blue", accent);
    document.documentElement.style.setProperty("--emerald", accent2);
    if (TWEAK_DEFAULTS.dark) document.documentElement.classList.add("dark");
  }, []);

  return (
    <div id="top">
      <TopNav accent={accent} />
      <Hero accent={accent} />
      <WhyNow />
      <Product accent={accent} accent2={accent2} />
      <Roadmap />
      <RevenueChart accent={accent} accent2={accent2} />
      <VRGoal accent2={accent2} />
      <WhyMe accent={accent} />
      <ActionList accent2={accent2} />
      <CTA accent={accent} accent2={accent2} />
      <Footer />
      <TweaksUI />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

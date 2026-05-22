// ============ HERO ============
function Hero({ accent }) {
  const scrollTo = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <section style={{ position: "relative", overflow: "hidden", paddingTop: 96, paddingBottom: 110, background: "var(--bg)" }}>
      <div className="dot-bg" style={{ position: "absolute", inset: 0, opacity: 0.5, maskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)" }} />
      <div style={{ position: "absolute", right: "-20%", top: "-10%", width: 700, height: 700, background: `radial-gradient(circle, ${accent}22 0%, transparent 60%)`, pointerEvents: "none" }} />
      <div className="wrap" style={{ position: "relative" }}>
        {/* tiny status row */}
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 36, flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999, border: "1px solid var(--line)", background: "var(--bg)", fontSize: 12, fontWeight: 600 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--emerald)", boxShadow: "0 0 0 4px var(--emerald-soft)" }} />
              MVP開発中 ・ 2026.05 — 現在地
            </span>
            <span className="eyebrow">A founder's roadmap / v1.0</span>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <h1 style={{
            fontFamily: '"Zen Kaku Gothic New", "Noto Sans JP", sans-serif',
            fontWeight: 900,
            fontSize: "clamp(44px, 7.2vw, 104px)",
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
            margin: "0 0 28px",
            maxWidth: "14ch",
          }}>
            個人店から、<br/>
            <span style={{ color: accent }}>エンタメ施設</span>へ。
          </h1>
        </Reveal>

        <Reveal delay={2}>
          <p style={{ fontSize: "clamp(18px, 2.1vw, 24px)", lineHeight: 1.55, color: "var(--ink-2)", margin: "0 0 18px", maxWidth: 720, fontWeight: 500 }}>
            5年で月商<span className="num" style={{ fontWeight: 800, color: "var(--ink)" }}>1,500</span>万円を目指す、<br/>ひとり起業ロードマップ。
          </p>
        </Reveal>

        <Reveal delay={3}>
          <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--ink-3)", margin: "0 0 44px", maxWidth: 620 }}>
            初期投資ゼロ。プログラミング1本で、地域の個人店<span className="num" style={{ fontWeight: 700, color: "var(--ink-2)" }}>200万軒</span>を救い、その先に<span style={{ color: "var(--emerald)", fontWeight: 700 }}>VR体験施設</span>を作る。
          </p>
        </Reveal>

        <Reveal delay={4}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 88 }}>
            <button className="btn btn-primary" onClick={scrollTo("roadmap")}>
              ロードマップを見る <Icon name="arrow" size={18} />
            </button>
            <button className="btn btn-ghost" onClick={scrollTo("cta")}>
              一緒にやる相談をする
            </button>
          </div>
        </Reveal>

        {/* hero meta strip */}
        <Reveal delay={5}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 0, borderTop: "1px solid var(--line)", paddingTop: 28 }}>
            {[
              { k: "目標月商 / 2030", v: <><span className="num">¥1,500</span><span style={{ fontSize: 14, color: "var(--ink-3)", marginLeft: 4 }}>万</span></> },
              { k: "想定マーケット", v: <><span className="num">200</span><span style={{ fontSize: 14, color: "var(--ink-3)", marginLeft: 4 }}>万軒</span></> },
              { k: "初期投資",       v: <><span className="num">¥0</span></> },
              { k: "想定稼働 / 週",  v: <><span className="num">20–30</span><span style={{ fontSize: 14, color: "var(--ink-3)", marginLeft: 4 }}>h</span></> },
            ].map((x, i) => (
              <div key={i} style={{ padding: "0 18px 0 0", borderLeft: i === 0 ? "none" : "1px solid var(--line)", paddingLeft: i === 0 ? 0 : 22 }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>{x.k}</div>
                <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: "-0.01em" }}>{x.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

window.Hero = Hero;

// ============ Section 2: Why now ============
function WhyNow() {
  const reasons = [
    {
      n: "01",
      title: "個人店200万軒の、空白市場。",
      body: "大手SaaSは月¥10,000で個人店には高すぎる。個人店は月¥3,000なら払える。誰も、ここを取りに行ってない。",
      stat: { k: "未取得マーケット", v: "200万軒", sub: "全国の個人店事業者" },
      icon: "store",
    },
    {
      n: "02",
      title: "既存LINE予約Botの、致命的弱点。",
      body: "客の約50%がLINE追加後すぐブロック。Webファースト＋LINE任意の設計で、客を1人も逃さない。",
      stat: { k: "LINE Bot のブロック率", v: "50%", sub: "→ 自社設計で 0% に" },
      icon: "block",
    },
    {
      n: "03",
      title: "AI時代の、ひとり起業の好機。",
      body: "かつて10人必要だった機能が、1人＋AIで作れる時代。プログラミング1本で大手と互角に戦える。",
      stat: { k: "想定チームサイズ", v: "1人＋AI", sub: "= 旧来の10人相当" },
      icon: "spark",
    },
  ];
  return (
    <Section id="why">
      <SectionHead num="§ 02" kicker="Why now" title="なぜ、いま、これを？" sub="3つの空白が同時に開いている。動くなら、いま。" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginTop: 56 }}>
        {reasons.map((r, i) => (
          <Reveal key={r.n} delay={Math.min(i + 1, 4)}>
            <article className="card" style={{ padding: 28, height: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="num" style={{ fontWeight: 800, fontSize: 13, color: "var(--ink-3)" }}>{r.n}</span>
                  <span style={{ width: 28, height: 1, background: "var(--line-2)" }} />
                </div>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--ink-2)" }}>
                  <Icon name={r.icon} size={22} />
                </div>
              </div>

              <h3 style={{ fontSize: 22, lineHeight: 1.35, fontWeight: 800, margin: 0, letterSpacing: "-0.01em" }}>{r.title}</h3>

              <p style={{ color: "var(--ink-3)", fontSize: 14.5, lineHeight: 1.8, margin: 0, flex: 1 }}>{r.body}</p>

              <div style={{ borderTop: "1px dashed var(--line-2)", paddingTop: 18, marginTop: "auto" }}>
                <div className="eyebrow" style={{ marginBottom: 6 }}>{r.stat.k}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.02em" }} className="num">{r.stat.v}</span>
                  <span style={{ fontSize: 12, color: "var(--ink-3)" }}>{r.stat.sub}</span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ============ Section 3: Product ============
function Product({ accent, accent2 }) {
  const rows = [
    { k: "顧客のハードル",  a: "LINE追加必須",       b: "Web予約のみ",    win: "b" },
    { k: "ブロック離脱率",  a: "約50%",              b: "0%",             win: "b" },
    { k: "若年層対応",     a: "苦手",               b: "得意",            win: "b" },
    { k: "管理画面",       a: "店舗ごとにバラバラ",    b: "統一UIで誰でも",   win: "b" },
    { k: "月額価格",       a: "¥10,000〜",          b: "¥3,000〜",        win: "b" },
  ];
  const plans = [
    { name: "スタート",   price: 3000,  init: 20000, tag: "小規模・1店舗", features: ["Web予約フォーム", "メール通知", "管理画面（1店舗）"], highlight: false },
    { name: "スタンダード", price: 6000,  init: 40000, tag: "おすすめ",      features: ["スタートの全機能", "LINE任意連携", "顧客リスト機能", "複数スタッフ"], highlight: true  },
    { name: "プロ",       price: 10000, init: 80000, tag: "多店舗・本格運用", features: ["スタンダードの全機能", "複数店舗対応", "売上ダッシュボード", "API連携"], highlight: false },
  ];
  return (
    <Section id="product" bg="var(--bg-2)">
      <SectionHead num="§ 03" kicker="The product" title={<>Webファースト型、<br/>店舗予約システム。</>} sub="LINEを任意化し、Webで全員を取りこぼさない。価格は1/3、機能は本気。" />

      {/* Comparison table */}
      <Reveal delay={1}>
      <div className="card elev" style={{ marginTop: 56, padding: 0, overflow: "hidden", background: "var(--bg)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1.1fr", borderBottom: "1px solid var(--line)" }}>
          <div style={{ padding: "22px 28px" }} className="eyebrow">比較</div>
          <div style={{ padding: "22px 28px", borderLeft: "1px solid var(--line)" }}>
            <div className="eyebrow" style={{ marginBottom: 4 }}>競合</div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>既存LINE予約Bot</div>
          </div>
          <div style={{ padding: "22px 28px", borderLeft: "1px solid var(--line)", background: `${accent}08` }}>
            <div className="eyebrow" style={{ marginBottom: 4, color: accent }}>当プロダクト</div>
            <div style={{ fontWeight: 800, fontSize: 16, color: accent }}>Webファースト型</div>
          </div>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1.1fr", borderBottom: i === rows.length - 1 ? "none" : "1px solid var(--line)" }}>
            <div style={{ padding: "18px 28px", fontWeight: 700, fontSize: 14 }}>{r.k}</div>
            <div style={{ padding: "18px 28px", borderLeft: "1px solid var(--line)", color: "var(--ink-3)", fontSize: 14.5 }}>
              <span style={{ textDecoration: "line-through", textDecorationColor: "var(--ink-3)", textDecorationThickness: 1 }}>{r.a}</span>
            </div>
            <div style={{ padding: "18px 28px", borderLeft: "1px solid var(--line)", background: `${accent}08`, color: "var(--ink)", fontWeight: 700, fontSize: 14.5, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: accent2 }}><Icon name="check" size={16} stroke={2.4} /></span>
              {r.b}
            </div>
          </div>
        ))}
      </div>
      </Reveal>

      {/* Plans */}
      <div style={{ marginTop: 64 }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
            <span className="eyebrow">Pricing</span>
            <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.01em" }}>3つのプラン</h3>
            <span style={{ color: "var(--ink-3)", fontSize: 13 }}>店舗規模に合わせて、現実的な価格で。</span>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i + 1, 4)}>
              <div className={"card" + (p.highlight ? " elev" : "")} style={{
                padding: 28, height: "100%",
                background: p.highlight ? "var(--ink)" : "var(--bg)",
                color: p.highlight ? "var(--bg)" : "var(--ink)",
                borderColor: p.highlight ? "var(--ink)" : "var(--line)",
                position: "relative",
              }}>
                {p.highlight && (
                  <span style={{ position: "absolute", top: -10, left: 22, background: accent2, color: "#0c2d22", fontSize: 11, fontWeight: 800, padding: "5px 10px", borderRadius: 999, letterSpacing: ".06em" }}>
                    RECOMMENDED
                  </span>
                )}
                <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.65, letterSpacing: ".06em", textTransform: "uppercase" }}>{p.tag}</div>
                <div style={{ fontSize: 26, fontWeight: 900, marginTop: 6, letterSpacing: "-0.01em" }}>{p.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 18 }}>
                  <span className="num" style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.03em" }}>¥{p.price.toLocaleString()}</span>
                  <span style={{ opacity: 0.65, fontSize: 14 }}>/ 月</span>
                </div>
                <div style={{ fontSize: 12.5, opacity: 0.65, marginTop: 4 }}>初期費用 <span className="num">¥{p.init.toLocaleString()}</span></div>
                <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 0", display: "grid", gap: 10 }}>
                  {p.features.map((f, j) => (
                    <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14 }}>
                      <span style={{ color: p.highlight ? accent2 : accent, marginTop: 2 }}><Icon name="check" size={14} stroke={2.5} /></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

window.WhyNow = WhyNow;
window.Product = Product;

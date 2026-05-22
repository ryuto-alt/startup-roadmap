// ============ Section 6: VR final goal ============
function VRGoal({ accent2 }) {
  const concepts = [
    { icon: "store",    title: "30〜50坪の小規模施設", body: "1号店は身軽に。固定費を抑え、検証から始める。" },
    { icon: "vr",       title: "体験＋飲食の融合フォーマット", body: "VR体験と、その世界観に合わせた飲食を1セットで提供。" },
    { icon: "spark",    title: "例：VR縄文時代体験 × 当時の食事カフェ", body: "テーマ性のある体験で、SNS拡散と単価向上を狙う。" },
    { icon: "chart",    title: "客単価 ¥3,000〜¥5,000、若年層・観光客", body: "Phase 1-3の個人店ネットワークで送客の地盤を作る。" },
  ];
  return (
    <Section id="vr" bg="var(--ink)" style={{ color: "var(--bg)", borderTop: "1px solid var(--ink)" }}>
      <div style={{ position: "relative" }}>
        <div className="grid-bg" style={{ position: "absolute", inset: -120, opacity: 0.06, pointerEvents: "none" }} />

        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr", gap: 0 }}>
          <Reveal>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontFamily: "Inter, monospace", fontWeight: 700, fontSize: 12, color: "rgba(255,255,255,.55)" }}>§ 06</span>
              <span style={{ width: 28, height: 1, background: "rgba(255,255,255,.3)" }} />
              <span className="eyebrow" style={{ color: "rgba(255,255,255,.6)" }}>The final goal · Phase 4</span>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <h2 style={{ fontFamily: '"Zen Kaku Gothic New", "Noto Sans JP", sans-serif', fontWeight: 900, fontSize: "clamp(36px, 5.4vw, 72px)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "16px 0 24px", maxWidth: "14ch" }}>
              データの先に、<br/><span style={{ color: accent2 }}>リアルな体験</span>を。
            </h2>
          </Reveal>

          <Reveal delay={2}>
            <p style={{ fontSize: 18, lineHeight: 1.85, maxWidth: 640, color: "rgba(255,255,255,.78)", margin: "0 0 56px" }}>
              Phase 1-3で築いた個人店との繋がりは、ただの顧客リストではない。Phase 4のエンタメ事業を可能にする<strong style={{ color: "white" }}>地盤そのもの</strong>。SaaSは、より大きな構想への入り口。
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 0, border: "1px solid rgba(255,255,255,.12)", borderRadius: 18, overflow: "hidden" }}>
            {concepts.map((c, i) => (
              <Reveal key={i} delay={Math.min(i + 1, 4)}>
                <div style={{
                  padding: 28,
                  borderRight: "1px solid rgba(255,255,255,.08)",
                  borderBottom: "1px solid rgba(255,255,255,.08)",
                  height: "100%",
                  background: "rgba(255,255,255,.02)",
                }}>
                  <div style={{ width: 42, height: 42, borderRadius: 11, background: "rgba(255,255,255,.06)", display: "grid", placeItems: "center", color: accent2, marginBottom: 18 }}>
                    <Icon name={c.icon} size={22} />
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4, letterSpacing: "-0.01em", marginBottom: 8 }}>{c.title}</div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.75, color: "rgba(255,255,255,.62)" }}>{c.body}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ============ Section 7: Why I can do this ============
function WhyMe({ accent }) {
  const points = [
    {
      n: "01",
      title: "プログラミング・Web開発の実装力",
      body: "外注ゼロで内製可能。Next.js、TypeScript、Supabaseまで、本職レベルで書ける。だから初期投資¥0スタートが現実的。",
      meter: { label: "外注比率", value: "0%" },
      icon: "code",
    },
    {
      n: "02",
      title: "週20〜30時間の、確実な稼働時間",
      body: "副業として現実的なペース。短距離走ではなく、5年間走り切れる持久力で計画している。",
      meter: { label: "週あたり稼働", value: "20–30h" },
      icon: "clock",
    },
    {
      n: "03",
      title: "「数字で証明できる」商品設計",
      body: "営業未経験は、商品力でカバー。LINE Botのブロック率50%という具体的な数字を、ゼロにする提案で勝つ。",
      meter: { label: "競合比 顧客離脱", value: "1/∞" },
      icon: "chart",
    },
  ];
  return (
    <Section id="why-me">
      <SectionHead num="§ 07" kicker="Why me" title={<>なぜ、自分にできるのか。</>} sub="勢いの話ではない。実装力 × 時間 × 商品設計、の三脚で立っている計画。" />

      <div style={{ marginTop: 56, display: "grid", gap: 14 }}>
        {points.map((p, i) => (
          <Reveal key={p.n} delay={Math.min(i + 1, 4)}>
            <div className="card" style={{ padding: 28, display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 28, alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <div style={{ width: 60, height: 60, borderRadius: 16, background: "var(--bg-2)", display: "grid", placeItems: "center", color: accent }}>
                  <Icon name={p.icon} size={26} />
                </div>
                <span className="num" style={{ fontWeight: 800, fontSize: 11, color: "var(--ink-3)" }}>{p.n}</span>
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: "-0.01em" }}>{p.title}</h3>
                <p style={{ margin: "8px 0 0", color: "var(--ink-3)", fontSize: 14.5, lineHeight: 1.8, maxWidth: 620 }}>{p.body}</p>
              </div>
              <div style={{ textAlign: "right", borderLeft: "1px solid var(--line)", paddingLeft: 24, alignSelf: "stretch", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 140 }}>
                <div className="eyebrow" style={{ marginBottom: 6 }}>{p.meter.label}</div>
                <div className="num" style={{ fontWeight: 900, fontSize: 28, letterSpacing: "-0.02em", color: accent }}>{p.meter.value}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ============ Section 8: 30-day actions ============
const TASKS = [
  { date: "5/22", label: "（現在地）— 計画整理・ピッチサイト公開", done: true, hereSeed: true },
  { date: "5/28", label: "DB設計完了、Supabaseプロジェクト作成", done: false },
  { date: "6/04", label: "予約フォーム・予約API完成", done: false },
  { date: "6/11", label: "店舗管理画面・カレンダー完成", done: false },
  { date: "6/18", label: "メール通知・LINE任意連携完成", done: false },
  { date: "6/25", label: "デモ環境構築、営業資料作成", done: false },
  { date: "6/30", label: "MVP完成 → 最初の店舗にデモ", done: false, milestone: true },
];

function ActionList({ accent2 }) {
  const total = TASKS.length;
  const doneN = TASKS.filter(t => t.done).length;
  const pct = Math.round((doneN / total) * 100);
  return (
    <Section id="actions" bg="var(--bg-2)">
      <SectionHead num="§ 08" kicker="Next 30 days" title={<>直近30日の、アクション。</>} sub="計画は、今週やることに翻訳されてはじめて意味がある。" />

      <Reveal>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 36, flexWrap: "wrap" }}>
          <Tag color={accent2} bg="var(--emerald-soft)" border="transparent">
            <span style={{ width: 8, height: 8, borderRadius: 99, background: accent2 }} /> 今、ここ ・ 5/22
          </Tag>
          <span style={{ fontSize: 13, color: "var(--ink-3)" }}>
            進捗 <span className="num" style={{ fontWeight: 800, color: "var(--ink)" }}>{doneN}/{total}</span> ・ <span className="num">{pct}%</span>
          </span>
          <div style={{ flex: 1, minWidth: 200, height: 8, borderRadius: 99, background: "var(--line)", overflow: "hidden", maxWidth: 340 }}>
            <div style={{ width: `${pct}%`, height: "100%", background: accent2, borderRadius: 99, transition: "width 1s ease .2s" }} />
          </div>
        </div>
      </Reveal>

      <div className="card elev" style={{ marginTop: 28, padding: 0, background: "var(--bg)" }}>
        {TASKS.map((t, i) => (
          <Reveal key={i} delay={Math.min(i, 4)}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "auto 88px 1fr auto",
              gap: 20, alignItems: "center",
              padding: "18px 24px",
              borderBottom: i === TASKS.length - 1 ? "none" : "1px solid var(--line)",
              background: t.hereSeed ? "var(--emerald-soft)" : "transparent",
              position: "relative",
            }}>
              {/* checkbox */}
              <div style={{
                width: 24, height: 24, borderRadius: 7,
                border: `1.5px solid ${t.done ? accent2 : "var(--line-2)"}`,
                background: t.done ? accent2 : "transparent",
                display: "grid", placeItems: "center",
                color: "white",
                flexShrink: 0,
              }}>
                {t.done && <Icon name="check" size={14} stroke={3} />}
              </div>

              <div className="num" style={{ fontWeight: 800, fontSize: 14, color: t.hereSeed ? accent2 : "var(--ink-2)" }}>{t.date}</div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 15, fontWeight: t.milestone ? 800 : 600, color: t.done ? "var(--ink-3)" : "var(--ink)", textDecoration: t.done && !t.hereSeed ? "line-through" : "none" }}>
                  {t.label}
                </span>
                {t.milestone && <Tag color="var(--blue)" bg="var(--blue-soft)" border="transparent">マイルストーン</Tag>}
                {t.hereSeed && <Tag color={accent2} bg="rgba(255,255,255,.5)" border="transparent"><Icon name="pin" size={11} /> NOW</Tag>}
              </div>

              <div style={{ width: 8, height: 8, borderRadius: 99, background: t.done ? accent2 : "var(--line-2)" }} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ============ Section 9: CTA ============
function CTA({ accent, accent2 }) {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <Section id="cta">
      <div className="card elev" style={{ padding: "clamp(36px, 6vw, 72px)", display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "clamp(28px, 4vw, 56px)", background: "var(--bg)" }}>
        <div>
          <Reveal>
            <div className="eyebrow">§ 09 · Let's talk</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 style={{ fontFamily: '"Zen Kaku Gothic New", sans-serif', fontWeight: 900, fontSize: "clamp(32px, 4.6vw, 52px)", lineHeight: 1.15, letterSpacing: "-0.02em", margin: "12px 0 18px" }}>
              この旅、<br/>一緒に来ませんか？
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p style={{ fontSize: 16, lineHeight: 1.85, color: "var(--ink-2)", margin: "0 0 28px", maxWidth: 480 }}>
              フィードバック、相談、協力、何でも歓迎です。<br/>5分のチャットでも、ランチでも、コードレビューでも。
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div style={{ display: "grid", gap: 14, maxWidth: 460 }}>
              {[
                { i: "spark",  t: "事業のフィードバック", s: "辛口でも歓迎。一番欲しいもの。" },
                { i: "code",   t: "業務委託・社員候補",   s: "Phase 2 から、声をかけます。" },
                { i: "chart",  t: "エンジェル投資",       s: "Phase 3 で創業融資と並走したい。" },
              ].map((x, i) => (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg-2)", display: "grid", placeItems: "center", color: accent }}>
                    <Icon name={x.i} size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{x.t}</div>
                    <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{x.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <form onSubmit={onSubmit} className="card" style={{ padding: 28, background: "var(--bg-2)", borderColor: "var(--line)" }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Contact form</div>
            <label style={{ display: "block", marginBottom: 14 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-2)", display: "block", marginBottom: 6 }}>あなたのメール</span>
              <input
                type="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid var(--line-2)", background: "var(--bg)", color: "var(--ink)", fontSize: 14, fontFamily: "inherit" }}
              />
            </label>
            <label style={{ display: "block", marginBottom: 18 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-2)", display: "block", marginBottom: 6 }}>メッセージ（任意）</span>
              <textarea
                rows="4"
                value={msg} onChange={(e) => setMsg(e.target.value)}
                placeholder="気軽にどうぞ。"
                style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid var(--line-2)", background: "var(--bg)", color: "var(--ink)", fontSize: 14, fontFamily: "inherit", resize: "vertical" }}
              />
            </label>

            {sent ? (
              <div style={{ padding: "14px 16px", borderRadius: 10, background: "var(--emerald-soft)", color: "#0c5a3a", fontSize: 13.5, display: "flex", gap: 10, alignItems: "center" }}>
                <Icon name="check" size={18} stroke={2.5} color={accent2} />
                ありがとうございます！数日中に返信します。
              </div>
            ) : (
              <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                <Icon name="mail" size={16} /> 送信する
              </button>
            )}
            <div style={{ marginTop: 14, fontSize: 11.5, color: "var(--ink-3)", textAlign: "center" }}>
              または直接 <span className="mono" style={{ color: "var(--ink-2)", fontWeight: 700 }}>your@email.com</span> まで
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

// ============ Footer ============
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "36px 0 60px", color: "var(--ink-3)", fontSize: 13 }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ width: 24, height: 24, borderRadius: 7, background: "var(--ink)", display: "grid", placeItems: "center", color: "var(--bg)", fontWeight: 900, fontFamily: "Inter", fontSize: 13 }}>個</span>
          <span>個人店からエンタメ施設へ。</span>
        </div>
        <div className="num" style={{ fontSize: 12 }}>
          2026.05 作成 ・ Updated 毎月 ・ v1.0
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 12 }}>
          {["X / Twitter", "GitHub", "note", "Email"].map((x) => (
            <a key={x} href="#" style={{ color: "var(--ink-2)", textDecoration: "none", fontWeight: 700 }}>{x}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { VRGoal, WhyMe, ActionList, CTA, Footer });

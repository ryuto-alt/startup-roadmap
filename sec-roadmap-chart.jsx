// ============ Section 4: Roadmap (vertical timeline with accordion) ============
const PHASES = [
  {
    n: "Phase 0", date: "2026.05 — 06", name: "準備期", tagline: "MVPを、ひとりで作る。",
    bullets: ["コア機能の設計・実装", "Supabase + Next.js でベース構築", "デモ環境と営業資料の準備"],
    metrics: [{ k: "投資", v: "¥0" }, { k: "店舗数", v: "0" }, { k: "状態", v: "開発中" }],
    color: "var(--ink-3)", active: false,
  },
  {
    n: "Phase 1", date: "2026.07 — 2027.03", name: "実績ゼロ突破", tagline: "最初の20店舗を、足で取る。",
    bullets: ["地域の個人店に直接アプローチ", "初期は割引・無料導入も検討", "改善サイクルを高速で回す"],
    metrics: [{ k: "店舗数", v: "20" }, { k: "月商", v: "¥20万" }, { k: "形態", v: "個人" }],
    color: "var(--ink-2)", active: false,
  },
  {
    n: "Phase 2", date: "2027.04 — 2028.03", name: "スケール期", tagline: "100店舗に乗せる。法人化する。",
    bullets: ["紹介・口コミの仕組みを設計", "業務委託メンバーをアサイン", "法人化で信用力を確保"],
    metrics: [{ k: "店舗数", v: "100" }, { k: "月商", v: "¥150万" }, { k: "形態", v: "法人化" }],
    color: "var(--blue)", active: false,
  },
  {
    n: "Phase 3", date: "2028.04 — 2029.03", name: "SaaS化＆資金調達", tagline: "300店舗、創業融資、加速。",
    bullets: ["セルフサーブを設計、CACを下げる", "創業融資 ¥1,000万 を調達", "VR施設に向けた仕込み開始"],
    metrics: [{ k: "店舗数", v: "300" }, { k: "月商", v: "¥500万" }, { k: "融資", v: "¥1,000万" }],
    color: "var(--blue)", active: false,
  },
  {
    n: "Phase 4", date: "2029.04 — 2031.03", name: "VR施設開業", tagline: "データの先に、リアルな体験を。",
    bullets: ["小規模VR体験施設1号店を出店", "Phase 1-3で培った個人店ネットワークを活用", "体験＋飲食の融合フォーマット"],
    metrics: [{ k: "店舗数", v: "500" }, { k: "月商", v: "¥1,500万" }, { k: "新規事業", v: "VR施設" }],
    color: "var(--emerald)", active: true,
  },
];

function Roadmap() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="roadmap">
      <SectionHead num="§ 04" kicker="The 5-year roadmap" title={<>5年で、ここまで行く。</>} sub="各フェーズをタップして詳細を開いてください。すべてのフェーズが、次のフェーズへの伏線です。" />

      <div style={{ marginTop: 64, position: "relative" }}>
        {/* connecting line */}
        <div style={{ position: "absolute", left: 22, top: 16, bottom: 16, width: 2, background: "linear-gradient(to bottom, var(--line-2), var(--blue), var(--emerald))", borderRadius: 2 }} />

        <div style={{ display: "grid", gap: 16 }}>
          {PHASES.map((p, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={p.n} delay={Math.min(i, 4)}>
                <div style={{ position: "relative", paddingLeft: 60 }}>
                  {/* node */}
                  <div aria-hidden="true" style={{
                    position: "absolute", left: 8, top: 18,
                    width: 30, height: 30, borderRadius: 99,
                    background: "var(--bg)", border: `2px solid ${p.color}`,
                    display: "grid", placeItems: "center", color: p.color,
                    boxShadow: p.active ? `0 0 0 6px ${p.color}22` : "none",
                  }}>
                    <span className="num" style={{ fontWeight: 800, fontSize: 11 }}>{i}</span>
                  </div>

                  <article className="card" style={{
                    overflow: "hidden",
                    borderColor: isOpen ? p.color : "var(--line)",
                  }}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      style={{
                        width: "100%", textAlign: "left",
                        background: "transparent", border: "none", color: "inherit",
                        padding: "20px 24px", display: "grid",
                        gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 16,
                        cursor: "pointer", fontFamily: "inherit",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <span style={{ fontWeight: 800, color: p.color, fontSize: 13, letterSpacing: ".04em" }}>{p.n}</span>
                          <span className="num" style={{ fontSize: 12, color: "var(--ink-3)" }}>{p.date}</span>
                          {p.active && <Tag color="var(--emerald)" bg="var(--emerald-soft)" border="transparent">North star</Tag>}
                        </div>
                        <h3 style={{ margin: "6px 0 0", fontSize: 22, fontWeight: 800, letterSpacing: "-0.01em" }}>{p.name}</h3>
                      </div>
                      <div style={{ color: "var(--ink-3)", fontSize: 14, paddingLeft: 12, borderLeft: "1px solid var(--line)", display: "none" }} className="phase-tag">
                        {p.tagline}
                      </div>
                      <div style={{
                        width: 36, height: 36, borderRadius: 99,
                        border: "1px solid var(--line-2)", display: "grid", placeItems: "center",
                        transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .25s ease",
                      }}>
                        <Icon name="down" size={16} />
                      </div>
                    </button>

                    {isOpen && (
                      <div style={{ borderTop: "1px solid var(--line)", padding: "22px 24px 26px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28 }}>
                        <div>
                          <div className="eyebrow" style={{ marginBottom: 12 }}>主な動き</div>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                            {p.bullets.map((b, j) => (
                              <li key={j} style={{ display: "flex", gap: 12, fontSize: 14.5, lineHeight: 1.7 }}>
                                <span style={{ color: p.color, marginTop: 4 }}><Icon name="dot" size={10} /></span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                          <div style={{ marginTop: 18, fontSize: 14, color: "var(--ink-3)", fontStyle: "italic", borderLeft: `3px solid ${p.color}`, paddingLeft: 12 }}>
                            “{p.tagline}”
                          </div>
                        </div>
                        <div style={{ background: "var(--bg-2)", borderRadius: 12, padding: 18, display: "grid", gap: 14, alignContent: "start" }}>
                          <div className="eyebrow">目標</div>
                          {p.metrics.map((m, j) => (
                            <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: j === p.metrics.length - 1 ? "none" : "1px dashed var(--line-2)", paddingBottom: 10 }}>
                              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-3)" }}>{m.k}</span>
                              <span className="num" style={{ fontSize: 22, fontWeight: 800, color: p.color, letterSpacing: "-0.01em" }}>{m.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

// ============ Section 5: Revenue chart ============
function RevenueChart({ accent, accent2 }) {
  const data = [
    { y: "2026", m: 20,   stores: 20 },
    { y: "2027", m: 150,  stores: 100 },
    { y: "2028", m: 500,  stores: 300 },
    { y: "2029", m: 900,  stores: 400 },
    { y: "2030", m: 1500, stores: 500 },
  ];
  const W = 880, H = 360, PAD = { l: 56, r: 24, t: 28, b: 48 };
  const max = 1600;
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const stepX = innerW / (data.length - 1);
  const yFor = (v) => PAD.t + innerH - (v / max) * innerH;
  const xFor = (i) => PAD.l + i * stepX;

  const path = data.map((d, i) => `${i === 0 ? "M" : "L"} ${xFor(i)} ${yFor(d.m)}`).join(" ");
  const area = `${path} L ${xFor(data.length - 1)} ${yFor(0)} L ${xFor(0)} ${yFor(0)} Z`;

  const ticks = [0, 400, 800, 1200, 1600];

  const [ref, seen] = useInView();

  return (
    <Section id="growth" bg="var(--bg-2)">
      <SectionHead num="§ 05" kicker="Revenue trajectory" title={<>月商の、5年カーブ。</>} sub="2030年度に月商¥1,500万。500店舗 × 月¥3,000の積み上げの結果。" />

      <Reveal>
      <div ref={ref} className="card elev" style={{ marginTop: 56, padding: "32px 28px", background: "var(--bg)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16, flexWrap: "wrap", gap: 18 }}>
          <div>
            <div className="eyebrow">FY 2030 target</div>
            <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              <span style={{ fontSize: 22, fontWeight: 700, opacity: .6 }}>月商</span> <CountUp value={1500} prefix="¥" suffix="万" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <Legend swatch={accent} label="月商（万円）" />
            <Legend swatch={accent2} label="累計店舗数" />
          </div>
        </div>

        <div style={{ position: "relative", width: "100%", overflowX: "auto" }} className="no-bar">
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 600, height: "auto", display: "block" }}>
            {/* y gridlines */}
            {ticks.map((t) => (
              <g key={t}>
                <line x1={PAD.l} x2={W - PAD.r} y1={yFor(t)} y2={yFor(t)} stroke="var(--line)" strokeDasharray={t === 0 ? "0" : "3 4"} />
                <text x={PAD.l - 10} y={yFor(t) + 4} textAnchor="end" fontSize="11" fill="var(--ink-3)" fontFamily="Inter">{t.toLocaleString()}</text>
              </g>
            ))}

            {/* area + path */}
            <path d={area} fill={`${accent}1a`} style={{ transition: "opacity 1.4s ease .2s", opacity: seen ? 1 : 0 }} />
            <path d={path} fill="none" stroke={accent} strokeWidth={2.5}
              strokeDasharray="2400" strokeDashoffset={seen ? 0 : 2400}
              style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.2,.6,.2,1)" }}
            />

            {/* bars (stores) - thin */}
            {data.map((d, i) => {
              const bw = 14;
              const bh = (d.stores / 600) * innerH * 0.6;
              const bx = xFor(i) - bw / 2;
              const by = PAD.t + innerH - bh;
              return (
                <g key={i}>
                  <rect x={bx} y={seen ? by : PAD.t + innerH} width={bw} height={seen ? bh : 0}
                        fill={accent2} opacity={0.18} rx="3"
                        style={{ transition: `all 1.1s ease ${0.3 + i * 0.08}s` }} />
                </g>
              );
            })}

            {/* points + labels */}
            {data.map((d, i) => (
              <g key={i} transform={`translate(${xFor(i)}, ${yFor(d.m)})`} style={{ opacity: seen ? 1 : 0, transition: `opacity .5s ease ${0.6 + i * 0.1}s` }}>
                <circle r="6" fill="var(--bg)" stroke={accent} strokeWidth="2.5" />
                <circle r="2" fill={accent} />
                <text y="-14" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink)" fontFamily="Inter">
                  ¥{d.m >= 100 ? `${(d.m/100).toFixed(d.m % 100 === 0 ? 0 : 1)}k万` : `${d.m}万`}
                </text>
              </g>
            ))}

            {/* x axis labels */}
            {data.map((d, i) => (
              <g key={i}>
                <text x={xFor(i)} y={H - 20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-2)" fontFamily="Inter">FY{d.y}</text>
                <text x={xFor(i)} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--ink-3)" fontFamily="Inter">{d.stores}店舗</text>
              </g>
            ))}
          </svg>
        </div>

        {/* sub strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0, borderTop: "1px solid var(--line)", marginTop: 22, paddingTop: 18 }}>
          {data.map((d, i) => (
            <div key={i} style={{ borderLeft: i === 0 ? "none" : "1px solid var(--line)", padding: "0 8px" }}>
              <div className="eyebrow" style={{ fontSize: 10 }}>FY{d.y}</div>
              <div className="num" style={{ fontWeight: 800, fontSize: 16, marginTop: 4 }}>{d.stores}<span style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 700 }}>店</span></div>
            </div>
          ))}
        </div>
      </div>
      </Reveal>
    </Section>
  );
}

function Legend({ swatch, label }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--ink-2)", fontWeight: 600 }}>
      <span style={{ width: 14, height: 4, borderRadius: 2, background: swatch }} />
      {label}
    </span>
  );
}

Object.assign(window, { Roadmap, RevenueChart });

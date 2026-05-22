// shared utilities + small components
const { useEffect, useRef, useState, useMemo } = React;

// -------- IntersectionObserver hook for fade-in
function useInView(opts = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { setSeen(true); obs.disconnect(); }
      });
    }, { threshold: 0.15, ...opts });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, seen];
}

// Reveal wrapper: fades children into view
function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const [ref, seen] = useInView();
  const dClass = delay ? ` d${delay}` : "";
  return (
    <Tag ref={ref} className={`reveal${seen ? " in" : ""}${dClass} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// CountUp on first view
function CountUp({ value, duration = 1400, prefix = "", suffix = "", decimals = 0 }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    let raf;
    const step = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, value, duration]);
  const f = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString();
  return <span ref={ref} className="num">{prefix}{f}{suffix}</span>;
}

// Section header with eyebrow + number
function SectionHead({ num, kicker, title, sub, align = "left" }) {
  return (
    <div style={{ textAlign: align, maxWidth: align === "center" ? 760 : "none", margin: align === "center" ? "0 auto" : 0 }}>
      <Reveal>
        <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: align === "center" ? "center" : "flex-start" }}>
          <span className="sec-num">{num}</span>
          <span style={{ width: 28, height: 1, background: "var(--line-2)" }} />
          <span className="eyebrow">{kicker}</span>
        </div>
      </Reveal>
      <Reveal delay={1}><h2 className="sec-title">{title}</h2></Reveal>
      {sub && <Reveal delay={2}><p className="sec-sub" style={{ marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0 }}>{sub}</p></Reveal>}
    </div>
  );
}

// Section wrapper with padding
function Section({ id, children, bg, style }) {
  return (
    <section id={id} style={{ padding: "120px 0", background: bg || "transparent", borderTop: "1px solid var(--line)", ...style }}>
      <div className="wrap">{children}</div>
    </section>
  );
}

// Small icon set — simple line glyphs
function Icon({ name, size = 22, stroke = 1.6, color = "currentColor" }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "store":     return <svg {...p}><path d="M3 9l1.5-4h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>;
    case "block":     return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M5 5l14 14"/></svg>;
    case "spark":     return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/></svg>;
    case "arrow":     return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "check":     return <svg {...p}><path d="M4 12l5 5L20 6"/></svg>;
    case "circle":    return <svg {...p}><circle cx="12" cy="12" r="8"/></svg>;
    case "calendar":  return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>;
    case "code":      return <svg {...p}><path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/></svg>;
    case "clock":     return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "chart":     return <svg {...p}><path d="M4 20V8M10 20V4M16 20v-9M22 20H2"/></svg>;
    case "vr":        return <svg {...p}><rect x="2.5" y="7" width="19" height="10" rx="3"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="12" r="2"/></svg>;
    case "mail":      return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>;
    case "down":      return <svg {...p}><path d="M6 9l6 6 6-6"/></svg>;
    case "plus":      return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus":     return <svg {...p}><path d="M5 12h14"/></svg>;
    case "dot":       return <svg {...p}><circle cx="12" cy="12" r="3" fill={color} stroke="none"/></svg>;
    case "pin":       return <svg {...p}><path d="M12 21s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="8.5" r="2.5"/></svg>;
    default: return null;
  }
}

// A subtle ticker badge
function Tag({ children, color = "var(--ink-2)", bg = "var(--bg-2)", border }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "5px 10px", borderRadius: 999,
      background: bg, color,
      border: border ? `1px solid ${border}` : "1px solid var(--line)",
      fontSize: 12, fontWeight: 600, letterSpacing: ".02em",
      whiteSpace: "nowrap"
    }}>{children}</span>
  );
}

Object.assign(window, { useInView, Reveal, CountUp, SectionHead, Section, Icon, Tag });

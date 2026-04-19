import { useEffect, useRef, useState, useCallback } from "react";

// ─── Palette & tokens ────────────────────────────────────────────────────────
const C = {
  bg: "#08090d",
  bgGrid: "rgba(255,255,255,0.025)",
  surface: "#0f1117",
  border: "rgba(255,255,255,0.07)",
  line: "rgba(148,163,184,0.35)",
  lineBright: "rgba(148,163,184,0.6)",
  dot: "#94a3b8",
  dotGlow: "#f0b429",
  labelBg: "rgba(15,17,23,0.9)",
  labelBorder: "rgba(148,163,184,0.18)",
  text: "#e2e8f0",
  textMuted: "rgba(148,163,184,0.65)",
  accent: "#f0b429",
  accentDim: "rgba(240,180,41,0.12)",
  cubeFace1: "#141720",
  cubeFace2: "#1a1f2e",
  cubeFace3: "#0f1219",
  cubeEdge: "rgba(148,163,184,0.2)",
  cubeGlow: "rgba(240,180,41,0.08)",
};

// ─── Feature nodes config ─────────────────────────────────────────────────────
const NODES = [
  { id: "forecasting", label: "Forecasting", ax: 148, ay: 128, align: "left" },
  { id: "erp", label: "ERP Integration", ax: 648, ay: 108, align: "right" },
  { id: "logistics", label: "Logistics", ax: 716, ay: 310, align: "right" },
  { id: "risk", label: "Risk & Alerts", ax: 662, ay: 530, align: "right" },
  { id: "simulation", label: "Scenario Simulation", ax: 420, ay: 622, align: "center" },
  { id: "inventory", label: "Inventory", ax: 148, ay: 532, align: "left" },
  { id: "insights", label: "AI Insights", ax: 90, ay: 310, align: "left" },
  { id: "analytics", label: "Analytics", ax: 192, ay: 440, align: "left" },
];

const CX = 400;
const CY = 330;

function getPath(ax, ay) {
  const mx = ax + (CX - ax) * 0.52;
  const my = ay + (CY - ay) * 0.52;

  const useHFirst = Math.abs(ax - CX) > Math.abs(ay - CY);
  let ex;
  let ey;

  if (useHFirst) {
    ex = mx;
    ey = ay;
  } else {
    ex = ax;
    ey = my;
  }

  const angle = Math.atan2(ay - CY, ax - CX);
  const r = 92;
  const tx = CX + Math.cos(angle) * r;
  const ty = CY + Math.sin(angle) * r;

  return `M ${ax} ${ay} L ${ex} ${ey} L ${tx} ${ty}`;
}

// ─── Closed cargo cube ────────────────────────────────────────────────────────
function CentralCube({ floatY }) {
  const top = [
    [100, 28],
    [158, 58],
    [100, 88],
    [42, 58],
  ];

  const left = [
    [42, 58],
    [100, 88],
    [100, 148],
    [42, 118],
  ];

  const right = [
    [158, 58],
    [100, 88],
    [100, 148],
    [158, 118],
  ];

  const tape = [
    [100, 40],
    [116, 48],
    [100, 75],
    [84, 67],
  ];

  const pts = (arr) => arr.map((p) => p.join(",")).join(" ");

  return (
    <svg
      viewBox="0 0 200 200"
      style={{
        width: "100%",
        height: "100%",
        transform: `translateY(${floatY}px)`,
        transition: "transform 0.1s linear",
        filter:
          "drop-shadow(0 0 32px rgba(240,180,41,0.12)) drop-shadow(0 10px 30px rgba(0,0,0,0.55))",
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient id="topFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#202842" />
          <stop offset="100%" stopColor="#151a25" />
        </linearGradient>

        <linearGradient id="leftFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d1018" />
          <stop offset="100%" stopColor="#090c12" />
        </linearGradient>

        <linearGradient id="rightFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2030" />
          <stop offset="100%" stopColor="#0c1018" />
        </linearGradient>

        <linearGradient id="tapeFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(240,180,41,0.75)" />
          <stop offset="100%" stopColor="rgba(240,180,41,0.35)" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="162" rx="62" ry="14" fill="rgba(240,180,41,0.045)" />

      <polygon points={pts(left)} fill="url(#leftFace)" stroke={C.cubeEdge} strokeWidth="0.8" />
      <polygon points={pts(right)} fill="url(#rightFace)" stroke={C.cubeEdge} strokeWidth="0.8" />
      <polygon points={pts(top)} fill="url(#topFace)" stroke={C.cubeEdge} strokeWidth="0.8" />

      <polygon
        points={pts(top)}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      <polygon
        points={pts(tape)}
        fill="url(#tapeFill)"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="0.5"
      />

      <line
        x1="100"
        y1="28"
        x2="100"
        y2="148"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="1"
      />

      <line
        x1="42"
        y1="58"
        x2="158"
        y2="58"
        stroke="rgba(240,180,41,0.06)"
        strokeWidth="1"
      />

      <g stroke="rgba(240,180,41,0.22)" strokeWidth="0.55" fill="none">
        <line x1="90" y1="54" x2="110" y2="54" />
        <line x1="100" y1="46" x2="100" y2="66" />
        <circle cx="100" cy="54" r="2.6" fill="rgba(240,180,41,0.08)" />
      </g>

      <g stroke="rgba(148,163,184,0.14)" strokeWidth="0.5" fill="none">
        <line x1="62" y1="78" x2="62" y2="112" />
        <line x1="138" y1="78" x2="138" y2="112" />
        <line x1="62" y1="92" x2="74" y2="92" />
        <line x1="138" y1="92" x2="126" y2="92" />
      </g>

      {[top[0], top[1], top[2], top[3], [100, 148]].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="1.7" fill={C.accent} opacity="0.22" />
      ))}
    </svg>
  );
}

function FeatureNode({ node, visible, index }) {
  const path = getPath(node.ax, node.ay);
  const delay = 0.4 + index * 0.12;

  return (
    <g style={{ opacity: visible ? 1 : 0, transition: `opacity 0.6s ease ${delay}s` }}>
      <path
        d={path}
        fill="none"
        stroke={C.line}
        strokeWidth="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 220,
          strokeDashoffset: visible ? 0 : 220,
          transition: `stroke-dashoffset 1.1s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
        }}
      />
      <circle cx={node.ax} cy={node.ay} r="2.5" fill={C.dot} opacity="0.7" />
      <circle
        cx={node.ax}
        cy={node.ay}
        r="5"
        fill="none"
        stroke={C.dot}
        strokeWidth="0.6"
        opacity="0.25"
        style={{
          animation: `pulse-ring 3s ease-in-out ${delay + 1}s infinite`,
        }}
      />
      <circle cx={node.ax} cy={node.ay} r="1.2" fill={C.accent} opacity="0.7" />
    </g>
  );
}

function FeatureLabel({ node, visible, index, svgRect }) {
  if (!svgRect) return null;

  const delay = 0.6 + index * 0.12;
  const scaleX = svgRect.width / 800;
  const scaleY = svgRect.height / 700;
  const px = svgRect.left + node.ax * scaleX;
  const py = svgRect.top + node.ay * scaleY;

  const offsetX = node.align === "right" ? 14 : node.align === "left" ? -14 : 0;
  const offsetY = node.align === "center" ? 14 : -10;

  const transform =
    node.align === "right"
      ? "translateX(0)"
      : node.align === "left"
        ? "translateX(-100%)"
        : "translateX(-50%)";

  return (
    <div
      style={{
        position: "fixed",
        left: px + offsetX,
        top: py + offsetY,
        transform,
        opacity: visible ? 1 : 0,
        translate: visible ? "0 0" : `0 ${node.align === "center" ? "6px" : "-4px"}`,
        transition: `opacity 0.7s ease ${delay}s, translate 0.7s ease ${delay}s`,
        pointerEvents: "none",
        zIndex: 10,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          fontFamily: "'DM Mono', 'Fira Code', 'Courier New', monospace",
          fontSize: "clamp(9px, 1vw, 11px)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: C.text,
          opacity: 0.75,
          background: C.labelBg,
          border: `1px solid ${C.labelBorder}`,
          padding: "4px 8px",
          display: "inline-block",
        }}
      >
        {node.label}
      </span>
    </div>
  );
}

function BackgroundGrid({ mask = true, opacity = 1 }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(${C.bgGrid} 1px, transparent 1px),
          linear-gradient(90deg, ${C.bgGrid} 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        ...(mask
          ? {
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
          }
          : {}),
        opacity,
        pointerEvents: "none",
      }}
    />
  );
}

function CornerMark({ pos }) {
  const style = {
    position: "absolute",
    width: 24,
    height: 24,
    ...(pos.includes("top") ? { top: 24 } : { bottom: 24 }),
    ...(pos.includes("left") ? { left: 24 } : { right: 24 }),
    opacity: 0.2,
    pointerEvents: "none",
  };

  const bTop = pos.includes("top") ? `2px solid ${C.dot}` : "none";
  const bBot = pos.includes("bottom") ? `2px solid ${C.dot}` : "none";
  const bLeft = pos.includes("left") ? `2px solid ${C.dot}` : "none";
  const bRight = pos.includes("right") ? `2px solid ${C.dot}` : "none";

  return (
    <div
      style={{
        ...style,
        borderTop: bTop,
        borderBottom: bBot,
        borderLeft: bLeft,
        borderRight: bRight,
      }}
    />
  );
}

function SectionShell({ children, glow = "center" }) {
  const glowPosition =
    glow === "left"
      ? { left: "15%", top: "32%" }
      : glow === "right"
        ? { left: "78%", top: "38%" }
        : { left: "50%", top: "40%" };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        background: C.bg,
        overflow: "hidden",
        borderTop: `1px solid ${C.border}`,
      }}
    >
      <BackgroundGrid mask={false} opacity={0.8} />

      <CornerMark pos="top-left" />
      <CornerMark pos="top-right" />
      <CornerMark pos="bottom-left" />
      <CornerMark pos="bottom-right" />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.01), transparent 18%, transparent 82%, rgba(255,255,255,0.01))",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: glowPosition.top,
          left: glowPosition.left,
          transform: "translate(-50%, -50%)",
          width: "min(58vw, 720px)",
          height: "min(58vw, 720px)",
          background:
            "radial-gradient(ellipse, rgba(240,180,41,0.045) 0%, rgba(240,180,41,0.015) 32%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {children}
      </div>
    </section>
  );
}

export default function NabaHero() {
  const [visible, setVisible] = useState(false);
  const [floatY, setFloatY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [svgRect, setSvgRect] = useState(null);

  const svgRef = useRef(null);
  const heroRef = useRef(null);
  const timeRef = useRef(0);

  const measureSvg = useCallback(() => {
    if (svgRef.current) {
      setSvgRect(svgRef.current.getBoundingClientRect());
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    measureSvg();

    window.addEventListener("resize", measureSvg);
    window.addEventListener("scroll", measureSvg);

    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measureSvg);
      window.removeEventListener("scroll", measureSvg);
    };
  }, [measureSvg]);

  useEffect(() => {
    let raf;

    const tick = (t) => {
      timeRef.current = t;
      setFloatY(Math.sin(t * 0.0008) * 7);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const handleMouse = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      setMouse({ x, y });
      measureSvg();
    };

    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [measureSvg]);

  const parallaxX = mouse.x * -8;
  const parallaxY = mouse.y * -5;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: ${C.bg};
          color: ${C.text};
          font-family: 'Syne', sans-serif;
          overflow-x: hidden;
        }

        @keyframes pulse-ring {
          0%, 100% { r: 5; opacity: 0.25; }
          50% { r: 8; opacity: 0; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .hero-headline {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(32px, 4.5vw, 64px);
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: ${C.text};
          opacity: 0;
          animation: fadeUp 0.9s ease 0.3s forwards;
        }

        .hero-headline em {
          font-style: normal;
          color: ${C.accent};
        }

        .hero-sub {
          font-family: 'DM Mono', monospace;
          font-size: clamp(11px, 1.1vw, 13px);
          letter-spacing: 0.08em;
          color: ${C.textMuted};
          line-height: 1.7;
          max-width: 280px;
          opacity: 0;
          animation: fadeUp 0.9s ease 0.5s forwards;
        }

        .hero-cta {
          display: flex;
          gap: 14px;
          align-items: center;
          opacity: 0;
          animation: fadeUp 0.9s ease 0.65s forwards;
        }

        .btn-primary {
          background: ${C.accent};
          color: #080a0e;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 13px 28px;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
        }

        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-secondary {
          background: transparent;
          color: ${C.textMuted};
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 13px 24px;
          border: 1px solid ${C.border};
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
        }

        .btn-secondary:hover {
          color: ${C.text};
          border-color: rgba(255,255,255,0.2);
        }

        .hero-index {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: ${C.textMuted};
          letter-spacing: 0.1em;
          opacity: 0;
          animation: fadeIn 1s ease 1.4s forwards;
        }

        .scroll-hint {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: ${C.textMuted};
          opacity: 0;
          animation: fadeIn 1s ease 1.6s forwards;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .scroll-hint::after {
          content: '';
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, ${C.textMuted}, transparent);
        }

        .hero-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 2fr 1fr;
          grid-template-rows: 1fr;
          align-items: center;
          padding: 0 48px;
          gap: 0;
          position: relative;
        }

        .hero-grid-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-bottom: 40px;
          z-index: 5;
        }

        .hero-grid-middle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
        }

        .hero-grid-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 32px;
          padding-bottom: 40px;
          opacity: 0;
          animation: fadeIn 1s ease 1s forwards;
          z-index: 5;
        }

        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1.5fr;
            padding: 0 32px;
          }
          .hero-grid-right {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto 1fr;
            padding: 0 24px;
            gap: 24px;
            margin-top: 80px;
          }
          .hero-grid-left {
            align-items: center;
            text-align: center;
            padding-bottom: 0;
          }
          .hero-headline {
            font-size: clamp(32px, 8vw, 48px);
          }
          .hero-sub {
            max-width: 100%;
            display: block;
          }
          .hero-cta {
            justify-content: center;
          }
          .hero-grid-middle {
            height: auto;
            min-height: 300px;
          }
        }
      `}</style>

      <section
        ref={heroRef}
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 600,
          background: C.bg,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <BackgroundGrid />

        <CornerMark pos="top-left" />
        <CornerMark pos="top-right" />
        <CornerMark pos="bottom-left" />
        <CornerMark pos="bottom-right" />

        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "60vw",
            height: "60vw",
            background:
              "radial-gradient(ellipse, rgba(240,180,41,0.04) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="hero-grid">
          <div
            className="hero-grid-left"
            style={{
              transform: `translate(${parallaxX * 0.3}px, ${parallaxY * 0.3}px)`,
              transition: "transform 0.4s ease",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: C.accent,
                opacity: 0,
                animation: "fadeIn 0.8s ease 0.2s forwards",
              }}
            >
              ◆ Supply Intelligence
            </div>

            <h1 className="hero-headline">
              Supply chain
              <br />
              that <em>thinks</em>
              <br />
              ahead.
            </h1>

            <p className="hero-sub">
              AI-native operations platform for forecasting, inventory optimization,
              and real-time supply intelligence.
            </p>

            <div className="hero-cta">
              <button className="btn-primary">Request Access</button>
              <button className="btn-secondary">View Demo</button>
            </div>

            <div className="hero-index" style={{ marginTop: 8 }}>
              <span style={{ color: C.accent }}>01</span> / 04 — Platform Overview
            </div>
          </div>

          <div
            className="hero-grid-middle"
            style={{
              transform: `translate(${parallaxX * 0.5}px, ${parallaxY * 0.5}px)`,
              transition: "transform 0.4s ease",
            }}
          >
            <svg
              ref={svgRef}
              viewBox="0 0 800 700"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
              preserveAspectRatio="xMidYMid meet"
            >
              {NODES.map((node, i) => (
                <FeatureNode key={node.id} node={node} visible={visible} index={i} />
              ))}

              <circle
                cx={CX}
                cy={CY}
                r="96"
                fill="none"
                stroke="rgba(240,180,41,0.06)"
                strokeWidth="1"
                strokeDasharray="4 8"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: "opacity 1s ease 1.2s",
                }}
              />
              <circle
                cx={CX}
                cy={CY}
                r="124"
                fill="none"
                stroke="rgba(148,163,184,0.04)"
                strokeWidth="1"
                strokeDasharray="2 12"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: "opacity 1s ease 1.4s",
                }}
              />
            </svg>

            <div
              style={{
                position: "absolute",
                width: "clamp(140px, 18vw, 220px)",
                height: "clamp(140px, 18vw, 220px)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 4,
              }}
            >
              <CentralCube floatY={floatY} />
            </div>
          </div>

          <div
            className="hero-grid-right"
            style={{
              transform: `translate(${parallaxX * -0.3}px, ${parallaxY * 0.3}px)`,
              transition: "transform 0.4s ease",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: C.textMuted,
                textAlign: "right",
                lineHeight: 2,
              }}
            >
              {["Forecasting", "Inventory", "Logistics", "Risk & Alerts"].map((f, i) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    justifyContent: "flex-end",
                  }}
                >
                  <span style={{ color: C.text, opacity: 0.5 }}>{f}</span>
                  <span style={{ color: C.accent, opacity: 0.4 }}>—</span>
                  <span style={{ color: C.accent, opacity: 0.5 }}>0{i + 1}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                width: 1,
                height: 60,
                background: `linear-gradient(to bottom, transparent, ${C.accent}, transparent)`,
                opacity: 0.3,
              }}
            />

            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 9,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: C.textMuted,
                textAlign: "right",
              }}
            >
              <div>v2.4.1 — Enterprise</div>
              <div style={{ marginTop: 4, color: C.accent, opacity: 0.6 }}>
                ↗ 99.97% Uptime
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "0 48px 28px",
            opacity: 0,
            animation: "fadeIn 1s ease 1.2s forwards",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 10,
              letterSpacing: "0.1em",
              color: C.textMuted,
              display: "flex",
              gap: 32,
            }}
          ></div>

          <div className="scroll-hint">Scroll</div>
        </div>

        {NODES.map((node, i) => (
          <FeatureLabel
            key={node.id}
            node={node}
            visible={visible}
            index={i}
            svgRect={svgRect}
          />
        ))}
      </section>

      {/* ─── Core Features Section ───────────────────────── */}
      <SectionShell glow="left">
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto mb-10 max-w-7xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              <span className="text-[#f0b429]">02</span> / 04 — Core Features
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-[2px]">
              <div className="mb-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0b429]">
                  Core Feature
                </p>
              </div>

              <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white">
                AI-Powered Demand Forecasting
              </h3>

              <p className="text-sm leading-7 text-slate-400">
                Predict future demand with AI models trained on historical and real-time
                company data.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-[2px]">
              <div className="mb-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0b429]">
                  NABA
                </p>
              </div>
              <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">
                Dynamic Lead-Time Prediction
              </h3>

              <p className="text-sm leading-7 text-slate-400">
                Anticipate supplier and delivery lead times more accurately to support
                faster purchasing decisions.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-4 backdrop-blur-[2px]">
              <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-[#0b0d12]/90">
                <video
                  className="h-full min-h-[320px] w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/videos/naba-poster.jpg"
                >
                  <source src="../../public/Premium_B_B_SaaS_Hero_Video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-[2px]">
              <div className="mb-6 text-5xl font-bold tracking-tight text-[#f0b429]">
                94%
              </div>

              <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">
                Shipping Time Prediction
              </h3>

              <p className="mb-6 text-sm leading-7 text-slate-400">
                Estimate shipping arrival windows and reduce uncertainty across your
                logistics planning.
              </p>

              <div className="inline-flex items-center rounded-full border border-[#f0b429]/20 bg-[#f0b429]/10 px-4 py-2 text-xs font-medium text-[#f0b429]">
                Model Accuracy
              </div>
            </div>

            <div className="rounded-[28px] border border-[#f0b429]/20 bg-[#f0b429]/[0.04] p-8 backdrop-blur-[2px] md:col-span-2">
              <div className="mb-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                  Demand Forecasting
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                  Lead-Time Prediction
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                  Shipping Time Prediction
                </span>
              </div>

              <h3 className="mb-4 text-2xl font-semibold tracking-tight text-white">
                Continuously learning inventory intelligence
              </h3>

              <p className="max-w-3xl text-sm leading-7 text-slate-400">
                Naba continuously learns from company data, monitors changing patterns,
                and automatically retrains its models to maintain strong prediction
                performance across forecasting, supply timing, and shipment planning.
              </p>
            </div>
          </div>
        </section>
      </SectionShell>

      {/* ─── Additional Features Section ───────────────────────── */}
      <SectionShell glow="right">
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="w-full">
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] backdrop-blur-[2px]">
                <img
                  src="../../public/bottom_image.png"
                  alt="Naba additional features"
                  className="h-full min-h-[320px] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0b429]">
                Additional Key Features
              </p>

              <h2 className="mb-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                Unified intelligence for smarter inventory and scenario planning.
              </h2>

              <p className="mb-5 max-w-2xl text-base leading-8 text-slate-400">
                Naba helps businesses connect operational data, optimize stock levels,
                and simulate future scenarios with explainable AI-driven insights.
              </p>

              <div className="mb-8 space-y-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold tracking-tight text-white">
                    Unified Data Integration &amp; Smart Inventory Optimization
                  </h3>
                  <p className="max-w-2xl text-sm leading-7 text-slate-400">
                    Connect all your data streams into one system and let Naba reduce
                    dead-stock, prevent stockouts, and recommend optimized purchase
                    decisions.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-xl font-semibold tracking-tight text-white">
                    Scenario Simulation &amp; What-If Analysis (XAI)
                  </h3>
                  <p className="max-w-2xl text-sm leading-7 text-slate-400">
                    Explore business scenarios, test outcomes, and make informed
                    decisions through explainable AI simulations.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-8 border-t border-white/10 pt-6">
                <div>
                  <div className="text-3xl font-semibold tracking-tight text-[#f0b429]">
                    01
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.12em] text-slate-500">
                    Optimization
                  </div>
                </div>

                <div>
                  <div className="text-3xl font-semibold tracking-tight text-[#f0b429]">
                    02
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.12em] text-slate-500">
                    Simulation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionShell>
    </>
  );
}
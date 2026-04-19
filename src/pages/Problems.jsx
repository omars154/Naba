import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Ban,
  BarChart3,
  AlertCircle,
  Brain,
  BoxSelect,
  Link2,
  Lightbulb,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const problems = [
  {
    title: "Overstock",
    description:
      "Excess inventory ties up capital and storage space, leading to increased holding costs and potential waste.",
    icon: <Package className="w-6 h-6" />,
    impact: "Up to 25% of capital locked in excess inventory",
    id: "01",
  },
  {
    title: "Dead Stock",
    description:
      "Products that stop selling become obsolete, resulting in write-offs and wasted resources.",
    icon: <Ban className="w-6 h-6" />,
    impact: "Average businesses lose 3-5% annually to dead stock",
    id: "02",
  },
  {
    title: "Poor Forecasting",
    description:
      "Inaccurate demand predictions lead to either stockouts or overstock, damaging customer satisfaction and profitability.",
    icon: <BarChart3 className="w-6 h-6" />,
    impact: "40% of businesses struggle with demand forecasting",
    id: "03",
  },
  {
    title: "Stockouts",
    description:
      "Running out of products means lost sales, disappointed customers, and damaged reputation.",
    icon: <AlertCircle className="w-6 h-6" />,
    impact: "Stockouts can result in 4% revenue loss",
    id: "04",
  },
];

const solutions = [
  {
    title: "AI-Powered Demand Forecasting",
    description:
      "94% accuracy predictions that adapt to your business patterns",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    title: "Smart Inventory Optimization",
    description:
      "Automated recommendations to maintain optimal stock levels",
    icon: <BoxSelect className="w-5 h-5" />,
  },
  {
    title: "Unified Data Integration",
    description: "Connect all your data streams for complete visibility",
    icon: <Link2 className="w-5 h-5" />,
  },
  {
    title: "Scenario Simulation",
    description:
      "Test decisions before implementing with what-if analysis",
    icon: <Lightbulb className="w-5 h-5" />,
  },
];

// ─── Shared layout components (matching Home page) ────────────────────────────

function BackgroundGrid({ mask = true }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-80"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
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
      }}
    />
  );
}

function CornerMark({ pos }) {
  const position = [
    pos.includes("top") ? "top-6" : "bottom-6",
    pos.includes("left") ? "left-6" : "right-6",
  ].join(" ");

  const borders = [
    pos.includes("top") ? "border-t-2" : "",
    pos.includes("bottom") ? "border-b-2" : "",
    pos.includes("left") ? "border-l-2" : "",
    pos.includes("right") ? "border-r-2" : "",
  ].join(" ");

  return (
    <div
      className={`absolute w-6 h-6 opacity-20 pointer-events-none border-slate-400 ${position} ${borders}`}
    />
  );
}

function SectionShell({ children, glow = "center" }) {
  const glowPos =
    glow === "left"
      ? "left-[15%] top-[32%]"
      : glow === "right"
      ? "left-[78%] top-[38%]"
      : "left-1/2 top-[40%]";

  return (
    <section
      className="relative w-full overflow-hidden border-t border-white/[0.07]"
      style={{ background: "#08090d" }}
    >
      <BackgroundGrid mask={false} />
      <CornerMark pos="top-left" />
      <CornerMark pos="top-right" />
      <CornerMark pos="bottom-left" />
      <CornerMark pos="bottom-right" />

      {/* Top/bottom edge glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.01), transparent 18%, transparent 82%, rgba(255,255,255,0.01))",
        }}
      />

      {/* Radial accent glow */}
      <div
        className={`absolute ${glowPos} -translate-x-1/2 -translate-y-1/2 pointer-events-none`}
        style={{
          width: "min(58vw, 720px)",
          height: "min(58vw, 720px)",
          background:
            "radial-gradient(ellipse, rgba(240,180,41,0.045) 0%, rgba(240,180,41,0.015) 32%, transparent 72%)",
        }}
      />

      <div className="relative z-[1]">{children}</div>
    </section>
  );
}

// ─── Animate-on-scroll hook ───────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ─── Transition helper ────────────────────────────────────────────────────────
const reveal = (inView, delay = 0) => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translateY(0)" : "translateY(16px)",
  transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
});

// ─── Page Component ───────────────────────────────────────────────────────────
const Problems = () => {
  useEffect(() => {
    document.title = "Problems We Solve - Naba";
  }, []);

  const heroObs = useInView(0.1);
  const gridObs = useInView(0.1);
  const solHeaderObs = useInView(0.1);
  const solGridObs = useInView(0.1);
  const ctaObs = useInView(0.1);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');

        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Mono', monospace; }

        .prob-card {
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease;
        }
        .prob-card:hover {
          transform: translateY(-6px);
          border-color: rgba(239,68,68,0.35) !important;
        }
        .prob-card:hover .prob-icon { transform: scale(1.08); }

        .sol-card {
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease;
        }
        .sol-card:hover {
          transform: translateY(-4px);
          border-color: rgba(240,180,41,0.25) !important;
        }
        .sol-card:hover .sol-icon { transform: scale(1.08); }

        .prob-icon, .sol-icon { transition: transform 0.3s ease; }

        .cta-btn {
          background: #f0b429;
          color: #080a0e;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 14px 32px;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
          text-decoration: none;
          display: inline-block;
        }
        .cta-btn:hover { opacity: 0.88; transform: translateY(-1px); }
      `}</style>

      {/* ═══════════ Hero Header ═══════════ */}
      <SectionShell glow="center">
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div ref={heroObs.ref} className="mx-auto max-w-7xl">
            {/* Section index */}
            <p
              className="font-dm text-[11px] uppercase tracking-[0.16em] text-slate-400/65 mb-10"
              style={reveal(heroObs.inView, 0.1)}
            >
              <span className="text-[#f0b429]">03</span> / 04 — Problems We Solve
            </p>

            {/* Headline + subtitle */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end"
              style={reveal(heroObs.inView, 0.25)}
            >
              <h1 className="font-syne font-extrabold text-[clamp(32px,4.5vw,56px)] leading-[1.08] tracking-tight text-slate-100">
                The challenges
                <br />
                draining your{" "}
                <span className="text-red-500">supply chain</span>
              </h1>

              <div className="w-full max-w-[450px] md:justify-self-end">
                <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03]">
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  >
                    <source src="../../public/Inventory_Problems_Video_Generation.mp4" type="video/mp4" />
                  </video>
                </div>

                <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed max-w-[450px] text-slate-400/65">
                  Traditional inventory management leaves businesses exposed to
                  costly inefficiencies. These are the problems Naba was built to
                  eliminate.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div
              className="w-full h-px mt-10"
              style={{
                background:
                  "linear-gradient(to right, rgba(239,68,68,0.2), rgba(255,255,255,0.07), transparent)",
                ...reveal(heroObs.inView, 0.45),
              }}
            />
          </div>
        </section>
      </SectionShell>

      {/* ═══════════ Problems Grid ═══════════ */}
      <SectionShell glow="left">
        <section className="px-6 py-24 md:px-12">
          <div
            ref={gridObs.ref}
            className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {problems.map((problem, i) => (
              <div
                key={problem.id}
                className="prob-card rounded-[28px] border border-red-500/20 bg-red-500/[0.02] p-8 backdrop-blur-[2px]"
                style={reveal(gridObs.inView, 0.1 + i * 0.12)}
              >
                {/* Top row */}
                <div className="flex justify-between items-start mb-6">
                  <p className="font-dm text-[11px] uppercase tracking-[0.14em] text-red-500">
                    Problem {problem.id}
                  </p>
                  <div className="prob-icon w-11 h-11 rounded-[14px] bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
                    {problem.icon}
                  </div>
                </div>

                <h3 className="font-syne font-bold text-[clamp(20px,2vw,24px)] tracking-tight text-white mb-3">
                  {problem.title}
                </h3>

                <p className="font-dm text-xs leading-7 text-slate-400/65 mb-5">
                  {problem.description}
                </p>

                <span className="inline-flex items-center rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 font-dm text-[11px] font-medium text-red-500 tracking-wide">
                  {problem.impact}
                </span>
              </div>
            ))}

            {/* Full-width stat card */}
            <div
              className="md:col-span-2 rounded-[28px] border border-red-500/20 bg-red-500/[0.03] p-8 backdrop-blur-[2px] flex flex-wrap gap-10 items-center"
              style={reveal(gridObs.inView, 0.6)}
            >
              <div className="font-syne font-extrabold text-[clamp(36px,4vw,52px)] tracking-tight leading-none text-red-500">
                $1.1T
              </div>

              <div className="flex-1 min-w-[200px]">
                <h3 className="font-syne font-semibold text-lg text-white mb-1.5">
                  Lost globally to inventory distortion every year
                </h3>
                <p className="font-dm text-xs leading-7 max-w-xl text-slate-400/65">
                  Overstock, dead stock, stockouts, and forecasting failures cost
                  businesses trillions. Naba turns these losses into optimized
                  operations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {["Overstock", "Dead Stock", "Stockouts", "Forecasting"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-dm text-[11px] text-slate-400 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>
      </SectionShell>

      {/* ═══════════ How Naba Helps ═══════════ */}
      <SectionShell glow="right">
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div ref={solHeaderObs.ref} style={reveal(solHeaderObs.inView, 0.1)}>
              <p className="font-dm text-[11px] uppercase tracking-[0.16em] text-slate-400/65 mb-3">
                <span className="text-[#f0b429]">04</span> / 04 — Solutions
              </p>

              <h2 className="font-syne font-extrabold text-[clamp(28px,3.5vw,48px)] leading-[1.1] tracking-tight text-white mb-2">
                How <span className="text-[#f0b429]">Naba</span> helps
              </h2>

              <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed max-w-lg text-slate-400/65 mb-12">
                Our AI-powered platform addresses these challenges head-on with
                intelligent, continuously learning solutions.
              </p>
            </div>

            {/* Solutions Grid */}
            <div
              ref={solGridObs.ref}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {solutions.map((solution, i) => (
                <div
                  key={solution.title}
                  className="sol-card rounded-[28px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-[2px] flex items-start gap-5"
                  style={reveal(solGridObs.inView, 0.1 + i * 0.12)}
                >
                  <div className="sol-icon w-11 h-11 rounded-[14px] bg-[#f0b429]/10 border border-[#f0b429]/25 flex items-center justify-center text-[#f0b429] shrink-0">
                    {solution.icon}
                  </div>

                  <div>
                    <h4 className="font-syne font-semibold text-[clamp(16px,1.5vw,20px)] tracking-tight text-white mb-2">
                      {solution.title}
                    </h4>
                    <p className="font-dm text-xs leading-7 text-slate-400/65">
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}

              {/* Accent highlight card */}
              <div
                className="md:col-span-2 rounded-[28px] border border-[#f0b429]/20 bg-[#f0b429]/[0.04] p-8 backdrop-blur-[2px]"
                style={reveal(solGridObs.inView, 0.6)}
              >
                <div className="flex flex-wrap gap-3 mb-5">
                  {[
                    "Demand Forecasting",
                    "Inventory Optimization",
                    "Data Integration",
                    "Scenario Simulation",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-dm text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-syne font-bold text-[clamp(20px,2.5vw,28px)] tracking-tight text-white mb-3">
                  From problems to predictions — one platform
                </h3>

                <p className="font-dm text-xs leading-7 max-w-2xl text-slate-400/65">
                  Naba transforms the inventory challenges costing your business into
                  optimized, AI-driven operations — continuously learning, adapting,
                  and improving your supply chain performance.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div
              ref={ctaObs.ref}
              className="text-center mt-16"
              style={reveal(ctaObs.inView, 0.2)}
            >
              <Link to="/#features" className="cta-btn">
                Explore Our Features
              </Link>
            </div>
          </div>
        </section>
      </SectionShell>
    </>
  );
};

export default Problems;
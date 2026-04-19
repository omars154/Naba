import { useState, useEffect, useRef } from "react";
import { Linkedin, Zap, ExternalLink } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const teamMembers = [
  {
    name: "Shamma Al-Khawaldeh",
    major: "AI Engineering",
    year: "3rd Year",
    description:
      "Specializes in machine learning models and AI architecture design.",
    initials: "SA",
    linkedin: "https://www.linkedin.com/in/shamma-al-khawaldeh/",
    role: "AI Lead",
  },
  {
    name: "Omar Saifan",
    major: "Computer Science",
    year: "4th Year",
    description:
      "Expert in Full-Stack Development.",
    initials: "OS",
    linkedin: "https://www.linkedin.com/in/omar-saifan/",
    role: "Full-Stack",
  },
  {
    name: "Aws Abwini",
    major: "Cyber Security",
    year: "4th Year",
    description:
      "Cloud infrastructure and security specialist.",
    initials: "AA",
    linkedin: "https://www.linkedin.com/in/aws-abwini-47961a265/",
    role: "Security",
  },
  {
    name: "Raneem Khanji",
    major: "AI Engineering",
    year: "4th Year",
    description:
      "Data scientist focused on AI-driven analytics and insights.",
    initials: "RK",
    linkedin: "https://www.linkedin.com/in/raneemkhanji/",
    role: "Data Science",
  },
  {
    name: "Ahmad Tbakhi",
    major: "Computer Science",
    year: "4th Year",
    description:
      "Full-stack developer with a passion for AI integration.",
    initials: "AT",
    linkedin: "https://www.linkedin.com/in/ahmad-tbakhi-085694338/",
    role: "Full-Stack",
  },
  {
    name: "Member Six",
    major: "Business Administration",
    year: "4th Year",
    description:
      "Drives business strategy and go-to-market planning.",
    initials: "M6",
    linkedin: "#",
    role: "Strategy",
  },
  {
    name: "Member Seven",
    major: "Data Engineering",
    year: "3rd Year",
    description:
      "Builds robust data pipelines and integration workflows.",
    initials: "M7",
    linkedin: "#",
    role: "Data Eng",
  },
];

const stats = [
  { value: "7", label: "Team Members" },
  { value: "6", label: "Disciplines" },
  { value: "94%", label: "Model Accuracy" },
  { value: "1", label: "Shared Mission" },
];

// ─── Shared layout components ─────────────────────────────────────────────────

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

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.01), transparent 18%, transparent 82%, rgba(255,255,255,0.01))",
        }}
      />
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

// ─── Hooks & helpers ──────────────────────────────────────────────────────────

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

const reveal = (inView, delay = 0) => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translateY(0)" : "translateY(16px)",
  transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
});

// ─── Team Constellation SVG (special element) ─────────────────────────────────
// A heptagon of nodes with connecting lines, representing team collaboration

function TeamConstellation({ inView }) {
  // 7 points of a heptagon, centered in a 400x400 viewBox
  const cx = 200;
  const cy = 200;
  const r = 155;
  const n = 7;
  const points = teamMembers.map((_, i) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  });

  // All possible edges between 7 nodes (21 edges)
  const edges = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      edges.push([i, j]);
    }
  }

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full"
      style={{ opacity: inView ? 1 : 0, transition: "opacity 1.2s ease 0.3s" }}
    >
      {/* Connecting lines */}
      {edges.map(([a, b], i) => (
        <line
          key={`e-${i}`}
          x1={points[a].x}
          y1={points[a].y}
          x2={points[b].x}
          y2={points[b].y}
          stroke="rgba(240,180,41,0.08)"
          strokeWidth="1"
          style={{
            strokeDasharray: 300,
            strokeDashoffset: inView ? 0 : 300,
            transition: `stroke-dashoffset 1.4s ease ${0.4 + i * 0.08}s`,
          }}
        />
      ))}

      {/* Node outer ring */}
      {points.map((p, i) => (
        <circle
          key={`ring-${i}`}
          cx={p.x}
          cy={p.y}
          r="28"
          fill="none"
          stroke="rgba(240,180,41,0.1)"
          strokeWidth="1"
          style={{
            opacity: inView ? 1 : 0,
            transition: `opacity 0.6s ease ${0.6 + i * 0.12}s`,
          }}
        />
      ))}

      {/* Node circles */}
      {points.map((p, i) => (
        <circle
          key={`dot-${i}`}
          cx={p.x}
          cy={p.y}
          r="4"
          fill="#f0b429"
          style={{
            opacity: inView ? 0.7 : 0,
            transition: `opacity 0.6s ease ${0.6 + i * 0.12}s`,
          }}
        />
      ))}

      {/* Initials labels */}
      {points.map((p, i) => (
        <text
          key={`label-${i}`}
          x={p.x}
          y={p.y + 1}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="rgba(226,232,240,0.5)"
          fontSize="9"
          fontFamily="'DM Mono', monospace"
          letterSpacing="0.08em"
          style={{
            opacity: inView ? 1 : 0,
            transition: `opacity 0.7s ease ${0.9 + i * 0.1}s`,
          }}
        >
          {teamMembers[i].initials}
        </text>
      ))}

      {/* Center glow */}
      <circle
        cx={cx}
        cy={cy}
        r="20"
        fill="rgba(240,180,41,0.06)"
        style={{
          opacity: inView ? 1 : 0,
          transition: "opacity 1s ease 1.2s",
        }}
      />
      <circle
        cx={cx}
        cy={cy}
        r="3"
        fill="#f0b429"
        style={{
          opacity: inView ? 0.5 : 0,
          transition: "opacity 1s ease 1.4s",
        }}
      />
    </svg>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

const About = () => {
  useEffect(() => {
    document.title = "About Us - Naba";
  }, []);

  const heroObs = useInView(0.1);
  const constellationObs = useInView(0.1);
  const gridObs = useInView(0.05);
  const missionObs = useInView(0.1);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');

        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Mono', monospace; }

        .team-card {
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease;
        }
        .team-card:hover {
          transform: translateY(-6px);
          border-color: rgba(240,180,41,0.25) !important;
        }
        .team-card:hover .team-initials {
          transform: scale(1.05);
          border-color: rgba(240,180,41,0.4);
        }
        .team-card:hover .team-name {
          color: #f0b429;
        }

        .team-initials { transition: transform 0.3s ease, border-color 0.3s ease; }
        .team-name { transition: color 0.3s ease; }

        .linkedin-link {
          transition: color 0.2s ease, gap 0.2s ease;
        }
        .linkedin-link:hover {
          color: #f0b429 !important;
        }

        @keyframes pulseGlow {
          0%, 100% { opacity: 0.06; transform: scale(1); }
          50%      { opacity: 0.12; transform: scale(1.05); }
        }
        .constellation-glow {
          animation: pulseGlow 5s ease-in-out infinite;
        }
      `}</style>

      {/* ═══════════ Hero — Who We Are ═══════════ */}
      <SectionShell glow="center">
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div ref={heroObs.ref} className="mx-auto max-w-7xl">
            {/* Section index */}
            <p
              className="font-dm text-[11px] uppercase tracking-[0.16em] text-slate-400/65 mb-10"
              style={reveal(heroObs.inView, 0.1)}
            >
              <span className="text-[#f0b429]">◆</span> About Naba
            </p>

            {/* Headline + subtitle */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end"
              style={reveal(heroObs.inView, 0.25)}
            >
              <h1 className="font-syne font-extrabold text-[clamp(32px,4.5vw,56px)] leading-[1.08] tracking-tight text-slate-100">
                Five minds,
                <br />
                one <span className="text-[#f0b429]">mission</span>
              </h1>

              <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed max-w-[380px] text-slate-400/65">
                Built by students from Al-Hussein Technical University as part
                of an innovation challenge — Naba brings AI-native intelligence
                to supply chain operations.
              </p>
            </div>

            {/* Divider */}
            <div
              className="w-full h-px mt-10"
              style={{
                background:
                  "linear-gradient(to right, rgba(240,180,41,0.25), rgba(255,255,255,0.07), transparent)",
                ...reveal(heroObs.inView, 0.45),
              }}
            />

            {/* Stats bar */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
              style={reveal(heroObs.inView, 0.55)}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-syne font-extrabold text-[clamp(28px,3vw,40px)] tracking-tight text-[#f0b429] leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="font-dm text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionShell>

      {/* ═══════════ Constellation + Team Grid ═══════════ */}
      <SectionShell glow="left">
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-7xl">
            {/* Section header */}
            <div
              ref={constellationObs.ref}
              style={reveal(constellationObs.inView, 0.1)}
            >
              <p className="font-dm text-[11px] uppercase tracking-[0.16em] text-slate-400/65 mb-3">
                <span className="text-[#f0b429]">01</span> / 02 — The Team
              </p>
              <h2 className="font-syne font-extrabold text-[clamp(28px,3.5vw,48px)] leading-[1.1] tracking-tight text-white mb-2">
                Meet the <span className="text-[#f0b429]">team</span>
              </h2>
              <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed max-w-lg text-slate-400/65 mb-14">
                Seven minds across six disciplines, converging on one
                problem — making inventory management intelligent,
                accessible, and efficient.
              </p>
            </div>

            {/* Constellation + grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Constellation + vertical NABA logo — left column */}
              <div
                className="hidden lg:flex flex-col items-center relative"
                style={reveal(constellationObs.inView, 0.3)}
              >
                {/* Pulsing background glow */}
                <div
                  className="constellation-glow absolute top-0 left-0 right-0 h-[320px] rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(240,180,41,0.06) 0%, transparent 70%)",
                  }}
                />
                <div className="w-full max-w-[320px] aspect-square">
                  <TeamConstellation inView={constellationObs.inView} />
                </div>

                {/* Vertical NABA logo — plain text, rotated vertically */}
                <div
                  className="mt-6 flex flex-col items-center select-none"
                  style={{
                    writingMode: "vertical-lr",
                    textOrientation: "mixed",
                  }}
                >
                  <span
                    className="inline-block font-syne font-extrabold text-[clamp(140px,11vw,195px)] leading-none tracking-[-0.04em]"
                    style={{
                      color: "#e2e8f0",
                      transform: "rotate(180deg)",
                    }}
                  >
                    NAB
                    <span
                      className="font-syne font-extrabold text-[clamp(140px,11vw,195px)] leading-none tracking-[-0.04em]"
                      style={{ color: "#f0b429" }}
                    >
                      A
                    </span>
                  </span>
                </div>
              </div>

              {/* Team cards — right 2 columns */}
              <div
                ref={gridObs.ref}
                className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {teamMembers.map((member, i) => (
                  <div
                    key={member.name}
                    className="team-card rounded-[28px] border border-white/10 bg-white/[0.02] p-7 backdrop-blur-[2px]"
                    style={reveal(gridObs.inView, 0.1 + i * 0.1)}
                  >
                    {/* Top row: initials + role tag */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="team-initials w-12 h-12 rounded-[14px] bg-[#f0b429]/10 border border-[#f0b429]/20 flex items-center justify-center shrink-0">
                        <span className="font-syne font-extrabold text-sm text-[#f0b429]">
                          {member.initials}
                        </span>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-dm text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        {member.role}
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="team-name font-syne font-bold text-[clamp(16px,1.4vw,19px)] tracking-tight text-white mb-1.5">
                      {member.name}
                    </h3>

                    {/* Major + Year */}
                    <p className="font-dm text-[11px] tracking-[0.06em] text-[#f0b429]/80 mb-3">
                      {member.major}
                      <span className="text-slate-600 mx-1.5">·</span>
                      <span className="text-slate-500">{member.year}</span>
                    </p>

                    {/* Description */}
                    <p className="font-dm text-xs leading-7 text-slate-400/65 mb-5">
                      {member.description}
                    </p>

                    {/* LinkedIn */}
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="linkedin-link inline-flex items-center gap-2 font-dm text-[11px] tracking-[0.08em] text-slate-400/65"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </div>
                ))}

                {/* 8th slot: "Growing team" accent card to complete the grid */}
                <div
                  className="rounded-[28px] border border-[#f0b429]/20 bg-[#f0b429]/[0.04] p-7 backdrop-blur-[2px] flex flex-col justify-center items-center text-center"
                  style={reveal(gridObs.inView, 0.8)}
                >
                  <div className="w-12 h-12 rounded-[14px] bg-[#f0b429]/10 border border-[#f0b429]/25 flex items-center justify-center text-[#f0b429] mb-5">
                    <span className="font-syne font-extrabold text-lg">+</span>
                  </div>
                  <h4 className="font-syne font-bold text-lg tracking-tight text-white mb-2">
                    Growing team
                  </h4>
                  <p className="font-dm text-xs leading-7 text-slate-400/65 max-w-[200px]">
                    We're always looking for passionate minds to join us.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionShell>

      {/* ═══════════ Mission Section ═══════════ */}
      <SectionShell glow="right">
        <section className="px-6 py-24 md:px-12">
          <div ref={missionObs.ref} className="mx-auto max-w-7xl">
            <div
              className="rounded-[28px] border border-[#f0b429]/20 bg-[#f0b429]/[0.04] p-10 md:p-16 backdrop-blur-[2px] relative overflow-hidden"
              style={reveal(missionObs.inView, 0.15)}
            >
              {/* Decorative grid overlay inside card */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(240,180,41,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(240,180,41,0.03) 1px, transparent 1px)
                  `,
                  backgroundSize: "40px 40px",
                }}
              />

              <div className="relative z-[1] grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center">
                {/* Icon */}
                <div className="flex flex-col items-center md:items-start gap-4">
                  <div className="w-16 h-16 rounded-[18px] bg-[#f0b429]/10 border border-[#f0b429]/25 flex items-center justify-center text-[#f0b429]">
                    <Zap className="w-7 h-7" />
                  </div>
                  <p className="font-dm text-[11px] uppercase tracking-[0.16em] text-slate-400/65">
                    <span className="text-[#f0b429]">02</span> / 02 — Mission
                  </p>
                </div>

                {/* Content */}
                <div>
                  <h2 className="font-syne font-extrabold text-[clamp(26px,3.5vw,44px)] leading-[1.1] tracking-tight text-white mb-5">
                    Intelligent inventory decisions through{" "}
                    <span className="text-[#f0b429]">ethical AI</span>
                  </h2>

                  <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.06em] leading-relaxed text-slate-400/65 max-w-2xl mb-8">
                    We aim to help businesses make smarter inventory decisions
                    using data-driven, ethical, and efficient AI technology —
                    reducing waste, preventing stockouts, and optimizing every
                    link in the supply chain.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {[
                      "Data-Driven",
                      "Ethical AI",
                      "Efficient",
                      "Accessible",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-dm text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionShell>
    </>
  );
};

export default About;
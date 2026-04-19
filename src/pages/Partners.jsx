import { useEffect, useRef, useState } from "react";
import { Users } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const partners = [
  {
    name: "Al Hussain Technical University",
    category: "Education",
    logo: "/Htu.png",
  },
  {
    name: "TechCorp Industries",
    category: "Manufacturing",
    initials: "TC",
  },
  {
    name: "Global Logistics Co.",
    category: "Logistics",
    initials: "GL",
  },
];

// ─── Shared layout components (matching Home / Problems pages) ────────────────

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
const Partners = () => {
  useEffect(() => {
    document.title = "Partners - Naba";
  }, []);

  const heroObs = useInView(0.1);
  const gridObs = useInView(0.1);
  const ctaObs = useInView(0.1);

  const getInitials = (name) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .substring(0, 2);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');

        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Mono', monospace; }

        .partner-card {
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease;
        }
        .partner-card:hover {
          transform: translateY(-6px);
          border-color: rgba(240,180,41,0.3) !important;
        }
        .partner-card:hover .partner-logo {
          transform: scale(1.05);
        }
        .partner-card:hover .partner-name {
          color: #f0b429;
        }

        .partner-logo { transition: transform 0.3s ease; }
        .partner-name { transition: color 0.3s ease; }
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
              <span className="text-[#f0b429]">◆</span> Partners &amp; Trust
            </p>

            {/* Headline + subtitle — asymmetric layout */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end"
              style={reveal(heroObs.inView, 0.25)}
            >
              <h1 className="font-syne font-extrabold text-[clamp(32px,4.5vw,56px)] leading-[1.08] tracking-tight text-slate-100">
                Our trusted
                <br />
                <span className="text-[#f0b429]">partners</span>
              </h1>

              <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed max-w-[360px] text-slate-400/65">
                We're proud to work with industry leaders who trust Naba for
                their inventory management and supply chain intelligence needs.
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
          </div>
        </section>
      </SectionShell>

      {/* ═══════════ Partners Grid ═══════════ */}
      <SectionShell glow="left">
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-7xl">
            {/* Grid */}
            <div
              ref={gridObs.ref}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            >
              {partners.map((partner, i) => (
                <div
                  key={partner.name}
                  className="partner-card rounded-[28px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-[2px] flex flex-col items-center text-center"
                  style={reveal(gridObs.inView, 0.1 + i * 0.12)}
                >
                  {/* Logo / Initials */}
                  <div
                    className={`partner-logo w-24 h-24 rounded-[20px] flex items-center justify-center mb-6 shrink-0 overflow-hidden ${
                      partner.logo
                        ? "bg-white"
                        : "bg-[#f0b429]/10 border border-[#f0b429]/20"
                    }`}
                  >
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="w-20 h-20 object-contain"
                      />
                    ) : (
                      <span className="font-syne text-3xl font-extrabold text-[#f0b429]">
                        {partner.initials || getInitials(partner.name)}
                      </span>
                    )}
                  </div>

                  <h3 className="partner-name font-syne font-bold text-[clamp(16px,1.5vw,20px)] tracking-tight text-white mb-3 leading-tight">
                    {partner.name}
                  </h3>

                  <span className="inline-flex items-center rounded-full border border-[#f0b429]/20 bg-[#f0b429]/10 px-4 py-1.5 font-dm text-[11px] font-medium text-[#f0b429] tracking-wide">
                    {partner.category}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom accent card */}
            <div
              ref={ctaObs.ref}
              className="mt-6 rounded-[28px] border border-[#f0b429]/20 bg-[#f0b429]/[0.04] p-8 backdrop-blur-[2px] flex flex-wrap items-center gap-8"
              style={reveal(ctaObs.inView, 0.15)}
            >
              <div className="w-14 h-14 rounded-[16px] bg-[#f0b429]/10 border border-[#f0b429]/25 flex items-center justify-center text-[#f0b429] shrink-0">
                <Users className="w-6 h-6" />
              </div>

              <div className="flex-1 min-w-[200px]">
                <h3 className="font-syne font-bold text-[clamp(18px,2vw,24px)] tracking-tight text-white mb-1.5">
                  Become a partner
                </h3>
                <p className="font-dm text-xs leading-7 max-w-xl text-slate-400/65">
                  Join the growing network of businesses transforming their supply
                  chain operations with Naba's AI-powered platform.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {["Manufacturing", "Logistics", "Retail", "Education"].map(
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
    </>
  );
};

export default Partners;
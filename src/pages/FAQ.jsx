import { useState, useEffect, useRef } from "react";
import { ChevronDown, Mail } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const faqData = [
  {
    question: "What is Naba?",
    answer:
      "Naba is an AI-powered inventory management and forecasting system designed to help companies understand their stock needs, reduce losses, and make better inventory decisions.",
  },
  {
    question: "How can companies benefit from Naba?",
    answer:
      "By subscribing to Naba, companies receive accurate demand forecasting, inventory optimization insights, and predictive analytics that support smarter decision-making, reduce losses, and save time.",
  },
  {
    question: "What features do you offer?",
    answer:
      "We offer: AI-powered demand forecasting with lead-time and shipping prediction, Smart inventory optimization, Unified data integration, and Scenario simulation and what-if analysis.",
  },
  {
    question: "How accurate is your model?",
    answer:
      "Our AI model achieved 94% accuracy based on real data, continuous monitoring, and automatic retraining.",
  },
  {
    question: "Who can use Naba?",
    answer:
      "Retailers, warehouses, distributors, manufacturers, and any business that manages inventory or supply chains.",
  },
  {
    question: "How do subscriptions work?",
    answer:
      "Companies choose a plan, create an account, connect their data, and activate the features they need.",
  },
  {
    question: "Is our data safe?",
    answer:
      "Yes. All data is handled securely and used only for generating insights and forecasts.",
  },
];

// ─── Shared layout components (matching Home / Problems / Partners) ───────────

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

// ─── Hooks ────────────────────────────────────────────────────────────────────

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

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FAQItem({ question, answer, isOpen, onClick, index, inView }) {
  const delay = 0.05 + index * 0.06;

  return (
    <div
      className="faq-item rounded-[20px] border border-white/10 bg-white/[0.02] backdrop-blur-[2px] overflow-hidden"
      style={reveal(inView, delay)}
    >
      <button
        onClick={onClick}
        className="w-full px-8 py-6 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-5 pr-4">
          <span className="font-dm text-[11px] tracking-[0.12em] text-[#f0b429]/50 shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="faq-question font-syne font-bold text-[clamp(15px,1.4vw,18px)] tracking-tight text-white leading-snug">
            {question}
          </span>
        </div>

        <div
          className="faq-chevron w-9 h-9 rounded-[10px] bg-[#f0b429]/10 border border-[#f0b429]/20 flex items-center justify-center shrink-0 text-[#f0b429]"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
          }}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      <div
        className="overflow-hidden"
        style={{
          maxHeight: isOpen ? 300 : 0,
          opacity: isOpen ? 1 : 0,
          transition: "max-height 0.35s ease, opacity 0.3s ease",
        }}
      >
        <div className="px-8 pb-6 pt-0 ml-[42px]">
          <div className="h-px w-full bg-white/[0.07] mb-5" />
          <p className="font-dm text-xs leading-7 text-slate-400/65">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

const FAQ = () => {
  useEffect(() => {
    document.title = "FAQ - Naba";
  }, []);

  const [openIndex, setOpenIndex] = useState(null);

  const heroObs = useInView(0.1);
  const listObs = useInView(0.05);
  const ctaObs = useInView(0.1);

  const handleContactSupport = () => {
    window.location.href = "mailto:ahmad81.tbakhi@gmail.com";
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');

        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Mono', monospace; }

        .faq-item {
          transition: border-color 0.3s ease;
        }
        .faq-item:hover {
          border-color: rgba(240,180,41,0.2) !important;
        }
        .faq-item:hover .faq-question {
          color: #f0b429;
        }
        .faq-question {
          transition: color 0.3s ease;
        }

      .faq-mark-wrap {
        position: relative;
        width: 100%;
        max-width: 340px;
        min-height: 220px;
        justify-self: end;
      }

      .faq-mark-image {
        position: absolute;
        top: -26px;
        right: 30px;
        width: clamp(400px, 11vw, 165px);
        height: auto;
        object-fit: contain;
        pointer-events: none;
        user-select: none;
        opacity: 0.95;
        filter: drop-shadow(0 0 18px rgba(239, 68, 68, 0.18));
        animation: faqFloatImage 4.8s ease-in-out infinite;
      }

      @keyframes faqFloatImage {
        0%   { transform: translate3d(0, 0, 0) rotate(-2deg); }
        25%  { transform: translate3d(5px, -8px, 0) rotate(0deg); }
        50%  { transform: translate3d(0, -14px, 0) rotate(2deg); }
        75%  { transform: translate3d(-4px, -7px, 0) rotate(0deg); }
        100% { transform: translate3d(0, 0, 0) rotate(-2deg); }
      }

      .contact-btn {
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
      }
      .contact-btn:hover { opacity: 0.88; transform: translateY(-1px); }
      `}</style>

      {/* ═══════════ Hero Header ═══════════ */}
      <SectionShell glow="center">
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div ref={heroObs.ref} className="mx-auto max-w-4xl">
            {/* Section index */}
            <p
              className="font-dm text-[11px] uppercase tracking-[0.16em] text-slate-400/65 mb-10"
              style={reveal(heroObs.inView, 0.1)}
            >
              <span className="text-[#f0b429]">◆</span> Support
            </p>

            {/* Headline + subtitle */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end"
              style={reveal(heroObs.inView, 0.25)}
            >
              <h1 className="font-syne font-extrabold text-[clamp(32px,4.5vw,56px)] leading-[1.08] tracking-tight text-slate-100">
                Frequently
                <br />
                asked <span className="text-[#f0b429]">questions</span>
              </h1>

              <div className="faq-mark-wrap">
                <img
                  src="../../public/Adobe Express - file.png"
                  alt=""
                  aria-hidden="true"
                  className="faq-mark-image"
                />

                <p className="absolute left-0 bottom-0 font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed max-w-[340px] text-slate-400/65">
                  Everything you need to know about Naba and how it can help
                  transform your supply chain operations.
                </p>
              </div>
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

      {/* ═══════════ FAQ List ═══════════ */}
      <SectionShell glow="left">
        <section className="px-6 py-24 md:px-12">
          <div ref={listObs.ref} className="mx-auto max-w-4xl flex flex-col gap-3">
            {faqData.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                index={index}
                inView={listObs.inView}
              />
            ))}
          </div>
        </section>
      </SectionShell>

      {/* ═══════════ Contact CTA ═══════════ */}
      <SectionShell glow="right">
        <section className="px-6 py-24 md:px-12">
          <div
            ref={ctaObs.ref}
            className="mx-auto max-w-4xl rounded-[28px] border border-[#f0b429]/20 bg-[#f0b429]/[0.04] p-10 md:p-14 backdrop-blur-[2px] text-center"
            style={reveal(ctaObs.inView, 0.15)}
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-[16px] bg-[#f0b429]/10 border border-[#f0b429]/25 flex items-center justify-center text-[#f0b429] mx-auto mb-8">
              <Mail className="w-6 h-6" />
            </div>

            <h3 className="font-syne font-extrabold text-[clamp(24px,3vw,36px)] tracking-tight text-white mb-3">
              Still have questions?
            </h3>

            <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.08em] leading-relaxed text-slate-400/65 max-w-md mx-auto mb-10">
              Can't find the answer you're looking for? Our team is happy to
              help you with anything you need.
            </p>

            <button className="contact-btn" onClick={handleContactSupport}>
              Contact Us
            </button>

            {/* Bottom tags */}
            <div className="flex flex-wrap justify-center gap-3 mt-10 pt-8 border-t border-white/[0.07]">
              {["Email Support", "Quick Response", "Enterprise Ready"].map(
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
        </section>
      </SectionShell>
    </>
  );
};

export default FAQ;
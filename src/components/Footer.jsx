import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const isActive = (to) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/problems", label: "Problems" },
    { to: "/faq", label: "FAQ" },
  ];

  const moreLinks = [
    { to: "/partners", label: "Partners" },
    { to: "/testimonials", label: "Testimonials" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Mono', monospace; }

        .footer-link {
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #f0b429 !important;
        }
      `}</style>

      <footer
        className="relative w-full overflow-hidden border-t border-white/[0.07]"
        style={{ background: "#08090d" }}
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 80%, black 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 80%, black 20%, transparent 100%)",
          }}
        />

        {/* Subtle glow */}
        <div
          className="absolute left-1/2 bottom-0 -translate-x-1/2 pointer-events-none"
          style={{
            width: "min(60vw, 700px)",
            height: "min(40vw, 400px)",
            background:
              "radial-gradient(ellipse, rgba(240,180,41,0.03) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-[1] max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          {/* Main grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            {/* Brand column */}
            <div className="md:col-span-5">
              <Link to="/" onClick={handleLinkClick} className="inline-block mb-6">
                <img
                  src="/NabaWhite.png"
                  alt="Naba"
                  className="h-10 md:h-12 w-auto"
                />
              </Link>
              <p className="font-dm text-[clamp(11px,1.1vw,13px)] tracking-[0.06em] leading-relaxed text-slate-400/65 max-w-sm mb-8">
                AI-powered inventory intelligence for smarter, faster decisions.
                Optimize stock, reduce losses, and forecast demand with high
                accuracy.
              </p>

              {/* Status badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e]" />
                <span className="font-dm text-[10px] tracking-[0.12em] uppercase text-slate-500">
                  System Operational
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 md:col-start-7">
              <p className="font-dm text-[11px] uppercase tracking-[0.14em] text-[#f0b429] mb-6">
                Quick Links
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      onClick={handleLinkClick}
                      className={`footer-link font-dm text-xs tracking-[0.08em] ${
                        isActive(link.to)
                          ? "text-white"
                          : "text-slate-400/65"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* More */}
            <div className="md:col-span-2">
              <p className="font-dm text-[11px] uppercase tracking-[0.14em] text-[#f0b429] mb-6">
                More
              </p>
              <ul className="flex flex-col gap-3">
                {moreLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      onClick={handleLinkClick}
                      className={`footer-link font-dm text-xs tracking-[0.08em] ${
                        isActive(link.to)
                          ? "text-white"
                          : "text-slate-400/65"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/[0.07] mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-dm text-[11px] tracking-[0.08em] text-slate-500">
              © {currentYear} Naba. All rights reserved.
            </p>
            <p className="font-dm text-[11px] tracking-[0.08em] text-slate-500">
              Built by HTU Students
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
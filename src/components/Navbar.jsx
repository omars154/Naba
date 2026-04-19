import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar({ colors }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const C = colors ?? {
    text: "#e2e8f0",
    textMuted: "rgba(148,163,184,0.65)",
    accent: "#f0b429",
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/testimonials", label: "Testimonials" },
    { path: "/problems", label: "Problems" },
    { path: "/partners", label: "Partners" },
    { path: "/faq", label: "FAQ" },
    { path: "/about", label: "About Us" },
  ];

  const isActive = (path) => location.pathname === path;

  const handleNav = (e) => {
    setMobileOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap');

        @keyframes nabaFadeInNav {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .naba-navbar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 48px;
          z-index: 50;
          opacity: 0;
          animation: nabaFadeInNav 0.8s ease 0.1s forwards;
          background: transparent;
        }

        .naba-navbar__links {
          display: flex;
          gap: 36px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .naba-navbar__links a {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${C.textMuted};
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .naba-navbar__links a:hover {
          color: ${C.text};
        }

        .naba-navbar__links a.active {
          color: ${C.text};
        }

        .naba-navbar__status {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: ${C.textMuted};
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .naba-navbar__status::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #22c55e;
          box-shadow: 0 0 6px #22c55e;
          display: inline-block;
        }

        /* ── Desktop ── */
        @media (min-width: 769px) {
          .naba-mobile-toggle,
          .naba-mobile-menu {
            display: none !important;
          }
        }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .naba-navbar {
            padding: 16px 20px;
          }

          .naba-navbar__links,
          .naba-navbar__status {
            display: none;
          }

          .naba-mobile-toggle {
            display: flex;
          }

          .naba-mobile-menu {
            position: fixed;
            inset: 0;
            z-index: 100;
            background: rgba(8, 9, 13, 0.97);
            backdrop-filter: blur(12px);
            display: flex;
            flex-direction: column;
            padding: 24px;
          }

          .naba-mobile-menu__header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 40px;
          }

          .naba-mobile-menu__links {
            display: flex;
            flex-direction: column;
            gap: 8px;
            list-style: none;
            margin: 0;
            padding: 0;
          }

          .naba-mobile-menu__links a {
            font-family: 'Syne', sans-serif;
            font-size: 22px;
            font-weight: 700;
            letter-spacing: -0.01em;
            color: ${C.textMuted};
            text-decoration: none;
            padding: 12px 0;
            display: block;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            transition: color 0.2s ease;
          }

          .naba-mobile-menu__links a:hover,
          .naba-mobile-menu__links a.active {
            color: ${C.text};
          }

          .naba-mobile-menu__status {
            margin-top: auto;
            font-family: 'DM Mono', monospace;
            font-size: 10px;
            letter-spacing: 0.1em;
            color: ${C.textMuted};
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .naba-mobile-menu__status::before {
            content: '';
            width: 6px;
            height: 6px;
            border-radius: 999px;
            background: #22c55e;
            box-shadow: 0 0 6px #22c55e;
            display: inline-block;
          }
        }
      `}</style>

      <nav className="naba-navbar">
        {/* Logo image */}
        <Link to="/">
          <img
            src="/NabaWhite.png"
            alt="Naba"
            className="h-8 md:h-9 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <ul className="naba-navbar__links">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={isActive(link.path) ? "active" : ""}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop status */}
        <div className="naba-navbar__status">System Operational</div>

        {/* Mobile toggle */}
        <button
          className="naba-mobile-toggle"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          style={{
            background: "none",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 10,
            padding: 8,
            color: C.text,
            cursor: "pointer",
          }}
        >
          <Menu size={20} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="naba-mobile-menu">
          <div className="naba-mobile-menu__header">
            <Link to="/" onClick={handleNav}>
              <img
                src="/NabaWhite.png"
                alt="Naba"
                className="h-8 w-auto"
              />
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              style={{
                background: "none",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10,
                padding: 8,
                color: C.text,
                cursor: "pointer",
              }}
            >
              <X size={20} />
            </button>
          </div>

          <ul className="naba-mobile-menu__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={isActive(link.path) ? "active" : ""}
                  onClick={handleNav}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="naba-mobile-menu__status">System Operational</div>
        </div>
      )}
    </>
  );
}
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ colors }) {
  const location = useLocation();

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

  return (
    <>
      <style>{`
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
          padding: 28px 48px;
          z-index: 20;
          opacity: 0;
          animation: nabaFadeInNav 0.8s ease 0.1s forwards;
        }

        .naba-navbar__wordmark {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: ${C.text};
          text-decoration: none;
        }

        .naba-navbar__wordmark span {
          color: ${C.accent};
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

        @media (max-width: 768px) {
          .naba-navbar {
            padding: 20px 24px;
          }

          .naba-navbar__links,
          .naba-navbar__status {
            display: none;
          }
        }
      `}</style>

      <nav className="naba-navbar">
        <Link to="/" className="naba-navbar__wordmark">
          NAB<span>A</span>
        </Link>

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

        <div className="naba-navbar__status">System Operational</div>
      </nav>
    </>
  );
}
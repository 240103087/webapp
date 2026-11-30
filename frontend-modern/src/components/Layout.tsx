import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { IconMenu, IconX, IconTag, IconTruck, IconPrinter } from "../ui/icons";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="MoveEasy home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M14 14h3v3M21 14v.01M14 21h7v-4" />
        </svg>
      </span>
      <span className="logo-text">MoveEasy</span>
    </Link>
  );
}

const NAV = [
  { to: "/", label: "Tags", icon: <IconTag size={18} />, end: true },
  { to: "/moves", label: "Moves", icon: <IconTruck size={18} /> },
  { to: "/print", label: "Print labels", icon: <IconPrinter size={18} /> },
];

export function Layout({ userMenu }: { userMenu?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  return (
    <div className="app">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="topbar">
        <div className="topbar-inner">
          <Logo />
          <button
            type="button"
            className="btn btn-ghost icon-btn menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconX /> : <IconMenu />}
          </button>
          <nav id="main-nav" className={`nav ${open ? "nav-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className="nav-link">
                {n.icon}
                {n.label}
              </NavLink>
            ))}
            <div className="nav-user">{userMenu}</div>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}

import { Link, useLocation } from "react-router-dom";
import GooeyMenu from "../GooeyMenu/GooeyMenu";
import "./header.css";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
];

export default function SiteHeader() {
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="logo-link">
          <span className="logo-icon">n</span>
          <span className="logo-text">
            Nova <span className="logo-accent">Sweets</span>
          </span>
        </Link>

        {/* <nav className="nav-menu">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${location.pathname === item.to ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav> */}

        <div className="header-spacer">
          <GooeyMenu />
        </div>
      </div>
    </header>
  );
}

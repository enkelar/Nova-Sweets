 import { useState, useRef, useEffect } from "react";
import { ShoppingCart, User, Home, Menu as MenuIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./GooeyMenu.css";


export default function GooeyMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();


  // Handle click outside to close menu
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };


    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);


  const handleNavigation = () => {
    setIsOpen(false);
  };


  const menuItems = [
    { id: "home", label: "Home", icon: Home, href: "/" },
    { id: "menu", label: "Menu", icon: MenuIcon, href: "/menu" },
    { id: "order", label: "Order Now", icon: ShoppingCart, href: "/#contact", isExternal: true },
    { id: "admin", label: "Admin Login", icon: User, href: "/login" },
  ];


  return (
    <div className="gooey-menu-wrapper" ref={menuRef}>
      {/* Toggle button */}
      <button
        className={`gooey-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span className="gooey-toggle-icon">
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
          )}
        </span>
      </button>


      {/* Dropdown menu */}
      <div className={`gooey-menu-dropdown ${isOpen ? "open" : ""}`}>
        <nav className="gooey-menu-items">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;


            if (item.isExternal) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`gooey-menu-item ${isActive ? "active" : ""}`}
                  onClick={handleNavigation}
                  title={item.label}
                >
                  <div className="gooey-item-circle">
                    <Icon size={20} strokeWidth={2.5} />
                  </div>
                  <span className="gooey-item-text">{item.label}</span>
                </a>
              );
            }


            return (
              <Link
                key={item.id}
                to={item.href}
                className={`gooey-menu-item ${isActive ? "active" : ""}`}
                onClick={handleNavigation}
                title={item.label}
              >
                <div className="gooey-item-circle">
                  <Icon size={20} strokeWidth={2.5} />
                </div>
                <span className="gooey-item-text">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>


      {/* Backdrop */}
      {isOpen && (
        <div className="gooey-backdrop" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
}
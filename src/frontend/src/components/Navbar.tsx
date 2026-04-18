import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Locations", href: "#locations" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  scrolled: boolean;
}

export function Navbar({ scrolled }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-smooth ${
        scrolled
          ? "bg-card border-b border-border shadow-luxury"
          : "bg-transparent"
      }`}
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            className="flex flex-col leading-tight text-left"
            onClick={() => handleNavClick("#home")}
            data-ocid="navbar_logo"
            aria-label="Royal Siyaram Estate – Home"
          >
            <span className="font-display text-lg md:text-xl text-foreground tracking-tight">
              Royal Siyaram
            </span>
            <span className="font-body text-xs text-accent uppercase tracking-[0.2em]">
              Estate
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-smooth"
                data-ocid={`nav_link_${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:9818077956"
              className="font-body text-sm font-medium px-4 py-2 rounded border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="navbar_cta_button"
              aria-label="Call 9818077956"
            >
              Call: 9818077956
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground rounded transition-smooth hover:bg-muted"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="navbar_hamburger"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav
            className="md:hidden border-t border-border bg-card pb-4 animate-fade-in"
            aria-label="Mobile navigation"
            data-ocid="mobile_menu"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 font-body text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                data-ocid={`mobile_nav_link_${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

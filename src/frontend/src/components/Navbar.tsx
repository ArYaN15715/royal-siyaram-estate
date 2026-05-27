import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Properties", href: "#properties" },
  { label: "Projects", href: "#projects" },
  { label: "Construction", href: "#construction" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-black/85 border-b border-[#C9A84C]/10"
          : "bg-transparent"
      }`}
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            className="flex items-baseline gap-1 text-left"
            onClick={() => handleNavClick("#hero")}
            data-ocid="navbar_logo"
            aria-label="Yeole Properties – Home"
          >
            <span className="font-display text-lg md:text-xl text-[#C9A84C] font-bold tracking-tight">
              YEOLE
            </span>
            <span className="font-body text-xs md:text-sm text-white uppercase tracking-[0.15em]">
              PROPERTIES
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
                className="font-body text-sm text-white/70 hover:text-[#C9A84C] transition-colors duration-200"
                data-ocid={`nav_link_${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="font-body text-sm font-semibold px-5 py-2 bg-[#C9A84C] text-black rounded hover:bg-[#D4AF37] transition-colors duration-200"
              data-ocid="navbar_cta_button"
            >
              Book Site Visit
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 text-white rounded transition-colors duration-200 hover:bg-white/10"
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
            className="md:hidden border-t border-[#C9A84C]/10 bg-black/95 backdrop-blur-xl pb-4 animate-fade-in"
            aria-label="Mobile navigation"
            data-ocid="mobile_menu"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 font-body text-sm text-white/70 hover:text-[#C9A84C] hover:bg-white/5 transition-colors duration-200"
                data-ocid={`mobile_nav_link_${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <div className="px-4 pt-2">
              <button
                type="button"
                onClick={() => handleNavClick("#contact")}
                className="w-full font-body text-sm font-semibold px-5 py-2.5 bg-[#C9A84C] text-black rounded hover:bg-[#D4AF37] transition-colors duration-200"
                data-ocid="mobile_nav_cta_button"
              >
                Book Site Visit
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

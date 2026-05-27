import { MapPin, MessageCircle, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "Properties", href: "#properties" },
  { label: "Projects", href: "#projects" },
  { label: "Construction", href: "#construction" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const serviceAreas = [
  "Indira Nagar",
  "Gangapur Road",
  "Pathardi Phata",
  "College Road",
  "Mumbai Highway Zone",
];

export function FooterSection() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="bg-[#0A0A0A] border-t border-[#C9A84C]/10 pt-16 pb-8"
      data-ocid="footer_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-baseline gap-1 mb-4">
              <span className="font-display text-xl text-[#C9A84C] font-bold">
                YEOLE
              </span>
              <span className="font-body text-sm text-white uppercase tracking-[0.15em]">
                PROPERTIES
              </span>
            </div>
            <p className="font-body text-sm text-white/50 leading-relaxed mb-4">
              Premium real estate consultancy and builder in Nashik,
              Maharashtra. Trusted property partner since 2017.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center hover:bg-[#25D366]/20 transition-colors"
                data-ocid="footer_whatsapp_link"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </a>
              <a
                href="tel:91XXXXXXXXXX"
                className="w-9 h-9 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center hover:bg-[#C9A84C]/20 transition-colors"
                data-ocid="footer_phone_link"
                aria-label="Call"
              >
                <Phone className="w-4 h-4 text-[#C9A84C]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-sm font-semibold text-[#F8F6F1] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-sm text-white/50 hover:text-[#C9A84C] transition-colors"
                    data-ocid={`footer_link_${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-body text-sm font-semibold text-[#F8F6F1] mb-4">
              Service Areas
            </h4>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area}>
                  <span className="font-body text-sm text-white/50 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#C9A84C]" />
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-sm font-semibold text-[#F8F6F1] mb-4">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A84C] mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-white/50">
                  Nashik, Maharashtra, India
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                <a
                  href="tel:91XXXXXXXXXX"
                  className="font-body text-sm text-white/50 hover:text-[#C9A84C] transition-colors"
                  data-ocid="footer_phone"
                >
                  +91 XXXXX XXXXX
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] flex-shrink-0" />
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-white/50 hover:text-[#25D366] transition-colors"
                  data-ocid="footer_whatsapp"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/40 text-center md:text-left">
            Trusted Property & Builder Solutions Across Nashik Since 2017
          </p>
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} Yeole Properties. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

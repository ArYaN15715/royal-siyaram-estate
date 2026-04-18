import { BadgeCheck, Search } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero_section"
    >
      {/* Parallax Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85"
          alt="Luxury South Delhi property interior"
          className="w-full h-full object-cover scale-110"
          loading="eager"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/90" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-28">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-body text-xs uppercase tracking-[0.3em] text-accent mb-5"
        >
          Royal Siyaram Estate · South Delhi
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-[1.05] tracking-tight mb-6"
        >
          South Delhi's
          <br />
          <em className="text-accent not-italic">Finest Properties.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="font-body text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-4"
        >
          Curated real estate for discerning buyers, sellers, and investors
          across Lajpat Nagar, GK, Defence Colony & beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <span className="font-body text-xs text-muted-foreground flex items-center gap-1">
            <span className="text-accent text-sm">★★★★★</span>
            4.9 Google Rating
          </span>
          <span className="w-px h-4 bg-border" />
          <span className="font-body text-xs text-muted-foreground flex items-center gap-1.5">
            <BadgeCheck className="w-3.5 h-3.5 text-accent" />
            Trusted by 500+ clients
          </span>
          <span className="w-px h-4 bg-border" />
          <span className="font-body text-xs text-muted-foreground">
            15+ years in South Delhi
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
        >
          <button
            type="button"
            onClick={() => handleScroll("#properties")}
            className="relative overflow-hidden px-8 py-3.5 bg-primary text-primary-foreground font-body text-sm font-medium rounded hover:opacity-90 transition-smooth w-full sm:w-auto group"
            data-ocid="hero_primary_button"
          >
            <span className="relative z-10">View Properties</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("#contact")}
            className="px-8 py-3.5 border border-border text-foreground font-body text-sm rounded hover:border-primary hover:text-primary transition-smooth w-full sm:w-auto"
            data-ocid="hero_secondary_button"
          >
            Free Consultation
          </button>
          <a
            href="https://wa.me/919818077956"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden px-8 py-3.5 bg-[#25D366] text-white font-body text-sm font-medium rounded hover:opacity-90 transition-smooth w-full sm:w-auto group"
            data-ocid="hero_whatsapp_button"
          >
            <span className="relative z-10">WhatsApp Us</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </a>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="bg-card/90 backdrop-blur-sm border border-border rounded-lg p-4 max-w-2xl mx-auto"
          data-ocid="hero_search"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors duration-200" />
              <input
                type="text"
                placeholder="Location (Lajpat Nagar, GK, EOK...)"
                className="w-full pl-9 pr-3 py-2.5 bg-input border border-border rounded text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary transition-all duration-200"
                data-ocid="hero_search_input"
                aria-label="Search by location"
              />
            </div>
            <select
              className="flex-shrink-0 px-3 py-2.5 bg-input border border-border rounded text-sm font-body text-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary transition-all duration-200"
              data-ocid="hero_property_type_select"
              aria-label="Property type"
            >
              <option value="">Property Type</option>
              <option value="builder-floor">Builder Floor</option>
              <option value="commercial-shop">Commercial Shop</option>
              <option value="office-space">Office Space</option>
              <option value="apartment">Residential Apartment</option>
            </select>
            <button
              type="button"
              onClick={() => handleScroll("#properties")}
              className="flex-shrink-0 px-6 py-2.5 bg-primary text-primary-foreground font-body text-sm font-medium rounded hover:opacity-90 transition-smooth"
              data-ocid="hero_search_button"
            >
              Search
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.85 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 w-full max-w-2xl px-4"
      >
        <div className="bg-card/80 backdrop-blur-md border border-border rounded-full px-5 py-2.5 flex items-center justify-center gap-1 flex-wrap text-center">
          <span className="font-body text-xs text-muted-foreground">
            <span className="text-accent font-medium">42</span> Properties in
            Lajpat Nagar
          </span>
          <span className="text-border mx-2">•</span>
          <span className="font-body text-xs text-muted-foreground">
            <span className="text-accent font-medium">38</span> in GK
          </span>
          <span className="text-border mx-2">•</span>
          <span className="font-body text-xs text-muted-foreground">
            <span className="text-accent font-medium">24</span> in Defence
            Colony
          </span>
        </div>
      </motion.div>
    </section>
  );
}

import {
  BadgeCheck,
  Building2,
  Home,
  Phone,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";

const trustIndicators = [
  { icon: Star, text: "5.0 Rated Property Consultancy" },
  { icon: Building2, text: "Builder & Construction Expertise" },
  { icon: Home, text: "Residential & Commercial Solutions" },
  { icon: BadgeCheck, text: "Trusted Since 2017" },
];

const statCards = [
  { label: "500+", sub: "Properties Listed" },
  { label: "5.0★", sub: "Google Rating" },
  { label: "Since 2017", sub: "8+ Years Experience" },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      data-ocid="hero_section"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85')",
            y: bgY,
          }}
          className="absolute inset-0 bg-cover bg-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#0A0A0A] to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        {/* Animated gradient orb */}
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-[120px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-0">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-8">
          {/* LEFT SIDE */}
          <div className="md:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-[#C9A84C] text-xs uppercase tracking-[0.3em] font-body mb-4">
                Yeole Properties · Nashik, Maharashtra
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                Premium Property & Builder Solutions in{" "}
                <span className="text-[#C9A84C]">Nashik</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-gray-400 text-lg max-w-lg leading-relaxed"
            >
              Helping families and investors discover trusted residential,
              commercial, and investment properties through expert guidance and
              builder-backed confidence since 2017.
            </motion.p>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {trustIndicators.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text || `trust-${i}`}
                    className="flex items-center gap-2.5 text-sm text-gray-300"
                  >
                    <Icon className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                type="button"
                onClick={() => handleScroll("#properties")}
                className="bg-[#C9A84C] text-black font-bold px-8 py-4 rounded-lg hover:bg-[#D4AF37] transition-colors duration-300 flex items-center justify-center gap-2"
                data-ocid="hero_primary_button"
              >
                <TrendingUp className="w-4 h-4" />
                Explore Properties
              </button>
              <button
                type="button"
                onClick={() => handleScroll("#contact")}
                className="border border-[#C9A84C] text-[#C9A84C] px-8 py-4 rounded-lg hover:bg-[#C9A84C]/10 transition-colors duration-300 flex items-center justify-center gap-2"
                data-ocid="hero_secondary_button"
              >
                <Phone className="w-4 h-4" />
                Book Consultation
              </button>
            </motion.div>
          </div>

          {/* RIGHT SIDE - Property Image */}
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="relative w-full max-w-[560px]"
            >
              {/* Gold glow ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#C9A84C]/40 via-[#C9A84C]/10 to-transparent blur-lg" />
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden border border-[#C9A84C]/30 shadow-[0_0_40px_rgba(201,168,76,0.18)]">
                <img
                  src="/assets/generated/hero-luxury-property.dim_1200x800.jpg"
                  alt="Premium luxury residential property in Nashik"
                  loading="eager"
                  className="w-full h-[360px] md:h-[440px] object-cover"
                />
                {/* Bottom gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent" />
                {/* Top-right subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-bl from-[#0A0A0A]/30 via-transparent to-transparent" />

                {/* Floating stat cards */}
                {statCards.map((card, i) => (
                  <motion.div
                    key={card.label || `stat-${i}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
                    className="absolute bg-black/60 backdrop-blur-xl border border-[#C9A84C]/30 rounded-xl px-4 py-3 hover:border-[#C9A84C]/60 transition-all duration-300"
                    style={{
                      bottom: i === 2 ? "16px" : i === 1 ? "16px" : undefined,
                      top: i === 0 ? "16px" : undefined,
                      left: i === 1 ? "16px" : i === 0 ? "16px" : undefined,
                      right: i === 2 ? "16px" : undefined,
                    }}
                    data-ocid={`hero.stat_card.${i + 1}`}
                  >
                    <div className="text-xl font-display text-[#C9A84C] leading-none">
                      {card.label}
                    </div>
                    <div className="text-xs text-white/70 font-body mt-0.5">
                      {card.sub}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

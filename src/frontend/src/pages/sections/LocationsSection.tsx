import { ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { locations } from "../../data/locations";

const locationInsights = [
  {
    insight: "Premium residential & commercial hub with 15% YoY appreciation",
    priceRange: "₹80L – ₹3Cr",
    trend: "up",
  },
  {
    insight: "Upscale villas & luxury homes, Nashik's Beverly Hills",
    priceRange: "₹1.5Cr – ₹5Cr",
    trend: "up",
  },
  {
    insight: "Fast-growing investment corridor with infrastructure boom",
    priceRange: "₹35L – ₹1.2Cr",
    trend: "up",
  },
  {
    insight: "Commercial & educational district, high rental demand",
    priceRange: "₹60L – ₹2Cr",
    trend: "up",
  },
  {
    insight: "Premium highway-facing properties, excellent connectivity",
    priceRange: "₹1Cr – ₹4Cr",
    trend: "up",
  },
];

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="py-24 md:py-32 bg-[#0A0A0A]"
      data-ocid="locations_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 text-center"
        >
          <span className="inline-block text-[#C9A84C] text-xs uppercase tracking-[0.3em] font-body mb-3">
            MARKET EXPERTISE
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4 leading-tight">
            Deep Understanding of Nashik's Growing Real Estate Market
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto font-body">
            We know every micro-market, every growth corridor, and every
            investment opportunity in Nashik.
          </p>
        </motion.div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((loc, i) => {
            const insight = locationInsights[i];
            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="group bg-white/5 backdrop-blur-xl border border-[#C9A84C]/20 rounded-2xl p-6 hover:border-[#C9A84C]/60 hover:shadow-[0_8px_30px_rgba(201,168,76,0.15)] transition-all duration-300"
                data-ocid={`locations.item.${i + 1}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-[#C9A84C]" />
                  <h3 className="font-display text-xl text-[#C9A84C]">
                    {loc.name}
                  </h3>
                </div>

                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {insight.insight}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 bg-white/10 px-3 py-1.5 rounded-full">
                    {insight.priceRange}
                  </span>
                  <div className="flex items-center gap-1 text-[#10B981]">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="text-xs font-medium">Trending Up</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-500">
                  <span>{loc.propertyCount} listings</span>
                  <span>Avg. {loc.avgPrice}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

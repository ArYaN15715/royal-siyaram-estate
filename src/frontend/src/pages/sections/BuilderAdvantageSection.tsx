import {
  Building2,
  Eye,
  FileCheck,
  Lightbulb,
  Shield,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

const advantages = [
  {
    icon: Building2,
    title: "Construction Understanding",
    description:
      "As builders, we evaluate structural integrity, material quality, and construction standards that ordinary brokers overlook.",
  },
  {
    icon: Eye,
    title: "Project Quality Insights",
    description:
      "We identify construction flaws, potential issues, and quality benchmarks before you invest. No surprises after purchase.",
  },
  {
    icon: TrendingUp,
    title: "Better Investment Guidance",
    description:
      "Our builder perspective helps us spot undervalued properties with high appreciation potential in Nashik's growth corridors.",
  },
  {
    icon: FileCheck,
    title: "Transparent Processes",
    description:
      "Clear documentation, no hidden costs, and complete legal verification. We handle the complexity so you don't have to worry.",
  },
  {
    icon: Lightbulb,
    title: "Builder-Level Expertise",
    description:
      "From floor plans to finishing materials, we provide insights only a builder can offer. Make informed decisions with confidence.",
  },
  {
    icon: Shield,
    title: "Long-Term Value",
    description:
      "We understand what makes a property hold and grow in value. Our recommendations factor in construction longevity and market trends.",
  },
];

export function BuilderAdvantageSection() {
  return (
    <section
      id="construction"
      className="py-24 md:py-32 bg-[#0A0A0A] relative overflow-hidden"
      data-ocid="builder_advantage_section"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C9A84C]/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="font-body text-xs uppercase tracking-[0.25em] text-[#C9A84C] mb-3">
              Builder + Consultant
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[#F8F6F1] mb-6 leading-tight">
              Builder Expertise That Creates{" "}
              <span className="text-[#C9A84C]">Better Property Decisions</span>
            </h2>
            <p className="font-body text-base text-white/60 mb-8 leading-relaxed">
              Unlike ordinary brokers, we bring real construction expertise to
              every property recommendation. This dual identity — builder and
              consultant — gives you an unfair advantage in Nashik's real estate
              market.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="font-body text-xs px-4 py-2 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C]">
                ✓ Construction Quality Assessment
              </span>
              <span className="font-body text-xs px-4 py-2 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C]">
                ✓ Material & Finish Evaluation
              </span>
              <span className="font-body text-xs px-4 py-2 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C]">
                ✓ Structural Integrity Review
              </span>
            </div>
          </motion.div>

          {/* Right Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                  className="p-5 bg-white/5 backdrop-blur-sm border border-[#C9A84C]/10 rounded-lg hover:border-[#C9A84C]/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center mb-3 group-hover:bg-[#C9A84C]/20 transition-colors">
                    <Icon className="w-[18px] h-[18px] text-[#C9A84C]" />
                  </div>
                  <h3 className="font-body text-sm font-semibold text-[#F8F6F1] mb-2">
                    {adv.title}
                  </h3>
                  <p className="font-body text-xs text-white/50 leading-relaxed">
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

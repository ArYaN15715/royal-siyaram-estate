import {
  Building2,
  Clock,
  FileCheck,
  Gem,
  Headphones,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Star,
    title: "Trusted Since 2017",
    description:
      "Seven years of building trust in Nashik's real estate market with consistent excellence.",
  },
  {
    icon: Gem,
    title: "5-Star Client Satisfaction",
    description:
      "Our 5.0 Google rating reflects the premium experience we deliver to every client.",
  },
  {
    icon: Building2,
    title: "Builder & Consultant Expertise",
    description:
      "Dual identity as builders and consultants gives you unmatched property insights.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Property Guidance",
    description:
      "Handpicked properties that meet our strict quality and investment criteria.",
  },
  {
    icon: FileCheck,
    title: "Transparent Transactions",
    description:
      "No hidden costs, no surprises. Complete transparency from first meeting to final handover.",
  },
  {
    icon: Headphones,
    title: "24/7 Assistance",
    description:
      "Round-the-clock support for urgent queries, site visits, and property emergencies.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      className="py-24 md:py-32 bg-[#F8F6F1] relative overflow-hidden"
      data-ocid="why_choose_us_section"
    >
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #C9A84C 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#C9A84C] mb-3">
            Why Yeole Properties
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-[#0A0A0A] mb-4 leading-tight">
            The Yeole Advantage
          </h2>
          <p className="font-body text-base text-gray-600 max-w-xl mx-auto">
            What sets us apart from ordinary brokers and makes us Nashik's
            trusted property partner.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.08,
                  ease: "easeOut",
                }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="p-6 bg-white shadow-lg border border-gray-100 rounded-xl hover:border-[#C9A84C]/30 hover:shadow-xl transition-all duration-300 group"
                data-ocid={`why_choose_us.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center mb-4 group-hover:bg-[#C9A84C]/20 transition-colors">
                  <Icon className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <h3 className="font-body text-base font-semibold text-[#0A0A0A] mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

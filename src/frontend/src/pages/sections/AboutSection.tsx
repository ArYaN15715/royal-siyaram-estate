import { Award, Building2, MapPin, Users } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  { icon: Building2, label: "Builder + Consultant", value: "Dual Expertise" },
  { icon: MapPin, label: "Local Market", value: "Nashik Specialists" },
  { icon: Users, label: "Families Served", value: "500+ Happy Clients" },
  { icon: Award, label: "Google Rating", value: "5.0 Stars" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#0A0A0A] relative overflow-hidden"
      data-ocid="about_section"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Yeole Properties Office"
                className="w-full h-[400px] md:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-white/10 backdrop-blur-xl border border-[#C9A84C]/20 rounded-xl p-5 shadow-gold"
            >
              <div className="font-display text-3xl text-[#C9A84C] mb-1">
                2017
              </div>
              <div className="font-body text-xs text-white/70">
                Established in Nashik
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <p className="font-body text-xs uppercase tracking-[0.25em] text-[#C9A84C] mb-3">
              About Yeole Properties
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[#F8F6F1] mb-6 leading-tight">
              Building Trust,{" "}
              <span className="text-[#C9A84C]">Delivering Homes</span>
            </h2>
            <div className="space-y-4 mb-8">
              <p className="font-body text-base text-white/60 leading-relaxed">
                Yeole Properties is not just another real estate consultancy. We
                are builders who understand construction, and consultants who
                understand people. Founded in 2017 in Nashik, Maharashtra, we
                have grown from a small local firm to one of the city's most
                trusted property partners.
              </p>
              <p className="font-body text-base text-white/60 leading-relaxed">
                Our unique builder + consultant model means every property we
                recommend has been evaluated through the lens of construction
                quality, long-term value, and genuine market potential. We don't
                just sell properties — we help families and investors make
                decisions they can stand behind for decades.
              </p>
              <p className="font-body text-base text-white/60 leading-relaxed">
                With a 5.0 Google rating, 500+ happy families, and a portfolio
                spanning residential, commercial, and investment properties
                across Nashik's prime locations, Yeole Properties represents the
                new standard in real estate excellence.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-white/5 border border-[#C9A84C]/10 rounded-lg"
                  >
                    <Icon className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                    <div>
                      <div className="font-body text-xs text-white/50">
                        {item.label}
                      </div>
                      <div className="font-body text-sm font-medium text-[#F8F6F1]">
                        {item.value}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

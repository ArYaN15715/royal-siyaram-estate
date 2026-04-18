import { ArrowRight, Building2, Handshake, Home, KeyRound } from "lucide-react";
import { motion } from "motion/react";
import { services } from "../../data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  KeyRound,
  Building2,
  Handshake,
};

const processSteps = [
  "Understand Needs",
  "Match Properties",
  "Site Visits",
  "Close Deal",
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-background"
      data-ocid="services_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12 md:mb-16"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-3">
            What We Do
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            Our Services
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-xl">
            Full-spectrum real estate support — from finding your dream property
            to closing the deal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {services.map((svc, i) => {
            const Icon = iconMap[svc.iconName] ?? Home;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden flex gap-5 p-6 md:p-8 bg-card border border-border rounded-lg hover:border-primary/50 transition-smooth group"
                data-ocid={`services.item.${i + 1}`}
              >
                {/* Background number */}
                <span className="absolute top-2 right-4 font-display text-8xl text-accent opacity-[0.04] leading-none pointer-events-none select-none">
                  {svc.number}
                </span>

                <div className="flex flex-col items-start gap-4 flex-shrink-0">
                  <div className="w-12 h-12 rounded bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  {/* Service thumbnail */}
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-border flex-shrink-0">
                    <img
                      src={svc.imageUrl}
                      alt={svc.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg text-foreground mb-2">
                    {svc.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-3 leading-relaxed">
                    {svc.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 font-body text-xs text-accent border border-primary/30 rounded-full px-3 py-1 mb-3">
                    <span className="text-accent">✓</span>
                    {svc.benefit}
                  </div>
                  <div className="flex items-center gap-1.5 font-body text-xs text-muted-foreground">
                    <ArrowRight className="w-3.5 h-3.5 text-accent" />
                    {svc.processLabel}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* How We Work */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="bg-card border border-border rounded-xl p-6 md:p-8"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-6">
            How We Work
          </p>
          <div className="flex flex-wrap md:flex-nowrap items-center gap-2 md:gap-0">
            {processSteps.map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-2 flex-1 min-w-0"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                    <span className="font-body text-xs text-accent font-medium">
                      {i + 1}
                    </span>
                  </div>
                  <span className="font-body text-sm text-foreground whitespace-nowrap">
                    {step}
                  </span>
                </div>
                {i < processSteps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-accent flex-shrink-0 mx-1 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

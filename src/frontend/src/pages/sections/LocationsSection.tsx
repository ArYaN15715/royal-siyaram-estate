import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Train,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { locations } from "../../data/locations";

const whySouthDelhi = [
  {
    icon: Train,
    title: "Premium Connectivity",
    text: "Metro, Ring Road, and airport access within 20 mins from every key locality.",
  },
  {
    icon: ShieldCheck,
    title: "Established Neighbourhoods",
    text: "40+ year mature residential zones with deep community roots and strong infrastructure.",
  },
  {
    icon: TrendingUp,
    title: "High ROI",
    text: "South Delhi properties appreciate 8–12% annually, consistently outpacing NCR averages.",
  },
];

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="py-24 md:py-32 bg-muted/30"
      data-ocid="locations_section"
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
            Where We Operate
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            South Delhi's Prime Localities
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-xl">
            We have the deepest inventory and market intelligence in these six
            high-value micro-markets.
          </p>
        </motion.div>

        {/* Location Image Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative h-56 rounded-xl overflow-hidden cursor-pointer shadow-subtle hover:shadow-luxury"
              data-ocid={`locations.item.${i + 1}`}
            >
              {/* Background Image */}
              <img
                src={loc.imageUrl}
                alt={loc.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <div className="flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  <h3 className="font-display text-lg text-foreground leading-tight">
                    {loc.name}
                  </h3>
                </div>
                <p className="font-body text-xs text-muted-foreground mb-2">
                  {loc.tagline}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs text-accent">
                    {loc.propertyCount} listings
                  </span>
                  <span className="font-body text-xs text-foreground font-medium">
                    Avg. {loc.avgPrice}
                  </span>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="flex items-center gap-1.5 font-body text-sm text-foreground bg-card/90 backdrop-blur-sm px-4 py-2 rounded-full border border-border translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  Explore Properties
                  <ArrowRight className="w-3.5 h-3.5 text-accent" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why South Delhi */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-6">
            Why South Delhi?
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whySouthDelhi.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4 p-5 bg-card border border-border rounded-lg hover:border-primary/40 transition-smooth"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon
                      className="w-4.5 h-4.5 text-accent"
                      style={{ width: 18, height: 18 }}
                    />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

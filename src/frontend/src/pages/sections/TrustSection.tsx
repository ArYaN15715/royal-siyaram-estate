import { Clock, TrendingUp, Trophy, Users } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 500,
    suffix: "+",
    label: "Deals Closed",
    sublabel: "Closed deals since 2009",
    icon: Trophy,
  },
  {
    value: 15,
    suffix: "+",
    label: "Years of Expertise",
    sublabel: "South Delhi specialists",
    icon: Clock,
  },
  {
    value: 1200,
    suffix: "+",
    label: "Clients Served",
    sublabel: "Families helped across Delhi NCR",
    icon: Users,
  },
  {
    value: 500,
    prefix: "₹",
    suffix: " Cr+",
    label: "Transactions",
    sublabel: "Total property value closed",
    icon: TrendingUp,
  },
];

const partnerBadges = [
  "MagicBricks Listed",
  "Housing.com Partner",
  "Times Property",
  "99acres Verified",
  "RERA Registered",
];

function CountUp({
  target,
  prefix = "",
  suffix = "",
  isActive,
}: { target: number; prefix?: string; suffix?: string; isActive: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isActive, target]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function TrustSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-24 bg-card border-y border-border relative overflow-hidden"
      data-ocid="trust_section"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.62 0.15 85) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.15 85) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="text-center px-4 relative"
              >
                {/* Gold separator on desktop */}
                {i > 0 && (
                  <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border" />
                )}
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon
                      className="w-4.5 h-4.5 text-accent"
                      style={{ width: 18, height: 18 }}
                    />
                  </div>
                </div>
                <div className="font-display text-4xl md:text-5xl text-accent mb-1 leading-none">
                  <CountUp
                    target={stat.value}
                    prefix={stat.prefix ?? ""}
                    suffix={stat.suffix ?? ""}
                    isActive={isInView}
                  />
                </div>
                <div className="font-body text-sm font-medium text-foreground mb-0.5">
                  {stat.label}
                </div>
                <div className="font-body text-xs text-muted-foreground">
                  {stat.sublabel}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Partner Badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-center gap-3"
        >
          <span className="font-body text-xs text-muted-foreground mr-2 uppercase tracking-wider">
            Trusted & Listed On:
          </span>
          {partnerBadges.map((badge) => (
            <span
              key={badge}
              className="font-body text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground transition-smooth"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

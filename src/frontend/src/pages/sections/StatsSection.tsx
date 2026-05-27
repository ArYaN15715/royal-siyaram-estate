import { Award, Clock, TrendingUp, Users } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 500,
    suffix: "+",
    label: "Happy Families",
    sublabel: "Properties sold & rented",
    icon: Users,
  },
  {
    value: 7,
    suffix: "+",
    label: "Years of Trust",
    sublabel: "Serving Nashik since 2017",
    icon: Clock,
  },
  {
    value: 5.0,
    suffix: "",
    label: "Google Rating",
    sublabel: "Consistently rated excellent",
    icon: Award,
  },
  {
    value: 120,
    suffix: "+",
    label: "Active Listings",
    sublabel: "Premium properties available",
    icon: TrendingUp,
  },
];

function CountUp({
  target,
  suffix = "",
  isActive,
  isDecimal,
}: {
  target: number;
  suffix?: string;
  isActive: boolean;
  isDecimal?: boolean;
}) {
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
        setCount(
          isDecimal
            ? Number.parseFloat(current.toFixed(1))
            : Math.floor(current),
        );
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isActive, target, isDecimal]);

  return (
    <span>
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-24 bg-[#0F0F0F] border-y border-[#C9A84C]/10 relative overflow-hidden"
      data-ocid="stats_section"
    >
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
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
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.03 }}
                className="text-center px-4 relative"
              >
                {i > 0 && (
                  <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-[#C9A84C]/20" />
                )}
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px] text-[#C9A84C]" />
                  </div>
                </div>
                <div className="font-display text-4xl md:text-5xl text-[#C9A84C] mb-1 leading-none">
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    isActive={isInView}
                    isDecimal={stat.value === 5.0}
                  />
                </div>
                <div className="font-body text-sm font-medium text-[#F8F6F1] mb-0.5">
                  {stat.label}
                </div>
                <div className="font-body text-xs text-white/50">
                  {stat.sublabel}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Phone } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const benefitChips = [
  "Free Property Valuation",
  "No Brokerage on Select Properties",
  "24/7 Expert Support",
];

export function CtaSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      data-ocid="cta_section"
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80"
          alt="Luxury property exterior"
          className="w-full h-full object-cover scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background/95" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          {/* Benefit chips */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {benefitChips.map((chip) => (
              <span
                key={chip}
                className="font-body text-xs px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-accent"
              >
                ✓ {chip}
              </span>
            ))}
          </motion.div>

          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent mb-5">
            Ready to Move Forward?
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
            Your ideal South Delhi
            <br />
            <em className="text-accent not-italic">property awaits.</em>
          </h2>
          <p className="font-body text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            Whether you're buying, selling, renting, or investing — our experts
            are ready to guide you to the best outcome.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:9818077956"
              className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body text-sm font-medium rounded hover:opacity-90 transition-smooth w-full sm:w-auto justify-center"
              data-ocid="cta_call_button"
            >
              <Phone className="w-4 h-4" />
              Call: 98180 77956
            </a>
            <a
              href="https://wa.me/919818077956"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-border text-foreground font-body text-sm rounded hover:border-primary hover:text-primary transition-smooth w-full sm:w-auto text-center"
              data-ocid="cta_whatsapp_button"
            >
              WhatsApp Consultation
            </a>
            <button
              type="button"
              onClick={() => handleScroll("#contact")}
              className="px-8 py-4 border border-border text-muted-foreground font-body text-sm rounded hover:border-border hover:text-foreground transition-smooth w-full sm:w-auto"
              data-ocid="cta_contact_button"
            >
              View Contact Details
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

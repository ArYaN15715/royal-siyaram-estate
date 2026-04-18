import { motion } from "motion/react";
import { testimonials } from "../../data/testimonials";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.map((k, i) => (
        <svg
          key={k}
          className={`w-4 h-4 ${i < rating ? "text-accent" : "text-muted"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      className="py-24 md:py-32 bg-background"
      data-ocid="testimonials_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Overall rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-3">
            Client Stories
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            What Our Clients Say
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <div className="inline-flex items-center gap-3 bg-card border border-border rounded-full px-5 py-2.5">
              <span className="font-display text-xl text-accent">4.9/5</span>
              <span className="w-px h-4 bg-border" />
              <StarRating rating={5} />
              <span className="w-px h-4 bg-border" />
              <span className="font-body text-xs text-muted-foreground">
                127 verified reviews
              </span>
            </div>
          </div>
        </motion.div>

        {/* Testimonials grid — scrollable on mobile */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none scrollbar-none">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative flex-shrink-0 w-72 md:w-auto snap-start p-6 bg-card border border-border rounded-xl"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Large quote decoration */}
              <span
                className="absolute top-4 right-5 font-display text-6xl text-accent opacity-[0.06] leading-none pointer-events-none select-none"
                aria-hidden="true"
              >
                "
              </span>

              <StarRating rating={t.rating} />

              <p className="font-body text-sm text-muted-foreground leading-relaxed my-4 italic">
                "{t.review}"
              </p>

              <div className="flex items-center gap-3 mt-auto">
                {/* Gradient avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border border-border"
                  style={{
                    background: `radial-gradient(circle at 40% 40%, oklch(0.35 0.12 ${t.avatarHue}), oklch(0.18 0.04 ${t.avatarHue}))`,
                  }}
                >
                  <span className="font-display text-sm text-foreground">
                    {t.avatarInitials}
                  </span>
                </div>
                <div>
                  <div className="font-body text-sm font-medium text-foreground">
                    {t.name}
                  </div>
                  <div className="font-body text-xs text-accent">
                    {t.propertyLabel}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

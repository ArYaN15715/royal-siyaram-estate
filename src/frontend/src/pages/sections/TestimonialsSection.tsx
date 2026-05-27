import { motion } from "motion/react";
import React, { useState, useEffect, useRef } from "react";

import { testimonials } from "../../data/testimonials";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.map((k, i) => (
        <svg
          key={k}
          className={`w-4 h-4 ${i < rating ? "text-[#C9A84C]" : "text-gray-300"}`}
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const visibleCount =
    typeof window !== "undefined" && window.innerWidth >= 768 ? 3 : 1;
  const maxIndex = Math.max(0, testimonials.length - visibleCount);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [maxIndex]);

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-[#F8F6F1] overflow-hidden"
      data-ocid="testimonials_section"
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
            CLIENT STORIES
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-[#0A0A0A] mb-4 leading-tight">
            Trusted by Nashik's Most Discerning Property Buyers
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="text-2xl font-display text-[#C9A84C]">5.0/5</span>
            <StarRating rating={5} />
            <span className="text-sm text-gray-500 ml-2">
              {testimonials.length}+ verified reviews
            </span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${currentIndex * (100 / visibleCount + 2)}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.06,
                    ease: "easeOut",
                  }}
                  className="flex-shrink-0 w-full md:w-[calc(33.333%-1rem)]"
                  data-ocid={`testimonials.item.${i + 1}`}
                >
                  <div className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100 h-full hover:shadow-xl hover:border-[#C9A84C]/20 transition-all duration-300">
                    <StarRating rating={t.rating} />
                    <p className="text-gray-700 italic my-5 leading-relaxed text-sm">
                      "{t.review}"
                    </p>
                    <div className="flex items-center gap-3 mt-auto">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200"
                        style={{
                          background: `radial-gradient(circle at 40% 40%, oklch(0.35 0.12 ${t.avatarHue}), oklch(0.18 0.04 ${t.avatarHue}))`,
                        }}
                      >
                        <span className="font-display text-sm text-white">
                          {t.avatarInitials}
                        </span>
                      </div>
                      <div>
                        <div className="font-body text-sm font-bold text-[#0A0A0A]">
                          {t.name}
                        </div>
                        <div className="font-body text-xs text-gray-500">
                          {t.role} · {t.propertyLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                // biome-ignore lint/suspicious/noArrayIndexKey: pagination dots are static and order never changes
                key={`dot-${i}`}
                type="button"
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "bg-[#C9A84C] w-6"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                data-ocid={`testimonials.dot.${i + 1}`}
                aria-label={`Go to testimonial slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

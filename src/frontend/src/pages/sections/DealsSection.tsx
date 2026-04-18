import { BadgeCheck, CheckCircle2, Clock } from "lucide-react";
import { motion } from "motion/react";
import { deals } from "../../data/deals";

export function DealsSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/30" data-ocid="deals_section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12 md:mb-16"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-3">
            Live Activity
          </p>
          <div className="flex flex-wrap items-baseline gap-3 mb-4">
            <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight">
              Recent Deals
            </h2>
            <span className="inline-flex items-center gap-2 font-body text-sm text-foreground bg-card border border-border rounded-full px-3 py-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              6 Active Deals This Week
            </span>
          </div>
          <p className="font-body text-base text-muted-foreground max-w-xl">
            Our deal pipeline is active. Here's what's been closing — proof
            we're always working for our clients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`flex items-start gap-4 p-5 bg-card border-l-2 border-r border-t border-b border-border rounded-lg ${
                deal.isCompleted ? "border-l-green-600" : "border-l-amber-500"
              }`}
              data-ocid={`deals.item.${i + 1}`}
            >
              {/* Property thumbnail */}
              {deal.imageUrl && (
                <div className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden border border-border">
                  <img
                    src={deal.imageUrl}
                    alt={deal.propertyDescription}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="flex-shrink-0 mt-0.5">
                {deal.isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : (
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className={`font-body text-xs px-2 py-0.5 rounded-full font-medium ${
                      deal.isCompleted
                        ? "bg-green-900/30 text-green-400 border border-green-700/40"
                        : "bg-amber-900/20 text-amber-400 border border-amber-700/30"
                    }`}
                  >
                    {deal.type}
                  </span>
                  {deal.isCompleted && (
                    <span className="flex items-center gap-1 font-body text-xs text-accent border border-primary/25 rounded-full px-2 py-0.5">
                      <BadgeCheck className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                  <span className="font-body text-xs text-muted-foreground">
                    {deal.timestamp}
                  </span>
                </div>
                <p className="font-body text-sm text-foreground font-medium mb-0.5">
                  {deal.propertyDescription}
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  {deal.location}
                </p>
              </div>

              <div className="flex-shrink-0 text-right">
                <span className="font-display text-sm text-accent">
                  {deal.valueRange}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total value stat */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 font-body text-sm text-muted-foreground bg-card border border-border rounded-full px-5 py-2.5">
            <span className="w-2 h-2 rounded-full bg-accent" />
            Total value transacted this month:
            <span className="font-display text-accent text-base">
              ₹ 12.4 Cr
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

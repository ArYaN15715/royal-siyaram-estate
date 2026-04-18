import {
  Clock,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";

const trustIndicators = [
  {
    icon: Clock,
    label: "Response within 30 minutes",
  },
  {
    icon: ShieldCheck,
    label: "RERA Registered Consultant",
  },
  {
    icon: Heart,
    label: "500+ Families Served",
  },
];

const popularTags = [
  "Lajpat Nagar",
  "Greater Kailash",
  "Defence Colony",
  "East of Kailash",
  "Kailash Colony",
  "Builder Floor",
  "Commercial Shop",
  "Office Space",
  "3 BHK",
  "4 BHK",
  "Ready to Move",
  "Premium Properties",
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-background"
      data-ocid="contact_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            Contact Us
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-xl">
            Reach us any time of the day. We're always available to answer your
            property queries.
          </p>
        </motion.div>

        {/* Trust Indicator Cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
        >
          {trustIndicators.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.1 }}
                className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary/40 transition-smooth"
              >
                <div className="flex-shrink-0 w-9 h-9 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <span className="font-body text-sm text-foreground">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <motion.div
              whileHover={{ y: -2 }}
              className="flex gap-4 p-6 bg-card border border-border rounded-lg hover:border-primary/40 transition-smooth"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="font-body text-sm font-medium text-foreground mb-1">
                  Office Address
                </div>
                <div className="font-body text-sm text-muted-foreground leading-relaxed">
                  E-125, Amar Colony,
                  <br />
                  Lajpat Nagar, New Delhi – 110024
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="flex gap-4 p-6 bg-card border border-border rounded-lg hover:border-primary/40 transition-smooth"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Phone className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="font-body text-sm font-medium text-foreground mb-1">
                  Phone / WhatsApp
                </div>
                <a
                  href="tel:9818077956"
                  className="font-display text-lg text-accent hover:opacity-80 transition-smooth block"
                  data-ocid="contact_phone_link"
                >
                  +91 98180 77956
                </a>
                <a
                  href="https://wa.me/919818077956"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-muted-foreground hover:text-accent transition-smooth mt-0.5 block"
                  data-ocid="contact_whatsapp_link"
                >
                  Click to WhatsApp →
                </a>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="flex gap-4 p-6 bg-card border border-border rounded-lg hover:border-primary/40 transition-smooth"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Clock className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="font-body text-sm font-medium text-foreground mb-1">
                  Availability
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  Open 24 Hours · 7 Days a Week
                </div>
                <div className="font-body text-xs text-accent mt-1">
                  Always available for urgent property queries
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <div className="flex gap-3 flex-col sm:flex-row">
              <a
                href="tel:9818077956"
                className="flex items-center justify-center gap-2 flex-1 px-5 py-3 bg-primary text-primary-foreground font-body text-sm font-medium rounded hover:opacity-90 transition-smooth"
                data-ocid="contact_call_button"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href="https://wa.me/919818077956"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 flex-1 px-5 py-3 bg-[#25D366] text-white font-body text-sm font-medium rounded hover:opacity-90 transition-smooth"
                data-ocid="contact_whatsapp_button"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle h-72 lg:h-80">
              <iframe
                title="Royal Siyaram Estate – Lajpat Nagar Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.2!2d77.2416!3d28.5648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3785a9c8a91%3A0x7c4c234d07ff3d54!2sAmar%20Colony%2C%20Lajpat%20Nagar%2C%20New%20Delhi%2C%20Delhi%20110024!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-70"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Popular Search Tags */}
            <div>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
                Popular Search Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground transition-smooth cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

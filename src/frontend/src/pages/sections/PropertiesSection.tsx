import { Eye, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { properties } from "../../data/properties";
import type { Property } from "../../types";

type Filter =
  | "All"
  | "Builder Floor"
  | "Commercial Shop"
  | "Office Space"
  | "Residential Apartment";
const FILTERS: Filter[] = [
  "All",
  "Builder Floor",
  "Commercial Shop",
  "Office Space",
  "Residential Apartment",
];

function PropertyCard({
  property,
  index,
}: { property: Property; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      whileHover={{ y: -4 }}
      className="group block bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-smooth shadow-subtle hover:shadow-luxury cursor-pointer"
      data-ocid={`properties.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={property.imageUrl}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="flex items-center gap-2 font-body text-sm text-foreground bg-card/90 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
            <Eye className="w-4 h-4 text-accent" />
            View Details
          </span>
        </div>

        {/* Badges */}
        {property.badge && (
          <span
            className={`absolute top-3 left-3 font-body text-xs font-medium px-2.5 py-1 rounded-full ${
              property.badge === "Hot Deal"
                ? "bg-red-900/80 text-red-200 border border-red-700/50"
                : "bg-primary/20 text-accent border border-primary/30"
            }`}
          >
            {property.badge}
          </span>
        )}

        {/* Type badge */}
        <span
          className={`absolute font-body text-xs font-medium px-2 py-1 rounded bg-secondary text-secondary-foreground border border-border ${property.badge ? "top-3 right-3" : "top-3 left-3"}`}
        >
          {property.type}
        </span>

        {/* Area badge */}
        <span className="absolute bottom-3 left-3 font-body text-xs px-2 py-0.5 rounded bg-background/80 backdrop-blur-sm text-muted-foreground border border-border/50">
          {property.area}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-base text-foreground leading-snug flex-1 min-w-0">
            {property.title}
          </h3>
          <span className="font-display text-lg text-accent whitespace-nowrap">
            {property.price}
          </span>
        </div>
        <p className="font-body text-xs text-muted-foreground mb-3">
          {property.location}
        </p>
        <p className="font-body text-sm text-muted-foreground line-clamp-2 mb-4">
          {property.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.tags.map((tag) => (
            <span
              key={tag}
              className="font-body text-xs px-2 py-0.5 rounded-full border border-border text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href="tel:9818077956"
          className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-primary text-primary-foreground font-body text-xs font-medium rounded hover:opacity-90 transition-smooth"
          data-ocid={`properties.call_button.${index + 1}`}
          onClick={(e) => e.stopPropagation()}
        >
          <Phone className="w-3.5 h-3.5" />
          Call Now
        </a>
      </div>
    </motion.div>
  );
}

export function PropertiesSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered =
    activeFilter === "All"
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <section
      id="properties"
      className="py-24 md:py-32 bg-background"
      data-ocid="properties_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-accent mb-3">
            Featured Properties
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-3 leading-tight">
            Handpicked Listings
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-xl">
            Handpicked premium properties in South Delhi's most sought-after
            addresses.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`font-body text-xs px-4 py-2 rounded-full border transition-smooth ${
                activeFilter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
              data-ocid={`properties.filter.${f.toLowerCase().replace(/ /g, "_")}`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

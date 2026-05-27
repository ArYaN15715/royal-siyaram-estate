import { Bed, Car, MapPin, Ruler, Shield } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { properties } from "../../data/properties";

export function PropertiesSection() {
  const displayProperties = properties.slice(0, 6);

  return (
    <section
      id="properties"
      className="py-24 md:py-32 bg-[#F8F6F1]"
      data-ocid="properties_section"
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
            FEATURED PROPERTIES
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-[#0A0A0A] mb-4 leading-tight">
            Premium Properties in Nashik
          </h2>
          <p className="text-gray-600 text-base max-w-xl mx-auto font-body">
            Handpicked luxury properties across Nashik's most sought-after
            locations.
          </p>
        </motion.div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProperties.map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-[0_12px_40px_rgba(201,168,76,0.2)] transition-all duration-300"
              data-ocid={`properties.item.${i + 1}`}
            >
              {/* Image */}
              <div className="relative h-[280px] overflow-hidden">
                <img
                  src={property.imageUrl}
                  alt={property.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Type Badge */}
                <span className="absolute top-4 left-4 bg-[#C9A84C] text-black text-xs font-bold px-3 py-1.5 rounded-full">
                  {property.type}
                </span>

                {/* Hot Deal Badge */}
                {property.badge && (
                  <span className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    {property.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg text-[#0A0A0A] leading-snug flex-1 min-w-0">
                    {property.title}
                  </h3>
                </div>

                <div className="text-xl font-bold text-[#0A0A0A] mb-2">
                  {property.price}
                </div>

                <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
                  <MapPin className="w-4 h-4 text-[#C9A84C]" />
                  <span>{property.location}</span>
                </div>

                {/* Amenities */}
                <div className="flex items-center gap-4 text-gray-500 text-xs mb-4">
                  <div className="flex items-center gap-1">
                    <Bed className="w-3.5 h-3.5" />
                    <span>{property.area}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{property.tags[0] || "Premium"}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Car className="w-3.5 h-3.5" />
                    <span>Parking</span>
                  </div>
                </div>

                {/* Builder Verified */}
                <div className="flex items-center gap-1.5 mb-4">
                  <Shield className="w-4 h-4 text-[#C9A84C]" />
                  <span className="text-xs text-[#C9A84C] font-medium">
                    Builder Verified
                  </span>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  className="w-full bg-[#0A0A0A] text-white font-medium py-3 rounded-lg hover:bg-[#C9A84C] hover:text-black transition-colors duration-300"
                  data-ocid={`properties.details_button.${i + 1}`}
                >
                  Get Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

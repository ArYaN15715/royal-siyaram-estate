import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    interest: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.interest)
      newErrors.interest = "Please select property interest";
    if (!formData.budget) newErrors.budget = "Please select budget range";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        phone: "",
        interest: "",
        budget: "",
        message: "",
      });
      setErrors({});
    }, 4000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 XXXXXXXXXX",
      href: "tel:+91XXXXXXXXXX",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Available 24/7",
      href: "https://wa.me/91XXXXXXXXXX",
      isExternal: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Nashik, Maharashtra",
      href: "#",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "24/7 Available",
      href: "#",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#0A0A0A]"
      data-ocid="contact_section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4 leading-tight">
            Begin Your Premium Property Journey
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto font-body">
            Connect with our property experts and discover the finest real
            estate opportunities in Nashik.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* LEFT - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            {contactInfo.map((item, i) => {
              const Icon = item.icon;
              const linkProps = item.isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <a
                  key={item.label || `contact-${i}`}
                  href={item.href}
                  {...linkProps}
                  className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:border-[#C9A84C]/40 transition-all duration-300 group"
                  data-ocid={`contact.info.${i + 1}`}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </a>
              );
            })}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#10B981] text-white font-bold py-4 rounded-xl hover:bg-[#10B981]/90 transition-colors duration-300 mt-6"
              data-ocid="contact.whatsapp_cta"
            >
              <MessageCircle className="w-5 h-5" />
              Talk to us now on WhatsApp
            </a>
          </motion.div>

          {/* RIGHT - Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-[#10B981]/30 rounded-2xl p-8 text-center"
                data-ocid="contact.success_state"
              >
                <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-[#10B981]" />
                </div>
                <h3 className="font-display text-2xl text-white mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-400">
                  We'll contact you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5"
                data-ocid="contact.form"
              >
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm text-gray-400 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:border-[#C9A84C] focus:outline-none transition-colors"
                    data-ocid="contact.input.fullName"
                  />
                  {errors.fullName && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm text-gray-400 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:border-[#C9A84C] focus:outline-none transition-colors"
                    data-ocid="contact.input.phone"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="interest"
                      className="block text-sm text-gray-400 mb-1.5"
                    >
                      Property Interest
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-3 focus:border-[#C9A84C] focus:outline-none transition-colors appearance-none"
                      data-ocid="contact.select.interest"
                    >
                      <option value="" className="bg-[#1A1A1A]">
                        Select type
                      </option>
                      <option value="residential" className="bg-[#1A1A1A]">
                        Residential
                      </option>
                      <option value="commercial" className="bg-[#1A1A1A]">
                        Commercial
                      </option>
                      <option value="plot" className="bg-[#1A1A1A]">
                        Plot
                      </option>
                      <option value="investment" className="bg-[#1A1A1A]">
                        Investment
                      </option>
                    </select>
                    {errors.interest && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.interest}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm text-gray-400 mb-1.5"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-3 focus:border-[#C9A84C] focus:outline-none transition-colors appearance-none"
                      data-ocid="contact.select.budget"
                    >
                      <option value="" className="bg-[#1A1A1A]">
                        Select budget
                      </option>
                      <option value="under50l" className="bg-[#1A1A1A]">
                        Under ₹50L
                      </option>
                      <option value="50l-1cr" className="bg-[#1A1A1A]">
                        ₹50L – ₹1Cr
                      </option>
                      <option value="1cr-2cr" className="bg-[#1A1A1A]">
                        ₹1Cr – ₹2Cr
                      </option>
                      <option value="2cr+" className="bg-[#1A1A1A]">
                        ₹2Cr+
                      </option>
                    </select>
                    {errors.budget && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.budget}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-gray-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your property requirements..."
                    rows={4}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:border-[#C9A84C] focus:outline-none transition-colors resize-none"
                    data-ocid="contact.input.message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C9A84C] text-black font-bold py-4 rounded-lg hover:bg-[#D4AF37] transition-colors duration-300 flex items-center justify-center gap-2"
                  data-ocid="contact.submit_button"
                >
                  <Phone className="w-4 h-4" />
                  Talk to Property Expert
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16"
          data-ocid="contact.map_section"
        >
          <div className="text-center mb-6">
            <h3 className="font-display text-2xl md:text-3xl text-white mb-2">
              Find Us in <span className="text-[#C9A84C]">Nashik</span>
            </h3>
            <p className="text-gray-500 text-sm font-body">
              Serving all major areas across Nashik, Maharashtra
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden border-t-2 border-[#C9A84C]/40 shadow-[0_0_30px_rgba(201,168,76,0.08)]">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
            <iframe
              title="Yeole Properties Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120817.06989523042!2d73.72544385!3d19.9975118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdde43b06be8e55%3A0x60ee05cde96c8b26!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

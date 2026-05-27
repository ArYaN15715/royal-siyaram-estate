import { MessageCircle, Phone } from "lucide-react";
import React from "react";

export function StickyMobileBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-[#0A0A0A] border-t border-[#C9A84C]/20"
      data-ocid="sticky_mobile_bar"
    >
      <a
        href="tel:+91XXXXXXXXXX"
        className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-bold bg-[#C9A84C] text-black transition-colors duration-200 active:opacity-90"
        data-ocid="sticky_mobile.call_button"
        aria-label="Call now"
      >
        <Phone className="w-5 h-5" />
        <span>Call Now</span>
      </a>
      <div className="w-px bg-[#C9A84C]/20" />
      <a
        href="https://wa.me/91XXXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-bold bg-[#10B981] text-white transition-colors duration-200 active:opacity-90"
        data-ocid="sticky_mobile.whatsapp_button"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

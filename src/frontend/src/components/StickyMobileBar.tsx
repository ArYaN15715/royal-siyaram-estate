import { MessageCircle, Phone } from "lucide-react";

export function StickyMobileBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden border-t border-border bg-card shadow-luxury"
      data-ocid="sticky_mobile_bar"
    >
      <a
        href="https://wa.me/919818077956"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-body font-medium bg-whatsapp text-white transition-smooth active:opacity-90"
        data-ocid="whatsapp_button"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
      <div className="w-px bg-border" />
      <a
        href="tel:9818077956"
        className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-body font-medium bg-primary text-primary-foreground transition-smooth active:opacity-90"
        data-ocid="call_button"
        aria-label="Call now"
      >
        <Phone className="w-5 h-5" />
        <span>Call Now</span>
      </a>
    </div>
  );
}

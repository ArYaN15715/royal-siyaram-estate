import { type ReactNode, useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { StickyMobileBar } from "./StickyMobileBar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Navbar scrolled={scrolled} />
      <main id="main-content" className="pb-16 md:pb-0">
        {children}
      </main>
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-display text-base text-foreground">
              Royal Siyaram Estate
            </span>
            <span className="font-body text-xs text-muted-foreground mt-0.5">
              E-125, Amar Colony, Lajpat Nagar, New Delhi · +91 98180 77956
            </span>
          </div>
          <p className="font-body text-xs text-muted-foreground text-center md:text-right">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
      <StickyMobileBar />
    </div>
  );
}

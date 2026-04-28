import { Sparkles, Lock } from "lucide-react";
import { Link } from "wouter";
import { useSiteContent } from "@/hooks/use-site-content";

export function Footer() {
  const { content } = useSiteContent();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/40 backdrop-blur-sm py-12 border-t border-[#6A4E3B]/15 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="font-serif font-bold text-lg tracking-tight text-[#6A4E3B]">{content.profile.brandName}</span>
            </div>
            <p className="text-muted-foreground text-xs italic">{content.profile.tagline}</p>
          </div>

          <div className="flex gap-4 sm:gap-6 text-sm font-medium text-[#6A4E3B]/80">
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a>
            <Link href="/admin" className="inline-flex items-center gap-1 hover:text-accent transition-colors">
              <Lock className="w-3 h-3" /> Admin
            </Link>
          </div>

          <div className="text-muted-foreground font-light text-sm text-center md:text-right">
            &copy; {currentYear} {content.profile.brandName}. <br className="md:hidden" /> All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  );
}

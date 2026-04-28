import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSiteContent } from "@/hooks/use-site-content";

export function Navbar() {
  const { content } = useSiteContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Pricing", href: "#pricing" },
  ];

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#E8DCCF]/85 backdrop-blur-md border-b border-primary/20 shadow-[0_4px_30px_rgba(184,156,130,0.06)] py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-serif font-bold text-xl tracking-tight text-[#6A4E3B]">{content.profile.brandName}</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-medium text-muted-foreground hover:text-[#6A4E3B] transition-colors duration-200"
            >
              {link.name}
            </button>
          ))}
          <Button 
            onClick={() => scrollTo("#contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-300 shadow-[0_0_15px_rgba(184,156,130,0.3)] hover:shadow-[0_0_25px_rgba(184,156,130,0.5)] hover:scale-[1.02] rounded-full px-6"
          >
            Work With Me
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-[#6A4E3B]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-gradient-to-b from-[#E8DCCF] to-[#C7A98B] backdrop-blur-xl z-40 flex flex-col pt-12 px-6 gap-8 h-[100dvh]">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-left text-2xl font-serif font-medium text-[#6A4E3B]/80 hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
          <div className="mt-8">
            <Button 
              onClick={() => scrollTo("#contact")}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full py-7 text-lg shadow-[0_0_15px_rgba(184,156,130,0.3)]"
            >
              Work With Me
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
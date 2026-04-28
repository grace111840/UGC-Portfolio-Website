import { Sparkles } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background py-12 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-serif font-bold text-lg tracking-tight">Studio Aura</span>
          </div>

          <div className="text-muted-foreground font-light text-sm text-center md:text-left">
            &copy; {currentYear} Studio Aura. All rights reserved.
          </div>

          <div className="flex gap-6 text-sm text-muted-foreground font-light">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>

        </div>
      </div>
    </footer>
  );
}

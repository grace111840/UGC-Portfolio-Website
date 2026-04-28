import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import useEmblaCarousel from 'embla-carousel-react';
import { useSiteContent } from "@/hooks/use-site-content";

export function Testimonials() {
  const { content } = useSiteContent();
  const [emblaRef] = useEmblaCarousel({ align: 'start', loop: false, breakpoints: { '(min-width: 768px)': { active: false } } });

  return (
    <section id="testimonials" className="py-24 bg-secondary/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4"
          >
            Client <span className="italic text-accent font-light">Stories</span>
          </motion.h2>
        </div>

        <div className="md:hidden overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
             {content.testimonials.map((t, i) => (
                <div key={t.id} className="flex-[0_0_85%] min-w-0">
                  <TestimonialCard t={t} i={i} />
                </div>
             ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {content.testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, i }: { t: any, i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
      className="h-full"
    >
      <Card className="h-full bg-background border-border relative overflow-hidden group hover:border-accent/30 transition-colors duration-500 rounded-2xl shadow-sm">
        <CardContent className="p-8 flex flex-col h-full">
          <Quote className="w-10 h-10 text-accent/20 mb-6 group-hover:text-accent/40 transition-colors duration-500" />
          <p className="text-muted-foreground font-light leading-relaxed mb-8 italic flex-1">
            "{t.quote}"
          </p>
          <div className="flex items-center gap-4 mt-auto border-t border-border/50 pt-6">
            <img 
              src={t.avatar} 
              alt={t.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-background ring-2 ring-accent/20"
            />
            <div>
              <h4 className="font-serif font-semibold text-primary text-sm">{t.name}</h4>
              <p className="text-xs text-accent font-medium tracking-wide uppercase mt-0.5">{t.brand}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

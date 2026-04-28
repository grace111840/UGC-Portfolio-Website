import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
  const testimonials = [
    {
      quote: "The UGC content created for our launch was breathtaking. It perfectly captured our brand's elegant aesthetic and drove a 40% increase in conversions.",
      name: "Sarah Jenkins",
      brand: "Aura Skincare",
      avatar: "/src/assets/images/avatar-1.png"
    },
    {
      quote: "Working with her transformed our online presence. The website is sleek, and the AI videos brought a level of sophistication we didn't know we needed.",
      name: "Marcus Thorne",
      brand: "Lumina Roasters",
      avatar: "/src/assets/images/avatar-2.png"
    },
    {
      quote: "Her eye for detail is unmatched. The product photography and Reels she directed look like they belong in a high-end fashion magazine.",
      name: "Elena Rossi",
      brand: "Maison Archive",
      avatar: "/src/assets/images/avatar-3.png"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            Client <span className="italic text-primary font-light">Stories</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
            >
              <Card className="h-full bg-background border-border/50 relative overflow-hidden group hover:border-primary/30 transition-colors duration-500">
                <CardContent className="p-8">
                  <Quote className="w-10 h-10 text-primary/20 mb-6 group-hover:text-primary/40 transition-colors duration-500" />
                  <p className="text-muted-foreground font-light leading-relaxed mb-8 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img 
                      src={t.avatar} 
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border border-primary/30"
                    />
                    <div>
                      <h4 className="font-serif font-semibold text-foreground text-sm">{t.name}</h4>
                      <p className="text-xs text-muted-foreground font-light tracking-wide uppercase mt-0.5">{t.brand}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useSiteContent } from "@/hooks/use-site-content";

export function Portfolio() {
  const { content } = useSiteContent();
  const [selectedItem, setSelectedItem] = useState<{src: string, alt: string} | null>(null);

  return (
    <section id="portfolio" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4"
          >
            My Work <span className="italic text-accent font-light">Speaks</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground font-light max-w-xl mx-auto"
          >
            From scroll to sale. A curated collection of visual storytelling.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] max-w-6xl mx-auto">
          {content.portfolio.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              onClick={() => setSelectedItem(item)}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.span}`}
            >
              <img 
                src={item.src} 
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px] flex items-end p-6">
                 <p className="text-white font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.alt}</p>
              </div>
              <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(10,31,68,0.0)] group-hover:shadow-[inset_0_0_50px_rgba(10,31,68,0.8)] transition-shadow duration-500 rounded-2xl pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
          {selectedItem && (
            <div className="relative rounded-2xl overflow-hidden bg-background">
              <img src={selectedItem.src} alt={selectedItem.alt} className="w-full max-h-[80vh] object-contain bg-secondary" />
              <div className="p-4 bg-background border-t border-border">
                <p className="font-medium text-center text-primary">{selectedItem.alt}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useSiteContent } from "@/hooks/use-site-content";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Web", "AI Video", "UGC"] as const;
type Filter = typeof FILTERS[number];

export function Portfolio() {
  const { content } = useSiteContent();
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedItem, setSelectedItem] = useState<{ src: string; alt: string } | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return content.portfolio;
    return content.portfolio.filter((item: any) => item.category === filter);
  }, [content.portfolio, filter]);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-[#6A4E3B] mb-4"
          >
            My Work <span className="italic text-accent font-light">Speaks</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#6A4E3B]/70 font-light max-w-xl mx-auto"
          >
            From scroll to sale. A curated collection of visual storytelling.
          </motion.p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border backdrop-blur-md",
                filter === f
                  ? "bg-accent text-[#E8DCCF] border-accent shadow-[0_0_20px_rgba(184,156,130,0.4)]"
                  : "bg-white/50 text-[#6A4E3B]/80 border-[#6A4E3B]/15 hover:bg-white/65 hover:border-accent/40"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item: any, index: number) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
                onClick={() => setSelectedItem(item)}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl group cursor-pointer border border-[#6A4E3B]/15 bg-white/40 backdrop-blur-sm"
              >
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#6A4E3B]/30 text-sm">No image</div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#6A4E3B]/95 via-[#6A4E3B]/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent/90 text-[#E8DCCF] text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                  {item.category ?? "Web"}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[#6A4E3B] font-medium text-sm md:text-base leading-snug">{item.alt}</p>
                </div>

                <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-accent/50 group-hover:shadow-[inset_0_0_40px_rgba(184,156,130,0.25)] transition-all duration-500 rounded-2xl pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-[#6A4E3B]/50 mt-12 italic">No projects in this category yet.</p>
        )}
      </div>

      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
          {selectedItem && (
            <div className="relative rounded-2xl overflow-hidden bg-[#E8DCCF] border border-accent/20">
              <img src={selectedItem.src} alt={selectedItem.alt} className="w-full max-h-[80vh] object-contain bg-[#3D2E22]" />
              <div className="p-5 border-t border-[#6A4E3B]/15">
                <p className="font-medium text-center text-[#6A4E3B]">{selectedItem.alt}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useSiteContent } from "@/hooks/use-site-content";

export function Testimonials() {
  const { content } = useSiteContent();
  const [emblaRef] = useEmblaCarousel({ align: "start", loop: false, breakpoints: { "(min-width: 768px)": { active: false } } });

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-[#6A4E3B] mb-4"
          >
            Client <span className="italic text-accent font-light">Stories</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#6A4E3B]/70 font-light max-w-xl mx-auto"
          >
            Real words from brands who trusted the process.
          </motion.p>
        </div>

        <div className="md:hidden overflow-hidden -mx-4 px-4" ref={emblaRef}>
          <div className="flex gap-4">
            {content.testimonials.map((t: any, i: number) => (
              <div key={t.id} className="flex-[0_0_88%] min-w-0">
                <TestimonialCard t={t} i={i} />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {content.testimonials.map((t: any, i: number) => (
            <TestimonialCard key={t.id} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StarRating({ rating }: { rating: number }) {
  const safe = Math.max(0, Math.min(5, rating ?? 5));
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={
            i < safe
              ? "w-4 h-4 fill-accent text-accent"
              : "w-4 h-4 text-accent/30"
          }
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, i }: { t: any; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
      className="h-full"
    >
      <div className="h-full rounded-2xl border border-[#6A4E3B]/15 bg-white/55 backdrop-blur-md p-7 md:p-8 flex flex-col relative overflow-hidden group hover:border-accent/40 hover:bg-white/70 transition-all duration-500 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.4)]">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-500" />

        <div className="flex items-center justify-between mb-6 relative">
          <Quote className="w-9 h-9 text-accent/40 group-hover:text-accent/70 transition-colors duration-500" />
          <StarRating rating={t.rating ?? 5} />
        </div>

        <p className="text-[#6A4E3B]/85 font-light leading-relaxed mb-8 italic flex-1 relative">
          "{t.quote}"
        </p>

        <div className="flex items-center gap-4 mt-auto border-t border-[#6A4E3B]/15 pt-5 relative">
          {t.avatar ? (
            <img
              src={t.avatar}
              alt={t.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/40"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-accent/20 ring-2 ring-accent/40 flex items-center justify-center text-accent font-semibold">
              {t.name?.[0] ?? "?"}
            </div>
          )}
          <div>
            <h4 className="font-serif font-semibold text-[#6A4E3B] text-sm">{t.name}</h4>
            <p className="text-xs text-accent font-medium tracking-wide uppercase mt-0.5">{t.brand}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

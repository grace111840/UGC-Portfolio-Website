import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/use-site-content";

export function About() {
  const { content } = useSiteContent();

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-1 md:order-1 flex flex-col items-center md:items-start"
          >
            <div className="absolute -inset-6 bg-accent/15 blur-3xl rounded-[2rem] -z-10" />

            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative w-64 sm:w-72 md:w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-accent/40 shadow-[0_25px_60px_-15px_rgba(45,11,85,0.6)] ring-1 ring-white/10 group"
            >
              <img
                src={content.profile.image}
                alt={`Portrait of ${content.profile.name}`}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#6A4E3B]/60 via-transparent to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-accent/20 rounded-3xl pointer-events-none" />
            </motion.div>

            <p className="mt-6 italic text-accent/90 font-light text-sm tracking-wide text-center md:text-left">
              Face behind the creativity
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-2 md:order-2 flex flex-col justify-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-white/50 border border-[#6A4E3B]/15">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#6A4E3B]/70">About {content.profile.name}</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#6A4E3B] leading-tight">
              Designing <span className="italic text-accent font-light">Experiences</span> <br /> That Convert.
            </h2>

            <div className="space-y-5 text-[#6A4E3B]/75 leading-relaxed font-light text-base md:text-lg whitespace-pre-line">
              {content.profile.bio}
            </div>

            <div className="pt-6 border-t border-[#6A4E3B]/15">
              <p className="font-serif italic text-lg md:text-xl text-accent">
                "Content that connects, not just posts."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

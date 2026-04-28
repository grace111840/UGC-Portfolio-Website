import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/use-site-content";

export function About() {
  const { content } = useSiteContent();

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-1 md:order-1 flex justify-center"
          >
            {/* Glowing background */}
            <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full transform scale-90 -z-10" />
            
            <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-background shadow-[0_10px_40px_-10px_rgba(10,31,68,0.2)] ring-2 ring-accent/30">
              <img 
                src={content.profile.image} 
                alt={`Portrait of ${content.profile.name}`} 
                className="w-full h-full object-cover object-center"
              />
            </div>
            
            <div className="absolute -bottom-4 right-1/2 translate-x-1/2 md:translate-x-0 md:right-10 bg-primary text-primary-foreground py-2 px-6 rounded-full shadow-xl shadow-primary/20">
              <p className="font-serif font-medium text-lg">{content.profile.name}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-2 md:order-2 flex flex-col justify-center space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
              Designing <span className="italic text-accent font-light">Experiences</span> <br /> That Matter.
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed font-light text-lg whitespace-pre-line">
              {content.profile.bio}
            </div>

            <div className="pt-8 border-t border-border">
              <p className="font-serif italic text-xl text-primary">
                "Content that connects, not just posts."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

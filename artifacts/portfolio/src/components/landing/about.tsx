import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-2 md:order-1"
          >
            {/* Glowing background */}
            <div className="absolute inset-0 bg-secondary/80 blur-3xl rounded-full transform scale-110 -z-10" />
            
            <div className="relative rounded-[2rem] overflow-hidden border border-primary/30 p-2 bg-background/50 backdrop-blur-sm shadow-[0_10px_40px_-10px_rgba(212,175,55,0.2)]">
              <img 
                src="/src/assets/images/portrait.png" 
                alt="Portrait of the creator" 
                className="w-full h-auto aspect-[3/4] object-cover rounded-[1.5rem]"
              />
            </div>
            
            <div className="absolute -bottom-6 -right-6 md:-right-10 bg-background/90 backdrop-blur-md border border-primary/20 p-4 rounded-xl shadow-lg">
              <p className="font-serif italic text-foreground/80 text-sm">The face behind the creativity</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-1 md:order-2 flex flex-col justify-center space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Designing <span className="italic text-primary font-light">Experiences</span> <br /> That Matter.
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed font-light text-lg">
              <p>
                Hi, I'm a creative web developer and AI video specialist who helps brands turn ideas into visuals that actually convert.
              </p>
              <p>
                I don't just build websites—I create digital experiences that capture attention and keep people engaged. With a strong eye for design and strategy, I combine clean web development with high-performing AI-generated video content to help brands show up confidently online.
              </p>
              <p>
                From sleek, responsive websites to scroll-stopping videos, my goal is simple: help your brand look good, feel real, and drive results.
              </p>
              <p>
                I understand what works in today's fast-moving digital space, and I create content that connects with real people—not just algorithms.
              </p>
            </div>

            <div className="pt-8 border-t border-border/50">
              <p className="font-serif italic text-xl text-foreground/80">
                "Content that connects, not just posts."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

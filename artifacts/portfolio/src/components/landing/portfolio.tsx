import { motion } from "framer-motion";

export function Portfolio() {
  const portfolioItems = [
    { src: "/src/assets/images/portfolio-1.png", alt: "Skincare product shot", span: "col-span-1 row-span-1" },
    { src: "/src/assets/images/portfolio-5.png", alt: "Tech workspace", span: "col-span-1 md:col-span-2 row-span-1" },
    { src: "/src/assets/images/portfolio-3.png", alt: "Cinematic coffee pour", span: "col-span-1 row-span-2" },
    { src: "/src/assets/images/portfolio-4.png", alt: "Fashion editorial shot", span: "col-span-1 row-span-1" },
    { src: "/src/assets/images/portfolio-6.png", alt: "Luxury perfume photography", span: "col-span-1 row-span-1" },
    { src: "/src/assets/images/portfolio-2.png", alt: "Website mockup on laptop", span: "col-span-1 md:col-span-2 row-span-1" },
  ];

  return (
    <section id="portfolio" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            My Work <span className="italic text-primary font-light">Speaks</span>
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] max-w-6xl mx-auto">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.span}`}
            >
              <img 
                src={item.src} 
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]" />
              <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(212,175,55,0.0)] group-hover:shadow-[inset_0_0_50px_rgba(212,175,55,0.4)] transition-shadow duration-500 rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

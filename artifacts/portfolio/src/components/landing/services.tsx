import { motion } from "framer-motion";
import { Video, Cpu, Code2, Camera, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Services() {
  const services = [
    {
      icon: <Video className="w-8 h-8 stroke-[1.5]" />,
      title: "UGC Videos (TikTok/Reels)",
      description: "Content that feels real, performs better."
    },
    {
      icon: <Cpu className="w-8 h-8 stroke-[1.5]" />,
      title: "AI Video Creation",
      description: "Next-level visuals powered by AI."
    },
    {
      icon: <Code2 className="w-8 h-8 stroke-[1.5]" />,
      title: "Web Development",
      description: "Modern, responsive websites that convert."
    },
    {
      icon: <Camera className="w-8 h-8 stroke-[1.5]" />,
      title: "Product Photography",
      description: "Clean visuals that sell your product."
    },
    {
      icon: <Star className="w-8 h-8 stroke-[1.5]" />,
      title: "Brand Reviews",
      description: "Authentic content your audience trusts."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="services" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            My <span className="italic text-primary font-light">Expertise</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground font-light max-w-xl mx-auto"
          >
            Let your product speak through real content.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants} className={index === 4 ? "lg:col-start-2" : ""}>
              <Card className="group h-full bg-background border-border hover:border-primary/50 transition-all duration-500 hover:shadow-[0_10px_30px_-15px_rgba(212,175,55,0.3)] overflow-hidden relative">
                {/* Subtle hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardContent className="p-8 relative z-10 flex flex-col items-start text-left">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/50 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

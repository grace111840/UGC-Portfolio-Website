import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useSiteContent } from "@/hooks/use-site-content";

export function Services() {
  const { content } = useSiteContent();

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
    <section id="services" className="py-24 bg-secondary relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4"
          >
            My <span className="italic text-accent font-light">Expertise</span>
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
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {content.services.map((service, index) => {
            const IconComponent = LucideIcons[service.icon as keyof typeof LucideIcons] as React.ElementType || LucideIcons.Code2;
            return (
              <motion.div key={service.id} variants={itemVariants}>
                <Card className="group h-full bg-background border-border hover:border-accent/50 transition-all duration-500 shadow-sm hover:shadow-[0_10px_30px_-15px_rgba(56,189,248,0.2)] overflow-hidden relative rounded-[1.5rem]">
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <CardContent className="p-8 relative z-10 flex flex-col items-start text-left">
                    <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:bg-primary group-hover:text-accent shadow-sm border border-border">
                      <IconComponent className="w-7 h-7 stroke-[1.5]" />
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-primary mb-3">{service.title}</h3>
                    <p className="text-muted-foreground font-light leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

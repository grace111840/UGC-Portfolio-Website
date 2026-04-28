import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useSiteContent } from "@/hooks/use-site-content";

export function Pricing() {
  const { content } = useSiteContent();

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4"
          >
            Investment <span className="italic text-accent font-light">Options</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {content.pricing.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className={tier.popular ? "md:-mt-8 md:-mb-8 relative z-10" : ""}
            >
              <Card className={`h-full flex flex-col rounded-3xl ${tier.popular ? "border-accent shadow-[0_20px_50px_-15px_rgba(56,189,248,0.2)] bg-background relative ring-2 ring-accent/20" : "border-border bg-secondary/30"}`}>
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-6 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-2 pt-8">
                  <CardTitle className="font-serif text-2xl mb-2 text-primary">{tier.name}</CardTitle>
                  <CardDescription className="text-muted-foreground font-light h-10">{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col px-8">
                  <div className="text-center mb-8 border-b border-border pb-8">
                    <span className="text-4xl font-serif font-bold text-primary">{tier.price}</span>
                  </div>
                  <ul className="space-y-5 mb-8 flex-1">
                    {tier.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-3 text-sm font-medium text-primary/80">
                        <div className="mt-0.5 rounded-full bg-accent/10 p-1">
                           <Check className="w-3 h-3 text-accent shrink-0" strokeWidth={3} />
                        </div>
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="px-8 pb-8">
                  <Button 
                    onClick={scrollToContact}
                    className={`w-full py-6 text-md rounded-full transition-all duration-300 ${tier.popular ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_4px_14px_0_rgba(10,31,68,0.39)] hover:scale-105" : "bg-white text-primary border border-border hover:bg-secondary hover:text-primary hover:border-accent/30"}`}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

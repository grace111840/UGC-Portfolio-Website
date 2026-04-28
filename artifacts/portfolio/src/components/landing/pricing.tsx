import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$1,500",
      description: "Perfect for brands needing a quick visual refresh.",
      features: [
        "1-Page Landing Website",
        "3 UGC Videos (15-30s)",
        "Basic Product Photography (10 edited photos)",
        "1 Revision Round"
      ],
      popular: false
    },
    {
      name: "Growth",
      price: "$3,500",
      description: "Comprehensive package for serious brands.",
      features: [
        "Multi-page Website (up to 5 pages)",
        "8 UGC & AI-Powered Videos",
        "Premium Product Photography (25 photos)",
        "Brand Strategy Consultation",
        "2 Revision Rounds"
      ],
      popular: true
    },
    {
      name: "Premium",
      price: "$7,500+",
      description: "Full-scale creative direction and execution.",
      features: [
        "Custom Web App / E-commerce setup",
        "Monthly Retainer for AI & UGC Content",
        "Full Editorial Photoshoots",
        "Dedicated Creative Direction",
        "Unlimited Revisions"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            Investment <span className="italic text-primary font-light">Options</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className={tier.popular ? "md:-mt-8 md:-mb-8 relative z-10" : ""}
            >
              <Card className={`h-full flex flex-col ${tier.popular ? "border-primary shadow-[0_20px_50px_-15px_rgba(212,175,55,0.2)] bg-background relative" : "border-border/50 bg-background/50"}`}>
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="font-serif text-2xl mb-2">{tier.name}</CardTitle>
                  <CardDescription className="text-muted-foreground font-light h-10">{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="text-center mb-8">
                    <span className="text-4xl font-serif font-bold">{tier.price}</span>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-3 text-sm font-light text-foreground/80">
                        <Check className="w-5 h-5 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className={`w-full py-6 text-md transition-all duration-300 ${tier.popular ? "bg-foreground text-background hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]" : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"}`}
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

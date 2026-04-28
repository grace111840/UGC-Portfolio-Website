import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Instagram, Linkedin, Twitter, Sparkles, MessageCircle } from "lucide-react";
import { SiTiktok } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { useSiteContent } from "@/hooks/use-site-content";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export function Contact() {
  const { content } = useSiteContent();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Open user's mail client
    const subject = encodeURIComponent(`Inquiry from ${values.name}`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`);
    window.location.href = `mailto:${content.contact.email}?subject=${subject}&body=${body}`;
    
    toast({
      title: "Opening your mail client...",
      description: "Thank you. I'll be in touch soon.",
    });
    form.reset();
  }

  const cleanWhatsapp = content.contact.whatsapp.replace(/[^0-9]/g, "");
  const whatsappMsg = encodeURIComponent("Hi, I'd like to work with Mide Creative Designs!");

  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground relative border-t border-border overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                <Sparkles className="w-3 h-3 text-accent" />
                <span className="text-xs font-medium uppercase tracking-widest text-white/70">Connect</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Let's Create <br/>
                <span className="italic text-accent font-light">Something Amazing</span>
              </h2>
              <p className="text-white/70 font-light text-lg leading-relaxed max-w-md mb-8">
                Whether you need a full digital revamp or scroll-stopping content, I'm here to bring your vision to life.
              </p>
              
              <div className="space-y-6">
                 <a 
                   href={`https://wa.me/${cleanWhatsapp}?text=${whatsappMsg}`}
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-full font-medium transition-all hover:scale-105 shadow-lg"
                 >
                   <MessageCircle className="w-6 h-6" />
                   Chat on WhatsApp
                 </a>
                 
                 <div>
                    <a href={`mailto:${content.contact.email}`} className="text-white/80 hover:text-accent transition-colors font-medium border-b border-white/20 hover:border-accent pb-1">
                      {content.contact.email}
                    </a>
                 </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {[
                { icon: <Instagram className="w-5 h-5" />, href: content.social.instagram },
                { icon: <SiTiktok className="w-5 h-5" />, href: content.social.tiktok },
                { icon: <Linkedin className="w-5 h-5" />, href: content.social.linkedin },
                { icon: <Twitter className="w-5 h-5" />, href: content.social.twitter },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl text-primary">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-serif font-medium">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" className="bg-secondary border-transparent focus-visible:ring-accent" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-serif font-medium">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="you@brand.com" className="bg-secondary border-transparent focus-visible:ring-accent" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-serif font-medium">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell me about your project..." 
                            className="min-h-[120px] bg-secondary border-transparent focus-visible:ring-accent resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full py-6 text-md bg-primary text-white hover:bg-primary/90 transition-all duration-300 rounded-full shadow-lg">
                    Send Inquiry
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

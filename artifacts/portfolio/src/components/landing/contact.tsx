import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Instagram, Linkedin, Twitter, Sparkles, MessageCircle, Mail } from "lucide-react";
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
    const subject = encodeURIComponent(`Inquiry from ${values.name}`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`);
    window.location.href = `mailto:${content.contact.email}?subject=${subject}&body=${body}`;

    toast({
      title: "Opening your mail client",
      description: "Thank you. I'll be in touch soon.",
    });
    form.reset();
  }

  const cleanWhatsapp = content.contact.whatsapp.replace(/[^0-9]/g, "");
  const whatsappMsg = encodeURIComponent("Hi, I'd like to work with Mide Creative Designs!");

  return (
    <section id="contact" className="py-24 relative overflow-hidden border-t border-[#6A4E3B]/10">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/15 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#C7A98B]/40 rounded-full blur-[120px] -z-10 -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 border border-[#6A4E3B]/15 mb-6">
                <Sparkles className="w-3 h-3 text-accent" />
                <span className="text-xs font-medium uppercase tracking-widest text-[#6A4E3B]/70">Connect</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-[#6A4E3B]">
                Let's Create <br />
                <span className="italic text-accent font-light">Something Amazing</span>
              </h2>
              <p className="text-[#6A4E3B]/70 font-light text-lg leading-relaxed max-w-md mb-8">
                Whether you need a full digital revamp or scroll-stopping content, I'm here to bring your vision to life.
              </p>

              <div className="space-y-4">
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-full font-medium transition-all hover:scale-[1.02] shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp: {content.contact.whatsappDisplay}</span>
                </a>

                <div className="flex items-center gap-3 text-[#6A4E3B]/80">
                  <Mail className="w-5 h-5 text-accent" />
                  <a href={`mailto:${content.contact.email}`} className="hover:text-accent transition-colors font-medium border-b border-[#6A4E3B]/30 hover:border-accent pb-0.5">
                    {content.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              {[
                { icon: <Instagram className="w-5 h-5" />, href: content.social.instagram, label: "Instagram" },
                { icon: <SiTiktok className="w-5 h-5" />, href: content.social.tiktok, label: "TikTok" },
                { icon: <Linkedin className="w-5 h-5" />, href: content.social.linkedin, label: "LinkedIn" },
                { icon: <Twitter className="w-5 h-5" />, href: content.social.twitter, label: "X" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 rounded-full border border-[#6A4E3B]/15 bg-white/45 backdrop-blur-sm flex items-center justify-center text-[#6A4E3B]/80 hover:bg-accent hover:text-[#E8DCCF] hover:border-accent transition-all duration-300"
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
            <div className="bg-white/60 backdrop-blur-xl border border-[#6A4E3B]/15 p-8 md:p-10 rounded-[2rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-serif font-medium text-[#6A4E3B]/90">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" className="bg-white/55 border-[#6A4E3B]/15 text-[#6A4E3B] placeholder:text-[#6A4E3B]/40 focus-visible:ring-accent focus-visible:ring-offset-0 h-12 rounded-xl" {...field} />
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
                        <FormLabel className="font-serif font-medium text-[#6A4E3B]/90">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="you@brand.com" className="bg-white/55 border-[#6A4E3B]/15 text-[#6A4E3B] placeholder:text-[#6A4E3B]/40 focus-visible:ring-accent focus-visible:ring-offset-0 h-12 rounded-xl" {...field} />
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
                        <FormLabel className="font-serif font-medium text-[#6A4E3B]/90">Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your project..."
                            className="min-h-[140px] bg-white/55 border-[#6A4E3B]/15 text-[#6A4E3B] placeholder:text-[#6A4E3B]/40 focus-visible:ring-accent focus-visible:ring-offset-0 rounded-xl resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full py-6 text-md bg-accent text-[#E8DCCF] hover:bg-accent/90 hover:scale-[1.01] transition-all duration-300 rounded-full shadow-[0_15px_40px_-10px_rgba(184,156,130,0.5)] font-semibold">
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

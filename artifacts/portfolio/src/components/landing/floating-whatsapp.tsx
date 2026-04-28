import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useSiteContent } from "@/hooks/use-site-content";

export function FloatingWhatsApp() {
  const { content } = useSiteContent();

  return (
    <motion.a
      href={`https://wa.me/${content.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-50 bottom-6 right-6 md:bottom-8 md:right-8 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.5)] transition-all pb-safe pr-safe"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          "0 0 0 0 rgba(37, 211, 102, 0.4)",
          "0 0 0 15px rgba(37, 211, 102, 0)",
        ],
      }}
      transition={{
        boxShadow: {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      <FaWhatsapp className="w-7 h-7" />
    </motion.a>
  );
}
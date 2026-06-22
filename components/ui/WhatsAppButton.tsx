"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";
import { motion } from "framer-motion";

interface WhatsAppButtonProps {
  customMessage?: string;
}

export default function WhatsAppButton({ customMessage }: WhatsAppButtonProps) {
  const defaultMessage = "Hello OfofoLoaded Media, I would like to inquire about your music promotion services.";
  const message = customMessage || defaultMessage;
  const link = getWhatsAppLink(message);

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#128C7E] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD54F] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF7A00]"></span>
      </span>
    </motion.a>
  );
}

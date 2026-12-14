import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <motion.a
      href="https://wa.me/916356001192?text=Hello%20Sachin%20Infotech%2C%20I%20would%20like%20to%20inquire%20about%20IT%20%2F%20AMC%20services."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with Sachin Infotech"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3 }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#25D366] text-[#111111] border border-[#111111] px-4 py-3 shadow-[4px_4px_0_#111111] font-mono-label text-[12px] font-bold"
    >
      <MessageCircle className="w-5 h-5 fill-[#111111] text-[#25D366]" />
      <span className="hidden sm:inline">WHATSAPP</span>
    </motion.a>
  );
};

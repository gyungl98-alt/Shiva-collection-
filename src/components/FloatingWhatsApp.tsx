import React from 'react';
import { useStore } from '../context/StoreContext';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { getWhatsAppGeneralContactUrl } = useStore();

  return (
    <a
      href={getWhatsAppGeneralContactUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 sm:bottom-6 right-5 z-40 p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-xl hover:shadow-emerald-600/30 transition-all transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center border-2 border-white/20"
      title="Contact Store on WhatsApp (Inquiries & Questions)"
      aria-label="Contact Store on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="sr-only">Contact Store on WhatsApp</span>
    </a>
  );
};

import React from 'react';
import { Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { CONTACT, WHATSAPP_MESSAGES } from '../constants';
import { getWhatsAppUrl } from '../services/api';

export const FinalCTA: React.FC = () => {
  const { setSelectedRoom, scrollToContact } = useBooking();

  const handleBookVisit = () => {
    setSelectedRoom('visit');
    scrollToContact();
  };

  const handleWhatsAppChat = () => {
    window.open(getWhatsAppUrl(CONTACT.WHATSAPP_NUMBER, WHATSAPP_MESSAGES.BOOKING), '_blank');
  };

  return (
    <section className="py-24 bg-primary-bg relative overflow-hidden flex items-center justify-center border-t border-neutral-100">
      {/* Background glow shadow */}
      <div className="glow-light top-[10%] left-[30%] opacity-25 animate-pulse-slow" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="relative p-12 md:p-20 rounded-3xl glass-card border border-[#AA7C11]/25 overflow-hidden text-center flex flex-col items-center justify-center shadow-2xl bg-white"
        >
          {/* Top border glowing highlight */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#AA7C11]/45 to-transparent" />
          
          <div className="absolute inset-0 bg-gradient-to-r from-[#AA7C11]/5 via-transparent to-[#AA7C11]/5 opacity-30 pointer-events-none" />

          {/* Accent Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#AA7C11]/20 bg-[#AA7C11]/5 text-accent-gold text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles size={12} />
            <span>Limited Beds Remaining</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-neutral-900 tracking-tight leading-tight mb-6 max-w-3xl">
            Looking For Premium Accommodation? <br />
            <span className="text-gold-pure-gradient">Secure Your Luxury Space Today.</span>
          </h2>

          {/* Subheading */}
          <p className="text-neutral-600 text-base md:text-lg font-light leading-relaxed max-w-2xl mb-10">
            Enjoy premium co-living, gourmet meals, high-speed Wi-Fi, and elite security in the heart of SR Nagar, Hyderabad. Don’t miss your spot!
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto relative z-10">
            <button
              onClick={handleBookVisit}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-accent-gold hover:bg-[#936a0d] text-white font-extrabold text-base tracking-wide transition-all shadow-lg hover:shadow-gold-glow duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar size={18} />
              <span>Schedule A Physical Visit</span>
            </button>

            <button
              onClick={handleWhatsAppChat}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-neutral-200 bg-neutral-50 hover:bg-[#AA7C11]/10 hover:border-[#AA7C11]/35 text-neutral-700 hover:text-accent-gold font-bold text-base transition-all duration-300 transform hover:-translate-y-0.5 shadow-md cursor-pointer"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>WhatsApp Admissions Desk</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

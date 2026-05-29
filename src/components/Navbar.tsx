import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { CONTACT, WHATSAPP_MESSAGES } from '../constants';
import { getWhatsAppUrl } from '../services/api';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setSelectedRoom, scrollToContact } = useBooking();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleBookVisitClick = () => {
    setSelectedRoom('visit');
    scrollToContact();
    setIsMobileMenuOpen(false);
  };

  const handleWhatsAppChat = () => {
    window.open(getWhatsAppUrl(CONTACT.WHATSAPP_NUMBER, WHATSAPP_MESSAGES.DEFAULT), '_blank');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'py-4 bg-white/85 backdrop-blur-xl border-b border-black/5 shadow-lg' 
            : 'py-6 bg-white/50 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="text-2xl font-black font-display tracking-wider flex items-center gap-1.5">
              <span className="text-[#0F0F12]">VARA</span>
              <span className="text-accent-gold group-hover:drop-shadow-[0_0_8px_rgba(170,124,17,0.3)] transition-all">GRAND</span>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-accent-gold -mt-1">
                <path d="M2 19h20v3H2v-3zM3.3 10.7l3.5-6.2L12 12l5.2-7.5 3.5 6.2L22 15H2l1.3-4.3z"/>
              </svg>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold transition-colors relative group py-2 text-neutral-600 hover:text-neutral-900"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* CTAs Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsAppChat}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border font-semibold text-sm transition-all duration-300 shadow-md cursor-pointer border-neutral-200 bg-neutral-50 text-neutral-800 hover:bg-[#AA7C11]/10 hover:border-[#AA7C11]/30 hover:text-accent-gold"
            >
              <MessageCircle size={16} className="text-[#25D366]" />
              <span>WhatsApp Us</span>
            </button>

            {/* Book Visit CTA */}
            <button
              onClick={handleBookVisitClick}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent-gold hover:bg-[#936a0d] text-white font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-gold-glow shadow-md cursor-pointer"
            >
              <Calendar size={16} />
              <span>Book a Visit</span>
            </button>
          </div>

          {/* Mobile Menu Burger Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={handleWhatsAppChat}
              className="p-2 rounded-full border border-neutral-200 bg-neutral-50 text-neutral-800 cursor-pointer"
              title="Chat on WhatsApp"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
            </button>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full border border-neutral-200 bg-neutral-50 text-neutral-800 hover:text-accent-gold hover:border-accent-gold/40 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white/98 backdrop-blur-xl z-40 lg:hidden flex flex-col justify-between pt-32 pb-12 px-8 shadow-2xl"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05, duration: 0.4, ease: 'easeOut' }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-bold font-display text-neutral-700 hover:text-accent-gold transition-colors py-1 flex items-center justify-between group"
                >
                  <span>{link.name}</span>
                  <span className="text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col gap-4 mt-8"
            >
              {/* WhatsApp Button Mobile */}
              <button
                onClick={handleWhatsAppChat}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 font-semibold transition-all shadow-sm cursor-pointer"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </button>

              {/* Book Visit Button Mobile */}
              <button
                onClick={handleBookVisitClick}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-accent-gold hover:bg-[#936a0d] text-white font-bold tracking-wide transition-all shadow-lg hover:shadow-gold-glow cursor-pointer"
              >
                <Calendar size={18} />
                <span>Book a Physical Visit</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

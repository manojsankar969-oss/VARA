import React from 'react';
import { MessageCircle, Calendar, Wifi, Shield, Coffee, Zap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { CONTACT, WHATSAPP_MESSAGES } from '../constants';
import { getWhatsAppUrl } from '../services/api';

export const Hero: React.FC = () => {
  const { setSelectedRoom, scrollToContact } = useBooking();

  const handleBookVisit = () => {
    setSelectedRoom('visit');
    scrollToContact();
  };

  const handleWhatsAppChat = () => {
    window.open(getWhatsAppUrl(CONTACT.WHATSAPP_NUMBER, WHATSAPP_MESSAGES.BOOKING), '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
    },
  };

  const trustBadges = [
    { icon: <Wifi size={18} className="text-accent-gold" />, label: '500 Mbps Wi-Fi' },
    { icon: <Shield size={18} className="text-accent-gold" />, label: '24/7 CCTV & Security' },
    { icon: <Coffee size={18} className="text-accent-gold" />, label: 'Nutritious Food' },
    { icon: <Zap size={18} className="text-accent-gold" />, label: '100% Power Backup' },
  ];

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-primary-bg">
      {/* Background Image with Bright Luxury Masking */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1920&q=90')`,
          }}
        />
        {/* Soft elegant white/off-white masks for premium bright styling */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-bg via-primary-bg/95 to-primary-bg/30 md:bg-gradient-to-b md:from-primary-bg/95 md:via-primary-bg/85 md:to-primary-bg" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#F9F9FB]/25 to-[#F9F9FB]" />
        
        {/* Soft golden ambient bubbles */}
        <div className="glow-light top-[10%] left-[5%] animate-pulse-slow" />
        <div className="glow-light bottom-[15%] right-[5%] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12 md:py-20">
        
        {/* Content Side */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Animated Premium Tagline */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#AA7C11]/20 bg-[#AA7C11]/5 text-accent-gold text-xs font-semibold tracking-wider uppercase mb-6 w-fit backdrop-blur-md"
          >
            <Sparkles size={12} className="animate-spin-slow" />
            <span>Luxury Co-Living for Women</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold font-display leading-[1.1] tracking-tight text-neutral-900 mb-6"
          >
            Premium Student Living <br />
            <span className="text-gold-pure-gradient drop-shadow-sm">Designed For Comfort</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-neutral-600 leading-relaxed font-light mb-10 max-w-2xl"
          >
            Discover a sophisticated co-living sanctuary in the heart of SR Nagar, Hyderabad. Combining safety, dynamic community, elite comfort, and 5-star home hospitality for students & young working professionals.
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
          >
            <button
              onClick={handleBookVisit}
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-accent-gold hover:bg-[#936a0d] text-white font-extrabold text-base tracking-wide transition-all shadow-lg hover:shadow-gold-glow duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar size={18} />
              <span>Schedule a Private Visit</span>
            </button>

            <button
              onClick={handleWhatsAppChat}
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-base transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm cursor-pointer"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-black/8 pt-8 max-w-3xl"
          >
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white border border-neutral-100 shadow-sm">
                  {badge.icon}
                </div>
                <span className="text-xs font-bold text-neutral-700 tracking-wide">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Card Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.4 }}
          className="lg:col-span-5 flex items-center justify-center lg:justify-end"
        >
          <div className="w-full max-w-[380px] p-8 rounded-3xl glass-card glass-card-hover border border-neutral-200 relative overflow-hidden group shadow-2xl">
            {/* Inner top glow */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent" />
            
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Status Panel</span>
              <span className="flex items-center gap-1.5 text-xs text-[#25D366] font-extrabold bg-[#25D366]/10 px-3 py-1 rounded-full border border-[#25D366]/20">
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
                Live Availability
              </span>
            </div>

            <div className="space-y-6">
              {/* Row 1 */}
              <div className="pb-5 border-b border-black/5">
                <span className="block text-xs text-neutral-500 mb-1 uppercase tracking-wide">Starting From</span>
                <span className="text-3xl font-black font-display text-neutral-900">
                  ₹8,500<span className="text-sm font-normal text-neutral-500"> / month</span>
                </span>
              </div>

              {/* Row 2 */}
              <div className="pb-5 border-b border-black/5 flex items-center justify-between">
                <div>
                  <span className="block text-xs text-neutral-500 mb-0.5 uppercase tracking-wide">Beds Available</span>
                  <span className="text-xl font-bold text-accent-gold">Only 8 Beds Left</span>
                </div>
                <span className="text-xs font-semibold text-accent-gold bg-[#AA7C11]/10 border border-[#AA7C11]/20 px-3 py-1 rounded-lg">
                  Filling Fast
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs text-neutral-500 mb-0.5 uppercase tracking-wide">Occupancy Status</span>
                  <span className="text-xl font-bold text-neutral-900">95% Occupied</span>
                </div>
                <span className="text-xs font-semibold text-neutral-600 bg-neutral-100 border border-neutral-200 px-3 py-1 rounded-lg">
                  Professional
                </span>
              </div>
            </div>

            {/* Quick Action in Float Card */}
            <button
              onClick={handleBookVisit}
              className="w-full mt-8 py-3.5 rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-accent-gold/40 text-neutral-800 hover:text-accent-gold font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Instant Room Booking</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-primary-bg to-transparent pointer-events-none" />
    </section>
  );
};

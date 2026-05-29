import React from 'react';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { CONTACT, SOCIAL_LINKS } from '../constants';

export const Footer: React.FC = () => {
  const { setSelectedRoom, scrollToContact } = useBooking();

  const handleBookVisit = () => {
    setSelectedRoom('visit');
    scrollToContact();
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200/80 pt-20 pb-12 relative overflow-hidden">
      {/* Background glow shadow */}
      <div className="glow-light bottom-[-20%] right-[-10%] opacity-20 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
        
        {/* Brand Block (col-span-4) */}
        <div className="lg:col-span-4 text-left">
          <a href="#home" className="inline-block mb-6 group">
            <span className="text-2xl font-black font-display tracking-wider flex items-center gap-1.5">
              <span className="text-[#0F0F12]">VARA</span>
              <span className="text-accent-gold group-hover:drop-shadow-[0_0_8px_rgba(170,124,17,0.3)] transition-all">GRAND</span>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-accent-gold -mt-1">
                <path d="M2 19h20v3H2v-3zM3.3 10.7l3.5-6.2L12 12l5.2-7.5 3.5 6.2L22 15H2l1.3-4.3z"/>
              </svg>
            </span>
          </a>
          <p className="text-xs text-neutral-600 leading-relaxed font-light mb-6 max-w-sm">
            Vara Grand is a premier, ultra-premium women’s co-living sanctuary in SR Nagar, Hyderabad. We deliver 5-star living designed for career-focused students and working professionals.
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-700 text-[10px] font-extrabold tracking-wider uppercase">
            <Sparkles size={10} />
            <span>Exclusively For Women</span>
          </div>
        </div>

        {/* Quick Links Block (col-span-2) */}
        <div className="lg:col-span-2 text-left">
          <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-6 font-display">Navigation</h4>
          <ul className="space-y-3.5">
            <li>
              <a href="#home" className="text-xs font-bold text-neutral-600 hover:text-accent-gold transition-colors">
                Home Base
              </a>
            </li>
            <li>
              <a href="#rooms" className="text-xs font-bold text-neutral-600 hover:text-accent-gold transition-colors">
                Rooms & Rates
              </a>
            </li>
            <li>
              <a href="#facilities" className="text-xs font-bold text-neutral-600 hover:text-accent-gold transition-colors">
                Amenities
              </a>
            </li>
            <li>
              <a href="#gallery" className="text-xs font-bold text-neutral-600 hover:text-accent-gold transition-colors">
                Visual Gallery
              </a>
            </li>
            <li>
              <a href="#location" className="text-xs font-bold text-neutral-600 hover:text-accent-gold transition-colors">
                Map Location
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info Block (col-span-3) */}
        <div className="lg:col-span-3 text-left">
          <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-6 font-display">Get In Touch</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone size={14} className="text-accent-gold mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-[9px] uppercase font-bold text-neutral-500 leading-none mb-1">Admissions Hotlines</span>
                <a href={`tel:${CONTACT.PHONE}`} className="text-xs text-neutral-800 hover:text-accent-gold transition-colors font-sans font-bold">
                  {CONTACT.PHONE_DISPLAY}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Mail size={14} className="text-accent-gold mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-[9px] uppercase font-bold text-neutral-500 leading-none mb-1">Admissions Desk</span>
                <a href={`mailto:${CONTACT.EMAIL}`} className="text-xs text-neutral-800 hover:text-accent-gold transition-colors font-bold">
                  {CONTACT.EMAIL}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <MapPin size={14} className="text-accent-gold mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-[9px] uppercase font-bold text-neutral-500 leading-none mb-1">Location Address</span>
                <p className="text-xs text-neutral-700 leading-normal font-light">
                  Srinivasa Nagar, Near Traffic Police Station, SR Nagar, Hyderabad, 500038.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Call Desk (col-span-3) */}
        <div className="lg:col-span-3 text-left flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-6 font-display">Schedule a Tour</h4>
            <p className="text-xs text-neutral-600 leading-normal font-light mb-6">
              Would you like a physical site walk with your parents? Book a slot and our supervisor will show you around.
            </p>
            <button
              onClick={handleBookVisit}
              className="w-full py-3.5 rounded-xl bg-white border border-neutral-200 hover:border-accent-gold/45 text-neutral-700 hover:text-accent-gold font-bold text-xs tracking-wider uppercase transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              Request Site Visit
            </button>
          </div>
        </div>

      </div>

      {/* Footer Bottom Block */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        <p className="text-xs text-neutral-600 font-light text-center sm:text-left">
          © {currentYear} Vara Grand Co-Living. All Rights Reserved. Exclusively for Women.
        </p>

        {/* Social Media Link Icons using high-performance inline vector paths */}
        <div className="flex items-center gap-4">
          <a
            href={SOCIAL_LINKS.INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-accent-gold hover:border-[#AA7C11]/25 transition-all shadow-sm hover:shadow-md"
            aria-label="Follow Vara Grand on Instagram"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>
          <a
            href={SOCIAL_LINKS.FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-accent-gold hover:border-[#AA7C11]/25 transition-all shadow-sm hover:shadow-md"
            aria-label="Follow Vara Grand on Facebook"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a
            href={SOCIAL_LINKS.LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-accent-gold hover:border-[#AA7C11]/25 transition-all shadow-sm hover:shadow-md"
            aria-label="Follow Vara Grand on LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect width="4" height="12" x="2" y="9"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

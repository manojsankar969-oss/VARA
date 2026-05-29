import React from 'react';
import { MapPin, Navigation, Train, GraduationCap, Building2, Utensils, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { MAP_CONFIG } from '../constants';

interface NearbyPoint {
  icon: React.ReactNode;
  place: string;
  distance: string;
}

export const MapSection: React.FC = () => {
  const nearbyPoints: NearbyPoint[] = [
    {
      icon: <Train size={16} className="text-accent-gold" />,
      place: 'SR Nagar Metro Station (3 mins walk)',
      distance: '250m'
    },
    {
      icon: <Train size={16} className="text-accent-gold" />,
      place: 'Ameerpet Metro Interchange (8 mins walk)',
      distance: '650m'
    },
    {
      icon: <GraduationCap size={16} className="text-accent-gold" />,
      place: 'Ameerpet Software Training Institutes & Coaching Classes',
      distance: '400m'
    },
    {
      icon: <Utensils size={16} className="text-accent-gold" />,
      place: 'Kakatiya Mess & Srinivasa Nagar Multi-cuisine Food Courts',
      distance: '150m'
    },
    {
      icon: <Building2 size={16} className="text-accent-gold" />,
      place: 'Prime Speciality Hospitals, Ameerpet',
      distance: '300m'
    }
  ];

  const handleDirections = () => {
    window.open(MAP_CONFIG.DIRECTIONS_URL, '_blank');
  };

  return (
    <section id="location" className="py-24 md:py-32 bg-secondary-bg relative overflow-hidden border-t border-neutral-100">
      {/* Background glow drift */}
      <div className="glow-light top-[10%] right-[-10%] opacity-35 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
        
        {/* Address and Landmarks Info Column (Left) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="lg:col-span-5 flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              Our Location
            </span>
            
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
              Prime Center. <br />
              <span className="text-gold-pure-gradient">Unrivalled Proximity.</span>
            </h2>

            {/* Exact Address block */}
            <div className="flex items-start gap-3.5 mb-8 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#AA7C11]/10 border border-[#AA7C11]/25 flex items-center justify-center text-accent-gold flex-shrink-0">
                <MapPin size={20} />
              </div>
              
              <div>
                <span className="block text-[10px] uppercase font-extrabold tracking-wider text-accent-gold mb-1">Exact Address</span>
                <p className="text-sm font-semibold text-neutral-800 leading-relaxed">
                  Vara Grand Ultra Premium Women's PG/Hostel,<br />
                  Srinivasa Nagar, Near Traffic Police Station,<br />
                  Sanjeeva Reddy Nagar (SR Nagar),<br />
                  Hyderabad, Telangana — 500038.
                </p>
              </div>
            </div>

            {/* Landmarks Checklist */}
            <div className="space-y-4">
              <span className="block text-xs uppercase font-bold tracking-widest text-neutral-500 mb-2">What is nearby?</span>
              {nearbyPoints.map((point, index) => (
                <div key={index} className="flex items-center justify-between pb-3.5 border-b border-neutral-100">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-neutral-50 border border-neutral-200 flex items-center justify-center flex-shrink-0">
                      {point.icon}
                    </div>
                    <span className="text-xs text-neutral-850 font-light leading-normal">{point.place}</span>
                  </div>
                  <span className="text-[10px] font-extrabold text-accent-gold bg-[#AA7C11]/10 px-2 py-0.5 rounded border border-[#AA7C11]/15 flex-shrink-0 ml-4">
                    {point.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Trigger */}
          <button
            onClick={handleDirections}
            className="w-full lg:w-fit mt-10 px-8 py-4 rounded-full bg-accent-gold hover:bg-[#936a0d] text-white font-extrabold text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-gold-glow cursor-pointer"
          >
            <Navigation size={16} />
            <span>Get Directions</span>
          </button>
        </motion.div>

        {/* Embedded Map Column (Right) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] relative rounded-3xl overflow-hidden border border-neutral-200 shadow-2xl bg-neutral-100"
        >
          {/* Map Iframe pointing to Vara Grand PG location in bright presentation */}
          <iframe
            title="Vara Grand PG Google Map Location"
            src={`${MAP_CONFIG.EMBED_URL}${Date.now()}`}
            width="100%"
            height="100%"
            style={{ border: 0 }} /* Standard clean bright map layout */
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Quick interactive safety badge on map */}
          <div className="absolute bottom-6 left-6 p-4 rounded-xl glass-card border border-neutral-200 shadow-2xl flex items-center gap-3 max-w-[240px] pointer-events-none bg-white">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <ShieldCheck size={16} />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-neutral-900 leading-none">Highly Secure Zone</span>
              <span className="text-[9px] text-neutral-500 mt-0.5 block font-bold">Opposite police checkpoint</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

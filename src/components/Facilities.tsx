import React from 'react';
import { Wifi, Sparkles, Zap, WashingMachine, Thermometer, Car, Lock, UserCheck, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

interface Facility {
  icon: React.ReactNode;
  name: string;
  detail: string;
}

export const Facilities: React.FC = () => {
  const facilitiesList: Facility[] = [
    {
      icon: <Wifi size={24} />,
      name: 'High-Speed Mesh Wi-Fi',
      detail: 'Dedicated 500 Mbps fiber line with multi-node mesh routers, offering zero-latency connections for WFH jobs, studies, and streaming.'
    },
    {
      icon: <BookOpen size={24} />,
      name: 'AC WFH & Study Pods',
      detail: 'Quiet, air-conditioned study lounges equipped with individual charging outlets, reading lights, and ergonomic workspace chairs.'
    },
    {
      icon: <Sparkles size={24} />,
      name: 'Daily Deep Housekeeping',
      detail: 'Professional sanitary housekeeping crew cleans rooms and fully sanitizes bathrooms daily using high-quality disinfectants.'
    },
    {
      icon: <Zap size={24} />,
      name: '100% Generator Backup',
      detail: 'Heavy industrial power generator setups providing instant power backings for Wi-Fi routers, ventilation fans, common areas, and lifts.'
    },
    {
      icon: <WashingMachine size={24} />,
      name: 'Express Laundry Cycles',
      detail: 'Fully automatic smart washing machines, expansive indoor/outdoor clothing lines, and dedicated steam ironing support.'
    },
    {
      icon: <Thermometer size={24} />,
      name: '24/7 Hot Water Geysers',
      detail: 'High-efficiency individual geysers installed in all washrooms to ensure immediate hot water access whenever required.'
    },
    {
      icon: <Car size={24} />,
      name: 'Covered Bike Parking',
      detail: 'Spacious ground-floor two-wheeler parking bay secured by gate locks, active security warden checks, and 24/7 CCTV surveillance.'
    },
    {
      icon: <Lock size={24} />,
      name: 'Biometric Safe Lockers',
      detail: 'Secure digital lock combinations and steel safety locker drawers inside rooms to store laptops, cash, and valuable documents.'
    },
    {
      icon: <UserCheck size={24} />,
      name: '24/7 On-Site Warden',
      detail: 'Caring, live-in residential female wardens available around-the-clock to manage any resident needs, deliveries, or medical support.'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-secondary-bg relative overflow-hidden border-b border-neutral-100">
      {/* Background soft gold glow */}
      <div className="glow-light top-[20%] left-[-15%] opacity-35 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            Facilities Grid
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
            Elite Infrastructure. <br className="hidden sm:inline" />
            <span className="text-gold-pure-gradient">Everything Fully Sorted.</span>
          </h2>
          <p className="text-neutral-600 text-base md:text-lg font-light leading-relaxed">
            Forget standard hostels. We have engineered every convenience to mimic a premium 5-star student hotel, prioritizing safety, speed, and hygiene.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilitiesList.map((facility, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.08, duration: 0.6, ease: 'easeOut' }}
              key={idx}
              className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col justify-between group relative overflow-hidden border-neutral-200/60"
            >
              {/* Gold Top line highlight */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent-gold transition-all duration-500 group-hover:w-full" />
              
              <div className="mb-6">
                {/* Glowing icon */}
                <div className="w-12 h-12 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-700 group-hover:text-accent-gold group-hover:bg-[#AA7C11]/10 group-hover:border-[#AA7C11]/25 transition-all duration-300 shadow-sm">
                  {facility.icon}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-neutral-900 font-display mb-2 group-hover:text-accent-gold transition-colors duration-300">
                  {facility.name}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-light">
                  {facility.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

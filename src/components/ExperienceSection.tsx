import React from 'react';
import { ShieldCheck, Heart, Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';

export const ExperienceSection: React.FC = () => {
  const pillars = [
    {
      icon: <ShieldCheck className="text-accent-gold" size={24} />,
      title: 'Uncompromising Safety',
      description: 'Your safety is our absolute priority. With modern biometric entries, round-the-clock on-site guard patrols, constant CCTV coverage, and secure guest access, we provide a secure fortress.'
    },
    {
      icon: <Heart className="text-accent-gold" size={24} />,
      title: 'Pure Premium Comfort',
      description: 'Retreat to a sanctuary designed to soothe. Custom wooden furniture, regular deep housekeeping, clean attached bathrooms, and heavy cooling ventilation ensure a 5-star home feel.'
    },
    {
      icon: <Users className="text-accent-gold" size={24} />,
      title: 'Inspiring Peer Community',
      description: 'Live among future leaders. Share conversations and ideas in our vibrant cafeteria, collaborative work zones, and television lounges with fellow students, engineers, and researchers.'
    },
    {
      icon: <Sparkles className="text-accent-gold" size={24} />,
      title: 'Zero-Hassle Living',
      description: 'We run the chores so you can run the world. Daily housekeeping, automatic laundry cycles, high-speed power charging, and delicious, timely home-style catering are managed completely by us.'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-secondary-bg relative overflow-hidden border-y border-neutral-100">
      {/* Dynamic soft gold glow in background */}
      <div className="glow-light-secondary top-1/4 right-[10%] opacity-35 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
        
        {/* Left Side: Overlapping Image Elements */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="lg:col-span-6 relative"
        >
          {/* Main Large Image */}
          <div className="rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square md:aspect-[4/5] border border-neutral-200/80 shadow-2xl relative group bg-neutral-100">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80"
              alt="Co-living experience at Vara Grand"
              className="transition-transform duration-700 group-hover:scale-105"
            />
            {/* Soft shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#F9F9FB]/40 via-transparent to-transparent opacity-50" />
          </div>

          {/* Floating Tag Overlay */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute top-6 left-6 py-2 px-4 rounded-full glass-card border border-neutral-200/50 text-neutral-800 text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-xl"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent-gold animate-ping" />
            <span className="text-neutral-900">Co-Living Experience</span>
          </motion.div>

          {/* Floating Premium Detail Card Overlay */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            whileInView={{ scale: 1, opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="absolute -bottom-8 -right-4 sm:-right-8 p-6 rounded-2xl glass-card border border-neutral-200/60 shadow-2xl max-w-[280px]"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#AA7C11]/10 border border-[#AA7C11]/25 flex items-center justify-center text-accent-gold flex-shrink-0">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <span className="block text-xs font-bold text-neutral-900 leading-none">24/7 Caring Desk</span>
                <span className="text-[10px] text-neutral-500 mt-1 block">Always here to support you</span>
              </div>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed font-light">
              Our professional management and wardens live on-site to handle your requirements instantly.
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side: Storytelling & Pillars */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              The Co-Living Lifestyle
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
              More Than A PG.<br />
              <span className="text-gold-pure-gradient">A Sanctuary For Success.</span>
            </h2>
            <p className="text-neutral-600 text-base md:text-lg font-light leading-relaxed">
              We believe your living space shouldn’t be a compromise. At Vara Grand, we have created an inspiring atmosphere where every convenience is fully sorted, leaving you free to dream, build, and excel.
            </p>
          </motion.div>

          {/* Pillars Column */}
          <div className="space-y-8">
            {pillars.map((pillar, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                key={idx}
                className="flex items-start gap-4 group"
              >
                {/* Custom glowing icon */}
                <div className="w-12 h-12 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center flex-shrink-0 group-hover:bg-[#AA7C11]/10 group-hover:border-[#AA7C11]/35 transition-all duration-300 shadow-sm">
                  {pillar.icon}
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 group-hover:text-accent-gold transition-colors duration-300 font-display mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-neutral-600 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

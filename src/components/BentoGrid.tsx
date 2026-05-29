import React from 'react';
import { Shield, Coffee, MapPin, BedDouble } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';

interface BentoItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className: string;
  tag?: string;
  image?: string;
}

const BentoCard: React.FC<BentoItemProps> = ({ icon, title, description, className, tag, image }) => {
  return (
    <motion.div
      variants={{
        hidden: { y: 40, opacity: 0 },
        visible: { 
          y: 0, 
          opacity: 1, 
          transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
        }
      }}
      className={`glass-card glass-card-hover p-8 md:p-10 rounded-3xl overflow-hidden relative group flex flex-col justify-between border-neutral-200/60 ${className}`}
    >
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 pointer-events-none" />

      {/* Subtle Glow on hover */}
      <div className="absolute -inset-px bg-gradient-to-r from-accent-gold/0 via-accent-gold/5 to-accent-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur" />

      {image && (
        <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 scale-105 group-hover:scale-100">
          <ImageWithFallback src={image} alt={title} className="" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F9F9FB] via-transparent to-transparent" />
        </div>
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          {/* Custom animated Icon Container */}
          <div className="w-12 h-12 rounded-2xl bg-neutral-100 border border-neutral-200/80 flex items-center justify-center text-accent-gold group-hover:bg-[#AA7C11]/10 group-hover:border-[#AA7C11]/30 transition-all duration-300 shadow-sm">
            {icon}
          </div>
          {tag && (
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-accent-gold bg-[#AA7C11]/10 px-3.5 py-1.5 rounded-full border border-[#AA7C11]/20">
              {tag}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-2xl font-bold text-neutral-900 mb-3 font-display group-hover:text-accent-gold transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed font-light">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export const BentoGrid: React.FC = () => {
  const items: BentoItemProps[] = [
    {
      icon: <BedDouble size={22} />,
      title: 'Fully Furnished Rooms',
      description: 'Meticulously crafted luxury bedframes with orthopaedic mattresses, modular cupboards, personal workspace grids, ergonomic reading lamps, and smart digital security tags.',
      className: 'md:col-span-1 min-h-[320px]',
      tag: 'Premium Living',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Coffee size={22} />,
      title: 'Daily Premium Dining',
      description: 'Homely, highly hygienic breakfast, lunch, and dinner served daily. Features a curated weekly menu combining authentic North and South Indian vegetarian & non-vegetarian dishes.',
      className: 'md:col-span-1 min-h-[320px]',
      tag: 'homestyle Catering',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Shield size={22} />,
      title: 'Uncompromising Safety Patrols',
      description: 'Sleep soundly knowing you are fully protected. Outfitted with round-the-clock guard surveillance, strict biometric fingerprint lock gates, and continuous external perimeter CCTV routes.',
      className: 'md:col-span-1 min-h-[320px]',
      tag: 'Safe Haven',
    },
    {
      icon: <MapPin size={22} />,
      title: 'The Heart of SR Nagar Location',
      description: 'Enjoy premium connectivity in Srinagar Colony / SR Nagar, Hyderabad. A 2-minute walk to the Metro, top software coaching centers (Ameerpet), food squares, and medical hubs.',
      className: 'md:col-span-1 min-h-[320px]',
      tag: 'Prime Location',
    },
  ];

  return (
    <section id="facilities" className="py-24 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background glow shadow */}
      <div className="glow-light bottom-[-10%] left-[-10%] opacity-40 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm"
          >
            <span>Exclusive Advantages</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6"
          >
            A Luxurious Co-Living <br className="hidden sm:inline" />
            <span className="text-gold-pure-gradient">Designed Beyond Standards</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-neutral-600 text-base md:text-lg font-light leading-relaxed"
          >
            Every square inch of Vara Grand is engineered to fuel your growth, guarantee absolute peace of mind, and envelop you in premium comfort.
          </motion.p>
        </div>

        {/* Bento Grid (Clean 2x2 Grid of Luxury Pillars) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {items.map((item, idx) => (
            <BentoCard key={idx} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

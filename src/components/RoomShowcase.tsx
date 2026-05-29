import React from 'react';
import { Tv, Bath, Laptop, KeyRound, ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { ImageWithFallback } from './ImageWithFallback';

interface Room {
  id: 'single' | 'double' | 'triple';
  title: string;
  subtitle: string;
  image: string;
  price: string;
  availability: string;
  availabilityClass: string;
  description: string;
  specs: string[];
  icons: React.ReactNode[];
}

export const RoomShowcase: React.FC = () => {
  const { setSelectedRoom, scrollToContact } = useBooking();

  const rooms: Room[] = [
    {
      id: 'single',
      title: 'Ultra Single Suite',
      subtitle: 'Ultimate Privacy & Elegance',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=850&q=80',
      price: '₹14,500',
      availability: 'Only 2 Rooms Left',
      availabilityClass: 'bg-red-500/10 border-red-500/25 text-red-600',
      description: 'The crowning jewel of co-living. Tailored for professionals and postgraduates who demand complete quiet, focus, and top-tier luxury.',
      specs: [
        'King Size Premium Bed',
        'Private Attached Washroom',
        'Personal 32" Smart LED TV',
        'Executive Study Desk & Chair',
        'Triple-door Glass Wardrobe',
      ],
      icons: [
        <div key="tv" title="Smart TV"><Tv size={16} /></div>,
        <div key="bath" title="Attached Washroom"><Bath size={16} /></div>,
        <div key="laptop" title="Executive Desk"><Laptop size={16} /></div>,
        <div key="key" title="Digital Lock"><KeyRound size={16} /></div>,
      ]
    },
    {
      id: 'double',
      title: 'Twin Elite Space',
      subtitle: 'Perfect Balance of Sharing & Comfort',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=850&q=80',
      price: '₹9,800',
      availability: 'Filling Fast',
      availabilityClass: 'bg-accent-gold/10 border-accent-gold/25 text-accent-gold',
      description: 'Our highly requested model. Blends high companionship and collaboration with dedicated privacy filters, perfect for friends and students.',
      specs: [
        'Individual Premium Beds',
        'Spacious Attached Washroom',
        'Dedicated Study Spaces',
        'Dual Double-door Wardrobes',
        'Individual Shoe Docks',
      ],
      icons: [
        <div key="bath" title="Attached Washroom"><Bath size={16} /></div>,
        <div key="laptop" title="Study Spaces"><Laptop size={16} /></div>,
        <div key="key" title="Digital Lock"><KeyRound size={16} /></div>,
      ]
    },
    {
      id: 'triple',
      title: 'Triple Harmony Suite',
      subtitle: 'Affordable High-End Co-Living',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=850&q=80',
      price: '₹8,500',
      availability: 'Available',
      availabilityClass: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700',
      description: 'Our most value-packed option. Enjoy the full scale of Vara Grand luxury amenities and meals at an incredibly budget-friendly monthly rate.',
      specs: [
        'Dedicated Cozy Single Beds',
        'Large Attached Washroom',
        'Shared Executive Desk Grid',
        'Three Independent Lockers',
        'Regular Bedding Sanitization',
      ],
      icons: [
        <div key="bath" title="Attached Washroom"><Bath size={16} /></div>,
        <div key="laptop" title="Shared Desk Grid"><Laptop size={16} /></div>,
        <div key="key" title="Digital Lock"><KeyRound size={16} /></div>,
      ]
    }
  ];

  const handleBook = (roomId: 'single' | 'double' | 'triple') => {
    setSelectedRoom(roomId);
    scrollToContact();
  };

  return (
    <section id="rooms" className="py-24 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="glow-light top-[10%] right-[-10%] opacity-35 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-2xl text-left">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              Premium Room Types
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-4">
              Your Sanctuary. <br className="hidden sm:inline" />
              <span className="text-gold-pure-gradient">Choose Your Sharing Style.</span>
            </h2>
            <p className="text-neutral-600 text-base md:text-lg font-light leading-relaxed">
              Every bed is fully furnished, thoroughly sterilized, and designed with high spatial flow to give you maximum personal workspace.
            </p>
          </div>
          
          <div className="flex items-center gap-3 self-start md:self-end">
            <span className="text-sm font-semibold text-neutral-500">All rates include 3 Daily Meals & Utilities</span>
          </div>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              key={room.id}
              className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between group shadow-2xl relative border-neutral-200/60"
            >
              {/* Image Container with Zoom effect */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-neutral-100">
                <ImageWithFallback
                  src={room.image}
                  alt={room.title}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Visual mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#F9F9FB]/90 via-transparent to-transparent opacity-80" />
                
                {/* Live Availability Badge */}
                <span className={`absolute top-4 right-4 text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border ${room.availabilityClass}`}>
                  {room.availability}
                </span>

                {/* Subtitle bottom left overlay */}
                <div className="absolute bottom-4 left-6">
                  <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">{room.subtitle}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-neutral-900 font-display group-hover:text-accent-gold transition-colors duration-300">
                      {room.title}
                    </h3>
                    
                    {/* Row of micro-specs icons */}
                    <div className="flex items-center gap-2 text-neutral-500 bg-neutral-50 border border-neutral-100 p-1.5 rounded-xl shadow-inner">
                      {room.icons.map((ic, i) => (
                        <div key={i} className="hover:text-accent-gold transition-colors">
                          {ic}
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-neutral-600 font-light leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Room Specifications Checklist */}
                  <div className="space-y-3 mb-8">
                    {room.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs text-neutral-800">
                        <div className="w-4.5 h-4.5 rounded-full bg-[#AA7C11]/10 border border-[#AA7C11]/20 flex items-center justify-center text-accent-gold flex-shrink-0">
                          <Check size={10} strokeWidth={3} />
                        </div>
                        <span className="font-light">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & Booking CTA */}
                <div className="pt-6 border-t border-neutral-100 flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-[10px] text-neutral-500 uppercase tracking-wider mb-0.5 font-bold">Rent per bed</span>
                    <span className="text-3xl font-black font-display text-neutral-900">
                      {room.price}
                      <span className="text-xs font-normal text-neutral-500"> / mo</span>
                    </span>
                  </div>

                  <button
                    onClick={() => handleBook(room.id)}
                    className="flex items-center gap-1 px-5 py-3 rounded-2xl bg-neutral-50 border border-neutral-200 hover:bg-accent-gold text-neutral-700 hover:text-white font-extrabold text-xs tracking-wider uppercase transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    <span>Reserve Bed</span>
                    <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

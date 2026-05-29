import React, { useState, useEffect } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';

interface GalleryImage {
  id: number;
  src: string;
  category: string;
  caption: string;
  aspect: string;
}

export const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<GalleryImage | null>(null);

  const images: GalleryImage[] = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      category: 'Luxury Rooms',
      caption: 'Fully-furnished single sharing premium suite',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      category: 'Dining Lounge',
      caption: 'Spacious high-hygiene kitchen and dining cafeteria',
      aspect: 'aspect-video'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80',
      category: 'Lobby & Lounge',
      caption: 'Aesthetic lounge for greeting visitors and relaxing',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      category: 'WFH & Study',
      caption: 'Silent, air-conditioned library and study zone',
      aspect: 'aspect-video'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      category: 'Sanitary Baths',
      caption: 'Pristinely sanitised bathrooms with hot water geysers',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      category: 'Community',
      caption: 'A welcoming space for peer collaboration & learning',
      aspect: 'aspect-video'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      category: 'Rooms Layout',
      caption: 'Spacious and warm double sharing beds setup',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=800&q=80',
      category: 'Security',
      caption: 'Advanced biometric lockers and secure front entry',
      aspect: 'aspect-[3/4]'
    }
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImg(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background glow bubble */}
      <div className="glow-light bottom-[10%] right-[-10%] opacity-30 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            Visual Tour
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
            The Residence. <br className="hidden sm:inline" />
            <span className="text-gold-pure-gradient">Take A Look Inside.</span>
          </h2>
          <p className="text-neutral-600 text-base md:text-lg font-light leading-relaxed">
            Take a visual walk through our rooms, high-end common areas, and modern infrastructure. What you see is exactly what you get.
          </p>
        </div>

        {/* Pinterest-style Masonry Columns Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => setSelectedImg(img)}
              key={img.id}
              className="break-inside-avoid relative rounded-3xl overflow-hidden border border-neutral-200 bg-white shadow-lg group cursor-pointer"
            >
              {/* Image */}
              <ImageWithFallback
                src={img.src}
                alt={img.caption}
                className="transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Overlay in Bright theme (White gradient + Dark Text) */}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8">
                
                {/* Maximize Icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/5 backdrop-blur-md border border-black/5 flex items-center justify-center text-neutral-800 scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-sm">
                  <Maximize2 size={14} />
                </div>

                <span className="text-xs uppercase font-extrabold text-accent-gold tracking-widest mb-1.5">
                  {img.category}
                </span>
                
                <h3 className="text-base font-bold text-neutral-950 leading-snug">
                  {img.caption}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (Keep dark background for media optimization) */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
          >
            {/* Close trigger overlay click */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedImg(null)} />

            {/* Top Bar inside Lightbox */}
            <div className="absolute top-6 left-0 w-full px-6 flex items-center justify-between z-10">
              <div>
                <span className="text-xs uppercase font-bold text-accent-gold tracking-wider">
                  {selectedImg.category}
                </span>
                <p className="text-sm text-neutral-400 hidden sm:block mt-1">
                  {selectedImg.caption}
                </p>
              </div>
              
              <button
                onClick={() => setSelectedImg(null)}
                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 text-white hover:text-accent-gold hover:border-accent-gold/40 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <X size={20} />
              </button>
            </div>

            {/* HD Image Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative max-w-4xl max-h-[80vh] w-full z-10 overflow-hidden rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center bg-black"
            >
              <ImageWithFallback
                src={selectedImg.src}
                alt={selectedImg.caption}
                className="max-w-full max-h-[80vh] object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Bottom Caption */}
            <div className="mt-4 text-center sm:hidden z-10 px-4">
              <p className="text-sm font-semibold text-white">
                {selectedImg.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

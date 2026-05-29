import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  review: string;
  hometown: string;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Aditi Sharma',
      role: 'UPSC Civil Services Aspirant',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      review: "Living at Vara Grand has been an absolute blessing for my civil services prep. The sound-proofed library lets me study for 10+ hours in deep focus, and the nutritious homely food completely saves my cooking and cleaning time. It feels incredibly safe here!",
      hometown: 'New Delhi'
    },
    {
      id: 2,
      name: 'Kavya Reddy',
      role: 'Senior Software Engineer, Tech Corp',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      review: "As an IT professional in Hyderabad, I was highly skeptical of PG accommodations. But Vara Grand is in a league of its own. The WFH study pods and lightning-fast 500 Mbps internet are faster than my office! The housekeeping and biometric security are flawless.",
      hometown: 'Visakhapatnam'
    },
    {
      id: 3,
      name: 'Dr. Pooja Rao',
      role: 'PG Medical Resident',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      review: "The luxury minimalism here is fantastic. Coming home from grueling 14-hour hospital shifts to a pristine room and hot geyser bath is pure bliss. The warden and management are extremely caring and treat you like family.",
      hometown: 'Bengaluru'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    })
  };

  return (
    <section className="py-24 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="glow-light bottom-[-10%] left-[-10%] opacity-25 animate-pulse-slow" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
            Loved By Residents. <br className="hidden sm:inline" />
            <span className="text-gold-pure-gradient">A Space of Genuine Trust.</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full p-8 md:p-12 rounded-3xl glass-card border border-neutral-200/80 shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center bg-white"
            >
              {/* Giant quote icon (light watermark) */}
              <Quote className="absolute top-6 right-8 text-neutral-100/60 w-32 h-32 pointer-events-none" />

              {/* Student Picture Column */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-accent-gold p-1 shadow-2xl bg-white">
                  <ImageWithFallback
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="rounded-full"
                  />
                </div>
                
                {/* Floating gold crown */}
                <div className="absolute -bottom-1 -right-1 bg-accent-gold text-white rounded-full p-1.5 shadow-md">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                    <path d="M2 19h20v3H2v-3zM3.3 10.7l3.5-6.2L12 12l5.2-7.5 3.5 6.2L22 15H2l1.3-4.3z"/>
                  </svg>
                </div>
              </div>

              {/* Story Content Column */}
              <div className="flex-grow text-center md:text-left">
                {/* Star rating */}
                <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent-gold text-accent-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-base sm:text-lg text-neutral-800 font-light leading-relaxed mb-6 italic">
                  "{testimonials[activeIndex].review}"
                </p>

                {/* Profile Meta */}
                <div>
                  <h4 className="text-lg font-bold font-display text-neutral-900">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-xs text-neutral-500 mt-0.5 font-medium">
                    {testimonials[activeIndex].role} <span className="text-neutral-200 mx-1.5">•</span> From {testimonials[activeIndex].hometown}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Controllers */}
        <div className="flex items-center justify-center gap-6 mt-12">
          {/* Prev Button */}
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-neutral-200 bg-white text-neutral-700 hover:text-accent-gold hover:border-accent-gold/45 flex items-center justify-center transition-colors cursor-pointer shadow-sm hover:shadow-md"
            aria-label="Previous review"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-accent-gold' : 'w-2 bg-neutral-200'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-neutral-200 bg-white text-neutral-700 hover:text-accent-gold hover:border-accent-gold/45 flex items-center justify-center transition-colors cursor-pointer shadow-sm hover:shadow-md"
            aria-label="Next review"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
};

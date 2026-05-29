import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Is food included in the monthly rent?',
      answer: 'Absolutely! Homestyle vegetarian and non-vegetarian meals (Breakfast, Lunch, and Dinner) are fully included in the monthly rent. We operate a highly hygienic, premium kitchen supervised by expert chefs, offering a diverse, nutritious weekly menu.'
    },
    {
      question: 'Are visitors and overnight stays allowed?',
      answer: 'Yes! Parents, siblings, and female friends are welcome in the secure visitor lounge on the ground floor. Overnight stay for mothers or female relatives is fully allowed with prior booking and approval from the live-in manager.'
    },
    {
      question: 'What is the Wi-Fi speed and coverage like?',
      answer: 'We provide an industrial-grade 500 Mbps mesh Wi-Fi network. Standard routers fail in large buildings, so we have installed multiple mesh nodes across all room corridors, cafeteria, and study lounges to ensure seamless speed for your classes, work meetings, and streaming.'
    },
    {
      question: 'What is the security deposit amount and refund policy?',
      answer: 'To make luxury co-living accessible, we only collect a highly minimal refundable security deposit equivalent to 1 month’s rent. The entire deposit is securely held and refunded directly to your bank account upon checkout with zero hidden administrative cuts.'
    },
    {
      question: 'Is parking space available for vehicles?',
      answer: 'Yes! We have dedicated covered two-wheeler parking slots on the ground level. The parking bay is secured by a gate, biometric scanning controls, and active round-the-clock CCTV cameras to ensure absolute safety for your vehicle.'
    }
  ];

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-24 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background glow shadow */}
      <div className="glow-light bottom-[10%] left-[-15%] opacity-35 animate-pulse-slow" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            Common Inquiries
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
            Frequently Asked. <br />
            <span className="text-gold-pure-gradient">Got Questions? We Got Answers.</span>
          </h2>
          <p className="text-neutral-600 text-base font-light leading-relaxed">
            Everything you need to know about the onboarding process, payments, security, and co-living guidelines.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = expandedIndex === idx;
            
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#AA7C11]/30 shadow-lg'
                    : 'bg-white/80 border-neutral-200/80 hover:border-neutral-300 hover:bg-white'
                }`}
              >
                {/* Header click bar */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full px-6 py-6 flex items-center justify-between text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-neutral-800 pr-4 font-display">
                    {faq.question}
                  </span>
                  
                  {/* Chevron rotation icon container */}
                  <div className={`w-8 h-8 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-700 transition-all flex-shrink-0 duration-300 ${
                    isOpen ? 'bg-[#AA7C11]/10 border-[#AA7C11]/20 text-accent-gold rotate-180' : ''
                  }`}>
                    <ChevronDown size={16} />
                  </div>
                </button>

                {/* Animated collapse content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    >
                      <div className="px-6 pb-6 border-t border-neutral-100 pt-4">
                        <p className="text-sm text-neutral-600 leading-relaxed font-light">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

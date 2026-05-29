import React, { useEffect, useState, useRef } from 'react';
import { Users, Shield, Zap, Wifi } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

interface CounterProps {
  target: number;
  duration?: number;
  suffix?: string;
}

const StatCounter: React.FC<CounterProps> = ({ target, duration = 1500, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    const end = target;
    const totalFrames = 60;
    const frameDuration = duration / totalFrames;
    let currentFrame = 0;

    const counterInterval = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      // Ease out cubic function
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const nextCount = Math.round(easeProgress * end);

      setCount(nextCount);

      if (currentFrame >= totalFrames) {
        setCount(end);
        clearInterval(counterInterval);
      }
    }, frameDuration);

    return () => clearInterval(counterInterval);
  }, [isInView, target, duration]);

  return (
    <span ref={elementRef} className="font-extrabold font-display text-neutral-900">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

export const Statistics: React.FC = () => {
  const stats = [
    {
      icon: <Users size={24} className="text-accent-gold" />,
      number: 500,
      suffix: '+',
      label: 'Happy Residents',
      subtext: 'Nurturing growth and connections'
    },
    {
      icon: <Shield size={24} className="text-accent-gold" />,
      number: 24,
      suffix: '/7',
      label: 'Security & Safety',
      subtext: 'Complete protection and peace of mind'
    },
    {
      icon: <Zap size={24} className="text-accent-gold" />,
      number: 100,
      suffix: '%',
      label: 'Power Backup',
      subtext: 'Heavy industrial generator uptime'
    },
    {
      icon: <Wifi size={24} className="text-accent-gold" />,
      number: 500,
      suffix: ' Mbps',
      label: 'Mesh Internet',
      subtext: 'Multi-node high-speed grid'
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-secondary-bg border-y border-neutral-100 relative overflow-hidden">
      {/* Subtle drift ambient glows */}
      <div className="glow-light top-[-20%] left-[20%] opacity-20 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              key={idx}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-neutral-50/50 border border-neutral-200/80 group hover:border-[#AA7C11]/20 hover:bg-[#AA7C11]/5 transition-all duration-300 shadow-md relative overflow-hidden"
            >
              {/* Top border indicator */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#AA7C11]/10 to-transparent group-hover:via-[#AA7C11]/45 transition-all duration-500" />
              
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-center mb-4 text-accent-gold group-hover:scale-105 transition-transform shadow-sm">
                {stat.icon}
              </div>

              {/* Animate Number */}
              <div className="text-4xl md:text-5xl font-black tracking-tight mb-2">
                <StatCounter target={stat.number} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider mb-1 font-display">
                {stat.label}
              </h3>
              
              {/* Description */}
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

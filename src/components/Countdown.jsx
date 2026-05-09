import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { OrnamentalDividerSVG } from './SVGs';

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-06-07T12:30:00');
    const calc = () => {
      const diff = targetDate - new Date();
      if (diff > 0) {
        setTimeLeft({
          days:    Math.floor(diff / 86400000),
          hours:   Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { label: 'Days',    arabic: 'أيام',   value: timeLeft.days },
    { label: 'Hours',   arabic: 'ساعات',  value: timeLeft.hours },
    { label: 'Minutes', arabic: 'دقائق',  value: timeLeft.minutes },
    { label: 'Seconds', arabic: 'ثواني',  value: timeLeft.seconds },
  ];

  return (
    <section className="relative w-full py-24 md:py-36 overflow-hidden">

      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(217, 138, 155,0.13) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

        {/* ── Section heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="flex flex-col items-center text-center mb-16 md:mb-20"
        >
          <span className="text-[9px] uppercase tracking-[0.5em] text-gold-dark opacity-60 mb-4">
            Counting Down To
          </span>
          <h2 className="font-serif text-5xl md:text-7xl text-royal tracking-tight mb-5">
            The Blessed Day
          </h2>
          <OrnamentalDividerSVG className="w-48 md:w-64 text-gold-dark opacity-35" />
        </motion.div>

        {/* ── Cards row ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-5xl">
          {blocks.map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.12 }}
              className="flex flex-col items-center"
            >
              {/* Card */}
              <div
                className="relative w-full flex flex-col items-center justify-center py-10 md:py-14 px-4 glass-royal-light overflow-hidden group cursor-default"
                style={{
                  borderRadius: '9999px 9999px 2rem 2rem',
                  border: '1px solid rgba(217, 138, 155,0.2)',
                  boxShadow: '0 8px 60px rgba(217, 138, 155,0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
                  minHeight: '220px',
                }}
              >
                {/* Inner arch highlight */}
                <div style={{
                  position: 'absolute', top: 0, left: '10%', right: '10%', height: '60%',
                  background: 'radial-gradient(ellipse at 50% 0%, rgba(217, 138, 155,0.08) 0%, transparent 70%)',
                  borderRadius: '9999px 9999px 0 0',
                  pointerEvents: 'none',
                }} />

                {/* Thin top arc accent */}
                <div style={{
                  position: 'absolute', top: 16, left: '20%', right: '20%',
                  height: 1,
                  background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.4), transparent)',
                }} />

                {/* Number */}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={block.value}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.3 }}
                    className="font-serif text-royal leading-none relative z-10"
                    style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)', fontWeight: 300 }}
                  >
                    {String(block.value).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>

                {/* Label */}
                <span className="text-[9px] md:text-[11px] uppercase tracking-[0.45em] text-gold-dark mt-3 mb-1 relative z-10">
                  {block.label}
                </span>
                <span className="font-arabic text-xs text-royal/35 relative z-10">
                  {block.arabic}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Date reminder ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-14 md:mt-18 flex items-center gap-3 md:gap-5"
        >
          <div className="w-10 md:w-16 h-px bg-gold-dark opacity-25" />
          <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-royal/35">
            Sunday, 7th June 2026 · 12:30 P.M. · Pernambut
          </span>
          <div className="w-10 md:w-16 h-px bg-gold-dark opacity-25" />
        </motion.div>

      </div>
    </section>
  );
};

export default Countdown;

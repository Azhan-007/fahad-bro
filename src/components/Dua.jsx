import { motion } from 'framer-motion';
import { OrnamentalDividerSVG } from './SVGs';

// Small cluster of stars for premium atmosphere
const DuaStars = () => {
  const stars = [
    { x: '5%',  y: '8%',  size: 2,   glow: 8,  opacity: 0.35, dur: 4,   delay: 0 },
    { x: '12%', y: '3%',  size: 1.5, glow: 6,  opacity: 0.28, dur: 3.5, delay: 1 },
    { x: '92%', y: '6%',  size: 2,   glow: 8,  opacity: 0.35, dur: 5,   delay: 0.5 },
    { x: '87%', y: '12%', size: 1.5, glow: 6,  opacity: 0.25, dur: 4,   delay: 1.5 },
    { x: '96%', y: '18%', size: 1,   glow: 4,  opacity: 0.2,  dur: 6,   delay: 0.8 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {stars.map((s, i) => (
        <motion.div key={i} className="absolute rounded-full bg-gold-dark"
          style={{ width: s.size, height: s.size, left: s.x, top: s.y,
            boxShadow: `0 0 ${s.glow}px rgba(217, 138, 155,${s.opacity + 0.2})`, willChange: 'opacity' }}
          animate={{ opacity: [s.opacity * 0.5, s.opacity, s.opacity * 0.5] }}
          transition={{ duration: s.dur, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

const Dua = () => {
  return (
    <section className="py-16 md:py-24 w-full relative overflow-hidden">
      {/* Premium twinkling stars */}
      <DuaStars />
      {/* Atmospheric divine glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[90vw] h-[90vw] max-w-[1000px] rounded-full bg-sunlight-glow opacity-80" />
      </div>

      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Top ornamental divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-12 md:mb-16 w-64 md:w-96"
        >
          <OrnamentalDividerSVG className="w-full text-gold-dark opacity-40" />
        </motion.div>

        {/* Glass card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full bg-gradient-to-br from-white to-[#FCFBF8] border border-gold/20 rounded-[2.5rem] md:rounded-[3rem] px-8 py-14 md:px-16 md:py-20 relative shadow-sm mb-14 md:mb-20"
        >
          {/* Clean 4-corner brackets only */}
          <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-gold/40 rounded-tl-3xl" />
          <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-gold/40 rounded-tr-3xl" />
          <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-gold/40 rounded-bl-3xl" />
          <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-gold/40 rounded-br-3xl" />

          <h2 className="font-arabic text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-royal leading-[2] relative z-10">
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </h2>
        </motion.div>

        {/* English translation */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-royal font-light italic leading-relaxed mb-8"
        >
          "Oh Allah, guide this Marriage to the best of
          Understanding, Happiness, Prosperity & Success."
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex items-center gap-4"
        >
          <div className="w-8 h-px bg-gold-dark opacity-40" />
          <span className="text-[9px] uppercase tracking-[0.45em] text-gold-dark opacity-70">
            Our Dua
          </span>
          <div className="w-8 h-px bg-gold-dark opacity-40" />
        </motion.div>

        {/* Bottom ornamental divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mt-12 md:mt-16 w-64 md:w-96"
        >
          <OrnamentalDividerSVG className="w-full text-gold-dark opacity-40 rotate-180" />
        </motion.div>
      </div>
    </section>
  );
};

export default Dua;

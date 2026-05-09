import { motion } from 'framer-motion';
import { OrnamentalDividerSVG } from './SVGs';

const QuranVerse = () => {
  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden">

      {/* Atmospheric light — centre glow */}
      <div className="absolute inset-0 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(193,154,107,0.12) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full overflow-hidden"
          style={{
            borderRadius: '3rem',
            border: '1px solid rgba(193,154,107,0.18)',
            background: 'linear-gradient(160deg, rgba(255,255,255,0.72) 0%, rgba(252,251,248,0.88) 100%)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 24px 120px rgba(193,154,107,0.08), 0 4px 24px rgba(0,0,0,0.04)',
          }}
        >
          {/* Top gold accent bar */}
          <div style={{ height: 2, background: 'linear-gradient(to right, transparent, rgba(193,154,107,0.7) 30%, rgba(193,154,107,0.7) 70%, transparent)' }} />

          <div className="px-8 py-14 md:px-20 md:py-20 flex flex-col items-center text-center">

            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col items-center gap-2 mb-10 md:mb-14"
            >
              <span className="text-[8px] uppercase tracking-[0.55em] text-gold-dark opacity-55">
                The Holy Quran
              </span>
              <OrnamentalDividerSVG className="w-48 md:w-64 text-gold-dark opacity-25" />
            </motion.div>

            {/* Arabic verse — the centrepiece */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: 0.3 }}
              className="font-arabic text-royal leading-[2.2] mb-10 md:mb-14 max-w-5xl"
              style={{
                fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
                textShadow: '0 2px 24px rgba(20,26,21,0.06)',
              }}
            >
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
            </motion.p>

            {/* Thin separator line */}
            <div className="w-24 h-px mb-8 md:mb-10"
              style={{ background: 'linear-gradient(to right, transparent, rgba(193,154,107,0.45), transparent)' }} />

            {/* English translation */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.5 }}
              className="font-serif italic text-royal/65 leading-relaxed max-w-3xl mb-8 md:mb-10"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}
            >
              "And of His signs is that He created for you from yourselves mates that you
              may find tranquility in them; and He placed between you affection and mercy.
              Indeed in that are signs for a people who give thought."
            </motion.p>

            {/* Surah reference */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.7 }}
              className="flex items-center gap-4"
            >
              <div className="w-8 h-px bg-gold-dark opacity-30" />
              <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-gold-dark opacity-60">
                Surah Ar-Rum · 30:21
              </span>
              <div className="w-8 h-px bg-gold-dark opacity-30" />
            </motion.div>

          </div>

          {/* Bottom accent bar */}
          <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(193,154,107,0.3) 30%, rgba(193,154,107,0.3) 70%, transparent)' }} />
        </motion.div>
      </div>
    </section>
  );
};

export default QuranVerse;

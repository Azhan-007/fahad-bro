import { motion } from 'framer-motion';
import { OrnamentalDividerSVG } from './SVGs';

const Invitation = () => {
  return (
    <section className="relative w-full py-16 md:py-28 overflow-hidden">

      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(217, 138, 155,0.09) 0%, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden"
          style={{
            borderRadius: '2.5rem',
            border: '1px solid rgba(217, 138, 155,0.18)',
            background: 'linear-gradient(160deg, rgba(255,255,255,0.72) 0%, rgba(252,251,248,0.88) 100%)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 100px rgba(217, 138, 155,0.08), 0 4px 24px rgba(0,0,0,0.04)',
          }}
        >
          {/* Top gold bar */}
          <div style={{ height: 2, background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.65) 30%, rgba(217, 138, 155,0.65) 70%, transparent)' }} />

          <div className="px-8 py-14 md:px-20 md:py-18 flex flex-col items-center text-center">

            {/* Header label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col items-center gap-2 mb-10 md:mb-12"
            >
              <span className="text-[8px] uppercase tracking-[0.55em] text-gold-dark opacity-55">
                With the Blessings of Allah
              </span>
              <OrnamentalDividerSVG className="w-48 md:w-64 text-gold-dark opacity-25" />
            </motion.div>

            {/* Host name */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="flex flex-col items-center gap-1.5 mb-6"
            >
              <p style={{ fontSize: 'clamp(1.6rem, 3.5vw, 3rem)' }}
                className="font-serif text-royal tracking-tight leading-tight">
                A. Amjad Ahmed
              </p>
              <p className="text-[9px] uppercase tracking-[0.45em] text-royal/40">
                S/o Janab A. Habeebur Rahman Sahib
              </p>
            </motion.div>

            {/* Invitation text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="font-serif italic text-royal/45 leading-relaxed mb-12 md:mb-14"
              style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.2rem)' }}
            >
              Solicits Your Honourable Presence at the Wedding of His Son
            </motion.p>

            {/* ── COUPLE BLOCK ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.5 }}
              className="w-full max-w-3xl"
            >
              {/* Desktop: side-by-side | Mobile: stacked */}
              <div className="flex flex-col md:flex-row items-stretch gap-8 md:gap-0">

                {/* ── GROOM ── */}
                <div className="flex-1 flex flex-col items-center text-center py-6 md:py-8 md:pr-10 lg:pr-16">
                  <span className="text-[8px] uppercase tracking-[0.55em] text-gold-dark opacity-50 mb-4">
                    The Groom
                  </span>
                  <h3 className="font-serif text-royal leading-snug mb-1"
                    style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.8rem)' }}>
                    A. Mohammed Fahad
                  </h3>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-gold-dark opacity-55 mb-4">(B.Com)</p>
                  <div className="w-8 h-px bg-gold-dark opacity-20 mb-4" />
                  <p className="text-[8px] uppercase tracking-[0.3em] text-royal/35 leading-[2.2]">
                    Maternal Grand S/o<br />Late Janab A. Abdul Salam Sahib
                  </p>
                </div>

                {/* Vertical divider (desktop) */}
                <div className="hidden md:flex items-stretch">
                  <div className="w-px my-4"
                    style={{ background: 'linear-gradient(to bottom, transparent, rgba(217, 138, 155,0.45) 25%, rgba(217, 138, 155,0.45) 75%, transparent)' }} />
                </div>

                {/* Horizontal divider (mobile) */}
                <div className="flex md:hidden items-center justify-center gap-5">
                  <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.4))' }} />
                  <span className="font-arabic text-gold-dark text-2xl">وَ</span>
                  <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(217, 138, 155,0.4))' }} />
                </div>

                {/* ── BRIDE ── */}
                <div className="flex-1 flex flex-col items-center text-center py-6 md:py-8 md:pl-10 lg:pl-16">
                  <span className="text-[8px] uppercase tracking-[0.55em] text-gold-dark opacity-50 mb-4">
                    The Bride
                  </span>
                  <h3 className="font-serif text-royal leading-snug mb-1"
                    style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.8rem)' }}>
                    B. Fathima Thasni
                  </h3>
                  {/* invisible spacer matching (B.Com) height */}
                  <p className="text-[8px] uppercase tracking-[0.4em] opacity-0 mb-4">—</p>
                  <div className="w-8 h-px bg-gold-dark opacity-20 mb-4" />
                  <p className="text-[8px] uppercase tracking-[0.3em] text-royal/35 leading-[2.2]">
                    D/o<br />Janab B. Abdullah Basha Sahib
                  </p>
                </div>

              </div>
            </motion.div>

            {/* Compliments from */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.7 }}
              className="flex flex-col items-center gap-2 mt-12 md:mt-14"
            >
              <OrnamentalDividerSVG className="w-32 text-gold-dark opacity-20 mb-3" />
              <span className="text-[8px] uppercase tracking-[0.45em] text-royal/28">Compliments From</span>
              <p className="font-serif italic text-royal/45 mt-1"
                style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)' }}>
                Mohammed Arshan &amp; Relatives and Friends
              </p>
            </motion.div>

          </div>

          {/* Bottom accent bar */}
          <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.3) 30%, rgba(217, 138, 155,0.3) 70%, transparent)' }} />
        </motion.div>
      </div>
    </section>
  );
};

export default Invitation;

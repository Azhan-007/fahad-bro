import { motion } from 'framer-motion';
import { OrnamentalDividerSVG } from './SVGs';


const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '100svh' }}>

      {/* ── BACKGROUND LAYERS ── */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 55% at 50% -5%, rgba(255, 182, 193, 0.28) 0%, rgba(255, 182, 193, 0.18) 45%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-[50vh] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(255, 182, 193, 0.25) 0%, transparent 70%)' }} />
      <div className="absolute inset-y-0 left-0 w-[20vw] pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(247, 230, 235,0.12) 0%, transparent 100%)' }} />
      <div className="absolute inset-y-0 right-0 w-[20vw] pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(247, 230, 235,0.12) 0%, transparent 100%)' }} />



      {/* Double invitation frame */}
      <div className="absolute inset-4 md:inset-8 pointer-events-none border border-gold/[0.12] rounded-[3rem] md:rounded-[4rem]" />
      <div className="absolute inset-6 md:inset-12 pointer-events-none border border-gold/[0.07] rounded-[2.5rem] md:rounded-[3.5rem]" />

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[100svh] text-center px-6 md:px-16 py-16">

        {/* Bismillah */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.1 }}
          className="flex flex-col items-center gap-1.5 mb-5 md:mb-6"
        >
          <span
            className="font-arabic text-gold-dark"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.5rem)', textShadow: '0 2px 20px rgba(217, 138, 155,0.4)' }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <span className="text-[8px] md:text-[9px] uppercase tracking-[0.5em] text-royal/35 mt-1">
            In the Name of Allah, the Most Gracious, the Most Merciful
          </span>
        </motion.div>

        {/* Wedding Invitation label */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="flex flex-col items-center gap-3 mb-8 md:mb-10 w-48 md:w-64"
        >
          <OrnamentalDividerSVG className="w-full text-gold-dark opacity-50" />
          <span className="font-serif italic text-gold-dark tracking-[0.3em] opacity-90"
            style={{ fontSize: 'clamp(0.7rem, 1.5vw, 1rem)' }}>
            Wedding Invitation
          </span>
          <OrnamentalDividerSVG className="w-full text-gold-dark opacity-50 rotate-180" />
        </motion.div>

        {/* ── THE NAMES — optically balanced ── */}
        <motion.div className="flex flex-col items-center w-full max-w-6xl">

          {/* GROOM */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-royal leading-none tracking-[-0.03em] select-none"
            style={{ fontSize: 'clamp(5rem, 14vw, 12rem)', textShadow: '0 4px 40px rgba(20,26,21,0.07)' }}
          >
            Fahad
          </motion.h1>

          {/* وَ divider with visible lines */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.0 }}
            className="flex items-center justify-center gap-5 md:gap-8 my-5 md:my-7 w-full max-w-xl md:max-w-2xl"
          >
            <div className="flex-1 h-[1.5px]"
              style={{ background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.65))' }} />
            <span className="font-arabic text-gold-dark shrink-0 leading-none"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', textShadow: '0 0 24px rgba(217, 138, 155,0.7)' }}>
              وَ
            </span>
            <div className="flex-1 h-[1.5px]"
              style={{ background: 'linear-gradient(to left, transparent, rgba(217, 138, 155,0.65))' }} />
          </motion.div>

          {/* BRIDE */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 2, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-royal leading-none tracking-[-0.03em] select-none"
            style={{ fontSize: 'clamp(5rem, 14vw, 12rem)', textShadow: '0 4px 40px rgba(20,26,21,0.07)' }}
          >
            Fathima
          </motion.h1>

        </motion.div>

        {/* ── DATE LINE ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.4 }}
          className="flex flex-col items-center gap-4 mt-12 md:mt-16"
        >
          <div className="flex items-center gap-2 md:gap-4 flex-wrap justify-center">
            <div className="w-8 md:w-12 h-px bg-gold-dark opacity-30" />
            <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-royal/40">7th June 2026</span>
            <span className="text-gold-dark opacity-35 text-xs">·</span>
            <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-royal/40">Sunday</span>
            <span className="text-gold-dark opacity-35 text-xs">·</span>
            <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-royal/40">Pernambut</span>
            <div className="w-8 md:w-12 h-px bg-gold-dark opacity-30" />
          </div>

          {/* Scroll cue */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="mt-3"
          >
            <div className="w-px h-12 md:h-16 bg-gradient-to-b from-gold-dark/35 to-transparent mx-auto" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

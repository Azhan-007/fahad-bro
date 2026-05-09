import { motion } from 'framer-motion';
import { OrnamentalDividerSVG } from './SVGs';

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden">

      {/* ── TOP BORDER ── */}
      <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.4) 30%, rgba(217, 138, 155,0.4) 70%, transparent)' }} />

      {/* ── ATMOSPHERIC GLOW ── */}
      <div className="absolute inset-0 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(217, 138, 155,0.15) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(217, 138, 155,0.06) 0%, transparent 60%)' }} />

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-5xl mx-auto px-8 pt-16 pb-8 md:pt-20 md:pb-10 flex flex-col items-center">

        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="w-64 md:w-96 mb-8 md:mb-10"
        >
          <OrnamentalDividerSVG className="w-full text-gold-dark opacity-30" />
        </motion.div>


        {/* Monogram Logo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center mb-8 md:mb-10 relative"
        >
          {/* Subtle glow behind logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 bg-sunlight-glow opacity-70 rounded-full pointer-events-none" />
          
          <div className="relative flex items-center justify-center w-36 h-36 md:w-52 md:h-52">
            {/* Outer rings */}
            <div className="absolute inset-0 border border-gold-dark/30 rounded-full" />
            <div className="absolute inset-[6px] border border-gold-dark/10 rounded-full" />
            
            {/* The FF text */}
            <div className="flex items-center justify-center relative z-10 font-serif leading-none tracking-tighter" style={{ fontSize: 'clamp(4rem, 10vw, 5.5rem)' }}>
              <span className="text-royal mr-[-0.1em]">F</span>
              <span className="text-gold-dark">F</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="w-64 md:w-96 mb-8 md:mb-10"
        >
          <OrnamentalDividerSVG className="w-full text-gold-dark opacity-30 rotate-180" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-[9px] md:text-[11px] uppercase tracking-[0.6em] text-royal/35 mb-8 md:mb-10 text-center"
        >
          Beginning of Forever · 7th June 2026 · Pernambut
        </motion.p>



        {/* ── BOTTOM BAR ── */}
        <div style={{ width: '100%', height: 1, background: 'linear-gradient(to right, transparent, rgba(217, 138, 155,0.2) 30%, rgba(217, 138, 155,0.2) 70%, transparent)' }} className="mb-8" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[8px] uppercase tracking-[0.4em] text-royal/25 text-center"
        >
          Created with Love & Devotion · © {new Date().getFullYear()} Fahad & Fathima Thasni
        </motion.p>

      </div>
    </footer>
  );
};

export default Footer;

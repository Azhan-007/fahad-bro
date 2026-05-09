import { motion } from 'framer-motion';

const WelcomeScreen = ({ onEnter }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ backgroundColor: '#FCFBF8' }}
    >
      {/* Background patterns */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-sunlight-glow opacity-40 rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Monogram Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center w-40 h-40 md:w-56 md:h-56 mb-12 md:mb-14"
        >
          {/* Outer rings */}
          <div className="absolute inset-0 border border-gold-dark/40 rounded-full" />
          <div className="absolute inset-[8px] border border-gold-dark/15 rounded-full" />
          
          {/* The FF text */}
          <div className="flex items-center justify-center relative z-10 font-serif leading-none tracking-tighter" style={{ fontSize: 'clamp(4.5rem, 12vw, 6rem)' }}>
            <span className="text-royal mr-[-0.1em]">F</span>
            <span className="text-gold-dark">F</span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col items-center gap-5 mb-14 md:mb-16"
        >
          <span className="text-[9px] md:text-[11px] uppercase tracking-[0.55em] text-royal/40">
            You are invited
          </span>
          <h2 className="font-serif text-royal text-2xl md:text-4xl tracking-wide">
            Fahad &amp; Fathima
          </h2>
          <span className="text-[9px] md:text-[11px] uppercase tracking-[0.55em] text-gold-dark/70">
            07 · 06 · 2026
          </span>
        </motion.div>

        {/* Enter Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          onClick={onEnter}
          className="group relative px-10 py-4 md:px-12 md:py-5 overflow-hidden rounded-full border border-gold-dark/30 hover:border-gold-dark transition-colors duration-500 cursor-pointer"
        >
          <div className="absolute inset-0 bg-gold-dark/5 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
          <span className="relative z-10 text-[9px] md:text-[11px] uppercase tracking-[0.4em] text-royal group-hover:text-gold-dark transition-colors duration-500">
            Open Invitation
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;

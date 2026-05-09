import { motion } from 'framer-motion';
import { useMemo } from 'react';

const ParticlesBackground = () => {
  // Very subtle floating light particles only — no clipart
  const particles = useMemo(() =>
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 30 + 20,
      delay: Math.random() * 12,
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Main atmospheric gradients */}
      <motion.div
        className="absolute top-0 left-1/4 w-[70vw] h-[70vw] max-w-[800px] rounded-full bg-sunlight-glow opacity-50"
        style={{ willChange: 'opacity' }}
        animate={{ opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] max-w-[700px] rounded-full bg-gold-glow-light opacity-40"
        style={{ willChange: 'opacity' }}
        animate={{ opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />

      {/* Tiny floating dust particles — barely visible */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`, willChange: 'transform, opacity' }}
          animate={{ y: [0, -200, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
        />
      ))}
    </div>
  );
};

export default ParticlesBackground;

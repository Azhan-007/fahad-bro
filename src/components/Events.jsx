import { motion } from 'framer-motion';
import { OrnamentalDividerSVG } from './SVGs';

const events = [
  {
    number: '01',
    arabic: 'النِّكَاح',
    title: 'Nikah Ceremony',
    subtitle: 'The Sacred Bond',
    date: 'Sunday',
    day: '7',
    month: 'June 2026',
    hijri: '20th Dhu al-Hijjah 1447 H',
    time: '12:30 P.M. Sharp',
    venue: 'Road Masjid',
    address: 'High Road, Pernambut',
    description: 'We request the honour of your presence as the sacred bond of Nikah is solemnised before Allah. Please join us promptly at 12:30 P.M.',
    mapLink: 'https://maps.app.goo.gl/M2MZ7cb55K4BZqu58',
    side: 'left',
  },
  {
    number: '02',
    arabic: 'الوَلِيمَة',
    title: 'Walima Reception',
    subtitle: 'The Celebration',
    date: 'Sunday',
    day: '7',
    month: 'June 2026',
    hijri: 'Same Blessed Day',
    time: 'Lunch · After Zuhar Namaz',
    venue: 'Shaad Function Hall',
    address: 'V. Kota Road, Pernambut',
    description: 'Join us for a joyous Walima celebration with lunch served after Zuhar Namaz. Your presence and duas will make this occasion truly blessed.',
    mapLink: 'https://maps.app.goo.gl/hq7PPfZfycbNsgQB7',
    side: 'right',
  },
];

const EventCard = ({ event, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full"
    >
      {/* Full-width event panel */}
      <div className="relative w-full overflow-hidden"
        style={{
          borderRadius: '2.5rem',
          border: '1px solid rgba(193,154,107,0.18)',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(252,251,248,0.85) 100%)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 20px 100px rgba(193,154,107,0.08), 0 4px 24px rgba(0,0,0,0.04)',
        }}
      >
        {/* Top gold accent bar */}
        <div style={{ height: 2, background: 'linear-gradient(to right, transparent, rgba(193,154,107,0.6), transparent)' }} />

        <div className={`flex flex-col ${event.side === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} min-h-[480px] md:min-h-[520px]`}>

          {/* ── Left / Right: BIG DATE BLOCK ── */}
          <div className="lg:w-[38%] flex flex-col items-center justify-center py-16 px-10 relative"
            style={{
              background: event.side === 'left'
                ? 'linear-gradient(160deg, rgba(193,154,107,0.1) 0%, rgba(193,154,107,0.03) 100%)'
                : 'linear-gradient(200deg, rgba(193,154,107,0.1) 0%, rgba(193,154,107,0.03) 100%)',
              borderRight: event.side === 'left' ? '1px solid rgba(193,154,107,0.12)' : 'none',
              borderLeft: event.side === 'right' ? '1px solid rgba(193,154,107,0.12)' : 'none',
            }}
          >
            {/* Event number */}
            <span className="text-[9px] uppercase tracking-[0.5em] text-gold-dark opacity-50 mb-8">
              Event {event.number}
            </span>

            {/* Arabic name — large */}
            <p className="font-arabic text-5xl md:text-7xl text-gold-dark mb-4 text-center leading-none"
              style={{ textShadow: '0 0 40px rgba(193,154,107,0.3)' }}>
              {event.arabic}
            </p>

            {/* Ornamental divider */}
            <OrnamentalDividerSVG className="w-32 text-gold-dark opacity-30 my-4" />

            {/* Big day number */}
            <div className="flex flex-col items-center">
              <span className="font-serif text-royal opacity-20 leading-none"
                style={{ fontSize: 'clamp(5rem, 10vw, 8rem)', fontWeight: 300 }}>
                {event.day}
              </span>
              <span className="font-serif italic text-gold-dark text-xl md:text-2xl -mt-3">{event.date}</span>
              <span className="text-[9px] uppercase tracking-[0.45em] text-royal/40 mt-2">{event.month}</span>
              {event.hijri && (
                <span className="text-[8px] tracking-wide text-gold-dark/50 mt-1 italic">{event.hijri}</span>
              )}
            </div>

            {/* Time */}
            <div className="mt-8 flex items-center gap-3">
              <div className="w-5 h-px bg-gold-dark opacity-30" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-royal/45">{event.time}</span>
              <div className="w-5 h-px bg-gold-dark opacity-30" />
            </div>
          </div>

          {/* ── Content block ── */}
          <div className="flex-1 flex flex-col justify-center py-14 px-10 md:px-16 lg:px-20">

            {/* Title */}
            <motion.h3
              initial={{ opacity: 0, x: event.side === 'left' ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.3 }}
              className="font-serif text-royal tracking-tight leading-tight mb-3"
              style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)' }}
            >
              {event.title}
            </motion.h3>

            <p className="text-[9px] uppercase tracking-[0.5em] text-gold-dark opacity-60 mb-8">
              {event.subtitle}
            </p>

            {/* Description */}
            <p className="text-royal/60 font-light text-base md:text-lg leading-relaxed mb-10 max-w-lg">
              {event.description}
            </p>

            {/* Venue block */}
            <div className="border-t border-gold/15 pt-8 flex flex-col gap-1">
              <span className="font-serif text-2xl md:text-3xl text-royal">{event.venue}</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-royal/40">{event.address}</span>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a href={event.mapLink} target="_blank" rel="noopener noreferrer" 
                className="group relative inline-flex items-center justify-center px-8 py-3.5 overflow-hidden rounded-full border border-gold-dark/40 hover:border-gold-dark bg-white/30 backdrop-blur-sm transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gold-dark/10 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                <span className="relative z-10 text-[9px] uppercase tracking-[0.45em] text-royal group-hover:text-gold-dark transition-colors duration-500">
                  View Location
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom gold accent bar */}
        <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(193,154,107,0.3), transparent)' }} />
      </div>
    </motion.div>
  );
};

const Events = () => {
  return (
    <section className="relative w-full py-12 md:py-20 overflow-hidden">

      {/* Atmospheric glows */}
      <div className="absolute top-1/4 left-0 w-[40vw] h-[40vw] max-w-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(193,154,107,0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-0 w-[40vw] h-[40vw] max-w-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(193,154,107,0.08) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col gap-8 md:gap-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="flex flex-col items-center text-center mb-6 md:mb-10"
        >
          <span className="text-[9px] uppercase tracking-[0.5em] text-gold-dark opacity-55 mb-4">
            You Are Cordially Invited
          </span>
          <OrnamentalDividerSVG className="w-48 md:w-64 text-gold-dark opacity-30" />
        </motion.div>

        {/* Event panels */}
        {events.map((event, i) => (
          <EventCard key={event.title} event={event} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Events;

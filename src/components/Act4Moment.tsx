import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Act4Moment() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <section id="act4" ref={containerRef} className="h-[120vh] relative overflow-hidden bg-bakery-espresso flex items-center justify-center">
      <motion.div 
        style={{ scale, opacity }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
          alt="Morning light in the bakery cafe" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bakery-espresso/60 via-transparent to-bakery-espresso/80" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-5xl md:text-7xl text-bakery-beige font-serif mb-8 drop-shadow-lg">
            The Best Part of Waking Up
          </h2>
          <p className="text-xl md:text-2xl text-bakery-cream/90 font-sans leading-relaxed drop-shadow-md">
            It's not just about the bread. It's the steam rising from your coffee, the crunch of the crust, and the quiet moment before the day begins.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

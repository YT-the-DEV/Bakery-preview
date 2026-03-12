import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-bakery-espresso flex items-center justify-center">
      <motion.div 
        style={{ opacity }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <motion.img 
          style={{ y, scale: 1.15 }}
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
          alt="Warm bakery oven glow" 
          className="w-full h-full object-cover will-change-transform origin-top"
          referrerPolicy="no-referrer"
        />
        {/* Flour dust effect overlay could go here */}
      </motion.div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl text-bakery-beige font-serif mb-6"
        >
          Slow-baked joy,<br/>every morning.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-bakery-cream/90 font-sans max-w-2xl mb-12"
        >
          A hazy morning in the bakery. Flour dust motes dancing in the light. 
          The warm glow of the oven. Welcome to our story.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            document.getElementById('act1')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-bakery-honey text-bakery-espresso px-8 py-4 rounded-full font-serif text-lg tracking-wide hover:bg-bakery-caramel hover:text-bakery-beige transition-colors duration-300 shadow-lg flex items-center gap-2"
        >
          Explore the Bakery Story
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}

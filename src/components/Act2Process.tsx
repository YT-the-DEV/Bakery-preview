import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Info } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "The Mix",
    description: "Flour meets water. We autolyse for an hour to develop gluten naturally before adding salt or yeast.",
    tip: "Autolyse improves dough extensibility and flavor.",
    image: "https://images.unsplash.com/photo-1596796280425-452f144d1844?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "The Fold",
    description: "Gentle stretch and folds over four hours build strength without oxidizing the dough.",
    tip: "We use wet hands to prevent sticking without adding extra flour.",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "The Shape",
    description: "Tension is created. Each boule is hand-shaped and placed in bannetons for a cold overnight proof.",
    tip: "Cold proofing retards yeast activity, developing complex sour notes.",
    image: "https://images.unsplash.com/photo-1588600878108-578307a3cc9d?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "The Score",
    description: "A swift cut with a lame dictates how the bread will expand in the oven, creating our signature ear.",
    tip: "Scoring at a 45-degree angle creates the perfect 'ear'.",
    image: "https://images.unsplash.com/photo-1589367920969-ab8e050bfbfb?q=80&w=1200&auto=format&fit=crop"
  }
];

export default function Act2Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY1 = useTransform(scrollYProgress, [0, 1], ["-5%", "15%"]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section id="act2" ref={containerRef} className="py-32 bg-bakery-espresso text-bakery-beige relative overflow-hidden">
      {/* Background Parallax Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <motion.div style={{ y: bgY1 }} className="absolute top-20 left-10 w-64 h-64 bg-bakery-honey rounded-full blur-3xl will-change-transform" />
        <motion.div style={{ y: bgY2 }} className="absolute bottom-40 right-20 w-96 h-96 bg-bakery-caramel rounded-full blur-3xl will-change-transform" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif mb-6 text-bakery-cream"
          >
            Time & Temperature
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl text-bakery-honey max-w-2xl mx-auto font-sans"
          >
            Baking is a science governed by patience. We don't rush the process.
          </motion.p>
        </div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <ProcessStep key={step.id} step={step} index={index} y2={y2} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index, y2 }: { step: any, index: number, y2: any, key?: React.Key }) {
  const [showTip, setShowTip] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-24`}
    >
      <div className="w-full md:w-1/2 relative">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
          <motion.img 
            style={{ y: y2, scale: 1.1 }}
            src={step.image} 
            alt={step.title}
            className="w-full h-full object-cover absolute inset-0 will-change-transform"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bakery-espresso/80 via-transparent to-transparent" />
        </div>
        <div className="absolute -bottom-6 -right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:-right-12 text-8xl md:text-[12rem] font-serif text-bakery-honey/20 select-none pointer-events-none">
          0{step.id}
        </div>
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <h3 className="text-3xl md:text-5xl font-serif text-bakery-cream mb-6">{step.title}</h3>
        <p className="text-lg text-bakery-beige/80 font-sans leading-relaxed mb-8">
          {step.description}
        </p>
        
        <div className="relative inline-block self-start">
          <button 
            onMouseEnter={() => setShowTip(true)}
            onMouseLeave={() => setShowTip(false)}
            onClick={() => setShowTip(!showTip)}
            className="flex items-center gap-2 text-bakery-honey hover:text-bakery-cream transition-colors font-sans text-sm uppercase tracking-wider"
          >
            <Info className="w-5 h-5" />
            Baker's Secret
          </button>
          
          {showTip && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 mt-4 w-64 bg-bakery-cream text-bakery-espresso p-4 rounded-lg shadow-xl z-20 text-sm font-sans"
            >
              <div className="absolute -top-2 left-6 w-4 h-4 bg-bakery-cream rotate-45" />
              <p className="relative z-10">{step.tip}</p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

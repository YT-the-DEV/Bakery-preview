import { motion } from 'motion/react';
import { useRef } from 'react';

const ingredients = [
  {
    id: 1,
    name: "Heritage Flour",
    description: "Stone-milled daily from local, organic wheat fields. The foundation of our crust.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Madagascar Vanilla",
    description: "Hand-pollinated beans, cured for months to develop a complex, floral aroma.",
    image: "https://images.unsplash.com/photo-1615486171448-4df2901c27ef?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Cultured Butter",
    description: "Slow-churned from grass-fed cream, giving our croissants their signature flake.",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Wild Yeast",
    description: "Our 15-year-old sourdough starter, nurtured daily with water and flour.",
    image: "https://images.unsplash.com/photo-1586208958839-06c17cac430b?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Act1Ingredients() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="act1" ref={containerRef} className="py-24 md:py-40 bg-bakery-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl text-bakery-espresso font-serif mb-6">The Raw Elements</h2>
          <p className="text-lg md:text-xl text-bakery-caramel max-w-2xl mx-auto font-sans">
            Every great loaf begins with uncompromising ingredients. We source directly from farmers who share our obsession with quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ingredients.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl shadow-bakery-espresso/5 flex flex-col group cursor-pointer will-change-transform"
            >
              <div className="h-64 overflow-hidden relative">
                <motion.img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-8 flex-1 flex flex-col bg-bakery-cream">
                <h3 className="text-2xl font-serif text-bakery-espresso mb-3">{item.name}</h3>
                <p className="text-bakery-caramel font-sans leading-relaxed flex-1">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

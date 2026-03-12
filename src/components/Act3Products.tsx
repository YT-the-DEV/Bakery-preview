import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Country Sourdough",
    category: "Bread",
    notes: "Deeply caramelized crust, open crumb, mild lactic tang.",
    image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Butter Croissant",
    category: "Viennoiserie",
    notes: "27 layers of European butter. Shatteringly crisp exterior.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4022115c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Pain au Chocolat",
    category: "Viennoiserie",
    notes: "Two batons of 70% dark chocolate wrapped in flaky dough.",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Rye & Caraway",
    category: "Bread",
    notes: "Dense, moist crumb with toasted caraway seeds. Perfect for smoked salmon.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Sea Salt Chocolate Chip",
    category: "Pastry",
    notes: "Brown butter, dark chocolate chunks, finished with Maldon salt.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Seasonal Fruit Galette",
    category: "Pastry",
    notes: "Rustic tart filled with local, seasonal fruit and almond frangipane.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Act3Products() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  return (
    <section id="act3" className="py-24 md:py-40 bg-bakery-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl text-bakery-espresso font-serif mb-6">The Daily Bake</h2>
          <p className="text-lg md:text-xl text-bakery-caramel max-w-2xl mx-auto font-sans">
            Crafted by hand, baked fresh every morning. When they're gone, they're gone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index} 
              isSelected={selectedProduct === product.id}
              onClick={() => setSelectedProduct(selectedProduct === product.id ? null : product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index, isSelected, onClick }: { product: any, index: number, isSelected: boolean, onClick: () => void, key?: React.Key }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg aspect-[4/5] bg-bakery-espresso will-change-transform"
    >
      <motion.img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
        referrerPolicy="no-referrer"
      />
      
      {/* Default Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-bakery-espresso/90 via-bakery-espresso/20 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300">
        <span className="text-bakery-honey text-xs uppercase tracking-widest font-sans mb-2">{product.category}</span>
        <h3 className="text-2xl font-serif text-bakery-beige">{product.name}</h3>
      </div>

      {/* Hover/Selected State Overlay */}
      <motion.div 
        initial={false}
        animate={{ opacity: isSelected ? 1 : 0 }}
        className="absolute inset-0 bg-bakery-espresso/95 p-8 flex flex-col items-center justify-center text-center backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
      >
        <Search className="w-8 h-8 text-bakery-honey mb-6 opacity-50" />
        <h3 className="text-3xl font-serif text-bakery-beige mb-4">{product.name}</h3>
        <div className="w-12 h-px bg-bakery-caramel mb-6" />
        <p className="text-bakery-cream/90 font-sans leading-relaxed">
          {product.notes}
        </p>
        <span className="mt-8 text-xs text-bakery-honey uppercase tracking-widest">Tap to close</span>
      </motion.div>
    </motion.div>
  );
}

import { motion } from 'motion/react';
import { useState } from 'react';
import { MapPin, Leaf, Users, Calendar, ArrowRight, X } from 'lucide-react';

const promises = [
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "100% Organic",
    desc: "Sourced from regenerative farms within a 100-mile radius."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Community First",
    desc: "Unsold bread is donated daily to local shelters."
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    title: "Seasonal Menus",
    desc: "Our offerings change with the harvest, ensuring peak flavor."
  }
];

export default function Act5Promises() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  return (
    <section id="act5" className="py-24 md:py-40 bg-bakery-beige relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Promises */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl text-bakery-espresso font-serif mb-6">Our Commitment</h2>
            <p className="text-lg text-bakery-caramel mb-12 font-sans leading-relaxed">
              We believe that good bread should be good for the earth and good for the community. Here's how we bake with purpose.
            </p>

            <div className="space-y-8">
              {promises.map((promise, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="p-4 bg-bakery-cream rounded-full text-bakery-crust">
                    {promise.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif text-bakery-espresso mb-2">{promise.title}</h3>
                    <p className="text-bakery-caramel font-sans">{promise.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Location & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-bakery-cream p-8 md:p-12 rounded-3xl shadow-xl border border-bakery-honey/20"
          >
            <div className="aspect-video bg-bakery-espresso/10 rounded-xl mb-8 overflow-hidden relative flex items-center justify-center">
              {/* Placeholder for Map */}
              <MapPin className="w-12 h-12 text-bakery-caramel opacity-50" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-multiply" />
              <span className="absolute bottom-4 right-4 text-xs font-sans text-bakery-espresso bg-bakery-beige/80 px-2 py-1 rounded">123 Baker St, Flour City</span>
            </div>

            <h3 className="text-3xl font-serif text-bakery-espresso mb-4">Visit Us Today</h3>
            <p className="text-bakery-caramel font-sans mb-8">
              Open Tuesday - Sunday<br/>
              7:00 AM - 3:00 PM (or until sold out)
            </p>

            <button 
              onClick={() => setIsOrderModalOpen(true)}
              className="w-full bg-bakery-espresso text-bakery-beige py-4 rounded-xl font-serif text-xl hover:bg-bakery-crust transition-colors flex items-center justify-center gap-3 group"
            >
              Build Your Order
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Order Modal */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-md h-full bg-bakery-beige shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-bakery-cream flex justify-between items-center bg-bakery-espresso text-bakery-beige">
              <h2 className="text-2xl font-serif">Build Your Order</h2>
              <button onClick={() => setIsOrderModalOpen(false)} className="p-2 hover:bg-bakery-crust rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 flex-1 overflow-y-auto">
              <p className="text-bakery-caramel font-sans mb-8">Select your items for pickup tomorrow morning.</p>
              
              {/* Dummy Order Items */}
              {['Country Sourdough', 'Butter Croissant (x4)', 'Pain au Chocolat (x2)', 'Rye & Caraway'].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b border-bakery-cream">
                  <span className="font-serif text-bakery-espresso text-lg">{item}</span>
                  <button className="w-8 h-8 rounded-full border border-bakery-honey text-bakery-honey flex items-center justify-center hover:bg-bakery-honey hover:text-bakery-beige transition-colors">+</button>
                </div>
              ))}
            </div>
            <div className="p-6 bg-bakery-cream border-t border-bakery-honey/20">
              <button className="w-full bg-bakery-honey text-bakery-espresso py-4 rounded-xl font-serif text-xl hover:bg-bakery-caramel hover:text-bakery-beige transition-colors">
                Checkout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-bakery-espresso/95 backdrop-blur-md py-4 shadow-lg' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-bakery-honey rounded-full flex items-center justify-center text-bakery-espresso font-serif font-bold text-xl group-hover:bg-bakery-beige transition-colors">
              B
            </div>
            <span className={`font-serif text-2xl tracking-wide ${isScrolled ? 'text-bakery-beige' : 'text-bakery-beige drop-shadow-md'}`}>
              Artisanal
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#act1" isScrolled={isScrolled}>Ingredients</NavLink>
            <NavLink href="#act2" isScrolled={isScrolled}>Process</NavLink>
            <NavLink href="#act3" isScrolled={isScrolled}>Menu</NavLink>
            <NavLink href="#act5" isScrolled={isScrolled}>Promises</NavLink>
            
            <button className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-sans text-sm tracking-widest uppercase transition-all duration-300 ${
              isScrolled 
                ? 'bg-bakery-honey text-bakery-espresso hover:bg-bakery-beige' 
                : 'bg-bakery-beige/20 text-bakery-beige backdrop-blur-sm hover:bg-bakery-honey hover:text-bakery-espresso border border-bakery-beige/30'
            }`}>
              <ShoppingBag className="w-4 h-4" />
              Order Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-bakery-beige p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-1 bg-bakery-honey origin-left"
          style={{ scaleX }}
        />
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-bakery-espresso pt-24 px-6 flex flex-col gap-8"
        >
          <MobileNavLink href="#act1" onClick={() => setIsMobileMenuOpen(false)}>Ingredients</MobileNavLink>
          <MobileNavLink href="#act2" onClick={() => setIsMobileMenuOpen(false)}>Process</MobileNavLink>
          <MobileNavLink href="#act3" onClick={() => setIsMobileMenuOpen(false)}>Daily Menu</MobileNavLink>
          <MobileNavLink href="#act5" onClick={() => setIsMobileMenuOpen(false)}>Our Promises</MobileNavLink>
          
          <button className="mt-8 bg-bakery-honey text-bakery-espresso py-4 rounded-xl font-serif text-xl flex items-center justify-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            Start Order
          </button>
        </motion.div>
      )}
    </>
  );
}

function NavLink({ href, children, isScrolled }: { href: string, children: React.ReactNode, isScrolled: boolean }) {
  return (
    <a 
      href={href}
      className={`font-sans text-sm tracking-widest uppercase transition-colors relative group ${
        isScrolled ? 'text-bakery-cream hover:text-bakery-honey' : 'text-bakery-beige/90 hover:text-bakery-beige drop-shadow-sm'
      }`}
    >
      {children}
      <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-bakery-honey transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

function MobileNavLink({ href, children, onClick }: { href: string, children: React.ReactNode, onClick: () => void }) {
  return (
    <a 
      href={href}
      onClick={onClick}
      className="text-4xl font-serif text-bakery-beige hover:text-bakery-honey transition-colors border-b border-bakery-crust/30 pb-4"
    >
      {children}
    </a>
  );
}

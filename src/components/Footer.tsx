import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bakery-espresso text-bakery-beige py-16 border-t border-bakery-crust/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-serif text-bakery-honey">Artisanal Bakery</h2>
            <p className="text-bakery-cream/70 font-sans leading-relaxed max-w-sm">
              Slow-baked joy, every morning. Crafting community through flour, water, salt, and time.
            </p>
            <div className="flex gap-4 mt-4">
              <SocialIcon icon={<Instagram className="w-5 h-5" />} href="#" />
              <SocialIcon icon={<Facebook className="w-5 h-5" />} href="#" />
              <SocialIcon icon={<Twitter className="w-5 h-5" />} href="#" />
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-serif text-bakery-cream mb-4">Explore</h3>
            <FooterLink href="#act1">Our Ingredients</FooterLink>
            <FooterLink href="#act2">The Process</FooterLink>
            <FooterLink href="#act3">Daily Menu</FooterLink>
            <FooterLink href="#act5">Our Promises</FooterLink>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-serif text-bakery-cream">Join the Crumb Club</h3>
            <p className="text-bakery-cream/70 font-sans text-sm">
              Subscribe for weekly baking tips, secret menu items, and early access to holiday pre-orders.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-bakery-beige/10 border border-bakery-crust/50 rounded-lg px-4 py-2 text-bakery-beige placeholder:text-bakery-cream/50 focus:outline-none focus:border-bakery-honey flex-1 font-sans"
              />
              <button 
                type="submit" 
                className="bg-bakery-honey text-bakery-espresso px-4 py-2 rounded-lg hover:bg-bakery-caramel hover:text-bakery-beige transition-colors flex items-center justify-center"
              >
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-bakery-crust/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-bakery-cream/50 font-sans">
          <p>&copy; {new Date().getFullYear()} Artisanal Bakery. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-bakery-honey transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-bakery-honey transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <motion.a 
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.9 }}
      href={href}
      className="w-10 h-10 rounded-full bg-bakery-crust/20 flex items-center justify-center text-bakery-honey hover:bg-bakery-honey hover:text-bakery-espresso transition-colors duration-300"
    >
      {icon}
    </motion.a>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <a 
      href={href}
      className="text-bakery-cream/70 hover:text-bakery-honey transition-colors font-sans w-fit relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-bakery-honey transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Act1Ingredients from './components/Act1Ingredients';
import Act2Process from './components/Act2Process';
import Act3Products from './components/Act3Products';
import Act4Moment from './components/Act4Moment';
import Act5Promises from './components/Act5Promises';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';

export default function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-bakery-beige selection:bg-bakery-honey selection:text-bakery-espresso">
        <Navbar />
        <main>
          <Hero />
          <Act1Ingredients />
          <Act2Process />
          <Act3Products />
          <Act4Moment />
          <Act5Promises />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

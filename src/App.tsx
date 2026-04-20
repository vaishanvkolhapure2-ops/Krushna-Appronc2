/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Column: Brand & Info (Hero) */}
        <div className="lg:w-[400px] lg:shrink-0 lg:border-r lg:border-slate-200 bg-white">
          <Hero />
        </div>
        
        {/* Right Column: Products Display */}
        <div className="flex-1 bg-slate-surface lg:overflow-y-auto">
          <Products />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
}


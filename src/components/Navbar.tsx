/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 h-[64px] bg-navy flex items-center justify-between px-6 sm:px-10 shrink-0">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2"
      >
        <div className="w-8 h-8 bg-blue-400 rounded-md flex items-center justify-center font-bold text-navy">K</div>
        <span className="text-white font-bold text-xl tracking-tight italic uppercase">
          KRUSHNA <span className="text-blue-300 font-normal">Appron</span>
        </span>
      </motion.div>
      
      <div className="hidden md:flex gap-8 text-sm font-medium text-blue-100">
        {['Products', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-white transition-colors"
          >
            {item}
          </a>
        ))}
      </div>

      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="#products"
        className="bg-accent hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-navy/20 transition-all"
      >
        Shop Now
      </motion.a>
    </nav>
  );
}

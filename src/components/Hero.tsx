/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Factory } from "lucide-react";

export default function Hero() {
  return (
    <section className="h-full flex flex-col justify-between p-8 lg:p-10 bg-white">
      <div className="space-y-6">
        <motion.span 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block bg-blue-50 text-accent text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-blue-100"
        >
          Official Manufacturer
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold text-slate-900 leading-[1.1] text-balance"
        >
          Wear <span className="text-accent">Quality,</span><br/>Wear Confidence.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 text-sm leading-relaxed"
        >
          Premium medical aprons and protective suncoats crafted in Solapur. Trusted by healthcare professionals across India for durability and comfort.
        </motion.p>
        
        <div className="space-y-4 pt-4">
          <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="text-2xl">📍</div>
            <div>
              <p className="text-xs font-bold text-slate-900 uppercase tracking-tighter">Factory Location</p>
              <p className="text-xs text-slate-500 font-medium">C-10-2-10, Akkalkot Road MIDC, Solapur – 413006</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="text-2xl">📦</div>
            <div>
              <p className="text-xs font-bold text-slate-900 uppercase tracking-tighter">Wide Size Range</p>
              <p className="text-xs text-slate-500 font-medium">XXS to 5XL sizes available for all professionals.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 block lg:hidden">
         <a 
          href="#products" 
          className="w-full btn-gradient text-white py-4 rounded-xl font-bold text-center block shadow-lg shadow-navy/20"
        >
          View Collection
        </a>
      </div>

      <div className="hidden lg:block pt-10 border-t border-slate-100 mt-auto">
        <p className="text-[10px] text-slate-400 uppercase tracking-tighter font-semibold">
          © 2025 Krushna Apparels • Solapur, Maharashtra
        </p>
      </div>
    </section>
  );
}

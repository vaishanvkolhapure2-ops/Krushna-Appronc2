/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="p-8 lg:p-10 bg-white border-t border-slate-100">
      <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Our Manufacturing Heritage</h3>
          <p className="text-slate-500 leading-relaxed mb-4 text-sm font-medium">
            We are a dedicated apparel manufacturer based in the MIDC industrial zone of Akkalkot Road, Solapur. Our mission is to deliver high-quality, durable, and comfortable garments for medical professionals and everyday protection needs.
          </p>
          <p className="text-slate-500 leading-relaxed text-sm font-medium">
            Every product is carefully crafted in our state-of-the-art facility to meet the rigorous demands of healthcare sectors and environmental protection.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video md:aspect-square bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-7xl shadow-inner overflow-hidden"
        >
          🧵
        </motion.div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Package, Truck, Phone, MessageSquare } from "lucide-react";

export default function Contact() {
  const infoCards = [
    {
      icon: <Phone className="w-5 h-5 text-accent" />,
      title: "Direct Inquiry",
      desc: "Connect for bulk orders."
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-accent" />,
      title: "Retail Support",
      desc: "Queries regarding Meesho orders."
    }
  ];

  return (
    <section id="contact" className="p-8 lg:p-10 bg-slate-50">
      <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
        <div className="max-w-md">
          <h4 className="text-lg font-black text-slate-900 tracking-tight mb-2 uppercase">Connect with Factory</h4>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Our experts are available for wholesale consultations.</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {infoCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 p-5 rounded-2xl flex items-start gap-4 min-w-[240px] shadow-sm"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                {card.icon}
              </div>
              <div>
                <h5 className="text-slate-900 font-extrabold text-sm tracking-tight">{card.title}</h5>
                <p className="text-slate-500 text-xs font-medium">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

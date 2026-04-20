/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, CheckCircle2 } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  tag: string;
  icon: string;
  image?: string;
  tagColor: string;
  meeshoUrl: string;
  description: string;
}

const PRODUCTS: Product[] = [
  {
    id: "apron",
    name: "Medical Apron Unisex for Doctors & Hospital Use | Half Sleeve Lab Coat with 3 Pockets",
    category: "Medical Wear",
    price: 251,
    tag: "Best Seller",
    icon: "🥼",
    image: "https://images.meesho.com/images/products/601389558/e6tox_512.avif?width=512",
    tagColor: "bg-brand-blue",
    meeshoUrl: "https://www.meesho.com/s/p/9y1v5i?utm_source=ws",
    description: "High-quality, durable lab coat designed for longevity and professional appearance."
  },
  {
    id: "suncoat",
    name: "Women's Cotton Floral Printed Sun Protection Coat | Protects from Sunrays, Dust, Tanning",
    category: "Sun Protection",
    price: 238,
    tag: "Trending",
    icon: "🧥",
    image: "https://images.meesho.com/images/products/596594311/2qbsx_512.avif?width=512",
    tagColor: "bg-brand-gold",
    meeshoUrl: "https://www.meesho.com/s/p/b9qzag?utm_source=ws",
    description: "Lightweight cotton coat perfect for driving and outdoor activities in summer."
  }
];

const SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL", "4XL", "5XL"];

export default function Products() {
  const [selections, setSelections] = useState<Record<string, string | null>>({
    apron: null,
    suncoat: null,
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleOrder = (id: string, url: string) => {
    if (!selections[id]) {
      setErrors(prev => ({ ...prev, [id]: true }));
      setTimeout(() => setErrors(prev => ({ ...prev, [id]: false })), 2000);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const selectSize = (id: string, size: string) => {
    setSelections(prev => ({ ...prev, [id]: size }));
    setErrors(prev => ({ ...prev, [id]: false }));
  };

  return (
    <section id="products" className="p-8 lg:p-10 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Featured Collection</h2>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-accent"></div>
          <div className="w-2 h-2 rounded-full bg-slate-300"></div>
          <div className="w-2 h-2 rounded-full bg-slate-300"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col min-h-[580px] transition-transform hover:translate-y-[-4px]"
          >
            <div className={`relative h-[300px] rounded-xl flex items-center justify-center mb-5 overflow-hidden p-4 ${product.id === 'apron' ? 'bg-slate-100' : 'bg-[#fff8ef]'}`}>
              {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-7xl drop-shadow-sm select-none">{product.icon}</span>
              )}
              <span className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm ${product.id === 'apron' ? 'bg-accent' : 'bg-orange-500'}`}>
                {product.tag.toUpperCase()}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${product.id === 'apron' ? 'text-accent' : 'text-orange-500'}`}>
                    {product.category}
                  </p>
                  <h3 className="text-sm font-bold text-slate-800 leading-tight">
                    {product.name.split('|')[0]}
                  </h3>
                </div>
                <div className="text-lg font-black text-slate-900 tabular-nums">
                  ₹{product.price}
                </div>
              </div>

              <div className="pt-2">
                <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wide flex justify-between">
                  Available Sizes
                  {selections[product.id] && <span className="text-accent underline">Selected: {selections[product.id]}</span>}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SIZES.map((size) => (
                    <div
                      key={size}
                      onClick={() => selectSize(product.id, size)}
                      className={`size-chip ${selections[product.id] === size ? 'size-chip-active' : ''} ${errors[product.id] ? 'border-red-500' : ''}`}
                    >
                      {size}
                    </div>
                  ))}
                </div>
                {errors[product.id] && (
                  <p className="text-red-500 text-[9px] font-bold mt-1.5 uppercase">⚠️ Select a size first</p>
                )}
              </div>

              <button
                onClick={() => handleOrder(product.id, product.meeshoUrl)}
                className={`w-full py-4 rounded-xl font-black text-[10px] tracking-[0.1em] mt-4 shadow-lg transition-all active:scale-95 uppercase ${product.id === 'apron' ? 'btn-gradient text-white shadow-navy/20' : 'bg-slate-900 text-white shadow-slate-900/10'}`}
              >
                Order Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-3 bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <p className="text-xs text-blue-800 font-medium">
          Currently processing bulk orders for hospital chains. <span className="underline font-bold cursor-pointer">Inquire Now</span>
        </p>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 px-8 lg:px-10">
      <div className="max-w-4xl opacity-50">
        <p className="text-[10px] text-slate-800 uppercase tracking-widest font-black mb-2">Krushna Apparels Original Manufacturer</p>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
          © {new Date().getFullYear()} Krushna Apparels • C-10-2-10, Akkalkot Road MIDC • Solapur 413006
        </p>
      </div>
    </footer>
  );
}

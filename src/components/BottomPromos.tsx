import React from 'react';

export default function BottomPromos() {
  // Partners lists (keeping only VCOMP partner as requested)
  const partners = [
    { name: 'VCOMP', desc: 'МАГАЗИН КОМП\'ЮТЕРІВ' }
  ];

  return (
    <section className="py-12 bg-[#09090b]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 1: PARTNERS */}
        <div>
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center mb-6">
            НАШ ПАРТНЕР
          </span>

          <div className="flex justify-center">
            {partners.map((p) => (
              <div 
                key={p.name}
                className="w-full max-w-xs p-5 bg-[#121214] border border-slate-850 hover:border-purple-500/15 rounded-sm flex flex-col items-center justify-center transition-all duration-300 group cursor-default shadow-lg"
              >
                <span className="text-sm sm:text-base font-sans font-black text-slate-400 group-hover:text-purple-400 group-hover:scale-105 transition-all duration-300 uppercase tracking-widest">
                  {p.name}
                </span>
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest mt-1 group-hover:text-slate-500 transition-colors">
                  {p.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsAndClansRowProps {
  news: NewsItem[];
  setActiveTab: (tab: string) => void;
}

export default function NewsAndClansRow({
  news,
  setActiveTab
}: NewsAndClansRowProps) {
  
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'оновлення':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'івент':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'гайд':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default:
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <section className="py-12 bg-[#0c0c0e] border-t border-slate-900 border-b border-slate-900">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* LATEST STEAM NEWS GRID (Full width) */}
        <div className="w-full flex flex-col justify-between p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl">
          <div>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-[#171a21] border border-slate-700 flex items-center justify-center text-xl shrink-0 text-sky-400 font-black shadow-md shadow-sky-500/5 antialiased">
                  ♨️
                </div>
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-widest font-sans flex items-center gap-1.5">
                    STEAM ГАРЯЧІ НОВИНИ
                  </h3>
                  <p className="text-[10px] text-sky-400 uppercase tracking-widest font-mono font-bold mt-0.5">Офіційний фірмовий стрім новин з store.steampowered.com/news</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('news')}
                className="text-[9px] font-black uppercase tracking-wider text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>УСІ STEAM НОВИНИ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* News cards list (4 items) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {news.slice(0, 4).map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedNews(item)}
                  className="group bg-[#09090b] border border-slate-850 hover:border-sky-500/20 rounded-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300"
                >
                  
                  {/* Image space with overlay */}
                  <div className="relative h-28 w-full overflow-hidden shrink-0 bg-[#121214]">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] to-transparent" />
                    
                    {/* Tag label */}
                    <span className={`absolute top-2.5 left-2.5 text-[8px] font-black uppercase tracking-wider px-2 py-0.5 border rounded-sm ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </div>

                  {/* text contents info */}
                  <div className="p-3 flex-grow flex flex-col justify-between text-left space-y-2">
                    <div>
                      <h4 className="text-[11px] font-black text-white uppercase tracking-wide leading-normal group-hover:text-sky-400 transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-[9px] text-slate-500 line-clamp-2 leading-relaxed mt-1">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-1 border-t border-slate-850/60 text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest justify-between">
                      <span className="flex items-center gap-1.5 text-sky-500/80">
                        <Clock className="w-2.5 h-2.5" />
                        {item.date}
                      </span>
                      <span className="text-sky-400 group-hover:underline">ЧИТАТИ</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-3.5 border-t border-slate-850 text-center flex items-center justify-between text-[8px] text-slate-500 font-mono font-bold tracking-widest">
            <span>ОФІЦІЙНІ ΠΑΤЧІ ТА АНОНСИ VALVЕ</span>
            <span>STEAM STORE INTEGRATION</span>
          </div>
        </div>

      </div>

      {/* FULL NEWS READ MODAL Overlay */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-xl p-6 bg-[#0c0c0e] border border-sky-500/25 rounded-sm relative max-h-[85vh] overflow-y-auto no-scrollbar">
            
            <div className="relative h-48 w-full rounded-sm overflow-hidden bg-[#121214] mb-4">
              <img 
                src={selectedNews.image} 
                alt={selectedNews.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] to-transparent" />
              <span className={`absolute top-4 left-4 text-[9px] font-black uppercase tracking-wider px-3 py-1 border rounded-sm ${getCategoryColor(selectedNews.category)}`}>
                {selectedNews.category}
              </span>
            </div>

            <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <Clock className="w-3 h-3" />
              Опубліковано: {selectedNews.date}
            </span>

            <h3 className="text-md sm:text-lg font-black text-white uppercase tracking-wide leading-tight mb-3">
              {selectedNews.title}
            </h3>

            <p className="text-xs text-slate-350 leading-relaxed text-left border-l-2 border-sky-500 pl-3.5 py-1 mb-4 italic bg-sky-500/5">
              {selectedNews.summary}
            </p>

            <div className="text-xs text-slate-400 space-y-3 text-left leading-relaxed">
              <p>{selectedNews.content}</p>
              <p>
                Ви можете слідкувати за офіційним блогом розробників безпосередньо у клієнті Steam або на веб-сайті платформи, щоб оперативно дізнаватися про знижки та зміни у мета-іграх.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
              {selectedNews.steamUrl && (
                <a 
                  href={selectedNews.steamUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:flex-1 py-2.5 bg-gradient-to-r from-sky-650 to-blue-700 hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest rounded-sm text-center transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  🌐 Читати у Steam
                </a>
              )}
              <a 
                href="https://discord.gg/gamebroua"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:flex-1 py-2.5 bg-[#121214] border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs uppercase tracking-widest rounded-sm text-center transition-all cursor-pointer"
              >
                Обговорити в Discord
              </a>
              <button
                onClick={() => setSelectedNews(null)}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#121214] border border-slate-800 hover:text-white text-slate-400 font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer"
              >
                Закрити
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

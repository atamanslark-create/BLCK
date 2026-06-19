import React, { useState } from 'react';
import { Search, Clock, ChevronRight, Newspaper, ArrowLeft } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsPageProps {
  newsList: NewsItem[];
}

export default function NewsPage({ newsList }: NewsPageProps) {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [currentFilter, setCurrentFilter] = useState<'all' | 'оновлення' | 'івент' | 'новини' | 'гайд'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering news based on search query and category filters
  const filteredNews = newsList.filter(item => {
    const matchesCategory = currentFilter === 'all' || item.category === currentFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'оновлення':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'івент':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'гайд':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default:
        return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
    }
  };

  return (
    <div className="py-12 bg-[#09090b] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {selectedNews ? (
          /* DETAILED ARTICLE VIEW */
          <div className="max-w-3xl mx-auto p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-2xl space-y-6 text-left">
            <button 
              onClick={() => setSelectedNews(null)}
              className="flex items-center gap-2 text-xs font-black text-sky-400 hover:text-sky-300 uppercase tracking-widest cursor-pointer bg-transparent border-none outline-none"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Назад до новин</span>
            </button>

            <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden bg-black animate-fade-in">
              <img 
                src={selectedNews.image} 
                alt={selectedNews.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent" />
              <span className={`absolute top-4 left-4 text-[9px] font-black uppercase tracking-widest px-3 py-1 border rounded-sm ${getCategoryColor(selectedNews.category)}`}>
                {selectedNews.category}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[9px] font-mono font-bold text-sky-400 uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              <span>Опубліковано: {selectedNews.date}</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide leading-tight">
              {selectedNews.title}
            </h1>

            <div className="p-4 bg-sky-500/5 border-l-2 border-sky-400 rounded-r-md text-slate-300 text-xs sm:text-sm leading-relaxed italic">
              {selectedNews.summary}
            </div>

            <div className="text-xs sm:text-sm text-slate-400 space-y-4 leading-relaxed font-sans">
              <p>{selectedNews.content}</p>
              <p>
                Будьте завжди в курсі останніх оновлень вашої ігрової бібліотеки. Налаштуйте сповіщення у вашому клієнті Steam або приєднуйтесь до обговорень свіжих патчів з нашою кіберспортивною родиною GameBro UA!
              </p>
            </div>

            <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row gap-3">
              {selectedNews.steamUrl && (
                <a 
                  href={selectedNews.steamUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 bg-[#171a21] border border-sky-500/30 hover:border-sky-500/60 hover:bg-[#1a1e27] text-white font-bold text-xs uppercase tracking-widest rounded-sm text-center shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all"
                >
                  🌐 Читати оригінал у Steam
                </a>
              )}
              <a 
                href="https://discord.gg/gamebroua"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 bg-slate-900 border border-slate-800 hover:text-white text-slate-400 font-bold text-xs uppercase tracking-widest rounded-sm text-center transition-colors cursor-pointer"
              >
                Обговорити у нашому Discord
              </a>
              <button
                onClick={() => setSelectedNews(null)}
                className="flex-grow sm:flex-none px-8 py-3 bg-[#121214] border border-slate-800 hover:text-white text-slate-400 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
              >
                Закрити
              </button>
            </div>
          </div>
        ) : (
          /* OVERVIEW DIRECTORY */
          <div className="space-y-8 animate-fade-in">
            
            {/* Title */}
            <div className="text-left flex items-center gap-3">
              <div className="w-12 h-12 rounded-sm bg-[#171a21] border border-slate-700 flex items-center justify-center text-2xl shrink-0 text-sky-400 font-black shadow-md shadow-sky-500/5 antialiased select-none">
                ♨️
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider">STEAM НОВИНИ / STEAM FEED</h2>
                </div>
                <p className="text-xs text-sky-400 uppercase tracking-widest font-mono font-bold mt-0.5">Офіційні прес-релізи, патчі та розпродажі безпосередньо з серверів Valve</p>
              </div>
            </div>

            {/* Filter controls + Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-slate-900">
              
              {/* Category tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto select-none no-scrollbar py-1">
                {(['all', 'оновлення', 'івент', 'новини', 'гайд'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCurrentFilter(cat)}
                    className={`px-4 py-1.5 rounded-sm text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
                      currentFilter === cat 
                        ? 'border-sky-500 bg-sky-500/10 text-white shadow-md' 
                        : 'border-slate-850 bg-[#121214] text-slate-400 hover:border-slate-705'
                    }`}
                  >
                    {cat === 'all' ? 'Усі статті' : cat}
                  </button>
                ))}
              </div>

              {/* Search input field */}
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Пошук Steam новин..."
                  className="w-full pl-10 pr-4 py-2 bg-[#121214] border border-slate-800 focus:border-sky-500 rounded-sm text-xs text-white outline-none placeholder:text-slate-605"
                />
              </div>

            </div>

            {/* Grid structure */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map(item => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedNews(item)}
                  className="group bg-[#121214] border border-slate-800 hover:border-sky-500/20 rounded-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300"
                >
                  <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-black">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121214] to-transparent" />
                    <span className={`absolute top-3.5 left-3.5 text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 border rounded-sm ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </div>

                  <div className="p-4 flex-grow flex flex-col justify-between text-left space-y-3">
                    <div>
                      <h3 className="text-xs sm:text-xs font-black text-white uppercase tracking-wider leading-relaxed group-hover:text-sky-400 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-slate-500 line-clamp-2 leading-relaxed mt-1">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-800/60 pt-3 text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                      <span className="flex items-center gap-1 text-sky-500/70">
                        <Clock className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      <span className="text-sky-400 flex items-center gap-0.5 group-hover:underline">
                        ЧИТАТИ
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {filteredNews.length === 0 && (
                <div className="col-span-full text-center py-24 bg-[#121214] border border-slate-800 text-slate-500 text-xs sm:text-sm">
                  Публікацій за даним фільтром не знайдено. Спробуйте змінити запит.
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

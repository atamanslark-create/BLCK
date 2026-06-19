import React from 'react';
import { motion } from 'motion/react';
import { Trophy, MessageSquare, ArrowRight, Flame, Sparkles, Send } from 'lucide-react';
import { Tournament } from '../types';

interface HeroProps {
  onExploreTournaments: () => void;
  activeOnlineUsers?: number;
  tournaments: Tournament[];
  onOpenDetails: (t: Tournament) => void;
}

export default function Hero({ 
  onExploreTournaments, 
  activeOnlineUsers = 320,
  tournaments = [],
  onOpenDetails
}: HeroProps) {

  // Filter active/upcoming tournaments
  const activeTournaments = (tournaments || [])
    .filter(t => t.status === 'open' || t.status === 'upcoming')
    .slice(0, 3);

  const getGameLogo = (game: string) => {
    switch (game) {
      case 'CS2':
        return '💣';
      case 'Dota2':
        return '⚔️';
      case 'FIFA':
        return '⚽';
      default:
        return '🎮';
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:py-20 bg-[#09090b] border-b border-slate-800/80">
      
      {/* Dynamic purple and cyber background spotlights and grid patterns */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-4 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:items-stretch">
          
          {/* LEFT COLUMN: HERO HEADLINE & ACTIONS (Take 5 spans) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left space-y-6">
            
            {/* Upper label category row */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-purple-400 font-bold bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-sm">
                ІГРОВА СПІЛЬНОТА
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
            </div>

            {/* Main title GameBro UA */}
            <h1 className="text-4xl sm:text-6xl font-sans font-black tracking-tighter text-white uppercase leading-[1.05]">
              GAMEBRO <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 hover:brightness-125 transition-all">UA</span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-lg sm:text-xl font-bold font-sans text-slate-100 tracking-tight leading-snug">
              Об'єднуємо геймерів. Створюємо легенди.
            </h2>

            {/* Description list */}
            <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed max-w-xl">
              GameBro UA — це провідне українське кіберспортивне ком'юніті для тих, хто живе віртуальними симуляторами та шутерами. Спілкуйся, грай у командні ліги, розвивайся та знаходь надійних тіммейтів разом з нами!
            </p>

            {/* Call to action trigger rows */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-4">
              <a
                href="https://discord.gg/gamebroua"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 active:scale-98 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-[0_0_15px_rgba(147,51,234,0.25)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 shadow-sm" />
                <span>Приєднатись до Discord</span>
              </a>
              <a
                href="https://t.me/gamebroua"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 bg-[#121214] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Telegram Канал</span>
                <Send className="w-3.5 h-3.5 text-sky-400" />
              </a>
            </div>

          </div>

          {/* MIDDLE COLUMN: TOURNEY ACCELERATOR LIST (Take 4 spans) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="relative h-full p-5 bg-[#121214] border border-slate-800/80 rounded-sm shadow-xl flex flex-col justify-between hover:border-purple-500/20 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">
                      РЕЄСТРАЦІЯ НА ЗМАГАННЯ
                    </span>
                    <h4 className="text-xs font-black text-white uppercase tracking-wider font-sans mt-0.5">
                      АКТИВНІ ТУРНІРИ
                    </h4>
                  </div>
                  <button
                    onClick={onExploreTournaments}
                    className="text-[9px] font-mono text-purple-400 hover:text-purple-300 font-bold uppercase tracking-wider cursor-pointer"
                  >
                    УСІ ТУРНІРИ
                  </button>
                </div>

                <div className="space-y-3">
                  {activeTournaments.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 bg-[#09090b] border border-slate-850 hover:border-purple-500/10 rounded-sm flex items-center justify-between gap-3 group transition-all duration-300"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-sm bg-[#121214] border border-slate-800 flex items-center justify-center text-base shrink-0 group-hover:border-purple-500/20 transition-all">
                          {getGameLogo(t.game)}
                        </div>
                        <div className="min-w-0">
                          <h5 className="text-[10px] font-black text-white uppercase tracking-wider truncate max-w-[120px] group-hover:text-purple-300 transition-colors">
                            {t.title}
                          </h5>
                          <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1 mt-0.5">
                            {t.time} • <span className="text-purple-400 font-bold">{t.prizePool}</span>
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => onOpenDetails(t)}
                        className="px-2.5 py-1.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 active:scale-95 text-white font-bold text-[8px] uppercase tracking-wider rounded-sm transition-all shadow-md cursor-pointer shrink-0"
                      >
                        Реєстрація
                      </button>
                    </div>
                  ))}
                  {activeTournaments.length === 0 && (
                    <div className="text-center py-6 text-slate-500 text-[10px] uppercase font-mono tracking-wider">
                      Наразі немає активних турнірів
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-850 text-center flex items-center justify-between text-[8px] text-slate-500 font-mono font-bold tracking-widest uppercase">
                <span>БЕЗКОШТОВНИЙ ДОСТУП</span>
                <span className="text-purple-400">АКТИВНИЙ СЕЗОН</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STATISTICS ACTION BLOCK WIDGET (Take 3 spans) */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div className="relative h-full p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col justify-around gap-4 hover:border-purple-500/20 transition-all duration-300">
              
              <div className="absolute top-2 right-3 text-purple-500 opacity-20 pointer-events-none">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>

              <div>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-4">
                  АКТИВНІСТЬ СПІЛЬНОТИ
                </span>
              </div>

              {/* Stat 1: TELEGRAM SUBSCRIBERS */}
              <div className="border-b border-slate-800/80 pb-3.5 flex items-center gap-3">
                <div className="font-sans">
                  <h3 className="text-2.5xl font-black text-[#229ED9] tracking-tighter uppercase font-sans">
                    43
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Підписників у Telegram</p>
                </div>
              </div>

              {/* Stat 2: DISCORD ONLINE */}
              <div className="border-b border-slate-800/80 pb-3.5 flex items-center gap-3">
                <div className="font-sans">
                  <h3 className="text-2.5xl font-black text-[#5865F2] tracking-tighter uppercase font-sans flex items-center gap-1.5">
                    27
                    <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse border border-black" />
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Онлайн у Discord</p>
                </div>
              </div>

              {/* Stat 3: PLAYED TOURNAMENTS */}
              <div className="pb-1 flex items-center gap-3">
                <div className="font-sans">
                  <h3 className="text-2.5xl font-black text-purple-400 tracking-tighter uppercase font-sans">
                    1
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Зіграних турнірів</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

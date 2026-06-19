import React, { useState } from 'react';
import { HelpCircle, Star, Sparkles, Trophy, Award, Scroll, Scale, ShieldCheck, Mail, Users } from 'lucide-react';
import { INITIAL_LEADERBOARD } from '../data';
import { PlayerRanking } from '../types';

interface AboutPageProps {
  userXp: number;
}

export default function AboutPage({ userXp }: AboutPageProps) {
  // Generate rankings database in real time
  const getRankings = (): PlayerRanking[] => {
    return INITIAL_LEADERBOARD.map(player => {
      if (player.isCurrentUser) {
        return {
          ...player,
          xp: userXp,
          rank: userXp >= 2850 ? 1 : userXp >= 2420 ? 2 : userXp >= 2100 ? 3 : userXp >= 1890 ? 4 : userXp >= 1750 ? 5 : 12
        };
      }
      return player;
    }).sort((a, b) => b.xp - a.xp);
  };

  const fullRankings = getRankings();

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Як взяти участь у турнірах GameBro UA?",
      a: "Все дуже просто: перейдіть у вкладку 'Турніри' на нашому порталі, виберіть потрібне змагання та натисніть кнопку 'Реєстрація'. Вкажіть назву вашої команди та ім’я капітана. Обов’язково приєднайтесь до нашого Discord-серверу для координації матчів."
    },
    {
      q: "Чи платна участь у ваших змаганнях?",
      a: "Більшість наших щотижневих кубків є абсолютно безкоштовними для гри. Платний внесок може бути лише в лімітованих ком'юніті лігах, де 100% зібраних коштів додаються до фінального призового фонду."
    },
    {
      q: "Як нараховується досвід XP у таблиці гравців?",
      a: "Наш портал автоматично підраховує досвід. Ви отримуєте по 20 XP за кожну зіграну гру в лігах, по 150-500 XP за переможні сходинки у турнірах тижня, а також можете крутити 'Колесо удачі' щодня та вигравати миттєві бонуси +200 або +500 XP!"
    },
    {
      q: "Який регламент щодо використання чітів чи стороннього софту?",
      a: "У GameBro UA діє нульова толерантність до будь-якого виду нечесної гри (чіти, скрипти, багоюзи, софт, смурфінг). Кожен підозрілий матч аналізується суддівською колегією. Порушення правил веде до довічного бану вашого Steam-акаунту та акаунту Discord в межах нашої спільноти."
    }
  ];

  return (
    <div className="py-12 bg-[#09090b] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
        
        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#121214] border border-slate-800 p-6 sm:p-8 rounded-sm shadow-xl">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[9px] font-mono font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-sm inline-block uppercase tracking-widest">
              ІСТОРІЯ ПОРТАЛУ
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide leading-tight">
              GAMEBRO UA — Збірна українського геймінгу
            </h2>
            <p className="text-xs sm:text-xs text-slate-400 leading-relaxed">
              Ми заснували <b>GameBro UA</b> з метою створити чесний, медійний та максимально відкритий кіберспортивний простір для україномовних геймерів. Наш проект об’єднує як досвідчених кіберспортсменів, що прагнуть професійного зростання, так і звичайних користувачів, які хочуть знайти напарників для приємних вечірніх каток.
            </p>
            <p className="text-xs sm:text-xs text-slate-400 leading-relaxed">
              Кожного тижня ми збираємо сотні учасників на безкоштовні кубки з Counter-Strike 2, Dota 2, FIFA та інших ігор, забезпечуючи високу продуктивність наших серверів та об’єктивне професійне коментування матчів.
            </p>
          </div>

          {/* Logo brand card on right */}
          <div className="lg:col-span-5 w-full bg-[#09090b] p-6 rounded-sm border border-slate-850 text-center relative overflow-hidden flex flex-col items-center justify-center space-y-4">
            <div className="absolute top-[-20%] left-[-20%] w-48 h-48 bg-purple-500/5 rounded-full blur-[60px] pointer-events-none" />
            
            <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-md flex items-center justify-center font-sans font-black text-xl text-purple-400">
              G
            </div>
            
            <div className="space-y-1">
              <h4 className="text-sm font-black text-white uppercase tracking-wider">ПРОЕКТ GAMEBRO UA</h4>
              <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Створено з любов'ю в Україні 🇺🇦</p>
            </div>

            <div className="flex justify-center gap-6 text-[10px] text-slate-400 font-mono uppercase tracking-wider pt-2 border-t border-slate-850 w-full">
              <div>
                <b className="text-purple-405 block text-xs">4,500+</b>
                Гравців
              </div>
              <div className="border-l border-slate-850 h-6" />
              <div>
                <b className="text-purple-405 block text-xs">110+</b>
                Кубків
              </div>
              <div className="border-l border-slate-850 h-6" />
              <div>
                <b className="text-purple-405 block text-xs">24/7</b>
                Суддівство
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic section Split columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* COLUMN 1: FULL STANDINGS TABLE (7 spans) */}
          <div className="lg:col-span-7 p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-widest">ПОВНА ТАБЛИЦЯ РЕЙТИНГУ</h3>
              </div>
              <p className="text-[10px] text-slate-505 uppercase tracking-widest font-mono font-bold mb-6">загальний рейтинг ліги сезону 4</p>
              
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1 no-scrollbar">
                {fullRankings.map((player, idx) => {
                  const isMe = player.isCurrentUser;
                  const displayRank = isMe ? player.rank : (idx + 1);

                  return (
                    <div 
                      key={player.username}
                      className={`flex items-center justify-between p-2.5 rounded-sm border transition-all ${
                        isMe 
                          ? 'border-purple-500/35 bg-purple-950/20' 
                          : 'border-slate-850 bg-[#09090b]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-5 text-center text-xs font-mono font-black ${displayRank <= 3 ? 'text-yellow-450' : 'text-slate-500'}`}>
                          {displayRank <= 3 ? `#${displayRank}` : displayRank}
                        </span>
                        
                        <img 
                          src={player.avatarUrl} 
                          alt="" 
                          className="w-7 h-7 rounded-full object-cover border border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                        
                        <div className="text-left">
                          <span className="text-[11px] font-black text-white uppercase tracking-wide flex items-center gap-1.5">
                            {player.username}
                            {isMe && <span className="text-[8px] bg-purple-500/10 text-purple-405 border border-purple-500/20 font-mono font-bold px-1 py-0.2 rounded-sm">ВИ</span>}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-mono font-black text-purple-400">{player.xp}</span>
                        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest ml-1 font-bold">PTS XP</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-3.5 border-t border-slate-850 text-center flex items-center justify-between text-[8px] text-slate-500 font-mono font-bold tracking-widest">
              <span>ПОВНА БАЗА ДАНИХ ЛІГИ</span>
              <span>ОНОВЛЮЄТЬСЯ ЩОСЕКУНДИ</span>
            </div>
          </div>

          {/* COLUMN 2: REGULATION & FAQ (5 spans) */}
          <div className="lg:col-span-5 p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-widest">FAQ — ЗАПИТАННЯ ТА ВІДПОВІДІ</h3>
              </div>
              <p className="text-[10px] text-slate-505 uppercase tracking-widest font-mono font-bold mb-6">офіційна база часто задаваних запитань</p>

              <div className="space-y-3.5">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-slate-850/60 pb-3">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between text-left text-xs font-black text-white uppercase tracking-wide gap-3 hover:text-purple-400 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span className="text-slate-500 text-sm font-mono shrink-0">{openFaq === idx ? '−' : '+'}</span>
                    </button>

                    {openFaq === idx && (
                      <p className="mt-2 text-[10px] sm:text-xs text-slate-450 leading-relaxed text-left animate-fade-in">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-3.5 border-t border-slate-850 text-center flex items-center justify-between text-[8px] text-slate-500 font-mono font-bold tracking-widest">
              <span>СЛУЖБА ПІДТРИМКИ КОМ'ЮНІТІ</span>
              <a href="mailto:support@gamebro.ua" className="hover:underline flex items-center gap-1 text-purple-400 font-black">
                <Mail className="w-2.5 h-2.5" />
                EMAIL
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

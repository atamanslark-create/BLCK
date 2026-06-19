import React from 'react';
import { Users, Trophy, MessageSquare, BookOpen, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';

export default function FeaturesBar() {
  const features = [
    {
      title: "Дружнє ком'юніті",
      subtitle: "Тут тебе завжди підтримають",
      icon: Users,
      color: "text-purple-400 border-purple-500/20 bg-purple-500/5"
    },
    {
      title: "Турніри та івенти",
      subtitle: "Регулярні змагання та призи",
      icon: Trophy,
      color: "text-yellow-400 border-yellow-500/20 bg-yellow-500/5"
    },
    {
      title: "Новини та гайди",
      subtitle: "Актуальні новини зі світу ігор",
      icon: BookOpen,
      color: "text-blue-400 border-blue-500/20 bg-blue-500/5"
    },
    {
      title: "Розвиток рейтингу",
      subtitle: "Прокачай себе разом з нами",
      icon: TrendingUp,
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
    },
    {
      title: "Приєднуйся",
      subtitle: "Стань частиною нашої команди",
      icon: Sparkles,
      color: "text-pink-400 border-pink-500/20 bg-pink-500/5"
    }
  ];

  return (
    <section className="py-6 bg-[#0c0c0e] border-b border-slate-800/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div 
                key={idx}
                className="p-3.5 bg-[#121214] border border-slate-800 hover:border-purple-500/30 rounded-sm flex items-center gap-3 transition-colors duration-200 select-none cursor-default group"
              >
                <div className={`p-2 rounded-sm border shrink-0 transition-all group-hover:scale-105 duration-300 ${f.color}`}>
                  <Icon className="w-4 h-4 shadow-sm" />
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-white uppercase tracking-wider">{f.title}</h4>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-0.5">{f.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

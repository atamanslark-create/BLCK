import { motion } from 'motion/react';
import { Shield, Swords, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { GAME_DETAILS } from '../data';

export default function GamesSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      case 'Swords':
        return <Swords className="w-5 h-5" />;
      case 'Trophy':
        return <Trophy className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="disciplines" className="py-20 bg-[#0c0c0e] border-t border-b border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Наші Дисципліни</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tighter uppercase mb-4">
            В яких іграх ми змагаємось?
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 uppercase tracking-wider leading-relaxed">
            GameBro UA підтримує провідні світові киберспортивні дисципліни. Ми проводимо як офіційні сезонні кубки, так і швидкі фанові турніри 1v1, 2v2 та шоу-матчі.
          </p>
        </div>

        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {GAME_DETAILS.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-sm bg-[#121214] border border-slate-800 overflow-hidden shadow-lg transition-all duration-300"
            >
              {/* Game Banner Image */}
              <div className="h-44 relative overflow-hidden group">
                <img 
                  referrerPolicy="no-referrer"
                  src={game.banner} 
                  alt={game.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-black/45" />

                {/* Floating Game Icon badge on header */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
                  <div className="p-2.5 rounded-sm bg-[#09090b] border border-slate-800 text-cyan-400">
                    {getIcon(game.iconName)}
                  </div>
                  <h3 className="text-xl font-sans font-black text-white uppercase tracking-tighter shadow-black">
                    {game.name}
                  </h3>
                </div>
              </div>

              {/* Game Description & Features */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {game.description}
                  </p>

                  {/* Bullet activities done */}
                  <h4 className="text-xs font-mono uppercase text-cyan-400 mb-3.5 tracking-wider">Формати активностей</h4>
                  <ul className="space-y-2.5 mb-8">
                    {game.id === 'CS2' && (
                      <>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>5v5 Competitive Cups (Капітанські Лобі)</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>2v2 Wingman (Напарники) на респект</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>1v1 Aim Arena (Тільки хедшоти)</span>
                        </li>
                      </>
                    )}
                    {game.id === 'Dota2' && (
                      <>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>5v5 Captains Mode з коментаторами</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>1v1 Solo Mid Arena (SF / Puck / QoP)</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>Пошук Fast Rank Party та тренери-адміни</span>
                        </li>
                      </>
                    )}
                    {game.id === 'FIFA' && (
                      <>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>FUT Champions Cup з грошовою сіткою</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>Офіційний дискорд-челендж вихідного дня</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>Підтримка Crossplay (PS5 + Xbox + PC)</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Регулярні розіграші</span>
                  <span className="font-mono text-[9px] uppercase font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-sm border border-cyan-500/20">
                    Активно
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

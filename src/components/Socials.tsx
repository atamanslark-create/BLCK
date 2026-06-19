import { motion } from 'motion/react';
import { Send, Tv, Youtube, MessageSquare, ExternalLink } from 'lucide-react';
import { SOCIAL_LINKS } from '../data';
import { SocialLink } from '../types';

export default function Socials() {
  const getIcon = (platform: string) => {
    switch (platform) {
      case 'telegram':
        return <Send className="w-5 h-5" />;
      case 'twitch':
        return <Tv className="w-5 h-5" />;
      case 'youtube':
        return <Youtube className="w-5 h-5" />;
      case 'discord':
        return <MessageSquare className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  return (
    <section id="socials" className="py-20 bg-[#09090b] border-b border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-4">
            <span>Будь завжди на зв'язку</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tighter uppercase mb-4">
            Приєднуйся до наших соцмереж
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 uppercase tracking-wider leading-relaxed">
            Ми проводимо щоденні інтерактиви, транслюємо турніри наживо та тримаємо тебе в курсі головних кіберспортивних новин України та світу.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOCIAL_LINKS.map((link: SocialLink, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative flex flex-col justify-between p-6 rounded-sm bg-[#121214] border border-slate-800 hover:border-slate-700 hover:bg-[#0c0c0e] transition-all overflow-hidden"
            >
              {/* Background Glow */}
              <div 
                className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ backgroundColor: link.accentColor }}
              />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div 
                    className="p-3 rounded-sm text-slate-100 border transition-all duration-300"
                    style={{ 
                      backgroundColor: `${link.accentColor}1A`, 
                      borderColor: `${link.accentColor}40`,
                      color: link.accentColor
                    }}
                  >
                    {getIcon(link.platform)}
                  </div>
                  <span className="text-xs font-mono text-slate-500 group-hover:text-slate-405 transition-colors">
                    {link.handle}
                  </span>
                </div>

                <h3 className="text-md font-bold text-white uppercase tracking-wider mb-2">
                  {link.name}
                </h3>
                <p className="text-slate-450 text-xs leading-relaxed mb-6">
                  {link.description}
                </p>
              </div>

              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-3 px-4 rounded-sm text-center text-xs font-bold tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2 ${link.color} shadow-md`}
              >
                <span>Підписатись</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Discord Quick Badge Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 p-6 sm:p-8 rounded-sm bg-[#121214] border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="p-4 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-1">Шукаєш команду або тіммейта?</h4>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
                У нашому Discord сервері працюють кімнати для тренувань, система пошуку паті (LFG) та закриті кастомні лобі для CS2 та Dota 2.
              </p>
            </div>
          </div>
          <a
            href="https://discord.gg/gamebroua"
            target="_blank"
            rel="noreferrer"
            className="w-full md:w-auto px-6 py-3 bg-white hover:bg-cyan-400 text-black font-bold uppercase tracking-widest rounded-sm text-xs text-center transition-all cursor-pointer shadow-lg shadow-cyan-500/10 shrink-0"
          >
            Увійти в голосові канали
          </a>
        </motion.div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Shield, Sparkles, Users, Search, PlusCircle, Trophy, MessageSquare, Compass } from 'lucide-react';
import { Clan } from '../types';

interface ClansPageProps {
  clans: Clan[];
  onJoinClan: (clanId: string) => void;
  onRegisterClan: (clan: Clan) => void;
}

export default function ClansPage({ clans, onJoinClan, onRegisterClan }: ClansPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [clanName, setClanName] = useState('');
  const [clanTag, setClanTag] = useState('');
  const [clanDesc, setClanDesc] = useState('');
  const [feedLogs, setFeedLogs] = useState<string[]>([]);

  const handleRegisterLocal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clanName || !clanTag) return;

    const newC: Clan = {
      id: `clan-${Date.now()}`,
      name: clanName,
      tag: clanTag.toUpperCase().trim(),
      membersCount: 1,
      rating: 1000,
      logo: '🛡️',
      leader: 'GameBro',
      description: clanDesc || 'Об’єднаний клан українських бійців на GameBro UA.'
    };

    onRegisterClan(newC);
    setFeedLogs(prev => [`Ви успішно заснували клан [${newC.tag}] ${newC.name}!`, ...prev]);
    
    // Reset states
    setClanName('');
    setClanTag('');
    setClanDesc('');
    setShowCreateModal(false);
  };

  const handleJoinLocal = (id: string, name: string) => {
    onJoinClan(id);
    setFeedLogs(prev => [`Подано офіційну заявку на вступ до клану ${name}! Очікуйте вердикт лідера в Discord.`, ...prev]);
  };

  const filteredClans = clans.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-12 bg-[#09090b] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
        
        {/* Banner Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider">Гільдії та Клани GameBro UA</h2>
            </div>
            <p className="text-xs text-slate-505 uppercase tracking-widest font-mono font-bold mt-1">командні тактичні союзи та дивізіони звань</p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-5 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white font-black text-xs uppercase tracking-widest rounded-sm transition-all shadow-md cursor-pointer shrink-0"
          >
            Заснувати Клан 🛡️
          </button>
        </div>

        {/* Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT: CLANS LIST DIRECTORY (8 of 12) */}
          <div className="lg:col-span-8 p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Filter search bar */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Шукати клан за назвою або тегом..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none placeholder:text-slate-650"
                />
              </div>

              {/* Grid block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredClans.map((clan, idx) => (
                  <div 
                    key={clan.id}
                    className="p-4 bg-[#09090b] border border-slate-850 hover:border-purple-500/20 rounded-sm flex flex-col justify-between space-y-4 transition-all"
                  >
                    
                    {/* Upper */}
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#121214] border border-slate-800 rounded-sm flex items-center justify-center text-lg shrink-0">
                          {clan.logo}
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wide">
                            {clan.name}
                          </h4>
                          <span className="text-[10px] font-mono font-bold text-purple-400 bg-purple-500/5 border border-purple-500/20 px-1.5 py-0.2 rounded-sm uppercase">
                            [{clan.tag}]
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-mono font-black text-purple-450">{clan.rating}</span>
                        <p className="text-[7.5px] text-slate-500 tracking-widest font-mono uppercase mt-0.5">Rating PTS</p>
                      </div>
                    </div>

                    {/* Desc */}
                    <p className="text-[11px] text-slate-400 leading-relaxed italic line-clamp-2">
                      {clan.description || 'В активному пошуку надійних гравців для участі у найближчих турнірах!'}
                    </p>

                    {/* Meta and joint button */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-850/65">
                      <div className="text-left">
                        <p className="text-[8px] font-mono uppercase text-slate-500">Лідер:</p>
                        <span className="text-[10px] font-bold text-white uppercase">{clan.leader}</span>
                      </div>
                      <div className="text-right flex items-center gap-4">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          Учасники: {clan.membersCount}
                        </span>
                        
                        <button
                          onClick={() => handleJoinLocal(clan.id, clan.name)}
                          className="px-4 py-1.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white text-[9px] font-black uppercase tracking-wider rounded-sm transition-all shadow-sm cursor-pointer"
                        >
                          Вступити
                        </button>
                      </div>
                    </div>

                  </div>
                ))}

                {filteredClans.length === 0 && (
                  <div className="col-span-full text-center py-16 text-slate-500 text-xs sm:text-sm">
                    Жодного клану під вказаний пошуковий запит не виявлено. Спробуйте іншу назву.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 pt-3.5 border-t border-slate-850 text-center flex items-center justify-between text-[8px] text-slate-500 font-mono font-bold tracking-widest">
              <span>ПОРТАЛ ВІЙНИ КЛАНІВ</span>
              <span>РЕГУЛЯРНІ ЗМАГАННЯ КЛАНІВ CS2 & DOTA 2</span>
            </div>
          </div>

          {/* RIGHT: CLAN ACTIVITY HUB & CHRONICLES (4 of 12) */}
          <div className="lg:col-span-4 p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              
              <div>
                <h3 className="text-xs font-black text-white uppercase tracking-widest">ХРОНІКИ СПІЛЬНОТИ</h3>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-1">дії у ком'юніті в реальному часі</p>
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1 no-scrollbar">
                {feedLogs.map((log, idx) => (
                  <div key={idx} className="p-3 bg-[#09090b] border border-purple-500/10 rounded-sm flex items-start gap-2.5 animate-fade-in text-left">
                    <span className="text-purple-400">⚡</span>
                    <p className="text-[10px] text-slate-300 font-sans leading-normal">{log}</p>
                  </div>
                ))}

                {/* Default logs */}
                <div className="p-3 bg-[#09090b] border border-slate-850 rounded-sm flex items-start gap-2.5 text-left">
                  <Compass className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[10px] font-black text-white uppercase">Новий Клан на радар-панелі</h5>
                    <p className="text-[9px] text-[#8c8c9a] mt-0.5">Клан <b>Ukrainian Tigers [UTG]</b> подав заявку на реєстрацію у весняну серію битв ліги CS2.</p>
                  </div>
                </div>

                <div className="p-3 bg-[#09090b] border border-slate-850 rounded-sm flex items-start gap-2.5 text-left">
                  <Trophy className="w-3.5 h-3.5 text-yellow-450 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[10px] font-black text-white uppercase">Клан сезону обрано</h5>
                    <p className="text-[9px] text-[#8c8c9a] mt-0.5">Клан <b>GameBro Crew [GBC]</b> набрав 2450 рейтингових балів та здобув кубок весняної арени!</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="pt-6 border-t border-slate-850 flex items-center justify-between text-[8px] text-slate-500 font-mono font-bold tracking-widest">
              <span>GameBro UA Clans Hub</span>
              <span className="text-yellow-400 flex items-center gap-1 font-black">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                СЕЗОННІ НАГОРОДИ
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* CREATE CLAN MODAL DIALOG */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="w-full max-w-sm p-6 bg-[#0c0c0e] border border-slate-800 rounded-sm shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest text-center mb-4.5">Заснувати Кіберспортивний Клан</h3>
            
            <form onSubmit={handleRegisterLocal} className="space-y-4">
              <div className="text-left">
                <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Назва Клану</label>
                <input 
                  type="text" 
                  required
                  value={clanName}
                  onChange={(e) => setClanName(e.target.value)}
                  placeholder="Наприклад: Dnipro Stars"
                  className="w-full px-3 py-2 bg-[#0c0c0e] border border-slate-800 focus:border-purple-500 text-xs rounded-sm text-white outline-none"
                />
              </div>

              <div className="text-left">
                <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Тег (2-4 букви)</label>
                <input 
                  type="text" 
                  maxLength={4}
                  required
                  value={clanTag}
                  onChange={(e) => setClanTag(e.target.value)}
                  placeholder="DNS"
                  className="w-full px-3 py-2 bg-[#0c0c0e] border border-slate-800 focus:border-purple-500 text-xs rounded-sm text-white outline-none"
                />
              </div>

              <div className="text-left">
                <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Короткий опис цілей та правил</label>
                <textarea 
                  rows={2}
                  value={clanDesc}
                  onChange={(e) => setClanDesc(e.target.value)}
                  placeholder="Наприклад: тренуємось 5v5 кожен вечір..."
                  className="w-full px-3 py-2 bg-[#0c0c0e] border border-slate-800 focus:border-purple-500 text-xs rounded-sm text-white outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2 bg-[#121214] border border-slate-800 text-slate-400 font-bold text-[9px] uppercase tracking-widest rounded-sm cursor-pointer"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-bold text-[9px] uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10"
                >
                  Заснувати Клан 🛡️
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

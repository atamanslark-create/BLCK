import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturesBar from './components/FeaturesBar';
import NewsAndClansRow from './components/NewsAndClansRow';
import BottomPromos from './components/BottomPromos';
import NewsPage from './components/NewsPage';
import Tournaments from './components/Tournaments';
import ClansPage from './components/ClansPage';
import ShopPage from './components/ShopPage';
import AboutPage from './components/AboutPage';
import TournamentDetailsModal from './components/TournamentDetailsModal';
import ProfilePage from './components/ProfilePage';
import AuthModal from './components/AuthModal';

import { 
  INITIAL_TOURNAMENTS, 
  INITIAL_NEWS, 
  INITIAL_CLANS, 
  INITIAL_SHOP_ITEMS 
} from './data';
import { Tournament, NewsItem, Clan, ShopItem, User } from './types';
import { 
  Trophy, 
  HelpCircle, 
  Flame, 
  Swords, 
  ShieldAlert, 
  Search, 
  X, 
  ExternalLink,
  Github,
  Heart
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);

  // Auth & Profile state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Donate Modal state
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [donateAmount, setDonateAmount] = useState('100');
  const [donateCongrats, setDonateCongrats] = useState(false);

  // Core User reactive Stats and Progress states
  const [userXp, setUserXp] = useState<number>(1250);
  const [userLevel, setUserLevel] = useState<number>(15);
  const [userSpins, setUserSpins] = useState<number>(1);

  // Core databases
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [clans, setClans] = useState<Clan[]>([]);
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);

  // Search overlay global control
  const [searchOverlay, setSearchOverlay] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Load from static config or local storage on mounting
  useEffect(() => {
    // 1. Tournaments
    const savedTournaments = localStorage.getItem('gamebro_tournaments');
    if (savedTournaments) {
      try {
        setTournaments(JSON.parse(savedTournaments));
      } catch (e) {
        setTournaments(INITIAL_TOURNAMENTS);
      }
    } else {
      setTournaments(INITIAL_TOURNAMENTS);
    }

    // Load active user session if present
    const savedSession = localStorage.getItem('gamebro_current_user');
    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        setCurrentUser(parsed);
        setUserXp(parsed.xp);
        setUserLevel(Math.max(1, Math.floor(parsed.xp / 2500)));
        setUserSpins(parsed.spins);
      } catch (e) {
        // Fallback to guest stats
        fallbackGuestStats();
      }
    } else {
      fallbackGuestStats();
    }

    function fallbackGuestStats() {
      const savedXp = localStorage.getItem('gamebro_user_xp');
      if (savedXp) {
        const parsedXp = Number(savedXp);
        setUserXp(parsedXp);
        setUserLevel(15 + Math.floor(parsedXp / 2500));
      } else {
        setUserXp(1250);
        setUserLevel(15);
      }
      const savedSpins = localStorage.getItem('gamebro_user_spins');
      if (savedSpins) {
        setUserSpins(Number(savedSpins));
      } else {
        setUserSpins(1);
      }
    }

    // 3. Clans Database
    const savedClans = localStorage.getItem('gamebro_clans');
    if (savedClans) {
      try {
        setClans(JSON.parse(savedClans));
      } catch (e) {
        setClans(INITIAL_CLANS);
      }
    } else {
      setClans(INITIAL_CLANS);
    }

    // Static structures
    setNews(INITIAL_NEWS);
    setShopItems(INITIAL_SHOP_ITEMS);
  }, []);

  // Sync state helpers
  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('gamebro_current_user', JSON.stringify(updatedUser));
    
    // update in all registers
    try {
      const savedAccounts = JSON.parse(localStorage.getItem('gamebro_users') || '[]');
      const index = savedAccounts.findIndex((u: User) => u.id === updatedUser.id);
      if (index !== -1) {
        savedAccounts[index] = updatedUser;
        localStorage.setItem('gamebro_users', JSON.stringify(savedAccounts));
      }
    } catch (e) {}
  };

  const handleAuthSuccess = (loggedUser: User) => {
    setCurrentUser(loggedUser);
    setUserXp(loggedUser.xp);
    setUserLevel(loggedUser.level || Math.max(1, Math.floor(loggedUser.xp / 2500)));
    setUserSpins(loggedUser.spins);
    localStorage.setItem('gamebro_current_user', JSON.stringify(loggedUser));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('gamebro_current_user');
    // Reset defaults to guest state representation
    setUserXp(1250);
    setUserLevel(15);
    setUserSpins(1);
    setActiveTab('home');
  };

  const handleAddXp = (amount: number) => {
    const updatedXp = userXp + amount;
    setUserXp(updatedXp);
    const newLvl = currentUser ? Math.max(1, Math.floor(updatedXp / 2500)) : (15 + Math.floor(updatedXp / 2500));
    setUserLevel(newLvl);
    localStorage.setItem('gamebro_user_xp', String(updatedXp));

    if (currentUser) {
      const updatedUser: User = {
        ...currentUser,
        xp: updatedXp,
        level: newLvl
      };
      handleUpdateUser(updatedUser);
    }
  };

  const handleUpdateSpins = (val: number) => {
    setUserSpins(val);
    localStorage.setItem('gamebro_user_spins', String(val));
    if (currentUser) {
      const updatedUser: User = {
        ...currentUser,
        spins: val
      };
      handleUpdateUser(updatedUser);
    }
  };

  const saveTournaments = (updatedList: Tournament[]) => {
    setTournaments(updatedList);
    localStorage.setItem('gamebro_tournaments', JSON.stringify(updatedList));
  };

  // Admin controls
  const handleAddTournament = (newT: Tournament) => {
    const newList = [newT, ...tournaments];
    saveTournaments(newList);
  };

  const handleEditTournament = (updatedT: Tournament) => {
    const newList = tournaments.map(t => t.id === updatedT.id ? updatedT : t);
    saveTournaments(newList);
    if (selectedTournament?.id === updatedT.id) {
      setSelectedTournament(updatedT);
    }
  };

  const handleDeleteTournament = (id: string) => {
    const newList = tournaments.filter(t => t.id !== id);
    saveTournaments(newList);
    if (selectedTournament?.id === id) {
      setSelectedTournament(null);
    }
  };

  // Clan actions
  const handleJoinClan = (clanId: string) => {
    const updated = clans.map(c => {
      if (c.id === clanId) {
        return { ...c, membersCount: c.membersCount + 1 };
      }
      return c;
    });
    setClans(updated);
    localStorage.setItem('gamebro_clans', JSON.stringify(updated));

    // Simulate join persistence for profile display
    localStorage.setItem(`joined_clan_${clanId}`, 'true');
  };

  const handleRegisterClan = (newClan: Clan) => {
    const updated = [newClan, ...clans];
    setClans(updated);
    localStorage.setItem('gamebro_clans', JSON.stringify(updated));
  };

  // Registration modal triggers
  const handleRegisterTeam = (tournamentId: string, teamName: string) => {
    const newList = tournaments.map(t => {
      if (t.id === tournamentId) {
        if (t.registeredTeams.includes(teamName) || t.registeredTeams.length >= t.maxTeams) {
          return t;
        }
        const updated = {
          ...t,
          registeredTeams: [...t.registeredTeams, teamName]
        };
        setSelectedTournament(updated);
        return updated;
      }
      return t;
    });
    saveTournaments(newList);

    if (currentUser) {
      const updatedRegs = currentUser.registeredTournaments ? [...currentUser.registeredTournaments] : [];
      if (!updatedRegs.includes(tournamentId)) {
        updatedRegs.push(tournamentId);
      }
      const updatedUser: User = {
        ...currentUser,
        registeredTournaments: updatedRegs,
        matchesPlayed: (currentUser.matchesPlayed || 0) + 1
      };
      handleUpdateUser(updatedUser);
    }
  };

  // Donations tracking
  const handleDonateSubmit = (amount: number) => {
    // Grant bonus XP to users supporting the community website! +1 XP per 1 Grivna (₴)
    handleAddXp(amount);
  };

  // Searching query matching
  const searchResultsTournaments = tournaments.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.game.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const searchResultsNews = news.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-slate-200 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      
      {/* HEADER CONTROLS (holds reactive states and custom triggers) */}
      <Header 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        userXp={userXp}
        userLevel={userLevel}
        onSearchOpen={() => setSearchOverlay(true)}
        onDonateClick={() => setShowDonateModal(true)}
        user={currentUser}
        onAuthClick={() => setShowAuthModal(true)}
      />

      {/* ADMIN CONSOLE WATERMARK */}
      {isAdmin && (
        <div className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white font-mono font-bold py-2 px-4 text-center text-[10px] tracking-widest uppercase flex items-center justify-center gap-2 shadow-md relative z-45 select-none shrink-0 border-b border-purple-500/10">
          <ShieldAlert className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>КОНСОЛЬ ОРГАНІЗАТОРА: АКТИВНО. СВІЖИЙ НАБІР ТУРНІРНИХ ДАНИХ ТА КЛЮЧІВ.</span>
        </div>
      )}

      {/* MAIN VIEW CONTROLLER */}
      <main className="flex-grow">
        
        {/* CONDITIONAL COMPONENT RENDER FOR TABS */}
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            {/* HERO BAR */}
            <Hero 
              onExploreTournaments={() => setActiveTab('tournaments')} 
              tournaments={tournaments}
              onOpenDetails={(t) => setSelectedTournament(t)}
            />

            {/* FEATURES BAR */}
            <FeaturesBar />

            {/* NEWS & CLANS DIRECTORIES */}
            <NewsAndClansRow 
              news={news}
              setActiveTab={setActiveTab}
            />

            {/* PARTNERS ROW, DONATE PROJECT CARD & APPAREL CARD */}
            <BottomPromos 
              onDonateSubmit={handleDonateSubmit}
              onGoToShop={() => setActiveTab('shop')}
            />
          </div>
        )}

        {activeTab === 'news' && (
          <div className="animate-fade-in">
            <NewsPage newsList={news} />
          </div>
        )}

        {activeTab === 'tournaments' && (
          <div className="animate-fade-in">
            <Tournaments 
              tournaments={tournaments}
              isAdmin={isAdmin}
              onOpenDetails={(t) => setSelectedTournament(t)}
              onAddTournament={handleAddTournament}
              onEditTournament={handleEditTournament}
              onDeleteTournament={handleDeleteTournament}
            />
          </div>
        )}

        {activeTab === 'clans' && (
          <div className="animate-fade-in">
            <ClansPage 
              clans={clans}
              onJoinClan={handleJoinClan}
              onRegisterClan={handleRegisterClan}
            />
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="animate-fade-in">
            <ShopPage shopItems={shopItems} />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="animate-fade-in">
            <AboutPage userXp={userXp} />
          </div>
        )}

        {activeTab === 'profile' && currentUser && (
          <div className="animate-fade-in">
            <ProfilePage
              user={currentUser}
              onUpdateUser={handleUpdateUser}
              onLogout={handleLogout}
              userXp={userXp}
              userLevel={userLevel}
              userSpins={userSpins}
              onSpinsChange={handleUpdateSpins}
              onXpChange={handleAddXp}
              tournaments={tournaments}
              clans={clans}
            />
          </div>
        )}

      </main>

      {/* FOOTER WIDGET SECTION */}
      <footer className="bg-[#0c0c0e] border-t border-slate-900 py-12 text-left relative overflow-hidden select-none">
        
        {/* Decorative corner glow */}
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-[80px]" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Logo Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#121214] border border-purple-500/20 rounded flex items-center justify-center font-sans font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-450 text-sm">
                  G
                </div>
                <div className="flex items-center gap-1 font-sans font-black text-base tracking-tighter text-white uppercase">
                  <span>GAMEBRO</span>
                  <span className="text-purple-500">UA</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed uppercase">
                Збірна та єдина ігрова кіберспортивна спільнота України. Наш портал об'єднує тисячі любителів CS2, Dota 2 та FIFA.
              </p>
            </div>

            {/* Navigation Page triggers */}
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-black font-mono text-white tracking-widest uppercase">НАВІГАТОР СТОРІНОК</h4>
              <ul className="space-y-2 text-[10px] uppercase tracking-wider text-slate-400 font-semibold font-mono">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-purple-400 cursor-pointer">Головна</button></li>
                <li><button onClick={() => setActiveTab('news')} className="hover:text-purple-400 cursor-pointer">Новини</button></li>
                <li><button onClick={() => setActiveTab('tournaments')} className="hover:text-purple-400 cursor-pointer">Турніри</button></li>
                <li><button onClick={() => setActiveTab('clans')} className="hover:text-purple-400 cursor-pointer">Клани</button></li>
              </ul>
            </div>

            {/* Legal Information links */}
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-black font-mono text-white tracking-widest uppercase">КПІ ТА ПРАВИЛА</h4>
              <ul className="space-y-2 text-[10px] uppercase tracking-wider text-slate-400 font-semibold font-mono">
                <li><button onClick={() => setActiveTab('about')} className="hover:text-purple-400 cursor-pointer">Правила поведінки</button></li>
                <li><button onClick={() => setActiveTab('about')} className="hover:text-purple-400 cursor-pointer">Політика конфіденційності</button></li>
                <li><button onClick={() => setActiveTab('about')} className="hover:text-purple-400 cursor-pointer">Дисциплінарний кодекс</button></li>
                <li><button onClick={() => setActiveTab('about')} className="hover:text-purple-400 cursor-pointer font-bold text-yellow-450">F.A.Q.</button></li>
              </ul>
            </div>

            {/* Social channels section columns */}
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-black font-mono text-white tracking-widest uppercase">СПІЛЬНОТА</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed uppercase">
                Приєднуйтесь до наших офіційних каналів, щоб не проґавити щотижневі розіграші скінів та подарунків.
              </p>
              
              <div className="flex gap-2.5 pt-1.5 flex-wrap">
                {['Discord', 'Telegram', 'YouTube', 'Twitch'].map((social) => (
                  <a
                    key={social}
                    href="https://discord.gg/gamebroua"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1 px-3 bg-[#121214] border border-slate-800 hover:border-purple-500/15 text-[9px] font-black uppercase text-slate-400 hover:text-white rounded-sm transition-all cursor-pointer"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div className="border-t border-slate-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
            <span>© {new Date().getFullYear()} GameBro UA. ВСІ ПРАВА ЗАХИЩЕНО.</span>
            <span className="text-purple-500 mt-2 sm:mt-0">ШВИДКОДІЯ • СПІЛЬНОТА • ПАТРІОТИЗМ 🇺🇦</span>
          </div>
        </div>
      </footer>

      {/* TOURNAMENT DETAILS & REGISTRATION MODAL */}
      {selectedTournament && (
        <TournamentDetailsModal 
          tournament={selectedTournament}
          onClose={() => setSelectedTournament(null)}
          onRegisterTeam={handleRegisterTeam}
        />
      )}

      {/* GLOBAL SEARCH DIALOG OVERLAY */}
      {searchOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="w-full max-w-xl p-6 bg-[#0c0c0e] border border-slate-800 rounded-sm shadow-2xl relative max-h-[80vh] overflow-y-auto no-scrollbar">
            
            <button
              onClick={() => {
                setSearchOverlay(false);
                setSearchQuery('');
              }}
              className="absolute top-6 right-6 p-1 text-slate-400 hover:text-white rounded-full bg-slate-850/50 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-left space-y-4">
              <div>
                <h3 className="text-xs font-black text-white uppercase tracking-widest">Глобальний Пошук по Порталу</h3>
                <p className="text-[9px] text-slate-550 uppercase font-mono mt-0.5">Знаходьте кубки, турніри або свіжі гайди</p>
              </div>

              {/* Input */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Наберіть назву дисципліни або статтю..."
                  className="w-full pl-11 pr-4 py-3 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none placeholder:text-slate-700 font-bold"
                  autoFocus
                />
              </div>

              {/* Outputs */}
              {searchQuery.trim().length > 0 && (
                <div className="space-y-4 pt-2">
                  
                  {/* Tournaments results segment */}
                  {searchResultsTournaments.length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-black mb-2">Знайдені Турніри:</h4>
                      <div className="space-y-2">
                        {searchResultsTournaments.map(t => (
                          <div 
                            key={t.id}
                            onClick={() => {
                              setSelectedTournament(t);
                              setSearchOverlay(false);
                            }}
                            className="p-3 bg-[#09090b] border border-slate-850 hover:border-purple-500/20 rounded-sm flex items-center justify-between cursor-pointer transition-all text-left"
                          >
                            <div>
                              <span className="text-[11px] font-black text-white uppercase tracking-wider">{t.title}</span>
                              <p className="text-[8.5px] text-slate-500 uppercase font-mono tracking-widest mt-0.5">Дата: {t.date} / Призовий: {t.prizePool}</p>
                            </div>
                            <span className="text-[8px] font-mono text-purple-500 font-bold">ПОДРОБИЦІ →</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* News results segment */}
                  {searchResultsNews.length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-black mb-2">Знайдені Публікації:</h4>
                      <div className="space-y-2">
                        {searchResultsNews.map(n => (
                          <div 
                            key={n.id}
                            onClick={() => {
                              // switch tab to news and set search query
                              setActiveTab('news');
                              setSearchOverlay(false);
                            }}
                            className="p-3 bg-[#09090b] border border-slate-850 hover:border-purple-500/20 rounded-sm flex flex-col justify-between cursor-pointer transition-all text-left"
                          >
                            <span className="text-[11px] font-black text-white uppercase tracking-wider line-clamp-1">{n.title}</span>
                            <p className="text-[8.5px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{n.summary}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResultsTournaments.length === 0 && searchResultsNews.length === 0 && (
                    <div className="text-center py-6 text-slate-500 text-xs font-mono uppercase">Нічого не знайдено за запитом. Спробуйте інше слово.</div>
                  )}

                </div>
              )}

            </div>
          </div>
        </div>
      )}
        {/* FEATURE: GLOBAL SUPPORT PROJECT DONATE INTERACTION DIALOG (Moved from Bottom) */}
        {showDonateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
            <div className="w-full max-w-sm p-6 bg-[#0c0c0e] border border-purple-500/20 rounded-sm shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-sm">
                  <Heart className="w-5 h-5 text-purple-400 fill-purple-500/20" />
                </div>
                <div className="text-left">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest">Підтримати проект</h3>
                  <p className="text-[10px] text-slate-500">GameBro UA: Допомога українському кіберспорту</p>
                </div>
              </div>
              
              {donateCongrats ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <Heart className="w-6 h-6 animate-pulse fill-green-500" />
                  </div>
                  <h4 className="text-xs font-black text-green-400 uppercase tracking-widest font-mono">ДЯКУЄМО ВЕЛИЧЕЗНЕ!</h4>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    Вашу транзакцію надіслано в накопичувальний призовий фонд. Дякуємо за допомогу українському геймінгу! 🇺🇦
                  </p>
                </div>
              ) : (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const amountNum = parseInt(donateAmount) || 10;
                  handleDonateSubmit(amountNum);
                  setDonateCongrats(true);
                  setTimeout(() => {
                    setDonateCongrats(false);
                    setShowDonateModal(false);
                  }, 3000);
                }} className="space-y-4">
                  <div className="text-left">
                    <label className="block text-[9px] font-mono text-slate-550 uppercase tracking-widest mb-1.5 font-bold">Сума внеску (₴)</label>
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      {['50', '100', '255', '500'].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setDonateAmount(v)}
                          className={`py-1.5 rounded-sm border font-mono font-bold text-xs cursor-pointer ${
                            donateAmount === v 
                              ? 'border-purple-500 bg-purple-500/10 text-white' 
                              : 'border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {v} ₴
                        </button>
                      ))}
                    </div>

                    <input 
                      type="number" 
                      required
                      min="10"
                      placeholder="Інша сума..."
                      value={donateAmount}
                      onChange={(e) => setDonateAmount(e.target.value)}
                      className="w-full px-3 py-2 bg-[#0c0c0e] border border-slate-800 focus:border-purple-500 text-xs rounded-sm text-white outline-none font-mono"
                    />
                    <p className="text-[9.5px] text-slate-500 mt-2 leading-relaxed">Мінімальна сума підтримки становить 10 ₴. За підтримку проекту ви отримаєте бонусний XP рівень! ⚡</p>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowDonateModal(false)}
                      className="flex-1 py-2 bg-[#121214] border border-slate-800 text-slate-400 font-bold text-[9px] uppercase tracking-widest rounded-sm cursor-pointer"
                    >
                      Назад
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-bold text-[9px] uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10"
                    >
                      Надіслати
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      {/* AUTHENTICATION / SIGNUP DIALOG OVERLAY */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

    </div>
  );
}

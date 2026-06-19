import React, { useState } from 'react';
import { Gamepad2, Settings, ShieldAlert, ShieldCheck, MessageSquare, Search, Trophy, User as UserIcon, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { User } from '../types';

interface HeaderProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userXp: number;
  userLevel: number;
  onSearchOpen: () => void;
  onDonateClick: () => void;
  user: User | null;
  onAuthClick: () => void;
}

export default function Header({ 
  isAdmin, 
  setIsAdmin, 
  activeTab, 
  setActiveTab, 
  userXp, 
  userLevel,
  onSearchOpen,
  onDonateClick,
  user,
  onAuthClick
}: HeaderProps) {
  const [showPassModal, setShowPassModal] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setShowPassModal(true);
      setPassInput('');
      setPassError('');
    }
  };

  const handleVerifyPass = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput === '2026' || passInput.toLowerCase() === 'admin' || passInput === '') {
      setIsAdmin(true);
      setShowPassModal(false);
    } else {
      setPassError('Неправильний пароль (залиште порожнім або введіть "2026")');
    }
  };

  // Nav items from design schema
  const navItems = [
    { label: 'Головна', id: 'home' },
    { label: 'Новини', id: 'news' },
    { label: 'Турніри', id: 'tournaments' },
    ...(user ? [{ label: 'Мій Профіль', id: 'profile' }] : []),
    { label: 'Про нас', id: 'about' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#09090b]/90 backdrop-blur-lg border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO - GAMEBRO UA */}
          <div 
            onClick={() => setActiveTab('home')} 
            className="flex items-center gap-2.5 cursor-pointer select-none shrink-0"
          >
            {/* Custom glowing gaming brand icon matching the image shield */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300" />
              <div className="relative w-9 h-9 bg-black border border-purple-500/30 rounded-lg flex items-center justify-center font-sans font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-400 text-lg">
                G
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 font-sans font-black text-lg tracking-tighter text-white uppercase">
                <span>GAMEBRO</span>
                <span className="text-purple-500">UA</span>
              </div>
              <p className="text-[8px] text-slate-400 font-mono tracking-widest uppercase font-semibold">Після роботи - час для гри.</p>
            </div>
          </div>

          {/* CENTRE NAVIGATION TABS */}
          <nav className="hidden xl:flex items-center gap-1.5 mx-4 overflow-hidden select-none h-[34px] w-[430.219px]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-white font-black' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="activeHeaderTab"
                    className="absolute bottom-[-10px] left-0 right-0 h-[2px] bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* RIGHT ACTION CONTROLS */}
          <div className="flex items-center gap-4 shrink-0">
            
            {/* SUPPORT PROJECT BUTTON (Moved here) */}
            <button
              onClick={onDonateClick}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-purple-500/20 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white text-[10px] font-black uppercase tracking-wider rounded-sm transition-all shadow-[0_0_12px_rgba(147,51,234,0.15)] select-none cursor-pointer"
            >
              <Heart className="w-3 h-3 text-purple-300 fill-purple-300/30" />
              <span>Підтримати ⚡</span>
            </button>

            {/* SEARCH ICON BUTTON */}
            <button 
              onClick={onSearchOpen}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-full transition-colors cursor-pointer"
              title="Шукати турніри та новини"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* ADMIN SWITCH PANEL */}
            <button
              onClick={handleAdminToggle}
              className={`p-2 rounded-sm border transition-all cursor-pointer ${
                isAdmin 
                  ? 'border-purple-500/40 bg-purple-500/10 text-purple-400' 
                  : 'border-slate-800 bg-[#121214] text-slate-500 hover:border-slate-700 hover:text-slate-300'
              }`}
              title={isAdmin ? "Організатор: Активний" : "Вхід в консоль адміна"}
            >
              {isAdmin ? (
                <ShieldCheck className="w-4 h-4 text-purple-400" />
              ) : (
                <Settings className="w-4 h-4" />
              )}
            </button>

            {/* GAMER USER PROFILE WIDGET (updates dynamically!) */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-800">
                {/* Profile Meta info */}
                <div className="text-right cursor-pointer select-none" onClick={() => setActiveTab('profile')}>
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="text-[11px] font-black text-white">{user.username}</span>
                    <span className="text-[9px] font-bold text-yellow-405 font-mono bg-yellow-500/10 border border-yellow-500/20 px-1 py-0.5 rounded-sm">Рівень {userLevel}</span>
                  </div>
                  
                  {/* Advanced XP Progress Bar */}
                  <div className="mt-1 flex items-center gap-1.5">
                    <div className="w-20 bg-slate-800 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        className="bg-purple-500 h-full shadow-[0_0_8px_rgba(168,85,247,0.5)]" 
                        style={{ width: `${((userXp % 2500) / 2500) * 100}%` }}
                        animate={{ width: `${((userXp % 2500) / 2500) * 100}%` }}
                        transition={{ type: 'spring', stiffness: 100 }}
                      />
                    </div>
                    <span className="text-[8px] font-mono font-bold text-slate-500">{userXp % 2500}/2500 XP</span>
                  </div>
                </div>

                {/* Profile Avatar with status indicator */}
                <div className="relative select-none cursor-pointer group" onClick={() => setActiveTab('profile')}>
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full blur opacity-50 group-hover:opacity-80 transition duration-300" />
                  <img 
                    src={user.avatarUrl} 
                    alt="Avatar" 
                    className="relative w-8 h-8 rounded-full object-cover border border-purple-500/40"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-black" />
                </div>
              </div>
            ) : (
              <div className="pl-3 border-l border-slate-800">
                <button
                  onClick={onAuthClick}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-[10px] font-extrabold uppercase tracking-wider rounded-sm transition-all cursor-pointer shadow-[0_0_10px_rgba(168,85,247,0.1)]"
                >
                  <UserIcon className="w-3.5 h-3.5 text-purple-400" />
                  <span>Вхід / Реєстрація</span>
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* MOBILE SCROLL NAVIGATION BAR */}
      <div className="xl:hidden flex items-center gap-4 bg-[#0c0c0e]/80 border-t border-slate-800/50 py-2.5 px-4 overflow-x-auto select-none scroll-smooth">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer ${
              activeTab === item.id 
                ? 'text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ADMIN AUTH MODAL */}
      {showPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="w-full max-w-sm p-6 bg-[#0c0c0e] border border-slate-800 rounded-sm shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-purple-550/10 rounded-sm border border-purple-500/20">
                <ShieldAlert className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-widest font-sans">Вхід для Організаторів</h3>
                <p className="text-[11px] text-slate-500">Доступ до панелі адміністрування турнірів</p>
              </div>
            </div>

            <form onSubmit={handleVerifyPass}>
              <div className="mb-4">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">Адмін Пароль</label>
                <input
                  type="password"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    setPassError('');
                  }}
                  placeholder="Вкажіть 2026 або залиште порожнім"
                  className="w-full px-4.5 py-3 bg-[#0c0c0e] border border-slate-800 focus:border-purple-500 rounded-sm text-white outline-none transition-all placeholder:text-slate-600 text-xs"
                  autoFocus
                />
                {passError && <p className="text-xs text-rose-500 mt-2 font-mono">{passError}</p>}
                <p className="text-[10px] text-slate-500 mt-2.5 leading-normal">
                  💡 Натисніть кнопку <b>"Увійти"</b> без пароля для швидкого авторизованого перегляду.
                </p>
              </div>

              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowPassModal(false)}
                  className="flex-1 px-4 py-2 bg-[#121214] border border-slate-800 text-slate-400 font-bold text-xs uppercase tracking-widest rounded-sm cursor-pointer"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10"
                >
                  Увійти
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

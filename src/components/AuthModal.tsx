import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Gamepad2, Layers, Award, Radio, Disc, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, GameType } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: User) => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=150', // Cyber Gamer
  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=150', // Cyber Guy
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', // Cyber Girl
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', // Pro player
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150'  // abstract art
];

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login form state
  const [loginEmailOrUser, setLoginEmailOrUser] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Registration form states
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regSelectedAvatar, setRegSelectedAvatar] = useState(PRESET_AVATARS[0]);
  const [regBio, setRegBio] = useState('Після роботи - час для гри.');
  
  // preferences
  const [regFavGames, setRegFavGames] = useState<GameType[]>(['CS2']);
  const [regPlatforms, setRegPlatforms] = useState<string[]>(['PC']);
  const [regRole, setRegRole] = useState('Sniper');
  const [regSteamNick, setRegSteamNick] = useState('');
  const [regDiscordNick, setRegDiscordNick] = useState('');
  
  const [registrationStep, setRegistrationStep] = useState<1 | 2>(1); // Step 1: Credentials, Step 2: Gamer Preferences
  const [regError, setRegError] = useState('');

  // Handle Login submission
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmailOrUser || !loginPassword) {
      setLoginError('Будь ласка, заповніть всі поля.');
      return;
    }

    try {
      const savedAccounts = JSON.parse(localStorage.getItem('gamebro_users') || '[]');
      const foundUser = savedAccounts.find((u: any) => 
        (u.email.toLowerCase() === loginEmailOrUser.toLowerCase() || u.username.toLowerCase() === loginEmailOrUser.toLowerCase()) && 
        u.password === loginPassword
      );

      if (foundUser) {
        // Log user in
        onSuccess(foundUser);
        onClose();
      } else {
        // Fallback or demo user login check
        if (
          (loginEmailOrUser.toLowerCase() === 'gamebro' || loginEmailOrUser.toLowerCase() === 'gamebro@gamebro.ua') &&
          loginPassword === 'gamebro'
        ) {
          const promoUser: User = {
            id: 'demo-user-1',
            username: 'GameBro',
            email: 'gamebro@gamebro.ua',
            xp: Number(localStorage.getItem('gamebro_user_xp') || '1250'),
            level: 15,
            spins: Number(localStorage.getItem('gamebro_user_spins') || '1'),
            avatarUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=150',
            preferences: {
              favoriteGames: ['CS2', 'Dota2'],
              platforms: ['PC', 'PlayStation'],
              preferredRole: 'Entry Fragger',
              bio: 'Після роботи - час для гри.',
              steamNick: 'GameBro_UA_Steam',
              discordNick: 'GameBro#1337'
            },
            registeredTournaments: [],
            winsCount: 5,
            matchesPlayed: 24
          };
          onSuccess(promoUser);
          onClose();
        } else {
          setLoginError('Неправильний логін або пароль.');
        }
      }
    } catch (err) {
      setLoginError('Неможливо зчитати збережені акаунти.');
    }
  };

  // Toggle favorite games multiselect
  const toggleGame = (game: GameType) => {
    if (regFavGames.includes(game)) {
      setRegFavGames(regFavGames.filter(g => g !== game));
    } else {
      setRegFavGames([...regFavGames, game]);
    }
  };

  // Toggle platforms multiselect
  const togglePlatform = (plat: string) => {
    if (regPlatforms.includes(plat)) {
      setRegPlatforms(regPlatforms.filter(p => p !== plat));
    } else {
      setRegPlatforms([...regPlatforms, plat]);
    }
  };

  // Handle Register step 1 to 2
  const handleRegisterNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regUsername || !regEmail || !regPassword) {
      setRegError('Будь ласка, заповніть всі обов’язкові поля.');
      return;
    }
    if (regUsername.length < 3) {
      setRegError('Ім’я гравця має бути не менше 3 символів.');
      return;
    }
    if (regPassword.length < 5) {
      setRegError('Пароль занадто короткий (мінімум 5 символів).');
      return;
    }

    // Check availability
    try {
      const savedAccounts = JSON.parse(localStorage.getItem('gamebro_users') || '[]');
      const emailExists = savedAccounts.some((u: any) => u.email.toLowerCase() === regEmail.toLowerCase());
      const userExists = savedAccounts.some((u: any) => u.username.toLowerCase() === regUsername.toLowerCase());

      if (emailExists) {
        setRegError('Користувач із такою електронною поштою вже зареєстрований.');
        return;
      }
      if (userExists) {
        setRegError('Нікнейм уже зайнятий. Спробуйте інший.');
        return;
      }

      setRegError('');
      setRegistrationStep(2);
    } catch (err) {
      setRegError('Помилка валідації.');
    }
  };

  // Complete Registration
  const handleCompleteRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newUser: User = {
      id: 'usr-' + Date.now(),
      username: regUsername,
      email: regEmail,
      password: regPassword, // stored client-side for demonstration
      xp: 250, // Starter bonus points
      level: 1,
      spins: 1,
      avatarUrl: regSelectedAvatar,
      preferences: {
        favoriteGames: regFavGames.length > 0 ? regFavGames : ['CS2'],
        platforms: regPlatforms.length > 0 ? regPlatforms : ['PC'],
        preferredRole: regRole || 'All-rounder',
        bio: regBio || 'Після роботи - час для гри.',
        steamNick: regSteamNick || '',
        discordNick: regDiscordNick || ''
      },
      registeredTournaments: [],
      winsCount: 0,
      matchesPlayed: 0
    };

    try {
      const savedAccounts = JSON.parse(localStorage.getItem('gamebro_users') || '[]');
      savedAccounts.push(newUser);
      localStorage.setItem('gamebro_users', JSON.stringify(savedAccounts));
      
      onSuccess(newUser);
      onClose();
    } catch (err) {
      setRegError('Помилка під час збереження акаунту.');
    }
  };

  return (
    <div id="auth-modal" className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl bg-[#0c0c0e] border border-slate-800 rounded-sm shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar flex flex-col">
        
        {/* Header bar of auth */}
        <div className="p-6 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-sm">
              <Gamepad2 className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest font-sans">
                {activeTab === 'login' ? 'Вхід на портал' : 'Створення профайлу'}
              </h3>
              <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mt-0.5">
                {activeTab === 'login' ? 'авторизація кіберспортсмена' : 'приєднання до ком’юніті GameBro UA'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-full bg-slate-850/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab triggers */}
        {registrationStep === 1 && (
          <div className="flex border-b border-slate-900 font-mono text-xs uppercase tracking-wider font-bold">
            <button
              onClick={() => {
                setActiveTab('login');
                setLoginError('');
                setRegError('');
              }}
              className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
                activeTab === 'login'
                  ? 'border-purple-500 text-purple-400 bg-purple-500/5 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              Ввійти
            </button>
            <button
              onClick={() => {
                setActiveTab('register');
                setLoginError('');
                setRegError('');
              }}
              className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
                activeTab === 'register'
                  ? 'border-purple-500 text-purple-400 bg-purple-500/5 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              Реєстрація
            </button>
          </div>
        )}

        {/* Content segments */}
        <div className="p-6 text-left flex-grow">
          {activeTab === 'login' ? (
            /* LOGIN SCREEN */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3 bg-rose-950/20 border border-rose-800/40 rounded-sm text-xs text-rose-400 font-mono">
                  ⚠️ {loginError}
                </div>
              )}

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">Пошта або Нікнейм</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={loginEmailOrUser}
                    onChange={(e) => setLoginEmailOrUser(e.target.value)}
                    placeholder="Наприклад: gamebro або gamebro@gamebro.ua"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">Пароль</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Ваш надійний пароль (для демо спробуйте 'gamebro')"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none font-mono"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <p className="text-[10px] text-slate-500 leading-normal max-w-xs font-mono uppercase">
                  💡 Спробуйте логін <b className="text-purple-400">gamebro</b> та пароль <b className="text-purple-400">gamebro</b> для швидкого входу у тестовий профайл.
                </p>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10 flex items-center gap-1.5"
                >
                  <span>Авторизація</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </form>
          ) : (
            /* REGISTER SCREEN */
            <div>
              {regError && (
                <div className="mb-4 p-3 bg-rose-950/20 border border-rose-800/40 rounded-sm text-xs text-rose-400 font-mono">
                  ⚠️ {regError}
                </div>
              )}

              {registrationStep === 1 ? (
                /* STEP 1: Basic credentials + Avatar selection */
                <form onSubmit={handleRegisterNext} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">Ігровий нікнейм</label>
                      <div className="relative">
                        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          required
                          value={regUsername}
                          onChange={(e) => setRegUsername(e.target.value)}
                          placeholder="Ваш геймертаг"
                          className="w-full pl-10 pr-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">Резервна Пошта</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="example@gamebro.ua"
                          className="w-full pl-10 pr-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">Створіть пароль</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Пароль для захисту кабінету"
                        className="w-full pl-10 pr-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none font-mono"
                      />
                    </div>
                  </div>

                  {/* Avatar Picker */}
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 font-bold">Оберіть аватар гравця</label>
                    <div className="flex items-center gap-3 flex-wrap">
                      {PRESET_AVATARS.map((avatar, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setRegSelectedAvatar(avatar)}
                          className={`relative w-12 h-12 rounded-full overflow-hidden border-2 cursor-pointer transition-all ${
                            regSelectedAvatar === avatar 
                              ? 'border-purple-500 scale-105 shadow-[0_0_12px_rgba(168,85,247,0.4)]' 
                              : 'border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <img src={avatar} alt={`Preset ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          {regSelectedAvatar === avatar && (
                            <div className="absolute inset-x-0 bottom-0 bg-purple-500 text-[8px] font-black font-mono text-center text-white py-0.2">
                              АКТ.
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Short bio slogan */}
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">Про себе (Геймерський девіз)</label>
                    <input
                      type="text"
                      value={regBio}
                      onChange={(e) => setRegBio(e.target.value)}
                      placeholder="Опишіть ваше ставлення до ігор"
                      className="w-full px-4 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none"
                    />
                  </div>

                  <div className="pt-4 flex items-center justify-between border-t border-slate-900">
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider">Крок 1 з 2: Дані входу</span>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10 flex items-center gap-1.5"
                    >
                      <span>Налаштування геймінгу</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              ) : (
                /* STEP 2: Preferences (favorite games, roles, platform, in-game tags) */
                <form onSubmit={handleCompleteRegistration} className="space-y-4">
                  {/* Favourite games */}
                  <div>
                    <label className="block text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-2 font-bold">Улюблені кібердисципліни (Мультиселект)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(['CS2', 'Dota2', 'FIFA', 'Other'] as GameType[]).map((game) => {
                        const isSelected = regFavGames.includes(game);
                        return (
                          <button
                            key={game}
                            type="button"
                            onClick={() => toggleGame(game)}
                            className={`py-2 px-3 border rounded-sm text-xs font-mono font-bold transition-all cursor-pointer ${
                              isSelected 
                                ? 'border-purple-500 bg-purple-500/10 text-white' 
                                : 'border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            {game === 'Other' ? 'Інше / Стріми' : game}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Platforms selection */}
                  <div>
                    <label className="block text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-2 font-bold">Гральні платформи</label>
                    <div className="flex gap-2 flex-wrap">
                      {['PC', 'PlayStation', 'Xbox', 'Mobile', 'Nintendo'].map((plat) => {
                        const isSelected = regPlatforms.includes(plat);
                        return (
                          <button
                            key={plat}
                            type="button"
                            onClick={() => togglePlatform(plat)}
                            className={`py-1.5 px-3 border rounded-sm text-xs font-bold transition-all cursor-pointer ${
                              isSelected 
                                ? 'border-purple-550 bg-purple-500/15 text-white border-purple-500' 
                                : 'border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            🎮 {plat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Preferred role */}
                    <div>
                      <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5 font-bold">Оберіть вашу роль</label>
                      <select
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none"
                      >
                        <option value="Sniper">Sniper / AWP</option>
                        <option value="Entry Fragger">Entry Fragger</option>
                        <option value="Carry">Carry (Dota 2)</option>
                        <option value="Midlaner">Midlaner</option>
                        <option value="Hard Support">Hard Support</option>
                        <option value="Captain">Капітан</option>
                        <option value="Lurker">Lurker</option>
                        <option value="Striker">Нападник (FIFA)</option>
                        <option value="Midfielder">Півзахисник</option>
                        <option value="Casual Player">Любитель</option>
                      </select>
                    </div>

                    {/* Steam nick */}
                    <div>
                      <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5 font-bold">Steam Ім’я / ID (Опціонально)</label>
                      <input
                        type="text"
                        value={regSteamNick}
                        onChange={(e) => setRegSteamNick(e.target.value)}
                        placeholder="Наприклад: S1mple_CS"
                        className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none"
                      />
                    </div>

                    {/* Discord nick */}
                    <div>
                      <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5 font-bold">Discord Нік (Опціонально)</label>
                      <input
                        type="text"
                        value={regDiscordNick}
                        onChange={(e) => setRegDiscordNick(e.target.value)}
                        placeholder="Наприклад: gamebro_official"
                        className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 rounded-sm text-xs text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-6 flex items-center justify-between border-t border-slate-900 mt-6">
                    <button
                      type="button"
                      onClick={() => setRegistrationStep(1)}
                      className="px-4 py-2 border border-slate-800 text-slate-400 hover:text-white font-mono text-[10px] uppercase rounded-sm cursor-pointer"
                    >
                      ← Назад
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10 flex items-center gap-1.5"
                    >
                      <UserCheck className="w-4 h-4 text-purple-300" />
                      <span>Створити Акаунт (+250 XP)</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

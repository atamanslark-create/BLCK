import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  Gamepad2, 
  Flame, 
  Cpu, 
  Mail, 
  MessageSquare, 
  Edit, 
  Check, 
  X, 
  LogOut, 
  Clock, 
  RotateCcw,
  User as UserIcon,
  HelpCircle,
  Zap,
  Swords
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, GameType } from '../types';
import WheelOfFortune from './WheelOfFortune';

interface ProfilePageProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
  userXp: number;
  userLevel: number;
  userSpins: number;
  onSpinsChange: (val: number) => void;
  onXpChange: (amount: number) => void;
  tournaments: any[]; // list of all tournaments to match registered ones
  clans: any[]; // list of all clans
}

export default function ProfilePage({ 
  user, 
  onUpdateUser, 
  onLogout,
  userXp,
  userLevel,
  userSpins,
  onSpinsChange,
  onXpChange,
  tournaments,
  clans
}: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  // Edit form states
  const [editedBio, setEditedBio] = useState(user.preferences.bio);
  const [editedRole, setEditedRole] = useState(user.preferences.preferredRole);
  const [editedSteamNick, setEditedSteamNick] = useState(user.preferences.steamNick || '');
  const [editedDiscordNick, setEditedDiscordNick] = useState(user.preferences.discordNick || '');
  const [editedPlatforms, setEditedPlatforms] = useState<string[]>(user.preferences.platforms);
  const [editedFavGames, setEditedFavGames] = useState<GameType[]>(user.preferences.favoriteGames);
  const [editedAvatar, setEditedAvatar] = useState(user.avatarUrl);

  const [editSuccess, setEditSuccess] = useState(false);

  // Filter tournaments user registered to
  const userTournaments = tournaments.filter(t => 
    user.registeredTournaments?.includes(t.id) || 
    t.registeredTeams?.some((team: string) => team.toLowerCase().includes(user.username.toLowerCase()))
  );

  // Check if user is in any clan
  const userClan = clans.find(c => 
    c.leader.toLowerCase() === user.username.toLowerCase() ||
    // simulate joining some clans
    localStorage.getItem(`joined_clan_${c.id}`) === 'true'
  );

  const handleSave = () => {
    const updatedUser: User = {
      ...user,
      avatarUrl: editedAvatar,
      preferences: {
        bio: editedBio,
        preferredRole: editedRole,
        steamNick: editedSteamNick,
        discordNick: editedDiscordNick,
        platforms: editedPlatforms,
        favoriteGames: editedFavGames
      }
    };
    onUpdateUser(updatedUser);
    setIsEditing(false);
    setEditSuccess(true);
    setTimeout(() => setEditSuccess(false), 3000);
  };

  const toggleFavGame = (game: GameType) => {
    if (editedFavGames.includes(game)) {
      setEditedFavGames(editedFavGames.filter(g => g !== game));
    } else {
      setEditedFavGames([...editedFavGames, game]);
    }
  };

  const togglePlatform = (plat: string) => {
    if (editedPlatforms.includes(plat)) {
      setEditedPlatforms(editedPlatforms.filter(p => p !== plat));
    } else {
      setEditedPlatforms([...editedPlatforms, plat]);
    }
  };

  const PRESET_AVATARS = [
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150'
  ];

  return (
    <div className="py-12 bg-[#09090b] min-h-screen text-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
        
        {/* Banner with Profile Title */}
        <div className="relative h-44 rounded-sm border border-slate-800 bg-[#121214] overflow-hidden flex items-end p-6">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(147,51,234,0.15),transparent_60%)]" />
          
          <div className="relative z-20 flex flex-col sm:flex-row items-center sm:items-end gap-6 w-full text-center sm:text-left">
            <div className="relative -mb-16 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-purple-500 overflow-hidden shadow-2xl shrink-0 group">
              <img 
                src={user.avatarUrl} 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-[#121214]" />
            </div>

            <div className="flex-grow space-y-1 pb-2">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 justify-center sm:justify-start">
                <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">{user.username}</h1>
                <span className="self-center sm:self-auto text-[10px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-sm uppercase font-mono tracking-widest">
                  Рівень {userLevel}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium italic">"{user.preferences.bio}"</p>
            </div>

            <div className="pb-2 flex gap-3 flex-wrap justify-center">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 hover:border-slate-700 bg-[#09090b] text-slate-300 hover:text-white text-[10px] font-black uppercase tracking-wider rounded-sm transition-all cursor-pointer"
              >
                {isEditing ? <X className="w-3.5 h-3.5" /> : <Edit className="w-3.5 h-3.5 text-purple-400" />}
                <span>{isEditing ? 'Закрити' : 'Редагувати'}</span>
              </button>
              
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-rose-500/10 bg-rose-950/10 hover:bg-rose-955/20 text-rose-400 hover:text-rose-300 text-[10px] font-black uppercase tracking-wider rounded-sm transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Вийти</span>
              </button>
            </div>
          </div>
        </div>

        {/* Space spacing */}
        <div className="pt-6 sm:pt-10" />

        {/* Success alerts */}
        {editSuccess && (
          <div className="p-3.5 bg-green-950/25 border border-green-800/40 rounded-sm text-xs text-green-400 font-mono flex items-center gap-2">
            <Check className="w-4 h-4 text-green-400" />
            <span>Ваш ігровий профайл успішно оновлено та синхронізовано з хмарою ком’юніті!</span>
          </div>
        )}

        {/* Main Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column - Details or Form */}
          <div className="lg:col-span-8 space-y-6">
            
            {isEditing ? (
              /* EDIT FORM PANEL */
              <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-850">
                  <Edit className="w-4.5 h-4.5 text-purple-400" />
                  <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-widest">РЕДАГУВАННЯ ІГРОВОГО КАБІНЕТУ</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-405 uppercase tracking-widest mb-1.5 font-bold">Роль у турнірах</label>
                    <select
                      value={editedRole}
                      onChange={(e) => setEditedRole(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none"
                    >
                      <option value="Sniper">Sniper / AWP</option>
                      <option value="Entry Fragger">Entry Fragger</option>
                      <option value="Carry">Carry (Dota 2)</option>
                      <option value="Midlaner">Midlaner</option>
                      <option value="Hard Support">Hard Support</option>
                      <option value="Captain">Капітан команди</option>
                      <option value="Lurker">Lurker</option>
                      <option value="Striker">Нападник (FIFA)</option>
                      <option value="Midfielder">Півзахисник</option>
                      <option value="Casual Player">Любитель</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-405 uppercase tracking-widest mb-1.5 font-bold">Ваш геймерський слоган</label>
                    <input
                      type="text"
                      value={editedBio}
                      onChange={(e) => setEditedBio(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none font-bold"
                    />
                  </div>
                </div>

                {/* Nicknames */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-405 uppercase tracking-widest mb-1.5 font-bold">Steam Ім’я / ID</label>
                    <input
                      type="text"
                      value={editedSteamNick}
                      onChange={(e) => setEditedSteamNick(e.target.value)}
                      placeholder="Вкажіть для надсилання призів та лобі"
                      className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-405 uppercase tracking-widest mb-1.5 font-bold">Discord Нік</label>
                    <input
                      type="text"
                      value={editedDiscordNick}
                      onChange={(e) => setEditedDiscordNick(e.target.value)}
                      placeholder="Приклад: player#0000 або play_off"
                      className="w-full px-3 py-2.5 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none"
                    />
                  </div>
                </div>

                {/* Avatar change */}
                <div>
                  <label className="block text-[10px] font-mono text-slate-405 uppercase tracking-widest mb-2 font-bold">Змінити аватар на пресет</label>
                  <div className="flex gap-2 flex-wrap">
                    {PRESET_AVATARS.map((avatar, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setEditedAvatar(avatar)}
                        className={`w-10 h-10 rounded-full overflow-hidden border-2 cursor-pointer transition-all ${
                          editedAvatar === avatar ? 'border-purple-500' : 'border-transparent'
                        }`}
                      >
                        <img src={avatar} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Favourite games edit */}
                <div>
                  <label className="block text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-2 font-bold">Улюблені кібердисципліни</label>
                  <div className="flex gap-2 flex-wrap">
                    {(['CS2', 'Dota2', 'FIFA', 'Other'] as GameType[]).map((game) => {
                      const isSelected = editedFavGames.includes(game);
                      return (
                        <button
                          key={game}
                          type="button"
                          onClick={() => toggleFavGame(game)}
                          className={`py-1.5 px-3 border rounded-sm text-xs font-mono font-bold transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-purple-500 bg-purple-500/10 text-white' 
                              : 'border-slate-800 text-slate-500 hover:border-slate-700'
                          }`}
                        >
                          {game === 'Other' ? 'Інше / Стріми' : game}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Platforms selection edit */}
                <div>
                  <label className="block text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-2 font-bold">Ігрові платформи</label>
                  <div className="flex gap-2 flex-wrap">
                    {['PC', 'PlayStation', 'Xbox', 'Mobile', 'Nintendo'].map((plat) => {
                      const isSelected = editedPlatforms.includes(plat);
                      return (
                        <button
                          key={plat}
                          type="button"
                          onClick={() => togglePlatform(plat)}
                          className={`py-1.5 px-3 border rounded-sm text-xs font-bold transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-purple-500 bg-purple-500/10 text-white' 
                              : 'border-slate-800 text-slate-500 hover:border-slate-700'
                          }`}
                        >
                          {plat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 flex gap-3 border-t border-slate-850">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-2 bg-[#09090b] border border-slate-800 text-slate-400 font-bold text-xs uppercase tracking-widest rounded-sm cursor-pointer"
                  >
                    Скасувати
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="flex-1 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/10"
                  >
                    Зберегти Зміни
                  </button>
                </div>
              </div>
            ) : (
              /* VIEW STATS & PREFERENCES */
              <div className="space-y-6">
                
                {/* Statistics Bento Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  
                  <div className="p-4 bg-[#121214] border border-slate-850 rounded-sm space-y-1">
                    <Trophy className="w-5 h-5 text-purple-400" />
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Перемоги</p>
                    <p className="text-xl font-mono font-black text-white">{user.winsCount || 0}</p>
                  </div>

                  <div className="p-4 bg-[#121214] border border-slate-850 rounded-sm space-y-1">
                    <Swords className="w-5 h-5 text-purple-400" />
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Зіграні матчі</p>
                    <p className="text-xl font-mono font-black text-white">{user.matchesPlayed || userTournaments.length * 3 + 2}</p>
                  </div>

                  <div className="p-4 bg-[#121214] border border-slate-850 rounded-sm space-y-1">
                    <Zap className="w-5 h-5 text-purple-400" />
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Поточний досвід</p>
                    <p className="text-xl font-mono font-black text-white">{userXp} XP</p>
                  </div>

                  <div className="p-4 bg-[#121214] border border-slate-850 rounded-sm space-y-1">
                    <Flame className="w-5 h-5 text-purple-400 animate-pulse" />
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Активність</p>
                    <p className="text-xl font-mono font-black text-green-400 uppercase text-xs">ONLINE</p>
                  </div>

                </div>

                {/* Profile detail cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Gamer Info Preferences */}
                  <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm space-y-4">
                    <div className="flex items-center gap-2 pb-2.5 border-b border-slate-850/65">
                      <Gamepad2 className="w-4.5 h-4.5 text-purple-400" />
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Ігрові Налаштування</h4>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-300">
                      <div className="flex justify-between py-1 border-b border-slate-850/40">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">Роль / Спеціальність:</span>
                        <span className="font-bold text-white uppercase tracking-wide">{user.preferences.preferredRole}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-850/40">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">Улюблені кубки:</span>
                        <span className="font-bold text-purple-400 font-mono text-[10px] uppercase">
                          {user.preferences.favoriteGames.join(', ')}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-850/40">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">Платформи:</span>
                        <span className="font-bold text-white">{user.preferences.platforms.join(', ')}</span>
                      </div>

                      {userClan && (
                        <div className="flex justify-between py-1 border-b border-slate-850/40">
                          <span className="text-slate-500 font-mono text-[10px] uppercase">Клан:</span>
                          <span className="font-bold text-green-400 uppercase tracking-wider">{userClan.name} [{userClan.tag}]</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Gamer Social handles */}
                  <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm space-y-4">
                    <div className="flex items-center gap-2 pb-2.5 border-b border-slate-850/65">
                      <Cpu className="w-4.5 h-4.5 text-purple-400" />
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Зв’язок та Нікнейми</h4>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-300">
                      <div className="flex justify-between py-1 border-b border-slate-850/40 items-center">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">Steam Нік:</span>
                        <span className="font-bold text-slate-200">
                          {user.preferences.steamNick ? (
                            <span className="font-mono">{user.preferences.steamNick}</span>
                          ) : (
                            <span className="text-[10px] text-slate-600 font-mono italic">Не вказано</span>
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-850/40 items-center">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">Discord Тікет:</span>
                        <span className="font-bold text-slate-200">
                          {user.preferences.discordNick ? (
                            <span className="font-mono text-indigo-400">{user.preferences.discordNick}</span>
                          ) : (
                            <span className="text-[10px] text-slate-600 font-mono italic">Не вказано</span>
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-850/40 items-center">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">Електронна пошта:</span>
                        <span className="font-mono text-[10px] text-slate-400">{user.email}</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Registered tournaments section */}
                <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm space-y-4">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-850/65">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4.5 h-4.5 text-purple-400" />
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Мої Активні Турніри ({userTournaments.length})</h4>
                    </div>
                    <span className="text-[8.5px] font-mono text-slate-550 uppercase">контроль надходжень та матчмейкінг</span>
                  </div>

                  {userTournaments.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {userTournaments.map(t => (
                        <div key={t.id} className="p-3.5 bg-[#09090b] border border-slate-850 rounded-sm space-y-2 text-left relative overflow-hidden">
                          <div className="absolute top-1 right-2 py-0.5 px-2 rounded-sm text-[8px] font-mono font-bold uppercase border bg-purple-500/10 text-purple-400 border-purple-500/20">
                            {t.game}
                          </div>
                          <span className="text-xs font-black text-white uppercase tracking-wider block pr-16">{t.title}</span>
                          <span className="text-[10px] font-mono text-slate-500 block">Дата кубку: {t.date} o {t.time}</span>
                          
                          <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[9px] font-mono font-bold">
                            <span className="text-slate-550 uppercase">Призові: {t.prizePool}</span>
                            <a href={t.discordLink} target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">DISCORD ЛОБІ →</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-[#09090b] rounded-sm p-4 border border-slate-850/40">
                      <Award className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Ви ще не зареєстровані на жоден турнір.</p>
                      <p className="text-[10px] text-slate-500 mt-1 uppercase font-mono max-w-md mx-auto leading-normal">
                        Перейдіть у меню "Турніри", виберіть актуальне змагання та запишіться першими, щоб почати виборювати цінні скіни та кубки!
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>

          {/* Right Column - Wheel of fortune, spins, quick ranks */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Gamers active level progress panel */}
            <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm text-left space-y-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Прогрес Рівня</span>
                <span className="text-[9px] font-mono font-black text-purple-400 uppercase">Оновлено</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-slate-400 uppercase font-black tracking-wider text-[10px]">Кібер Рівень:</span>
                  <span className="text-white font-black">{userLevel} (Легенда)</span>
                </div>

                {/* Progress bar */}
                <div className="relative pt-1 font-mono">
                  <div className="overflow-hidden h-2.5 text-xs flex rounded bg-slate-800">
                    <motion.div 
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-purple-600 to-indigo-500 rounded"
                      style={{ width: `${(userXp / 2500) * 100}%` }}
                      animate={{ width: `${(userXp / 2500) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 80 }}
                    />
                  </div>
                  <div className="flex justify-between font-bold text-[9px] text-slate-500 uppercase tracking-widest mt-2">
                    <span>{userXp % 2500}/2500 XP</span>
                    <span>наступний рівень</span>
                  </div>
                </div>

                <div className="pt-2 text-[9.5px] text-slate-500 font-medium font-sans leading-normal">
                  💡 Здобувайте очки XP, реєструючись на кубки, виграючи в лобі або крутячи фірмову рулетку!
                </div>
              </div>
            </div>

            {/* Daily spins interaction */}
            <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-850 mb-4">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Колесо Удачі GameBro</span>
                </div>
                {userSpins > 0 ? (
                  <span className="px-1.5 py-0.5 rounded-sm bg-purple-500/10 border border-purple-500/20 text-[8px] font-mono font-black text-purple-400">
                    {userSpins} Спінів
                  </span>
                ) : (
                  <span className="text-[8px] font-mono text-slate-600 font-bold uppercase">немає доступних</span>
                )}
              </div>

              <WheelOfFortune 
                userSpins={userSpins} 
                setUserSpins={onSpinsChange} 
                onAddXp={onXpChange} 
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

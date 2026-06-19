import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, Clock, Trophy, Users, Shield, ArrowRight, CheckCircle2, AlertTriangle, MessageSquare } from 'lucide-react';
import { Tournament } from '../types';

interface TournamentDetailsModalProps {
  tournament: Tournament;
  onClose: () => void;
  onRegisterTeam: (tournamentId: string, teamName: string) => void;
}

export default function TournamentDetailsModal({ tournament, onClose, onRegisterTeam }: TournamentDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'teams' | 'register'>('info');
  
  // Registration form state
  const [teamName, setTeamName] = useState('');
  const [captainDiscord, setCaptainDiscord] = useState('');
  const [roster, setRoster] = useState('');
  const [email, setEmail] = useState('');
  const [isRegisteredSuccess, setIsRegisteredSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) {
      setErrorMsg('Будь ласка, вкажіть назву команди');
      return;
    }
    if (!captainDiscord.trim()) {
      setErrorMsg('Будь ласка, вкажіть Discord тег капітана');
      return;
    }

    if (tournament.registeredTeams.length >= tournament.maxTeams) {
      setErrorMsg('Турнір уже заповнений!');
      return;
    }

    if (tournament.registeredTeams.some(t => t.toLowerCase() === teamName.trim().toLowerCase())) {
      setErrorMsg('Команда з такою назвою вже зареєстрована!');
      return;
    }

    onRegisterTeam(tournament.id, teamName.trim());
    setIsRegisteredSuccess(true);
    setTeamName('');
    setCaptainDiscord('');
    setRoster('');
    setEmail('');
    setErrorMsg('');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono">РЕЄСТРАЦІЯ</span>;
      case 'upcoming':
        return <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono">НЕЗАБАРОМ</span>;
      case 'ongoing':
        return <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono">МАТЧІ ІДУТЬ</span>;
      case 'completed':
        return <span className="bg-[#121214] text-slate-500 border border-slate-800 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono">ЗАВЕРШЕНO</span>;
      default:
        return null;
    }
  };

  const isFull = tournament.registeredTeams.length >= tournament.maxTeams;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="w-full max-w-2xl bg-[#121214] border border-slate-800 rounded-sm shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-2.5 py-0.5 rounded-sm bg-cyan-500/10 text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-widest border border-cyan-500/20">
                {tournament.game === 'CS2' ? 'CS 2' : tournament.game === 'Dota2' ? 'Dota 2' : tournament.game}
              </span>
              {getStatusBadge(tournament.status)}
            </div>
            <h3 className="text-xl sm:text-2xl font-sans font-black text-white uppercase tracking-tighter">
              {tournament.title}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-sm bg-[#09090b] border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Sub-Tabs */}
        <div className="flex border-b border-slate-850 bg-[#09090b] px-6">
          <button
            onClick={() => { setActiveTab('info'); setIsRegisteredSuccess(false); }}
            className={`py-3.5 px-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all cursor-pointer ${
              activeTab === 'info' 
                ? 'border-cyan-400 text-cyan-405 font-black' 
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Про лобі та правила
          </button>
          <button
            onClick={() => { setActiveTab('teams'); setIsRegisteredSuccess(false); }}
            className={`py-3.5 px-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'teams' 
                ? 'border-cyan-400 text-cyan-405 font-black' 
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <span>Вже в грі</span>
            <span className="bg-[#121214] text-slate-300 border border-slate-800 text-[10px] px-1.5 py-0.5 rounded-sm font-mono font-bold">
              {tournament.registeredTeams.length}/{tournament.maxTeams}
            </span>
          </button>
          
          {tournament.status === 'open' && (
            <button
              onClick={() => { setActiveTab('register'); setIsRegisteredSuccess(false); }}
              disabled={isFull}
              className={`py-3.5 px-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all cursor-pointer ${
                isFull ? 'opacity-40 cursor-not-allowed text-slate-500' : ''
              } ${
                activeTab === 'register' 
                  ? 'border-cyan-400 text-cyan-405 font-black' 
                  : isFull ? 'border-transparent' : 'border-transparent text-cyan-400/80 hover:text-cyan-400'
              }`}
            >
              🚀 Реєстрація
            </button>
          )}
        </div>

        {/* Scrollable Content wrapper */}
        <div className="p-6 overflow-y-auto flex-1 bg-[#0c0c0e]">
          
          {/* TAB 1: RULES & INFORMATION */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              {/* Quick specifications grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#121214] border border-slate-850 rounded-sm p-4">
                <div className="space-y-1.5 text-center sm:text-left">
                  <div className="flex items-center gap-1.5 text-slate-450 text-[10px] font-mono uppercase tracking-wider justify-center sm:justify-start">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Дата</span>
                  </div>
                  <p className="text-white font-bold font-sans text-xs sm:text-sm">{tournament.date}</p>
                </div>

                <div className="space-y-1.5 text-center sm:text-left">
                  <div className="flex items-center gap-1.5 text-slate-450 text-[10px] font-mono uppercase tracking-wider justify-center sm:justify-start">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Початок</span>
                  </div>
                  <p className="text-white font-bold font-sans text-xs sm:text-sm">{tournament.time} (КИЇВ)</p>
                </div>

                <div className="space-y-1.5 text-center sm:text-left">
                  <div className="flex items-center gap-1.5 text-slate-450 text-[10px] font-mono uppercase tracking-wider justify-center sm:justify-start">
                    <Trophy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Приз. фонд</span>
                  </div>
                  <p className="text-cyan-400 font-bold font-sans text-xs sm:text-sm">{tournament.prizePool}</p>
                </div>

                <div className="space-y-1.5 text-center sm:text-left">
                  <div className="flex items-center gap-1.5 text-slate-450 text-[10px] font-mono uppercase tracking-wider justify-center sm:justify-start">
                    <Shield className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Участь</span>
                  </div>
                  <p className="text-white font-bold font-sans text-xs sm:text-sm">{tournament.entryFee}</p>
                </div>
              </div>

              {/* Tournament structure details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#121214] border border-slate-850 rounded-sm">
                  <h4 className="text-[10px] font-mono uppercase text-slate-450 mb-2">Формат проведення</h4>
                  <p className="text-slate-200 text-xs sm:text-sm font-semibold">{tournament.format}</p>
                </div>
                <div className="p-4 bg-[#121214] border border-slate-850 rounded-sm">
                  <h4 className="text-[10px] font-mono uppercase text-slate-450 mb-2">Максимум команд</h4>
                  <p className="text-slate-200 text-xs sm:text-sm font-semibold">{tournament.maxTeams} команд в сітці</p>
                </div>
              </div>

              {/* Rules description block */}
              <div>
                <h4 className="text-[10px] font-mono uppercase text-slate-450 tracking-wider mb-2">Офіційний Регламент та Правила</h4>
                <div className="p-4 rounded-sm bg-[#121214] border border-slate-850 text-xs sm:text-sm text-slate-350 leading-relaxed whitespace-pre-line font-mono text-[11px]">
                  {tournament.rules}
                </div>
              </div>

              {/* Admin Discord Notice */}
              <div className="p-4 bg-cyan-550/5 border border-cyan-500/20 rounded-sm flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h5 className="text-xs font-bold text-cyan-400">Обов'язкова умова</h5>
                  <p className="text-xs text-slate-300 leading-normal">
                    Капітан кожної команди зобов'язаний зайти в голосовий чат нашої кімнати в Discord за 30 хвилин до старту турніру для проведення чек-іну та отримання серверного пароля.
                  </p>
                  <a 
                    href={tournament.discordLink} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300 mt-2 hover:underline tracking-wider uppercase font-mono"
                  >
                    <span>Перейти в наш Discord хаб</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: REGISTERED TEAMS LIST */}
          {activeTab === 'teams' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-mono uppercase text-slate-450">Список зареєстрованих команд</h4>
                <span className="text-[10px] text-slate-450 font-mono">
                  Слотів залишилось: <b className="text-cyan-400">{tournament.maxTeams - tournament.registeredTeams.length}</b>
                </span>
              </div>

              {tournament.registeredTeams.length === 0 ? (
                <div className="text-center py-10 bg-[#121214] border border-dashed border-slate-800 rounded-sm">
                  <p className="text-slate-550 text-xs uppercase tracking-wider">Немає зареєстрованих команд. Будь першим, хто подасть заявку!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tournament.registeredTeams.map((team, idx) => (
                    <div 
                      key={team + idx}
                      className="p-3.5 rounded-sm bg-[#121214] border border-slate-850 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-sm bg-cyan-500/10 text-cyan-405 border border-cyan-500/20 flex items-center justify-center font-mono text-xs font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-white font-bold text-sm tracking-wide">{team}</span>
                      </div>
                      <span className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-sm">
                        Підтверджено
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: REGISTRATION FORM */}
          {activeTab === 'register' && (
            <div className="space-y-4">
              {isRegisteredSuccess ? (
                <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-sm text-center space-y-3 animate-fade-in">
                  <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-sm w-fit mx-auto">
                    <CheckCircle2 className="w-8 h-8 animate-bounce" />
                  </div>
                  <h4 className="text-md font-bold text-white uppercase tracking-wider">Вітаємо, реєстрацію надіслано!</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Ваша команда була успішно додана списку учасників турніру. Не забудьте підключитись до нашого Discord розіграшу та лобі.
                  </p>
                  <button
                    onClick={() => setActiveTab('teams')}
                    className="mt-4 px-5 py-2.5 bg-white hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                  >
                    Подивитись список команд
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div className="p-3 bg-cyan-500/5 border border-cyan-500/20 rounded-sm flex items-start gap-2 text-cyan-300 mb-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="text-xs leading-normal font-sans">
                      Реєстрація триває до досягнення ліміту у <b>{tournament.maxTeams}</b> команд. Будь ласка, вказуйте реальний тег капітана для зв'язку в Discord та координування матчів.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5">
                      Назва команди <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Введіть гучну та неповторну назву"
                      className="w-full px-4 py-2.5 bg-[#09090b] border border-slate-850 focus:border-cyan-550 rounded-sm text-white outline-none transition-all placeholder:text-slate-600 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5">
                        Discord тег капітана <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={captainDiscord}
                        onChange={(e) => setCaptainDiscord(e.target.value)}
                        placeholder="Наприклад: gamebro_cap"
                        className="w-full px-4 py-2.5 bg-[#09090b] border border-slate-850 focus:border-cyan-550 rounded-sm text-white outline-none transition-all placeholder:text-slate-600 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5">
                        Email для комунікації
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="cap@gmail.com (не обов'язково)"
                        className="w-full px-4 py-2.5 bg-[#09090b] border border-slate-850 focus:border-cyan-550 rounded-sm text-white outline-none transition-all placeholder:text-slate-600 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-1.5">
                      Список гравців та їх Steam ID (або ростер)
                    </label>
                    <textarea
                      rows={3}
                      value={roster}
                      onChange={(e) => setRoster(e.target.value)}
                      placeholder="1. PlayerOne (STEAM_0:1:2345)&#10;2. PlayerTwo ...&#10;3. PlayerThree ..."
                      className="w-full px-4 py-2.5 bg-[#09090b] border border-slate-850 focus:border-cyan-550 rounded-sm text-white outline-none transition-all placeholder:text-slate-600 font-mono text-xs"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-rose-400 font-bold font-mono bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-sm">
                      ⚠️ {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('info')}
                      className="flex-1 px-4 py-2.5 bg-[#121214] border border-slate-800 hover:bg-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                    >
                      Повернутись
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:scale-[1.01] active:scale-[0.99] font-black text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-cyan-500/10"
                    >
                      Зареєструвати команду
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#0c0c0e] border-t border-slate-850 flex items-center justify-between px-6">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">GameBro UA © Esports Portal</span>
          <button 
            onClick={onClose}
            className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Закрити
          </button>
        </div>
      </motion.div>
    </div>
  );
}

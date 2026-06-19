import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Trophy, Calendar, Clock, Users, Trash2, Edit2, ShieldAlert, Sparkles, X, PlusCircle, Check, ArrowRight } from 'lucide-react';
import { Tournament, GameType, TournamentStatus } from '../types';

interface TournamentsProps {
  tournaments: Tournament[];
  isAdmin: boolean;
  onOpenDetails: (tournament: Tournament) => void;
  onAddTournament: (tournament: Tournament) => void;
  onEditTournament: (tournament: Tournament) => void;
  onDeleteTournament: (id: string) => void;
}

export default function Tournaments({
  tournaments,
  isAdmin,
  onOpenDetails,
  onAddTournament,
  onEditTournament,
  onDeleteTournament
}: TournamentsProps) {
  const [selectedGame, setSelectedGame] = useState<GameType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formGame, setFormGame] = useState<GameType>('CS2');
  const [formDate, setFormDate] = useState('');
  const [formTime, setFormTime] = useState('');
  const [formPrize, setFormPrize] = useState('');
  const [formMaxTeams, setFormMaxTeams] = useState(16);
  const [formFormat, setFormFormat] = useState('5v5 Single Elimination');
  const [formEntryFee, setFormEntryFee] = useState('Безкоштовно');
  const [formRules, setFormRules] = useState('');
  const [formDiscord, setFormDiscord] = useState('https://discord.gg/gamebroua');
  const [formStatus, setFormStatus] = useState<TournamentStatus>('open');

  const resetForm = () => {
    setFormTitle('');
    setFormGame('CS2');
    setFormDate('');
    setFormTime('');
    setFormPrize('');
    setFormMaxTeams(16);
    setFormFormat('5v5 Single Elimination');
    setFormEntryFee('Безкоштовно');
    setFormRules('');
    setFormDiscord('https://discord.gg/gamebroua');
    setFormStatus('open');
    setEditingId(null);
    setShowCreateForm(false);
  };

  const handleCreateOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    if (editingId) {
      // Find original one to preserve registered teams
      const original = tournaments.find(t => t.id === editingId);
      const updated: Tournament = {
        id: editingId,
        title: formTitle,
        game: formGame,
        date: formDate || new Date().toISOString().split('T')[0],
        time: formTime || '18:00',
        prizePool: formPrize || 'Гра на респект',
        status: formStatus,
        maxTeams: Number(formMaxTeams) || 16,
        registeredTeams: original ? original.registeredTeams : [],
        format: formFormat,
        entryFee: formEntryFee,
        rules: formRules || 'Організатор не описав індивідуальні правила. Гра за стандартним кіберспортивним регламентом.',
        discordLink: formDiscord
      };
      onEditTournament(updated);
    } else {
      const created: Tournament = {
        id: 't-custom-' + Date.now(),
        title: formTitle,
        game: formGame,
        date: formDate || new Date().toISOString().split('T')[0],
        time: formTime || '18:00',
        prizePool: formPrize || 'Узгоджується з адміном',
        status: 'open',
        maxTeams: Number(formMaxTeams) || 16,
        registeredTeams: [],
        format: formFormat,
        entryFee: formEntryFee,
        rules: formRules || 'Організатор поінформує у дискорді спільноти. Гра за правилами GameBro.ua.',
        discordLink: formDiscord
      };
      onAddTournament(created);
    }
    resetForm();
  };

  const startEdit = (t: Tournament) => {
    setEditingId(t.id);
    setFormTitle(t.title);
    setFormGame(t.game);
    setFormDate(t.date);
    setFormTime(t.time);
    setFormPrize(t.prizePool);
    setFormMaxTeams(t.maxTeams);
    setFormFormat(t.format);
    setFormEntryFee(t.entryFee);
    setFormRules(t.rules);
    setFormDiscord(t.discordLink);
    setFormStatus(t.status);
    setShowCreateForm(true);
    // Scroll smoothly to form view
    document.getElementById('tournaments-section-title')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filtering Logic
  const filteredTournaments = tournaments.filter(t => {
    const matchesGame = selectedGame === 'All' || t.game === selectedGame;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.format.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGame && matchesSearch;
  });

  const getStatusBadge = (status: TournamentStatus) => {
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

  return (
    <section id="tournaments" className="py-20 bg-[#09090b] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title area */}
        <div id="tournaments-section-title" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-4 animate-pulse">
              <Trophy className="w-3.5 h-3.5" />
              <span>Змагання GameBro UA</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tighter uppercase">
              Анонси та Лобі Турнірів
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-xl uppercase tracking-wider">
              Вибирай свою дисциплину, реєструй команду в один клік та розривай суперників на вітчизняній арені!
            </p>
          </div>

          {/* Admin Create Action */}
          {isAdmin && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (showCreateForm) resetForm();
                else setShowCreateForm(true);
              }}
              className="flex items-center gap-2 px-5 py-3 bg-white hover:bg-cyan-400 text-black rounded-sm text-xs font-bold uppercase tracking-widest cursor-pointer shadow-lg shadow-cyan-500/10 md:self-end"
            >
              {showCreateForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{showCreateForm ? 'Скасувати' : 'Створити Турнір'}</span>
            </motion.button>
          )}
        </div>

        {/* ADMIN FORM */}
        {isAdmin && showCreateForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-6 rounded-sm bg-[#121214] border border-slate-800 shadow-xl relative overflow-hidden"
          >
            {/* Ambient indicator */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 to-blue-500" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-cyan-500/10 text-cyan-400 rounded-sm">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h3 className="text-md sm:text-lg font-bold text-white uppercase tracking-wider font-mono">
                  {editingId ? 'Редагувати анонс турніру' : 'Створити новий анонс'}
                </h3>
              </div>
              <button 
                onClick={resetForm}
                className="p-1 rounded-sm bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrUpdate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Назва турніру *</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Наприклад: CS2 2v2 Aim Tournament #1"
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Дисципліна</label>
                  <select
                    value={formGame}
                    onChange={(e) => setFormGame(e.target.value as GameType)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none cursor-pointer"
                  >
                    <option value="CS2">CS 2</option>
                    <option value="Dota2">Dota 2</option>
                    <option value="FIFA">FIFA / EA FC</option>
                    <option value="Other">Інша гра</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Дата проведення</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Час початку (Київ)</label>
                  <input
                    type="text"
                    placeholder="18:00"
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Призовий фонд</label>
                  <input
                    type="text"
                    placeholder="5,000 ₴ + медалі"
                    value={formPrize}
                    onChange={(e) => setFormPrize(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Макс. команд</label>
                  <input
                    type="number"
                    value={formMaxTeams}
                    onChange={(e) => setFormMaxTeams(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Формат турніру</label>
                  <input
                    type="text"
                    placeholder="5v5 Single Elimination"
                    value={formFormat}
                    onChange={(e) => setFormFormat(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Умови та внесок</label>
                  <input
                    type="text"
                    placeholder="Безкоштовно"
                    value={formEntryFee}
                    onChange={(e) => setFormEntryFee(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Статус (Тільки для редагування)</label>
                  <select
                    disabled={!editingId}
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as TournamentStatus)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none disabled:opacity-40"
                  >
                    <option value="open">Реєстрація відкрита</option>
                    <option value="upcoming">Незабаром</option>
                    <option value="ongoing">У процесі матчів</option>
                    <option value="completed">Завершено</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Специфічні правила (Буде показано в описі)</label>
                <textarea
                  rows={4}
                  placeholder="Опишіть сюди регламент, правила матчів, овертаймів, які карти граються..."
                  value={formRules}
                  onChange={(e) => setFormRules(e.target.value)}
                  className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-xs sm:text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-500 mb-1">Посилання на Дискорд-турніру</label>
                <input
                  type="text"
                  value={formDiscord}
                  onChange={(e) => setFormDiscord(e.target.value)}
                  className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-white text-sm outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 font-bold uppercase tracking-widest text-xs rounded-sm transition-colors cursor-pointer"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-md"
                >
                  {editingId ? 'Оновити анонс' : 'Опублікувати'}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* FILTER BAR & SEARCH */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-sm bg-[#121214] border border-slate-800 mb-8 backdrop-blur-sm">
          {/* Tabs Filter */}
          <div className="flex flex-wrap items-center gap-1 w-full md:w-auto">
            {(['All', 'CS2', 'Dota2', 'FIFA', 'Other'] as const).map((game) => (
              <button
                key={game}
                onClick={() => setSelectedGame(game)}
                className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  selectedGame === game
                    ? 'bg-cyan-500 text-black font-black'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {game === 'All' ? 'Всі ігри' : game === 'CS2' ? 'CS 2' : game === 'Dota2' ? 'Dota 2' : game === 'FIFA' ? 'FIFA' : 'Інші'}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Шукати заголовок..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#09090b] border border-slate-800 focus:border-cyan-500 rounded-sm text-xs text-white outline-none placeholder:text-slate-750 font-mono"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-slate-500 hover:text-white text-xs font-mono"
              >
                скинути
              </button>
            )}
          </div>
        </div>

        {/* TOURNAMENTS GRID */}
        {filteredTournaments.length === 0 ? (
          <div className="py-16 text-center rounded-sm border border-dashed border-slate-800 bg-[#121214]/50">
            <div className="inline-flex p-4 rounded-full bg-slate-900 border border-slate-800 text-slate-500 mb-4">
              <Search className="w-8 h-8" />
            </div>
            <p className="text-slate-400 font-semibold mb-1">Нічого не знайдено за такими критеріями</p>
            <p className="text-slate-500 text-xs">Будь ласка, спробуйте змінити фільтри або введіть інший пошуковий запит.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTournaments.map((tournament) => {
              const isFull = tournament.registeredTeams.length >= tournament.maxTeams;
              const hasAvailableSlots = tournament.status === 'open' && !isFull;

              return (
                <motion.div
                  key={tournament.id}
                  layoutId={tournament.id}
                  className="flex flex-col justify-between p-6 rounded-sm bg-[#121214] border border-slate-800 hover:border-slate-700 transition-all group relative overflow-hidden"
                >
                  {/* Decorative Game gradient lines on the side */}
                  <div className={`absolute top-0 right-0 bottom-0 w-[3px] transition-all duration-300 ${
                    tournament.game === 'CS2' ? 'bg-cyan-500' :
                    tournament.game === 'Dota2' ? 'bg-blue-600' :
                    tournament.game === 'FIFA' ? 'bg-cyan-400' : 'bg-indigo-500'
                  }`} />

                  <div>
                    {/* Badge header */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#94A3B8] bg-[#09090b] px-2 py-0.5 rounded-sm border border-slate-800">
                        {tournament.game === 'CS2' ? 'Counter-Strike 2' : tournament.game === 'Dota2' ? 'Dota 2' : tournament.game === 'FIFA' ? 'FIFA / EA FC' : 'Інше'}
                      </span>
                      {getStatusBadge(tournament.status)}
                    </div>

                    {/* Title */}
                    <h3 className="text-md font-bold text-white uppercase tracking-wider mb-4 line-clamp-2 h-14 group-hover:text-cyan-400 transition-colors">
                      {tournament.title}
                    </h3>

                    {/* Meta Specifications */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2.5 text-slate-350 font-medium text-xs">
                        <Trophy className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>Пул: <b className="text-cyan-400 font-sans">{tournament.prizePool}</b></span>
                      </div>
                      
                      <div className="flex items-center gap-2.5 text-slate-400 text-xs">
                        <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>Дата: <b className="text-white">{tournament.date}</b></span>
                      </div>

                      <div className="flex items-center gap-2.5 text-slate-400 text-xs">
                        <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>Початок: <b className="text-white">{tournament.time}</b> (Київ)</span>
                      </div>

                      <div className="flex items-center gap-2.5 text-slate-400 text-xs">
                        <Users className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>
                          Учасники:{' '}
                          <b className="text-white">
                            {tournament.registeredTeams.length} / {tournament.maxTeams}
                          </b>{' '}
                          {isFull && <span className="text-rose-400 font-bold">(Full)</span>}
                        </span>
                      </div>
                    </div>

                    {/* Progressive Bar */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between text-[9px] text-slate-500 uppercase tracking-widest font-mono mb-1.5">
                        <span>Заповненість сітки</span>
                        <span>{Math.round((tournament.registeredTeams.length / tournament.maxTeams) * 100)}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#09090b] rounded-sm overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-sm transition-all duration-500"
                          style={{ width: `${Math.min(100, (tournament.registeredTeams.length / tournament.maxTeams) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="space-y-3">
                    <button
                      onClick={() => onOpenDetails(tournament)}
                      className={`w-full py-3 px-4 rounded-sm font-bold font-sans text-[11px] tracking-widest uppercase transition-all duration-200 cursor-pointer text-center flex items-center justify-center gap-1.5 ${
                        hasAvailableSlots
                          ? 'bg-cyan-500 text-black hover:bg-cyan-400 font-black'
                          : tournament.status === 'completed'
                          ? 'bg-slate-900 text-slate-450 hover:bg-[#0c0c0e] border border-slate-800 text-slate-400 hover:text-white'
                          : 'bg-cyan-500/5 text-cyan-400/80 border border-cyan-500/10 hover:bg-cyan-500/10'
                      }`}
                    >
                      <span>
                        {hasAvailableSlots 
                          ? 'До деталей та Реєстрації' 
                          : tournament.status === 'completed' 
                          ? 'Подивитись підсумки' 
                          : 'Ознайомитись з регламентом'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {/* Admin Actions */}
                    {isAdmin && (
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                        <button
                          onClick={() => startEdit(tournament)}
                          className="flex-1 py-2 bg-[#09090b] hover:bg-[#0c0c0e] text-cyan-400 hover:text-cyan-350 font-bold text-[10px] uppercase tracking-widest rounded-sm border border-slate-800 transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>Змінити</span>
                        </button>
                        <button
                          onClick={() => onDeleteTournament(tournament.id)}
                          className="py-2 px-3 bg-rose-500/10 hover:bg-rose-500/25 text-rose-400 hover:text-rose-350 font-bold text-[10px] uppercase rounded-sm border border-rose-500/20 transition-colors cursor-pointer flex items-center justify-center"
                          title="Видалити турнір"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
        
      </div>
    </section>
  );
}

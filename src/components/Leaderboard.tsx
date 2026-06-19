import React from 'react';
import { Trophy, Crown, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { PlayerRanking } from '../types';
import { INITIAL_LEADERBOARD } from '../data';

interface LeaderboardProps {
  userXp: number;
  onViewAll: () => void;
}

export default function Leaderboard({ userXp, onViewAll }: LeaderboardProps) {
  // Generate the current state list of rankings from static + user XP state
  const getRankings = (): PlayerRanking[] => {
    return INITIAL_LEADERBOARD.map(player => {
      if (player.isCurrentUser) {
        return {
          ...player,
          xp: userXp,
          rank: userXp >= 2850 ? 1 : userXp >= 2420 ? 2 : userXp >= 2100 ? 3 : userXp >= 1890 ? 4 : userXp >= 1750 ? 5 : 12
        };
      }
      return player;
    }).sort((a, b) => b.xp - a.xp);
  };

  const rankings = getRankings();

  return (
    <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col justify-between h-full">
      
      {/* Header row */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-black text-white uppercase tracking-widest font-sans">ТОП ГРАВЦІВ МІСЯЦЯ</h3>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-1">індивідуальний залік</p>
        </div>
        <button 
          onClick={onViewAll}
          className="text-[9px] font-black uppercase tracking-wider text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>УСІ РЕЙТИНГИ</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Ranks List */}
      <div className="space-y-3 flex-grow overflow-y-auto no-scrollbar max-h-[290px] pr-1">
        {rankings.map((player, idx) => {
          const isMe = player.isCurrentUser;
          const displayRank = isMe ? player.rank : (idx + 1);

          return (
            <div 
              key={player.username}
              className={`flex items-center justify-between p-2 rounded-sm border transition-all duration-300 ${
                isMe 
                  ? 'bg-purple-950/40 border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.1)]' 
                  : 'bg-[#09090b] border-slate-850 hover:border-slate-800'
              }`}
            >
              {/* Left Rank and Player Meta row */}
              <div className="flex items-center gap-2.5">
                {/* Rank Number Circle */}
                <div className="w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-black">
                  {displayRank === 1 ? (
                    <Crown className="w-4 h-4 text-yellow-400 animate-bounce" />
                  ) : (
                    <span className={isMe ? "text-purple-400" : "text-slate-500"}>
                      {displayRank}
                    </span>
                  )}
                </div>

                {/* Avatar with gradient border */}
                <div className="relative">
                  <img 
                    src={player.avatarUrl} 
                    alt={player.username} 
                    className={`w-7.5 h-7.5 rounded-full object-cover border ${
                      isMe ? 'border-purple-500' : 'border-slate-800'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  {displayRank === 1 && (
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-450 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                    </span>
                  )}
                </div>

                {/* User Info */}
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    <span className={`text-[11px] font-black ${isMe ? "text-purple-300" : "text-white"}`}>
                      {player.username}
                    </span>
                    {player.xp > 2000 && (
                      <ShieldCheck className="w-3 h-3 text-purple-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                    {displayRank <= 3 ? 'Елітарний Гравець' : 'Союзний боєць'}
                  </p>
                </div>
              </div>

              {/* Right: XP display */}
              <div className="text-right">
                <span className={`text-[10px] font-black font-mono tracking-wide ${isMe ? 'text-purple-450' : 'text-slate-400'}`}>
                  {player.xp}
                </span>
                <span className="text-[8px] font-bold text-slate-600 font-mono ml-0.5 uppercase">XP</span>
                
                {isMe && (
                  <p className="text-[8px] text-purple-500 font-mono animate-pulse mt-0.5">ВАС ОБРАНО</p>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Leaderboard Call block */}
      <div className="mt-4 pt-3.5 border-t border-slate-850 text-center flex items-center justify-between">
        <span className="text-[8px] text-slate-500 uppercase tracking-widest font-mono font-bold">ОНОВЛЕННЯ КОЖНУ ГОДИНУ</span>
        <span className="text-[8px] text-purple-500 uppercase tracking-widest font-mono font-bold flex items-center gap-1.5 anim-pulse">
          <Sparkles className="w-3 h-3" />
          СЕЗОН 4
        </span>
      </div>

    </div>
  );
}

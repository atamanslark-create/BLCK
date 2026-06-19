import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Star, Sparkles, Trophy, Award, Disc3 } from 'lucide-react';

interface WheelOfFortuneProps {
  onAddXp: (amount: number) => void;
  userSpins: number;
  setUserSpins: (val: number) => void;
}

const REWARDS = [
  { text: 'VIP XP', label: '+500 XP', isXp: true, val: 500, color: '#a855f7' }, // Purple
  { text: 'Скін', label: 'M4A4 Neo-Noir', isXp: false, val: 0, color: '#ec4899' },  // Pink
  { text: '500 Coins', label: '500 монеток', isXp: false, val: 0, color: '#eab308' }, // Yellow
  { text: 'Статус в Discord', label: 'Роль Discord PRO', isXp: false, val: 0, color: '#3b82f6' }, // Blue
  { text: '200 XP', label: '+200 XP', isXp: true, val: 200, color: '#a855f7' }, // Purple
  { text: '200 XP', label: '+200 XP', isXp: true, val: 200, color: '#a855f7' }, // Purple
  { text: 'Статус в Discord', label: 'Фанатська Роль', isXp: false, val: 0, color: '#3b82f6' }, // Blue
  { text: 'Нічого', label: 'Спробуй завтра', isXp: false, val: 0, color: '#64748b' } // Slate
];

export default function WheelOfFortune({ onAddXp, userSpins, setUserSpins }: WheelOfFortuneProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState<typeof REWARDS[0] | null>(null);
  const [showPrizeModal, setShowPrizeModal] = useState(false);
  const [explainModal, setExplainModal] = useState(false);

  const spinWheel = () => {
    if (isSpinning || userSpins <= 0) return;

    setIsSpinning(true);
    setUserSpins(userSpins - 1);
    setPrize(null);

    // Pick random slice index (0 to 7)
    const prizeIndex = Math.floor(Math.random() * REWARDS.length);
    const selectedPrize = REWARDS[prizeIndex];

    // Align rotation angle:
    // Slices are 45 degrees wide. Center of slice is (360 - index * 45) + offset.
    // spin extra 5-7 full circles (1800 - 2520 deg)
    const baseRotation = 360 * 6;
    const sliceAngle = 45;
    const targetAngle = baseRotation + (360 - prizeIndex * sliceAngle) - 22.5; // center of slice
    
    setRotation(targetAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setPrize(selectedPrize);
      setShowPrizeModal(true);

      // If they won XP, dynamically add it to user XP state
      if (selectedPrize.isXp && selectedPrize.val > 0) {
        onAddXp(selectedPrize.val);
      }
    }, 4100); // Wait for transition animation to complete
  };

  const handleResetSpins = () => {
    setUserSpins(1);
    setPrize(null);
  };

  return (
    <div className="p-6 bg-[#121214] border border-slate-800 rounded-sm shadow-xl flex flex-col items-center justify-between h-full relative">
      
      {/* Header */}
      <div className="w-full text-center mb-4">
        <div className="flex items-center justify-center gap-1.5">
          <Star className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <h3 className="text-sm font-black text-white uppercase tracking-widest">КОЛЕСО УДАЧІ</h3>
          <Star className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
        </div>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-1">щоденний безкоштовний спін</p>
      </div>

      {/* Wheel Visual Canvas Container */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-4 select-none">
        
        {/* Outer Purple Glowing Ring */}
        <div className="absolute inset-0 rounded-full border-[6px] border-purple-500/20 shadow-[0_0_25px_rgba(168,85,247,0.25)] animate-pulse pointer-events-none" />
        
        {/* Pointer Arrow on top */}
        <div className="absolute top-[-8px] left-[50%] -translate-x-1/2 z-30 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]">
          <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-purple-500" />
        </div>

        {/* Spinning Segment Circle */}
        <div 
          className="w-full h-full rounded-full overflow-hidden relative shadow-[inset_0_0_40px_rgba(0,0,0,0.9)]"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? 'transform 4s cubic-bezier(0.1, 0.8, 0.3, 1)' : 'none',
            background: '#09090b',
            border: '4px solid #1e1b4b'
          }}
        >
          {/* Slices Overlay */}
          {REWARDS.map((reward, i) => (
            <div 
              key={i}
              className="absolute top-0 right-0 w-[144px] h-[144px] sm:w-[155px] sm:h-[155px] origin-bottom-left"
              style={{
                top: 0,
                left: '50%',
                transform: `rotate(${i * 45}deg)`,
                borderLeft: '1px solid rgba(168,85,247,0.15)'
              }}
            >
              {/* Rewards label rotated inside segment */}
              <div 
                className="absolute top-8 left-[-16px] w-24 text-center transform -rotate-112 select-none pointer-events-none"
                style={{ transform: 'rotate(67.5deg)' }}
              >
                <p className="text-[8px] font-black tracking-widest text-white uppercase truncate px-0.5" style={{ color: reward.color }}>
                  {reward.text}
                </p>
                <p className="text-[7px] text-slate-400 font-mono font-bold mt-0.5">
                  {reward.isXp ? reward.label : 'GIFT'}
                </p>
              </div>
            </div>
          ))}

          {/* Slices divider lines */}
          <div className="absolute inset-0 pointer-events-none">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <div 
                key={angle}
                className="absolute top-1/2 left-0 w-full h-[1px] bg-purple-500/10 origin-center"
                style={{ transform: `translateY(-50%) rotate(${angle}deg)` }}
              />
            ))}
          </div>

        </div>

        {/* Wheel Center Button (Trigger) */}
        <button
          onClick={spinWheel}
          disabled={isSpinning || userSpins <= 0}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full flex flex-col items-center justify-center z-20 shadow-[0_0_15px_rgba(0,0,0,0.8)] border-[3px] border-purple-500/80 transition-all duration-300 ${
            isSpinning || userSpins === 0
              ? 'bg-slate-900 cursor-not-allowed opacity-90'
              : 'bg-black hover:bg-purple-950 text-white cursor-pointer hover:border-purple-400 scale-100 active:scale-95'
          }`}
        >
          <p className="text-[9px] font-black uppercase tracking-wider">{isSpinning ? '...' : 'КРУТИТИ'}</p>
          <Disc3 className={`w-4 h-4 text-purple-400 mt-1 ${isSpinning ? 'animate-spin' : ''}`} />
        </button>

      </div>

      {/* Footer descriptor counts */}
      <div className="w-full text-center space-y-3.5 pt-2">
        <p className="text-[11px] font-black text-slate-300">
          У тебе <span className="text-purple-400 text-sm font-black mx-1 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-sm">{userSpins}</span> безкоштовний спін на день
        </p>
        
        <div className="flex flex-row items-center justify-center gap-1.5">
          <button
            onClick={() => setExplainModal(true)}
            className="px-5 py-2 hover:bg-slate-800 text-[9px] font-black uppercase tracking-wider text-slate-400 border border-slate-800 hover:text-white rounded-sm transition-all cursor-pointer"
          >
            ЯК ЦЕ ПРАЦЮЄ?
          </button>
          {userSpins === 0 && (
            <button
              onClick={handleResetSpins}
              className="px-5 py-2 bg-purple-500/10 hover:bg-purple-500/20 text-[9px] font-black uppercase tracking-wider text-purple-400 border border-purple-500/20 rounded-sm transition-all cursor-pointer"
            >
              Оновити спіни ⚡
            </button>
          )}
        </div>
      </div>

      {/* PRIZE CONGRATS MODAL */}
      {showPrizeModal && prize && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm p-6 bg-[#0c0c0e] border border-purple-500/30 rounded-sm text-center shadow-2xl relative"
          >
            {/* Confetti light glow effect in background */}
            <div className="absolute inset-0 bg-radial-gradient from-purple-500/10 via-transparent to-transparent pointer-events-none" />

            <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-400">
              <Trophy className="w-8 h-8 animate-bounce" />
            </div>

            <h3 className="text-lg font-black text-white uppercase tracking-widest font-sans">ВІТАЄМО З ВИГРАШЕМ!</h3>
            <p className="text-xs text-slate-500 tracking-wider uppercase font-mono mt-1">Твій щасливий приз приземлився</p>

            <div className="my-6 p-4 bg-[#121214] border border-purple-500/20 rounded-sm">
              <h4 className="text-xl font-black text-purple-405 font-sans" style={{ color: prize.color }}>
                {prize.text === 'Нічого' ? 'О ні! Нічого :(' : prize.text}
              </h4>
              <p className="text-xs font-mono font-bold text-slate-400 mt-1 uppercase tracking-widest">{prize.label}</p>
            </div>

            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              {prize.text === 'Нічого' 
                ? 'Не засмучуйся! Випробуй долю після відновлення спіну або онови його.' 
                : 'Вашу ком’юніті нагороду успішно нараховано! Якщо ви отримали XP, ваш рівень у рейтингу зріс. Для ролей напишіть нашому боту в Discord.'
              }
            </p>

            <button
              onClick={() => setShowPrizeModal(false)}
              className="w-full py-3 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/15"
            >
              Забрати нагороду 🎁
            </button>
          </motion.div>
        </div>
      )}

      {/* HOW IT WORKS EXPLAIN MODAL */}
      {explainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-sm p-6 bg-[#0c0c0e] border border-slate-800 rounded-sm">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-3.5 text-center">Як працює Колесо Удачі?</h3>
            
            <div className="space-y-3.5 text-xs text-slate-400 leading-relaxed text-left">
              <p>
                1. Кожен зареєстрований гравець GameBro UA отримує <b>1 БЕЗКОШТОВНИЙ спін щодня</b>.
              </p>
              <p>
                2. Серед нагород є досвід <b>(+200 XP або +500 VIP XP)</b>, який миттєво прокачує ваш профіль та піднімає вас у загальній таблиці лідерів.
              </p>
              <p>
                3. Ви також можете виграти цінні <b>Esports монети</b>, рідкісні <b>скіни CS2/Dota 2</b> або лімітовані <b>ролі та кольори для Discord-каналу</b>.
              </p>
              <p>
                4. Щоб оновити спін заздалегідь, скористайтесь кнопкою <i>"Оновити коїни та спіни ⚡"</i>.
              </p>
            </div>

            <button
              onClick={() => setExplainModal(false)}
              className="w-full mt-6 py-2.5 bg-[#121214] border border-slate-800 text-slate-400 font-bold text-xs uppercase tracking-widest rounded-sm hover:text-white transition-all cursor-pointer"
            >
              Зрозуміло
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

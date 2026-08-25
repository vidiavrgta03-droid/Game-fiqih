import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Flag, Sparkles } from 'lucide-react';
import { Player } from '../types';

interface TugOfWarArenaProps {
  ropePosition: number; // -4 (P1 win) to +4 (P2 win), 0 is center
  maxSteps?: number; // default 4
  player1: Player;
  player2: Player;
  activePlayerId: 'player1' | 'player2';
  lastMoveDirection?: 'left' | 'right' | null;
  isGameOver?: boolean;
  winner?: Player | 'draw' | null;
}

export const TugOfWarArena: React.FC<TugOfWarArenaProps> = ({
  ropePosition,
  maxSteps = 4,
  player1,
  player2,
  activePlayerId,
  lastMoveDirection = null,
  isGameOver = false,
  winner = null,
}) => {
  // Percentage offset: ropePosition ranges from -maxSteps to +maxSteps.
  // We clamp between -maxSteps and +maxSteps.
  const clampedPosition = Math.max(-maxSteps, Math.min(maxSteps, ropePosition));
  // Convert position to percentage shift (-35% to +35%)
  const percentageShift = (clampedPosition / maxSteps) * 35;

  return (
    <div id="tug-of-war-arena-container" className="w-full bg-white rounded-3xl p-4 sm:p-6 border-2 border-slate-200/80 shadow-lg overflow-hidden relative">
      {/* Dynamic Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#10b981 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
      />
      
      {/* Arena Header: Status / Territory Balance */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#10b981] animate-pulse shadow-sm" />
          <span className="text-xs sm:text-sm font-extrabold text-emerald-800 uppercase tracking-wide">
            {player1.name} <span className="text-emerald-600 font-semibold">(Tim Hijau)</span>
          </span>
        </div>

        {/* Center Tension / Position Readout */}
        <div className="px-3.5 py-1 rounded-full bg-slate-100/90 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-2 shadow-xs">
          {ropePosition === 0 ? (
            <span className="text-amber-700 flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Posisi Tali Seimbang (Tengah)
            </span>
          ) : ropePosition < 0 ? (
            <span className="text-emerald-700 flex items-center gap-1 font-bold">
              ⬅ Condong ke {player1.name} ({Math.abs(ropePosition)} Langkah)
            </span>
          ) : (
            <span className="text-sky-700 flex items-center gap-1 font-bold">
              Condong ke {player2.name} ({ropePosition} Langkah) ➡
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-extrabold text-sky-800 uppercase tracking-wide">
            {player2.name} <span className="text-sky-600 font-semibold">(Tim Biru)</span>
          </span>
          <div className="w-3 h-3 rounded-full bg-[#0284c7] animate-pulse shadow-sm" />
        </div>
      </div>

      {/* Main Tug-of-War Stage */}
      <div className="relative z-10 w-full h-48 sm:h-56 bg-gradient-to-b from-emerald-50/40 via-amber-50/20 to-sky-50/40 rounded-2xl border border-slate-200/90 flex items-center justify-center overflow-hidden px-2 sm:px-6 shadow-inner">
        
        {/* Arena Floor / Boundary Lines */}
        <div className="absolute inset-0 flex justify-between pointer-events-none px-6 sm:px-14">
          {/* Victory Zone Marker Left (Green) */}
          <div className="h-full flex flex-col items-center justify-between py-2 border-r-2 border-dashed border-emerald-400 opacity-60">
            <span className="text-[9px] sm:text-[10px] uppercase font-extrabold text-emerald-700 tracking-wider">
              GARIS MENANG
            </span>
            <span className="text-[9px] uppercase font-bold text-emerald-600">
              TIM HIJAU
            </span>
          </div>

          {/* Center Mark */}
          <div className="h-full flex flex-col items-center justify-between py-2 border-r-2 border-dashed border-amber-400 opacity-60">
            <span className="text-[9px] uppercase font-bold text-amber-800">
              TENGAH ARENA
            </span>
            <span className="text-[9px] font-mono font-bold text-amber-700">
              0
            </span>
          </div>

          {/* Victory Zone Marker Right (Blue) */}
          <div className="h-full flex flex-col items-center justify-between py-2 border-l-2 border-dashed border-sky-400 opacity-60">
            <span className="text-[9px] sm:text-[10px] uppercase font-extrabold text-sky-700 tracking-wider">
              GARIS MENANG
            </span>
            <span className="text-[9px] uppercase font-bold text-sky-600">
              TIM BIRU
            </span>
          </div>
        </div>

        {/* Step Ticks Indicator on Arena Bottom */}
        <div className="absolute bottom-2 left-16 right-16 flex justify-between items-center opacity-60 px-2 pointer-events-none">
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((step) => (
            <div key={step} className="flex flex-col items-center">
              <div 
                className={`w-1 rounded-full ${
                  step === 0 ? 'bg-amber-500 h-3 w-1.5' : step < 0 ? 'bg-emerald-500 h-2' : 'bg-sky-500 h-2'
                }`} 
              />
              <span className="text-[8px] text-slate-500 font-mono font-bold">{step}</span>
            </div>
          ))}
        </div>

        {/* The Entire Tug of War Unit (Player 1 + Rope + Player 2) moves with smooth physics */}
        <motion.div
          className="w-full flex items-center justify-between relative px-2 sm:px-6"
          animate={{
            x: `${percentageShift}%`,
          }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 15,
            mass: 1.2,
          }}
        >
          {/* Character Left (Pemain 1 - Tim Hijau) */}
          <motion.div 
            className="flex flex-col items-center relative z-20"
            animate={{
              rotate: lastMoveDirection === 'left' ? [-4, -8, -4] : [-2, 0, -2],
              scale: activePlayerId === 'player1' ? [1, 1.05, 1] : 1,
            }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
          >
            {/* Player 1 Tag / Turn Highlight */}
            {activePlayerId === 'player1' && !isGameOver && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-7 px-2.5 py-0.5 rounded-full bg-[#10b981] text-white font-extrabold text-[10px] uppercase shadow-md flex items-center gap-1"
              >
                <span>Menarik!</span>
              </motion.div>
            )}

            {/* Avatar Frame & SVG Player 1 */}
            <div className="relative flex flex-col items-center">
              <svg viewBox="0 0 100 120" className="w-20 sm:w-28 h-24 sm:h-32 drop-shadow-md">
                {/* Head & Islamic Peci / Songkok */}
                <circle cx="42" cy="28" r="14" fill="#FDBA74" />
                {/* Green Peci / Cap */}
                <path d="M28 22 Q42 12 56 22 L56 16 Q42 8 28 16 Z" fill="#047857" stroke="#064E3B" strokeWidth="1.5" />
                {/* Eyes & Smile */}
                <circle cx="48" cy="26" r="2" fill="#1E293B" />
                <path d="M44 32 Q48 36 52 32" stroke="#9A3412" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                
                {/* Body / Green Uniform leaning backward */}
                <path d="M30 42 L55 42 L50 82 L25 80 Z" fill="#10B981" stroke="#047857" strokeWidth="1.5" />
                {/* Islamic Vest/Collar */}
                <path d="M38 42 L42 60 L48 42 Z" fill="#ECFDF5" />
                
                {/* Strained Arms Pulling Rope */}
                <path d="M36 50 L68 58 L85 58" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M32 54 L62 62 L80 60" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" fill="none" />

                {/* Legs in pulling brace position */}
                {/* Back leg */}
                <path d="M28 80 L14 110 L8 112" stroke="#065F46" strokeWidth="8" strokeLinecap="round" fill="none" />
                {/* Front leg planted */}
                <path d="M48 82 L38 112 L44 114" stroke="#047857" strokeWidth="8" strokeLinecap="round" fill="none" />
                {/* Shoes */}
                <ellipse cx="8" cy="112" rx="6" ry="3" fill="#0F172A" />
                <ellipse cx="44" cy="114" rx="6" ry="3" fill="#0F172A" />
              </svg>
              <div className="mt-[-6px] bg-emerald-600 text-white px-3 py-0.5 rounded-full font-bold text-xs shadow-sm">
                Skor: {player1.score}
              </div>
            </div>
          </motion.div>

          {/* Central Rope with Center Flag & Step Markers */}
          <div className="flex-1 relative flex items-center justify-center mx-2">
            {/* The Natural Hemp Rope */}
            <div className="w-full h-3.5 sm:h-4 bg-[#8b5e3c] rounded-full shadow-md relative overflow-hidden">
              {/* Rope Braided Texture */}
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, #451a03 0, #451a03 3px, transparent 3px, transparent 6px)'
                }}
              />
            </div>

            {/* Central Gold Indicator Line on Rope */}
            <div className="absolute w-1.5 h-10 bg-amber-400 rounded-full shadow-sm z-10" />

            {/* Central Red Ribbon Flag Marker */}
            <motion.div 
              className="absolute flex flex-col items-center z-30"
              animate={{
                rotate: lastMoveDirection === 'left' ? -15 : lastMoveDirection === 'right' ? 15 : 3,
                y: [0, -2, 0],
              }}
              transition={{ duration: 0.4 }}
            >
              {/* Ribbon Flag Box */}
              <div className="w-7 h-10 bg-red-600 rounded-sm shadow-md flex items-center justify-center border border-red-700">
                <div className="w-1 h-7 bg-white/40 rounded-full" />
              </div>
            </motion.div>
          </div>

          {/* Character Right (Pemain 2 - Tim Biru) */}
          <motion.div 
            className="flex flex-col items-center relative z-20"
            animate={{
              rotate: lastMoveDirection === 'right' ? [4, 8, 4] : [2, 0, 2],
              scale: activePlayerId === 'player2' ? [1, 1.05, 1] : 1,
            }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
          >
            {/* Player 2 Tag / Turn Highlight */}
            {activePlayerId === 'player2' && !isGameOver && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-7 px-2.5 py-0.5 rounded-full bg-[#0284c7] text-white font-extrabold text-[10px] uppercase shadow-md flex items-center gap-1"
              >
                <span>Menarik!</span>
              </motion.div>
            )}

            {/* Avatar Frame & SVG Player 2 */}
            <div className="relative flex flex-col items-center">
              <svg viewBox="0 0 100 120" className="w-20 sm:w-28 h-24 sm:h-32 drop-shadow-md">
                {/* Head & Islamic Peci / Sport Cap */}
                <circle cx="58" cy="28" r="14" fill="#FED7AA" />
                {/* Blue Peci / Cap */}
                <path d="M44 22 Q58 12 72 22 L72 16 Q58 8 44 16 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
                {/* Eyes & Smile */}
                <circle cx="52" cy="26" r="2" fill="#1E293B" />
                <path d="M48 32 Q52 36 56 32" stroke="#9A3412" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                
                {/* Body / Blue Uniform leaning backward to right */}
                <path d="M45 42 L70 42 L75 80 L50 82 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
                {/* Islamic Vest / Collar */}
                <path d="M52 42 L58 60 L62 42 Z" fill="#F0F9FF" />
                
                {/* Strained Arms Pulling Rope */}
                <path d="M64 50 L32 58 L15 58" stroke="#FED7AA" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M68 54 L38 62 L20 60" stroke="#FED7AA" strokeWidth="6" strokeLinecap="round" fill="none" />

                {/* Legs in pulling brace position */}
                {/* Front leg planted */}
                <path d="M52 82 L62 112 L56 114" stroke="#075985" strokeWidth="8" strokeLinecap="round" fill="none" />
                {/* Back leg stretched */}
                <path d="M72 80 L86 110 L92 112" stroke="#0369A1" strokeWidth="8" strokeLinecap="round" fill="none" />
                {/* Shoes */}
                <ellipse cx="56" cy="114" rx="6" ry="3" fill="#0F172A" />
                <ellipse cx="92" cy="112" rx="6" ry="3" fill="#0F172A" />
              </svg>
              <div className="mt-[-6px] bg-sky-600 text-white px-3 py-0.5 rounded-full font-bold text-xs shadow-sm">
                Skor: {player2.score}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Arena Footer: Victory Indicator if someone reached threshold */}
      {isGameOver && winner && (
        <div className="mt-3 py-2.5 px-4 rounded-xl bg-amber-100 border-2 border-amber-400 text-center flex items-center justify-center gap-2 text-amber-900 font-extrabold text-sm shadow-sm">
          <Trophy className="w-5 h-5 text-amber-600" />
          {winner === 'draw' ? (
            <span>Hasil Akhir: Tali Seimbang (Pertandingan Seri)!</span>
          ) : (
            <span>Tali Berhasil Ditarik ke Garis Kemenangan {winner.name}!</span>
          )}
        </div>
      )}
    </div>
  );
};

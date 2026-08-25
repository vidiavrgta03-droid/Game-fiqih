import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Swords, Play, BookOpen, Sparkles, HelpCircle } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface StartScreenProps {
  onStartGame: (p1Name: string, p2Name: string) => void;
  onOpenStudyGuide: () => void;
  onOpenRules: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onStartGame,
  onOpenStudyGuide,
  onOpenRules,
}) => {
  const [player1Name, setPlayer1Name] = useState<string>('Ahmad');
  const [player2Name, setPlayer2Name] = useState<string>('Fatimah');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playWhistle();
    onStartGame(
      player1Name.trim() || 'Pemain 1',
      player2Name.trim() || 'Pemain 2'
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 text-slate-900 pb-8 animate-fade-in">
      {/* Hero Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center bg-white p-6 sm:p-10 rounded-3xl border-2 border-slate-200/90 border-t-8 border-t-[#10b981] shadow-xl relative overflow-hidden"
      >
        {/* Dynamic Background Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#10b981 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-xs uppercase tracking-wider mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Game Edukasi Fikih Kelas 1 SMP
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-2 text-slate-900">
            THAHARAH TUG OF WAR
          </h2>
          <h3 className="text-lg sm:text-xl font-bold text-emerald-700 mb-3">
            Tarik Tambang Fikih — Uji Pengetahuan Fikihmu!
          </h3>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Ayo adu ketangkasan ilmu bersuci (thaharah)! Jawab soal seputar wudhu, najis, hadas, tayamum, dan mandi wajib dengan benar untuk menarik tali tambang ke garis kemenangan timmu!
          </p>
        </div>
      </motion.div>

      {/* Setup Players Form & Team Cards */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Player 1 Card (Tim Hijau) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-3xl bg-white border-4 border-[#10b981] shadow-lg relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center font-extrabold text-lg text-emerald-700">
                P1
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-600 text-white shadow-xs">
                  TIM HIJAU (SISI KIRI)
                </span>
                <h4 className="text-base font-bold text-slate-800 mt-1">Pemain 1</h4>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="input-player-1" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Pemain 1:
                </label>
                <input
                  id="input-player-1"
                  type="text"
                  required
                  maxLength={15}
                  value={player1Name}
                  onChange={(e) => setPlayer1Name(e.target.value)}
                  placeholder="Masukkan nama pemain 1..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FDFCF8] border-2 border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-sm font-semibold outline-none transition-all"
                />
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
                <span>🎯 Setiap jawaban benar menarik tali ke arah kiri (Tim Hijau).</span>
              </div>
            </div>
          </motion.div>

          {/* Player 2 Card (Tim Biru) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-3xl bg-white border-4 border-[#0284c7] shadow-lg relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 border border-sky-300 flex items-center justify-center font-extrabold text-lg text-sky-700">
                P2
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-600 text-white shadow-xs">
                  TIM BIRU (SISI KANAN)
                </span>
                <h4 className="text-base font-bold text-slate-800 mt-1">Pemain 2</h4>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="input-player-2" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Pemain 2:
                </label>
                <input
                  id="input-player-2"
                  type="text"
                  required
                  maxLength={15}
                  value={player2Name}
                  onChange={(e) => setPlayer2Name(e.target.value)}
                  placeholder="Masukkan nama pemain 2..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FDFCF8] border-2 border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-slate-800 text-sm font-semibold outline-none transition-all"
                />
              </div>

              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-800 font-medium flex items-center gap-2">
                <span>🎯 Setiap jawaban benar menarik tali ke arah kanan (Tim Biru).</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Rules & Study Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Format: <strong>10 Ronde</strong> | <strong>20 Detik</strong> per Soal | Pembahasan Fikih Lengkap</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-start-read-guide"
              type="button"
              onClick={onOpenStudyGuide}
              className="text-emerald-700 hover:text-emerald-800 font-bold underline flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" /> Pelajari Materi Thaharah
            </button>
            <span>•</span>
            <button
              id="btn-start-read-rules"
              type="button"
              onClick={onOpenRules}
              className="text-amber-700 hover:text-amber-800 font-bold underline flex items-center gap-1 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" /> Cara Bermain
            </button>
          </div>
        </div>

        {/* Big Start Button */}
        <div className="flex justify-center pt-2">
          <button
            id="btn-start-game-submit"
            type="submit"
            className="w-full sm:w-auto px-12 py-4 rounded-2xl bg-[#10b981] hover:bg-emerald-600 text-white font-black text-lg sm:text-xl flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Play className="w-6 h-6 fill-white" />
            <span>Mulai Pertandingan Tarik Tambang</span>
          </button>
        </div>
      </form>
    </div>
  );
};

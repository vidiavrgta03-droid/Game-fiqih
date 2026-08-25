import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Clock, User, Award, BookOpen, AlertCircle } from 'lucide-react';
import { Question, Player } from '../types';
import { soundManager } from '../utils/audio';

interface QuestionCardProps {
  question: Question;
  roundNumber: number;
  totalRounds: number;
  activePlayer: Player;
  onSelectOption: (optionKey: 'A' | 'B' | 'C' | 'D') => void;
  onTimeOut: () => void;
  isLocked: boolean;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  roundNumber,
  totalRounds,
  activePlayer,
  onSelectOption,
  onTimeOut,
  isLocked,
  selectedOption,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(20);

  // Timer logic
  useEffect(() => {
    setTimeLeft(20);
  }, [question.id, roundNumber]);

  useEffect(() => {
    if (isLocked) return;

    if (timeLeft <= 0) {
      soundManager.playWrong();
      onTimeOut();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 5 && next > 0) {
          soundManager.playTick();
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isLocked, onTimeOut]);

  // Keyboard shortcut listener for A, B, C, D or 1, 2, 3, 4
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLocked) return;
      const key = e.key.toUpperCase();
      if (key === 'A' || key === '1') onSelectOption('A');
      else if (key === 'B' || key === '2') onSelectOption('B');
      else if (key === 'C' || key === '3') onSelectOption('C');
      else if (key === 'D' || key === '4') onSelectOption('D');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLocked, onSelectOption]);

  const isGreen = activePlayer.team === 'green';
  const progressPercent = (timeLeft / 20) * 100;
  const isUrgent = timeLeft <= 5;

  const difficultyColors = {
    mudah: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    sedang: 'bg-amber-100 text-amber-800 border-amber-300',
    menantang: 'bg-rose-100 text-rose-800 border-rose-300',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-white rounded-3xl border border-slate-200/90 border-t-8 border-t-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6 sm:p-8 text-slate-900 relative overflow-hidden"
    >
      {/* Top Header: Turn & Round Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
        
        {/* Active Player Turn Banner */}
        <div className="flex items-center gap-3">
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-md font-extrabold text-xs tracking-wider uppercase border border-amber-200">
            PERTANYAAN
          </span>
          <p className="text-base sm:text-lg font-bold text-slate-800 italic">
            Giliran: <span className={isGreen ? 'text-emerald-700' : 'text-sky-700'}>{isGreen ? 'Tim Hijau' : 'Tim Biru'} ({activePlayer.name})</span>
          </p>
        </div>

        {/* Round & Difficulty Info */}
        <div className="flex items-center gap-2">
          {/* Round Badge */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
            <Award className="w-4 h-4 text-amber-500" />
            <span>
              RONDE <strong className="text-slate-900 text-sm font-extrabold">{roundNumber < 10 ? `0${roundNumber}` : roundNumber}</strong> / {totalRounds}
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            {question.category}
          </span>

          <span
            className={`px-2.5 py-1 rounded-xl text-xs font-bold border capitalize ${
              difficultyColors[question.difficulty]
            }`}
          >
            {question.difficulty}
          </span>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="mb-6 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
        <div className="flex items-center justify-between text-xs font-bold mb-1.5">
          <span className="text-slate-600 flex items-center gap-1.5">
            <Clock className={`w-4 h-4 ${isUrgent ? 'text-rose-500 animate-bounce' : 'text-amber-500'}`} />
            Sisa Waktu Menjawab
          </span>
          <span className={`font-mono text-sm ${isUrgent ? 'text-rose-600 font-black animate-pulse' : 'text-emerald-700 font-extrabold'}`}>
            {timeLeft}s
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden p-0.5">
          <motion.div
            className={`h-full rounded-full transition-all duration-300 ${
              isUrgent
                ? 'bg-rose-500'
                : timeLeft <= 10
                ? 'bg-amber-400'
                : 'bg-[#10b981]'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Text */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
          {question.question}
        </h2>
      </div>

      {/* 4 Options Grid (A, B, C, D) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {question.options.map((option) => {
          const isSelected = selectedOption === option.key;

          return (
            <button
              id={`btn-option-${option.key}`}
              key={option.key}
              disabled={isLocked}
              onClick={() => onSelectOption(option.key)}
              className={`relative flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer disabled:cursor-not-allowed group ${
                isSelected
                  ? isGreen
                    ? 'border-emerald-500 bg-emerald-50 shadow-[0_4px_0_#10b981]'
                    : 'border-sky-500 bg-sky-50 shadow-[0_4px_0_#0284c7]'
                  : 'bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/60 text-slate-700'
              }`}
            >
              {/* Option Key Badge (A, B, C, D) */}
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-base shrink-0 border-2 transition-all ${
                  isSelected
                    ? isGreen
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-600 border-slate-200 group-hover:border-emerald-500 group-hover:text-emerald-600'
                }`}
              >
                {option.key}
              </div>

              {/* Option Text */}
              <div className={`flex-1 text-sm sm:text-base font-semibold leading-snug ${
                isSelected 
                  ? isGreen ? 'text-emerald-950 font-bold' : 'text-sky-950 font-bold'
                  : 'text-slate-800'
              }`}>
                {option.text}
              </div>
            </button>
          );
        })}
      </div>

      {/* Helpful shortcut hint for students */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1.5 text-slate-600 font-medium">
          <AlertCircle className="w-4 h-4 text-amber-500" />
          Pilih salah satu jawaban dengan benar untuk menarik tali tambang!
        </span>
        <span className="hidden sm:inline-block font-medium text-slate-500">
          💡 Tips: Bisa tekan tombol A, B, C, atau D pada keyboard
        </span>
      </div>
    </motion.div>
  );
};

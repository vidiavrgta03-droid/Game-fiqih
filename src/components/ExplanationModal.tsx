import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Clock, ArrowRight, BookOpen, MoveLeft, MoveRight } from 'lucide-react';
import { Question, Player } from '../types';

interface ExplanationModalProps {
  isCorrect: boolean;
  isTimeOut: boolean;
  selectedAnswer: 'A' | 'B' | 'C' | 'D' | null;
  question: Question;
  activePlayer: Player;
  opponentPlayer: Player;
  isLastRoundOrGameOver: boolean;
  onNext: () => void;
}

export const ExplanationModal: React.FC<ExplanationModalProps> = ({
  isCorrect,
  isTimeOut,
  selectedAnswer,
  question,
  activePlayer,
  opponentPlayer,
  isLastRoundOrGameOver,
  onNext,
}) => {
  const isP1 = activePlayer.id === 'player1';
  const correctOption = question.options.find((o) => o.key === question.correctAnswer);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[90vh]"
      >
        {/* Banner Status */}
        <div
          className={`p-5 flex items-center gap-4 border-b ${
            isCorrect
              ? 'bg-[#10b981] text-white'
              : isTimeOut
              ? 'bg-amber-500 text-white'
              : 'bg-rose-600 text-white'
          }`}
        >
          {isCorrect ? (
            <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
          ) : isTimeOut ? (
            <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
              <Clock className="w-7 h-7 text-white" />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
              <XCircle className="w-7 h-7 text-white" />
            </div>
          )}

          <div>
            <h3 className="text-lg sm:text-xl font-black">
              {isCorrect
                ? 'MASYAALLAH, JAWABAN BENAR!'
                : isTimeOut
                ? 'WAKTU HABIS!'
                : 'JAWABAN BELUM TEPAT'}
            </h3>
            <p className="text-xs sm:text-sm text-white/90 mt-0.5">
              {isCorrect ? (
                <span>
                  <strong>{activePlayer.name}</strong> berhasil menarik tali 1 langkah ke timnya!
                </span>
              ) : (
                <span>
                  Tali bergerak 1 langkah ke arah lawan (<strong>{opponentPlayer.name}</strong>).
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Modal Body / Explanation */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-sm bg-white">
          {/* Tug Movement Visualization Pill */}
          <div
            className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-bold ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-rose-50 border-rose-300 text-rose-800'
            }`}
          >
            <span className="flex items-center gap-1.5 font-bold">
              {isCorrect ? (
                isP1 ? <MoveLeft className="w-4 h-4 text-emerald-600" /> : <MoveRight className="w-4 h-4 text-sky-600" />
              ) : (
                isP1 ? <MoveRight className="w-4 h-4 text-sky-600" /> : <MoveLeft className="w-4 h-4 text-emerald-600" />
              )}
              Pergerakan Tali Tambang:
            </span>
            <span>
              {isCorrect
                ? `+1 Langkah ke ${activePlayer.name} (${activePlayer.team === 'green' ? 'Hijau' : 'Biru'})`
                : `+1 Langkah ke ${opponentPlayer.name} (${opponentPlayer.team === 'green' ? 'Hijau' : 'Biru'})`}
            </span>
          </div>

          {/* Correct Answer Display */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="text-xs font-bold text-slate-500 mb-1.5 flex items-center justify-between">
              <span>Kunci Jawaban yang Benar:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold border border-emerald-300">
                Pilihan {question.correctAnswer}
              </span>
            </div>
            <p className="text-slate-800 font-bold text-sm sm:text-base">
              {correctOption?.text}
            </p>
          </div>

          {/* Fiqh Explanation (Pembahasan) */}
          <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-1.5 uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-amber-600" />
              Pembahasan Materi Fikih:
            </div>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
              {question.explanation}
            </p>
          </div>
        </div>

        {/* Modal Footer / Next Button */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            id="btn-next-round"
            autoFocus
            onClick={onNext}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#10b981] hover:bg-emerald-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-transform active:scale-95 cursor-pointer"
          >
            <span>{isLastRoundOrGameOver ? 'Lihat Hasil Akhir Pertandingan' : 'Lanjut ke Ronde Berikutnya'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

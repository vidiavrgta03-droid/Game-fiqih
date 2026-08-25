import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Home, CheckCircle, XCircle, ChevronDown, ChevronUp, BookCheck, Award, Sparkles } from 'lucide-react';
import { Player, RoundRecord } from '../types';
import { soundManager } from '../utils/audio';

interface ResultScreenProps {
  player1: Player;
  player2: Player;
  winner: Player | 'draw';
  roundRecords: RoundRecord[];
  ropePosition: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  player1,
  player2,
  winner,
  roundRecords,
  ropePosition,
  onPlayAgain,
  onGoHome,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    // Sound & Confetti blast on result screen
    soundManager.playVictory();

    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#10B981', '#0284C7', '#F59E0B', '#1E293B'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#10B981', '#0284C7', '#F59E0B', '#1E293B'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const isDraw = winner === 'draw';

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 text-slate-900 pb-12 animate-fade-in">
      {/* Top Victory Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-amber-300 border-t-8 border-t-amber-400 shadow-xl text-center relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-xs sm:text-sm uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-500" />
            MASYAALLAH! PERMAINAN SELESAI
          </div>

          {/* Winner Title */}
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 mb-2 flex items-center justify-center gap-3">
            {isDraw ? (
              <span className="text-slate-800">
                HASIL AKHIR: PERTANDINGAN SERI!
              </span>
            ) : (
              <span className="text-amber-700 flex items-center gap-2">
                <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-amber-500 drop-shadow-sm" />
                🏆 PEMENANG: {winner.name.toUpperCase()}
              </span>
            )}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto font-medium">
            {isDraw
              ? 'Kedua pemain memiliki kekuatan fikih yang sangat seimbang!'
              : `Selamat kepada ${winner.name} (${winner.team === 'green' ? 'Tim Hijau' : 'Tim Biru'}) yang berhasil menguasai materi Thaharah!`}
          </p>

          {/* Motivational Quote Mandated */}
          <div className="mt-4 p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold max-w-lg mx-auto italic shadow-xs">
            “Hebat! Terus belajar Fikih agar semakin memahami tata cara bersuci yang benar.”
          </div>
        </div>
      </motion.div>

      {/* Side-by-Side Player Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Player 1 Card (Green) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className={`p-5 rounded-2xl border-4 relative overflow-hidden bg-white shadow-md ${
            winner !== 'draw' && winner.id === 'player1'
              ? 'border-[#10b981] bg-emerald-50/40'
              : 'border-slate-200'
          }`}
        >
          {winner !== 'draw' && winner.id === 'player1' && (
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold flex items-center gap-1 shadow-sm">
              <Award className="w-3.5 h-3.5" /> JUARA 1
            </div>
          )}

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center font-black text-xl text-emerald-700">
              P1
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-emerald-800">{player1.name}</h3>
              <p className="text-xs font-bold text-slate-500">TIM HIJAU</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#FDFCF8] p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500">Jawaban Benar</div>
              <div className="text-lg sm:text-xl font-black text-emerald-600">{player1.correctAnswers}</div>
            </div>
            <div className="bg-[#FDFCF8] p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500">Jawaban Salah</div>
              <div className="text-lg sm:text-xl font-black text-rose-600">{player1.wrongAnswers}</div>
            </div>
            <div className="bg-[#FDFCF8] p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500">Skor Akhir</div>
              <div className="text-lg sm:text-xl font-black text-amber-600">{player1.score}</div>
            </div>
          </div>
        </motion.div>

        {/* Player 2 Card (Blue) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className={`p-5 rounded-2xl border-4 relative overflow-hidden bg-white shadow-md ${
            winner !== 'draw' && winner.id === 'player2'
              ? 'border-[#0284c7] bg-sky-50/40'
              : 'border-slate-200'
          }`}
        >
          {winner !== 'draw' && winner.id === 'player2' && (
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-sky-600 text-white text-[11px] font-extrabold flex items-center gap-1 shadow-sm">
              <Award className="w-3.5 h-3.5" /> JUARA 1
            </div>
          )}

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 border border-sky-300 flex items-center justify-center font-black text-xl text-sky-700">
              P2
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-sky-800">{player2.name}</h3>
              <p className="text-xs font-bold text-slate-500">TIM BIRU</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#FDFCF8] p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500">Jawaban Benar</div>
              <div className="text-lg sm:text-xl font-black text-emerald-600">{player2.correctAnswers}</div>
            </div>
            <div className="bg-[#FDFCF8] p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500">Jawaban Salah</div>
              <div className="text-lg sm:text-xl font-black text-rose-600">{player2.wrongAnswers}</div>
            </div>
            <div className="bg-[#FDFCF8] p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500">Skor Akhir</div>
              <div className="text-lg sm:text-xl font-black text-amber-600">{player2.score}</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons: Main Lagi & Kembali ke Menu */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <button
          id="btn-play-again"
          onClick={onPlayAgain}
          className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-[#10b981] hover:bg-emerald-600 text-white font-black text-base flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-500/25 transition-transform active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Main Lagi (Acak Soal Baru)</span>
        </button>

        <button
          id="btn-back-to-menu"
          onClick={onGoHome}
          className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border-2 border-slate-200 flex items-center justify-center gap-2.5 shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <Home className="w-5 h-5 text-slate-500" />
          <span>Kembali ke Menu Utama</span>
        </button>
      </div>

      {/* Review All Questions Section */}
      <div className="mt-8 bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-lg">
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <BookCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
              Evaluasi & Pembahasan Seluruh Soal ({roundRecords.length} Ronde)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Klik soal untuk melihat pembahasan</span>
        </div>

        <div className="space-y-3">
          {roundRecords.map((record, index) => {
            const isExpanded = expandedIndex === index;
            const answeringPlayer = record.activePlayer === 'player1' ? player1 : player2;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-[#FDFCF8] overflow-hidden transition-all"
              >
                <button
                  id={`btn-review-item-${index}`}
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-emerald-50/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {record.isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-600">Ronde {record.roundNumber}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-extrabold ${
                            record.activePlayer === 'player1'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-sky-100 text-sky-800 border border-sky-300'
                          }`}
                        >
                          {answeringPlayer.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                          {record.question.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 line-clamp-2">
                        {record.question.question}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-slate-400 mt-1">
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-600" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-4 bg-white border-t border-slate-200 text-xs sm:text-sm space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-slate-500 block mb-1 font-medium">Jawaban Dipilih:</span>
                        <span className={`font-bold ${record.isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {record.selectedAnswer
                            ? `Pilihan ${record.selectedAnswer}: ${
                                record.question.options.find((o) => o.key === record.selectedAnswer)?.text
                              }`
                            : 'Waktu Habis (Tidak Menjawab)'}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-slate-500 block mb-1 font-medium">Kunci Jawaban Benar:</span>
                        <span className="font-bold text-emerald-700">
                          Pilihan {record.question.correctAnswer}:{' '}
                          {record.question.options.find((o) => o.key === record.question.correctAnswer)?.text}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-slate-700 leading-relaxed text-xs">
                      <strong className="text-amber-900 block mb-1 uppercase tracking-wider">Pembahasan Fikih:</strong>
                      {record.question.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

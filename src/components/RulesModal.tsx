import React from 'react';
import { motion } from 'motion/react';
import { X, HelpCircle, CheckCircle, Clock, Award, Swords, ArrowRightLeft } from 'lucide-react';

interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ onClose }) => {
  const rules = [
    {
      icon: <Swords className="w-5 h-5 text-emerald-600" />,
      title: '1. Dua Pemain & Dua Tim',
      description: 'Permainan dimainkan oleh 2 orang siswa. Pemain 1 mewakili TIM HIJAU (sisi kiri) dan Pemain 2 mewakili TIM BIRU (sisi kanan).'
    },
    {
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      title: '2. Waktu & Giliran Bergantian',
      description: 'Pemain menjawab soal secara bergantian setiap ronde. Disediakan waktu 20 detik untuk memilih jawaban A, B, C, atau D.'
    },
    {
      icon: <ArrowRightLeft className="w-5 h-5 text-emerald-600" />,
      title: '3. Dinamika Tarik Tambang',
      description: '• Jawaban BENAR: Tali bergerak 1 langkah ke arah pemain yang menjawab.\n• Jawaban SALAH / WAKTU HABIS: Tali bergerak 1 langkah ke arah tim lawan.'
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-sky-600" />,
      title: '4. Pembahasan Edukatif',
      description: 'Setelah setiap soal dijawab, akan langsung muncul pembahasan fikih yang lengkap agar siswa memahami hukum dan dalilnya.'
    },
    {
      icon: <Award className="w-5 h-5 text-amber-500" />,
      title: '5. Penentuan Pemenang (10 Ronde)',
      description: '• Menang Instan: Jika tali berhasil ditarik mencapai Garis Kemenangan.\n• Akhir Ronde 10: Pemain yang posisinya paling mendekati garis kemenangan lawan keluar sebagai juara.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#10b981] border-b border-emerald-600 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white">
                Aturan & Cara Bermain
              </h3>
              <p className="text-xs text-white/90">
                Thaharah Tug of War — Tarik Tambang Fikih SMP
              </p>
            </div>
          </div>

          <button
            id="btn-close-rules"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 bg-[#FDFCF8]">
          {rules.map((rule, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-3.5 shadow-xs"
            >
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 shrink-0">
                {rule.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 mb-1">
                  {rule.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line font-medium">
                  {rule.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#10b981] hover:bg-emerald-600 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer"
          >
            Mengerti & Siap Bermain
          </button>
        </div>
      </motion.div>
    </div>
  );
};

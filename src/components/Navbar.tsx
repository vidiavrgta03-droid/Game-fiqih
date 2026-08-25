import React from 'react';
import { Volume2, VolumeX, BookOpen, HelpCircle, Swords } from 'lucide-react';

interface NavbarProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenRules: () => void;
  onOpenStudyGuide: () => void;
  onGoHome?: () => void;
  showHomeBtn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  isMuted,
  onToggleMute,
  onOpenRules,
  onOpenStudyGuide,
  onGoHome,
  showHomeBtn = false,
}) => {
  return (
    <header className="w-full bg-[#10b981] text-white shadow-md sticky top-0 z-40 px-4 sm:px-8 py-3.5">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div 
          onClick={onGoHome}
          className={`flex items-center gap-3.5 ${showHomeBtn ? 'cursor-pointer hover:opacity-95' : ''}`}
        >
          <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-inner shrink-0">
            <Swords className="w-6 h-6 text-[#10b981]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                THAHARAH TUG OF WAR
              </h1>
              <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-emerald-50 border border-white/30 backdrop-blur-sm">
                Fikih SMP
              </span>
            </div>
            <p className="text-xs text-emerald-100 font-medium tracking-wide">
              Uji Pengetahuan Bersuci — Tarik Tambang 2 Pemain
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-open-study-guide"
            onClick={onOpenStudyGuide}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold backdrop-blur-sm border border-white/20 transition-all shadow-sm cursor-pointer"
            title="Ringkasan Materi Thaharah"
          >
            <BookOpen className="w-4 h-4 text-emerald-100" />
            <span className="hidden md:inline">Materi Thaharah</span>
          </button>

          <button
            id="btn-open-rules"
            onClick={onOpenRules}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold backdrop-blur-sm border border-white/20 transition-all shadow-sm cursor-pointer"
            title="Aturan Main"
          >
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span className="hidden md:inline">Aturan</span>
          </button>

          <button
            id="btn-toggle-sound"
            onClick={onToggleMute}
            className={`p-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              isMuted
                ? 'bg-rose-500/20 text-rose-100 border-rose-300/40 hover:bg-rose-500/30'
                : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
            }`}
            title={isMuted ? 'Aktifkan Suara' : 'Matikan Suara'}
            aria-label={isMuted ? 'Aktifkan Suara' : 'Matikan Suara'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};

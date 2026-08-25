import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, BookOpen, Droplets, ShieldAlert, Sparkles, HandMetal, Waves, Search } from 'lucide-react';
import { STUDY_TOPICS } from '../data/studyNotes';

interface StudyGuideModalProps {
  onClose: () => void;
}

export const StudyGuideModal: React.FC<StudyGuideModalProps> = ({ onClose }) => {
  const [activeTopicId, setActiveTopicId] = useState<string>(STUDY_TOPICS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeTopic = STUDY_TOPICS.find((t) => t.id === activeTopicId) || STUDY_TOPICS[0];

  const filteredTopics = STUDY_TOPICS.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.points.some((p) => p.label.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets className="w-4 h-4 text-sky-600" />;
      case 'ShieldAlert': return <ShieldAlert className="w-4 h-4 text-amber-600" />;
      case 'HandMetal': return <HandMetal className="w-4 h-4 text-emerald-600" />;
      case 'Waves': return <Waves className="w-4 h-4 text-teal-600" />;
      default: return <Sparkles className="w-4 h-4 text-amber-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        className="w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#10b981] border-b border-emerald-600 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white flex items-center gap-2">
                Ringkasan Materi Fikih: Bab Thaharah (Bersuci)
              </h3>
              <p className="text-xs text-white/90">
                Panduan belajar resmi tingkat Kelas 1 SMP
              </p>
            </div>
          </div>

          <button
            id="btn-close-study-guide"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-3 bg-[#FDFCF8] border-b border-slate-200 px-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari materi (misal: najis mughallazhah, 6 rukun wudhu, tayamum)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        {/* Main Content: Sidebar + Detail Panel */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-white">
          {/* Topics List (Sidebar) */}
          <div className="w-full md:w-72 bg-[#FDFCF8] border-r border-slate-200 p-3 overflow-y-auto space-y-1.5 shrink-0">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-2 py-1">
              Topik Pembahasan
            </div>
            {filteredTopics.map((topic) => {
              const isActive = topic.id === activeTopic.id;
              return (
                <button
                  id={`btn-topic-${topic.id}`}
                  key={topic.id}
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`w-full p-3 rounded-2xl text-left flex items-center gap-3 text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-900 border-2 border-emerald-500 shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100/70 border border-transparent'
                  }`}
                >
                  <div className="p-1.5 rounded-xl bg-white border border-slate-200 shrink-0">
                    {getIcon(topic.icon)}
                  </div>
                  <div className="flex-1 truncate">{topic.title}</div>
                </button>
              );
            })}
          </div>

          {/* Topic Detail View */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-white">
            <div>
              <div className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 mb-2">
                {activeTopic.badge}
              </div>
              <h4 className="text-lg sm:text-2xl font-black text-slate-900">
                {activeTopic.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed bg-[#FDFCF8] p-4 rounded-2xl border border-slate-200 font-medium">
                {activeTopic.summary}
              </p>
            </div>

            <div className="space-y-3">
              {activeTopic.points.map((pt, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs"
                >
                  <div className="font-extrabold text-xs sm:text-sm text-amber-800 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    {pt.label}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed font-medium">
                    {pt.description}
                  </p>
                  {pt.details && pt.details.length > 0 && (
                    <ul className="list-disc list-inside text-xs text-emerald-800 space-y-1 pl-2 pt-2 border-t border-slate-100 font-medium">
                      {pt.details.map((detail, dIdx) => (
                        <li key={dIdx}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-[#FDFCF8] border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <span className="font-medium">Pelajari materi ini dengan cermat untuk memenangkan Tarik Tambang Fikih!</span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#10b981] hover:bg-emerald-600 text-white font-extrabold text-xs shadow-md transition-colors cursor-pointer"
          >
            Tutup Materi
          </button>
        </div>
      </motion.div>
    </div>
  );
};


import React from 'react';
import { LevelConfig } from '../types';

interface EducationPanelProps {
  level: LevelConfig | null;
}

const EducationPanel: React.FC<EducationPanelProps> = ({ level }) => {
  if (!level || !level.learningTopic) {
    return (
      <div className="bg-slate-950 p-6 flex flex-col items-center justify-center h-full text-slate-500">
        <span className="text-4xl mb-2">📚</span>
        <p>Menunggu data materi...</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 rounded-lg overflow-hidden h-full flex flex-col border border-slate-800 shadow-inner">
      <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
        <span className="text-cyan-400 font-bold flex items-center gap-2">
          <span className="text-xl">📘</span> {level.learningTopic.title}
        </span>
        <span className="text-[10px] text-slate-500 uppercase tracking-widest">Materi</span>
      </div>
      
      <div className="p-5 overflow-y-auto flex-grow text-sm md:text-base leading-relaxed text-slate-300">
        <div className="mb-4 p-3 bg-cyan-950/30 border-l-4 border-cyan-500 rounded-r">
          <p className="italic text-cyan-200">"{level.learningTopic.content}"</p>
        </div>
        
        <h4 className="font-bold text-white mb-2 mt-4">Tantangan Level Ini:</h4>
        <ul className="list-disc pl-5 space-y-2 text-slate-400">
          <li>
            Gunakan maksimal <span className="text-yellow-400 font-bold">{level.maxCommands} blok</span> kode.
          </li>
          <li>
            Kumpulkan <span className="text-yellow-400 font-bold">{level.items.length} Energi Core</span> sebelum mencapai tujuan.
          </li>
          <li>
            Perhatikan pola rintangan dan gunakan logika untuk menghindarinya.
          </li>
        </ul>

        <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-500 text-center font-mono">
          RoboLogic Academy v2.0 - Educational Module
        </div>
      </div>
    </div>
  );
};

export default EducationPanel;

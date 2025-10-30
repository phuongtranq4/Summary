
import React from 'react';
import { AnalysisType } from '../types';

interface ActionToolbarProps {
  onActionSelect: (action: AnalysisType) => void;
  activeType: AnalysisType | null;
  isLoading: boolean;
}

const actions: { id: AnalysisType; label: string }[] = [
  { id: 'summary', label: 'Tóm Tắt' },
  { id: 'outline', label: 'Dàn Ý' },
  { id: 'keyPoints', label: 'Điểm Chính' },
  { id: 'infographic', label: 'Infographic' },
];

const ActionToolbar: React.FC<ActionToolbarProps> = ({ onActionSelect, activeType, isLoading }) => {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3 p-1 bg-slate-800/60 rounded-full mb-4">
      {actions.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => onActionSelect(id)}
          disabled={isLoading}
          className={`px-3 sm:px-4 py-2 text-sm sm:text-base font-medium rounded-full transition-all duration-300 ${
            activeType === id
              ? 'bg-cyan-600 text-white shadow-md'
              : 'bg-transparent text-slate-300 hover:bg-slate-700/50'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default ActionToolbar;

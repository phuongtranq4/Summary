
import React from 'react';
import { AnalysisResult, AnalysisType, InfographicItem } from '../types';
import ActionToolbar from './ActionToolbar';
import Infographic from './Infographic';

interface OutputPanelProps {
  isLoading: boolean;
  error: string | null;
  result: AnalysisResult | null;
  activeType: AnalysisType | null;
  onActionSelect: (action: AnalysisType) => void;
  hasAnalyzed: boolean;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <svg className="animate-spin h-10 w-10 text-cyan-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="text-slate-400 text-lg">AI đang phân tích, vui lòng chờ trong giây lát...</p>
  </div>
);

const InitialState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8">
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 mb-4">
      <path d="M12 20h.01"></path><path d="M12 4h.01"></path><path d="M4 12h.01"></path><path d="M20 12h.01"></path><path d="M8.5 15.5h.01"></path><path d="M15.5 8.5h.01"></path><path d="M8.5 8.5h.01"></path><path d="M15.5 15.5h.01"></path>
    </svg>
    <h2 className="text-2xl font-bold text-slate-400 mb-2">Bảng phân tích</h2>
    <p className="text-slate-500">Kết quả tóm tắt và các công cụ phân tích sẽ xuất hiện ở đây.</p>
  </div>
);

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    // A simple markdown-like renderer for newlines and bullet points
    const lines = content.split('\n').map((line, i) => {
        line = line.trim();
        if (line.startsWith('- ') || line.startsWith('* ')) {
            return <li key={i} className="ml-5 list-disc">{line.substring(2)}</li>;
        }
        if (line === '') {
            return <br key={i} />;
        }
        return <p key={i}>{line}</p>;
    });

    return <div className="prose prose-invert prose-p:text-slate-300 prose-li:text-slate-300 whitespace-pre-wrap">{lines}</div>;
};


const OutputPanel: React.FC<OutputPanelProps> = ({ isLoading, error, result, activeType, onActionSelect, hasAnalyzed }) => {
  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>;
    if (!result || !activeType) return <InitialState />;

    if (activeType === 'infographic') {
      return <Infographic data={result as InfographicItem[]} />;
    }
    
    return <MarkdownRenderer content={result as string} />;
  };

  return (
    <div className="flex flex-col h-full bg-slate-800/50 p-4 sm:p-6 rounded-2xl border border-slate-700">
      {hasAnalyzed && !error && (
        <ActionToolbar onActionSelect={onActionSelect} activeType={activeType} isLoading={isLoading} />
      )}
      <div className={`flex-grow overflow-y-auto pr-2 ${hasAnalyzed ? '' : 'flex items-center justify-center'}`}>
        {renderContent()}
      </div>
    </div>
  );
};

export default OutputPanel;

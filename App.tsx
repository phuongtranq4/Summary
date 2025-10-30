
import React, { useState, useCallback } from 'react';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import {
  generateSummary,
  generateOutline,
  generateKeyPoints,
  generateInfographicData,
} from './services/geminiService';
import { AnalysisResult, AnalysisType } from './types';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [analyzedText, setAnalyzedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeType, setActiveType] = useState<AnalysisType | null>(null);
  
  const handleAnalysis = useCallback(async (analysisFunc: () => Promise<AnalysisResult>, type: AnalysisType) => {
    setIsLoading(true);
    setError(null);
    setActiveType(type);
    try {
      const response = await analysisFunc();
      setResult(response);
    } catch (e: any) {
      setError(e.message || 'Đã xảy ra lỗi không xác định.');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleInitialSummarize = useCallback(() => {
    setAnalyzedText(inputText);
    handleAnalysis(() => generateSummary(inputText), 'summary');
  }, [inputText, handleAnalysis]);

  const handleActionSelect = useCallback((type: AnalysisType) => {
    if (!analyzedText) return;

    let analysisFunc: () => Promise<AnalysisResult>;
    switch (type) {
      case 'summary':
        analysisFunc = () => generateSummary(analyzedText);
        break;
      case 'outline':
        analysisFunc = () => generateOutline(analyzedText);
        break;
      case 'keyPoints':
        analysisFunc = () => generateKeyPoints(analyzedText);
        break;
      case 'infographic':
        analysisFunc = () => generateInfographicData(analyzedText);
        break;
      default:
        return;
    }
    handleAnalysis(analysisFunc, type);
  }, [analyzedText, handleAnalysis]);
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-4 sm:p-6 lg:p-8 flex flex-col">
      <header className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Trợ Lý Phân Tích Nội Dung Web
        </h1>
        <p className="mt-2 text-base sm:text-lg text-slate-400 max-w-3xl mx-auto">
          Dán nội dung từ một trang web để nhận bản tóm tắt, phân tích các điểm chính, tạo dàn ý hoặc trực quan hóa thông tin.
        </p>
      </header>
      
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <InputPanel 
          inputText={inputText}
          setInputText={setInputText}
          onSummarize={handleInitialSummarize}
          isLoading={isLoading && activeType === 'summary' && !analyzedText}
        />
        <OutputPanel 
          isLoading={isLoading}
          error={error}
          result={result}
          activeType={activeType}
          onActionSelect={handleActionSelect}
          hasAnalyzed={!!analyzedText}
        />
      </main>

      <footer className="text-center mt-8 text-sm text-slate-500">
        <p>Cung cấp bởi Google Gemini API. Giao diện được thiết kế bởi chuyên gia Frontend.</p>
      </footer>
    </div>
  );
};

export default App;

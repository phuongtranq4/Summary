
import React from 'react';

interface InputPanelProps {
  inputText: string;
  setInputText: (text: string) => void;
  onSummarize: () => void;
  isLoading: boolean;
}

const InputPanel: React.FC<InputPanelProps> = ({ inputText, setInputText, onSummarize, isLoading }) => {
  return (
    <div className="flex flex-col h-full bg-slate-800/50 p-4 sm:p-6 rounded-2xl border border-slate-700">
      <label htmlFor="web-content" className="text-lg font-semibold text-cyan-300 mb-3">
        Dán nội dung trang web vào đây
      </label>
      <p className="text-sm text-slate-400 mb-4">
        Để có kết quả tốt nhất, hãy sao chép toàn bộ văn bản từ trang bạn muốn phân tích, bao gồm cả các chi tiết trong các tab thông số kỹ thuật.
      </p>
      <textarea
        id="web-content"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Ví dụ: Tủ lạnh LG Inverter 374 lít GR-D37MB có thiết kế sang trọng, công nghệ DoorCooling+ làm lạnh nhanh..."
        className="flex-grow w-full p-4 bg-slate-900 border border-slate-600 rounded-lg text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 resize-none"
        disabled={isLoading}
      />
      <button
        onClick={onSummarize}
        disabled={isLoading || !inputText.trim()}
        className="mt-4 w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang xử lý...
          </>
        ) : (
          'Tóm tắt & Phân tích'
        )}
      </button>
    </div>
  );
};

export default InputPanel;

import React, { useState } from 'react';
import { DEFAULT_PLACEHOLDER_TEXT } from '../constants';

interface ReviewInputProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
}

export const ReviewInput: React.FC<ReviewInputProps> = ({ onAnalyze, isAnalyzing }) => {
  const [text, setText] = useState(DEFAULT_PLACEHOLDER_TEXT.trim());

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="material-icons mr-2 text-indigo-600">rate_review</span>
        Raw Review Data
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Paste your customer reviews, feedback emails, or support tickets below.
      </p>
      <textarea
        className="flex-grow w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none font-mono text-sm bg-gray-50 text-gray-800 mb-4"
        placeholder="Paste reviews here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isAnalyzing}
      />
      <button
        onClick={() => onAnalyze(text)}
        disabled={isAnalyzing || !text.trim()}
        className={`w-full py-3 px-6 rounded-lg text-white font-medium flex items-center justify-center transition-all
          ${isAnalyzing 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'
          }`}
      >
        {isAnalyzing ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing (Thinking Mode)...
          </>
        ) : (
          <>
            <span className="material-icons mr-2">analytics</span>
            Generate Dashboard
          </>
        )}
      </button>
    </div>
  );
};

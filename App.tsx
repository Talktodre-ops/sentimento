import React, { useState } from 'react';
import { ReviewInput } from './components/ReviewInput';
import { SentimentChart } from './components/SentimentChart';
import { WordBubbleChart } from './components/WordBubbleChart';
import { ExecutiveSummary } from './components/ExecutiveSummary';
import { ChatBot } from './components/ChatBot';
import { DashboardData } from './types';
import { analyzeReviewsWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeReviewsWithGemini(text);
      setData(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred while analyzing the reviews.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-indigo-600 p-2 rounded-lg mr-3">
               <span className="material-icons text-white">insights</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Sentimento
            </h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Gemini-Powered Analytics
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Error Notification */}
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="material-icons text-red-500">error</span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700 font-medium">Analysis Failed</p>
                <p className="text-sm text-red-600 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <ReviewInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-4">
              <h3 className="text-blue-800 font-semibold mb-2 text-sm flex items-center">
                <span className="material-icons text-sm mr-1">tips_and_updates</span>
                Pro Tip
              </h3>
              <p className="text-blue-700 text-xs leading-relaxed">
                Paste a mix of positive and negative reviews. The AI uses its <strong>Thinking Mode</strong> to deeply understand context, sarcasm, and specific product features before generating insights.
              </p>
            </div>
          </div>

          {/* Right Column: Dashboard */}
          <div className="lg:col-span-8">
            {!data ? (
              // Empty State
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center h-full flex flex-col justify-center items-center">
                 <div className="bg-gray-50 p-6 rounded-full mb-6">
                    <span className="material-icons text-6xl text-gray-300">bar_chart</span>
                 </div>
                 <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Analyze</h2>
                 <p className="text-gray-500 max-w-md mx-auto">
                   Enter your customer feedback on the left to generate a comprehensive sentiment dashboard with AI-driven insights.
                 </p>
              </div>
            ) : (
              // Dashboard Grid
              <div className="space-y-8">
                
                {/* Executive Summary */}
                <section>
                  <ExecutiveSummary data={data} />
                </section>

                {/* Charts Row */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="h-96">
                    <SentimentChart data={data.reviews} />
                  </div>
                  <div className="h-96">
                    <WordBubbleChart data={data.wordCloud} />
                  </div>
                </section>

                {/* Detailed List (Optional, just to fill space if needed, keeping it simple for now) */}
                <div className="text-center pt-8 border-t border-gray-200">
                    <p className="text-sm text-gray-400">Analysis generated based on {data.reviews.length} processed items.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Chatbot Widget */}
      <ChatBot />
    </div>
  );
};

export default App;

import React from 'react';
import { DashboardData } from '../types';

interface ExecutiveSummaryProps {
  data: DashboardData;
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
      <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
        <span className="material-icons mr-2 text-indigo-600">assignment</span>
        Executive Summary
      </h2>
      
      <div className="mb-8">
        <h3 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-3">Analysis Overview</h3>
        <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed">
          {data.summary}
        </div>
      </div>

      <div>
        <h3 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-3">Top 3 Actionable Areas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.actionableItems.map((item, idx) => (
            <div key={idx} className="bg-indigo-50 border border-indigo-100 rounded-lg p-5 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-indigo-200 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
              <p className="text-indigo-900 font-medium relative z-10">
                {item}
              </p>
              <div className="absolute bottom-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons text-6xl text-indigo-600 transform translate-y-2 translate-x-2">lightbulb</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

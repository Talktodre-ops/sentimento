import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { ReviewAnalysis } from '../types';

interface SentimentChartProps {
  data: ReviewAnalysis[];
}

export const SentimentChart: React.FC<SentimentChartProps> = ({ data }) => {
  // Format data for chart
  const chartData = data.map((item, index) => ({
    name: item.date ? item.date : `Review #${index + 1}`,
    sentiment: item.sentimentScore,
    snippet: item.textSnippet
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg max-w-xs">
          <p className="font-semibold text-gray-700 text-sm mb-1">{label}</p>
          <p className="text-indigo-600 font-bold text-sm mb-1">
            Score: {payload[0].value.toFixed(2)}
          </p>
          <p className="text-gray-500 text-xs italic">
            "{payload[0].payload.snippet}"
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="material-icons mr-2 text-indigo-600">show_chart</span>
        Sentiment Trend
      </h2>
      <div className="flex-grow min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{
              top: 5,
              right: 30,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis 
              dataKey="name" 
              hide={data.length > 20} // Hide labels if too many
              tick={{fontSize: 12, fill: '#6b7280'}}
            />
            <YAxis 
              domain={[-1, 1]} 
              tick={{fontSize: 12, fill: '#6b7280'}}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="3 3" />
            <Line
              type="monotone"
              dataKey="sentiment"
              stroke="#4f46e5"
              strokeWidth={2}
              dot={{ r: 4, fill: '#4f46e5', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

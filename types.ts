export interface ReviewAnalysis {
  id: number;
  textSnippet: string;
  sentimentScore: number; // -1 to 1
  date: string | null; // ISO string YYYY-MM-DD
}

export interface WordFrequency {
  text: string;
  value: number; // Frequency
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface DashboardData {
  summary: string;
  reviews: ReviewAnalysis[];
  wordCloud: WordFrequency[];
  actionableItems: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

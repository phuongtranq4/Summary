
export interface InfographicItem {
  icon: string;
  title: string;
  description: string;
}

export type AnalysisResult = string | InfographicItem[];

export type AnalysisType = 'summary' | 'outline' | 'keyPoints' | 'infographic';

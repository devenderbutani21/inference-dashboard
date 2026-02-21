export interface FlagMetrics {
  totalFlags: number;
  agreed: number;
  disagreed: number;
  pending: number;
  confidence: number;
  timestamp: string;
}

export interface InferenceData {
  id: string;
  type: 'safety' | 'quality' | 'performance' | 'accuracy';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  agreed: boolean;
  confidence: number;
  timestamp: string;
}

export interface HumanMetrics {
  totalReviews: number;
  agreementRate: number;
  averageConfidence: number;
  responseTime: number;
}

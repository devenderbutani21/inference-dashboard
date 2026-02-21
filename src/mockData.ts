import { FlagMetrics, InferenceData, HumanMetrics } from './types';

export const generateMockFlagMetrics = (): FlagMetrics => ({
  totalFlags: Math.floor(Math.random() * 500) + 100,
  agreed: Math.floor(Math.random() * 300) + 50,
  disagreed: Math.floor(Math.random() * 100) + 20,
  pending: Math.floor(Math.random() * 50) + 10,
  confidence: Math.random() * 0.4 + 0.6,
  timestamp: new Date().toISOString(),
});

export const generateMockInferenceData = (): InferenceData[] => {
  const types: ('safety' | 'quality' | 'performance' | 'accuracy')[] = ['safety', 'quality', 'performance', 'accuracy'];
  const severities: ('low' | 'medium' | 'high' | 'critical')[] = ['low', 'medium', 'high', 'critical'];
  const descriptions = [
    'Potential bias detected in response',
    'Inaccurate factual information',
    'Safety concern identified',
    'Quality threshold not met',
    'Performance degradation detected',
    'Ethical consideration needed',
    'Contextual misunderstanding',
    'Incomplete response generated',
  ];

  return Array.from({ length: 50 }, (_, i) => ({
    id: `flag-${i + 1}`,
    type: types[Math.floor(Math.random() * types.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    agreed: Math.random() > 0.3,
    confidence: Math.random() * 0.5 + 0.5,
    timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
  }));
};

export const generateMockHumanMetrics = (): HumanMetrics => ({
  totalReviews: Math.floor(Math.random() * 1000) + 200,
  agreementRate: Math.random() * 0.3 + 0.7,
  averageConfidence: Math.random() * 0.3 + 0.7,
  responseTime: Math.floor(Math.random() * 300) + 60,
});

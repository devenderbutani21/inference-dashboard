import React from 'react';
import { HumanMetrics } from '../types';
import { Users, Target, Zap, Clock } from 'lucide-react';

interface HumanMetricsPanelProps {
  metrics: HumanMetrics;
}

export const HumanMetricsPanel: React.FC<HumanMetricsPanelProps> = ({ metrics }) => {
  const metricsItems = [
    {
      label: 'Total Reviews',
      value: metrics.totalReviews.toLocaleString(),
      icon: <Users className="w-5 h-5" />,
      color: 'text-blue-400'
    },
    {
      label: 'Agreement Rate',
      value: `${(metrics.agreementRate * 100).toFixed(1)}%`,
      icon: <Target className="w-5 h-5" />,
      color: 'text-green-400'
    },
    {
      label: 'Avg Confidence',
      value: `${(metrics.averageConfidence * 100).toFixed(1)}%`,
      icon: <Zap className="w-5 h-5" />,
      color: 'text-yellow-400'
    },
    {
      label: 'Response Time',
      value: `${metrics.responseTime}s`,
      icon: <Clock className="w-5 h-5" />,
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-xl font-bold mb-6">Human Validation Metrics</h2>
      
      <div className="space-y-4">
        {metricsItems.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={item.color}>
                {item.icon}
              </div>
              <span className="text-gray-300">{item.label}</span>
            </div>
            <span className="text-lg font-semibold">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-700 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Overall Performance</span>
          <span className="text-sm font-medium text-green-400">Excellent</span>
        </div>
        <div className="w-full bg-gray-600 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full animate-pulse-glow"
            style={{ width: `${metrics.agreementRate * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

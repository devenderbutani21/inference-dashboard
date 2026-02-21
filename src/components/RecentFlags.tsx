import React from 'react';
import { InferenceData } from '../types';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface RecentFlagsProps {
  flags: InferenceData[];
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'text-red-400 bg-red-900/20 border-red-800';
    case 'high': return 'text-orange-400 bg-orange-900/20 border-orange-800';
    case 'medium': return 'text-yellow-400 bg-yellow-900/20 border-yellow-800';
    case 'low': return 'text-blue-400 bg-blue-900/20 border-blue-800';
    default: return 'text-gray-400 bg-gray-900/20 border-gray-800';
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'safety': return <AlertTriangle className="w-4 h-4" />;
    case 'quality': return <CheckCircle className="w-4 h-4" />;
    case 'performance': return <XCircle className="w-4 h-4" />;
    case 'accuracy': return <CheckCircle className="w-4 h-4" />;
    default: return <AlertTriangle className="w-4 h-4" />;
  }
};

export const RecentFlags: React.FC<RecentFlagsProps> = ({ flags }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-xl font-bold mb-6">Recent Flags</h2>
      
      <div className="space-y-3">
        {flags.map((flag) => (
          <div key={flag.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="text-gray-400">
                {getTypeIcon(flag.type)}
              </div>
              <div>
                <p className="text-sm font-medium">{flag.description}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-gray-400">{flag.type}</span>
                  <span className={`text-xs px-2 py-1 rounded-full border ${getSeverityColor(flag.severity)}`}>
                    {flag.severity}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(flag.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-400">Confidence</div>
                <div className="text-sm font-medium">
                  {(flag.confidence * 100).toFixed(0)}%
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {flag.agreed ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className={`text-sm font-medium ${flag.agreed ? 'text-green-400' : 'text-red-400'}`}>
                  {flag.agreed ? 'Agreed' : 'Disagreed'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

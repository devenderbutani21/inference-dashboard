import React, { useState, useEffect } from 'react';
import { FlagMetrics, InferenceData, HumanMetrics } from './types';
import { generateMockFlagMetrics, generateMockInferenceData, generateMockHumanMetrics } from './mockData';
import { Brain, TrendingUp, Users, AlertTriangle, CheckCircle, XCircle, Clock } from 'lucide-react';
import { MetricCard } from './components/MetricCard';
import { FlagChart } from './components/FlagChart';
import { RecentFlags } from './components/RecentFlags';
import { HumanMetricsPanel } from './components/HumanMetricsPanel';

function App() {
  const [flagMetrics, setFlagMetrics] = useState<FlagMetrics>(generateMockFlagMetrics());
  const [inferenceData, setInferenceData] = useState<InferenceData[]>(generateMockInferenceData());
  const [humanMetrics, setHumanMetrics] = useState<HumanMetrics>(generateMockHumanMetrics());
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setFlagMetrics(generateMockFlagMetrics());
      setInferenceData(generateMockInferenceData());
      setHumanMetrics(generateMockHumanMetrics());
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const agreementRate = flagMetrics.totalFlags > 0 
    ? (flagMetrics.agreed / flagMetrics.totalFlags * 100).toFixed(1)
    : '0';

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-blue-500" />
              <h1 className="text-3xl font-bold">Inference Engine Dashboard</h1>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Clock className="w-4 h-4" />
              <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
            </div>
          </div>
          <p className="text-gray-400 mt-2">Real-time monitoring of SLM flag metrics and human validation</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Flags"
            value={flagMetrics.totalFlags}
            icon={<AlertTriangle className="w-6 h-6" />}
            color="bg-yellow-500"
            trend="+12%"
          />
          <MetricCard
            title="Agreed"
            value={flagMetrics.agreed}
            icon={<CheckCircle className="w-6 h-6" />}
            color="bg-green-500"
            trend="+8%"
          />
          <MetricCard
            title="Disagreed"
            value={flagMetrics.disagreed}
            icon={<XCircle className="w-6 h-6" />}
            color="bg-red-500"
            trend="-3%"
          />
          <MetricCard
            title="Agreement Rate"
            value={`${agreementRate}%`}
            icon={<TrendingUp className="w-6 h-6" />}
            color="bg-blue-500"
            trend="+5%"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <FlagChart data={inferenceData} />
          <HumanMetricsPanel metrics={humanMetrics} />
        </div>

        <RecentFlags flags={inferenceData.slice(0, 10)} />
      </div>
    </div>
  );
}

export default App;

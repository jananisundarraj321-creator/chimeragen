import { useState, useEffect } from 'react';
import { Shield, TrendingUp, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

interface EvaluationProps {
  onNext: () => void;
  jobId?: string | null;
}

const steps = [
  { number: 1, label: 'Upload data', active: false },
  { number: 2, label: 'Configure schema', active: false },
  { number: 3, label: 'Train generator', active: false },
  { number: 4, label: 'Evaluate', active: true },
  { number: 5, label: 'Download', active: false },
];

const distributionData = [
  { range: '18-25', real: 45, synthetic: 48 },
  { range: '26-35', real: 120, synthetic: 118 },
  { range: '36-45', real: 95, synthetic: 92 },
  { range: '46-55', real: 78, synthetic: 81 },
  { range: '56+', real: 62, synthetic: 61 },
];

const privacyDistanceData = [
  { distance: '0-0.1', count: 0 },
  { distance: '0.1-0.2', count: 3 },
  { distance: '0.2-0.3', count: 28 },
  { distance: '0.3-0.4', count: 95 },
  { distance: '0.4-0.5', count: 142 },
  { distance: '0.5+', count: 1232 },
];

export function Evaluation({ onNext, jobId }: EvaluationProps) {
  const [metrics, setMetrics] = useState<null | { fidelity: string; diversity: string; privacyRisk: string }>(null);
  useEffect(() => {
    if (!jobId) return;
    let mounted = true;
    (async () => {
      try {
        const res = await fetch(`/api/evaluate/${jobId}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!mounted) return;
        setMetrics({
          fidelity: data.metrics?.fidelity ?? 'N/A',
          diversity: data.metrics?.diversity ?? 'N/A',
          privacyRisk: data.metrics?.privacyRisk ?? 'N/A',
        });
      } catch (err) {
        console.error('Failed fetching metrics', err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [jobId]);
  const [selectedFeature, setSelectedFeature] = useState('age');

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-slate-900">Evaluation & Privacy Dashboard</h1>
            <p className="text-slate-600 mt-2">
              Assess synthetic data quality, utility, and privacy protection
            </p>
          </div>
          <Button onClick={onNext} size="lg">
            Continue to download
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Steps Sidebar */}
          <div className="col-span-2">
            <Card className="p-4">
              <div className="space-y-4">
                {steps.map((step) => (
                  <div key={step.number} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                        step.active
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {step.number}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className={`text-sm ${step.active ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="col-span-10 space-y-6">
            {metrics && (
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-700 text-sm">Fetched metrics</p>
                    <p className="text-slate-900 font-medium">Fidelity {metrics.fidelity}% — Diversity {metrics.diversity}%</p>
                  </div>
                  <div>
                    {jobId ? (
                      <Button onClick={() => (window.location.href = `/api/download/${jobId}`)}>Download CSV</Button>
                    ) : null}
                  </div>
                </div>
              </Card>
            )}
            {/* Utility Metrics */}
            <Card className="p-6">
              <h2 className="text-slate-900 mb-6">Utility Metrics</h2>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Badge className="bg-blue-100 text-blue-700">Real→Real</Badge>
                  </div>
                  <p className="text-slate-600 text-sm mb-2">F1 Score</p>
                  <p className="text-slate-900">0.892</p>
                </div>
                
                <div className="text-center p-6 bg-teal-50 rounded-lg border-2 border-teal-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Badge className="bg-teal-100 text-teal-700">Synth→Real</Badge>
                  </div>
                  <p className="text-slate-600 text-sm mb-2">F1 Score</p>
                  <p className="text-slate-900">0.874</p>
                  <p className="text-teal-600 text-xs mt-1">98% of baseline</p>
                </div>
                
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 text-sm mb-2">ML Efficacy</p>
                  <p className="text-slate-900">97.8%</p>
                  <p className="text-slate-500 text-xs mt-1">Excellent utility</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-4">
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 text-sm mb-2">AUC-ROC</p>
                  <p className="text-slate-900">0.91 / 0.89</p>
                </div>
                
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 text-sm mb-2">Accuracy</p>
                  <p className="text-slate-900">86.2% / 84.9%</p>
                </div>
                
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 text-sm mb-2">Precision</p>
                  <p className="text-slate-900">0.88 / 0.86</p>
                </div>
              </div>
            </Card>

            {/* Statistical Similarity */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-slate-900">Statistical Similarity</h2>
                <Select value={selectedFeature} onValueChange={setSelectedFeature}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select feature" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="age">Age</SelectItem>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="credit_score">Credit Score</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Tabs defaultValue="distributions" className="w-full">
                <TabsList>
                  <TabsTrigger value="distributions">Distributions</TabsTrigger>
                  <TabsTrigger value="correlations">Correlations</TabsTrigger>
                </TabsList>
                
                <TabsContent value="distributions" className="mt-6">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={distributionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="real" fill="#3b82f6" name="Real Data" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="synthetic" fill="#14b8a6" name="Synthetic Data" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-center text-slate-500 text-sm mt-4">
                    Distribution comparison for {selectedFeature}
                  </p>
                </TabsContent>
                
                <TabsContent value="correlations" className="mt-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-slate-600 text-sm mb-3 text-center">Real Data Correlations</p>
                      <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 aspect-square rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-slate-600 text-sm">Correlation Heatmap</p>
                          <p className="text-slate-900 mt-2">Real Dataset</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm mb-3 text-center">Synthetic Data Correlations</p>
                      <div className="bg-gradient-to-br from-teal-100 via-green-100 to-blue-100 aspect-square rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-slate-600 text-sm">Correlation Heatmap</p>
                          <p className="text-slate-900 mt-2">Synthetic Dataset</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center mt-4 p-4 bg-teal-50 rounded-lg">
                    <p className="text-teal-700 text-sm">
                      Correlation structure similarity: <span className="font-medium">94.3%</span>
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>

            {/* Privacy Metrics */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-slate-900">Privacy Metrics</h2>
                <Badge className="bg-teal-100 text-teal-700 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Privacy OK
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <Card className="p-6 bg-slate-50">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-8 h-8 text-teal-600" />
                    <div>
                      <p className="text-slate-900">Privacy Score</p>
                      <p className="text-slate-600 text-sm">Overall assessment</p>
                    </div>
                  </div>
                  <p className="text-slate-900 mb-2">94.2 / 100</p>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-green-500" style={{ width: '94.2%' }} />
                  </div>
                </Card>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-teal-600" />
                      <span className="text-slate-600 text-sm">Exact duplicates found</span>
                    </div>
                    <span className="text-slate-900">0</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                      <span className="text-slate-600 text-sm">Min distance to real record</span>
                    </div>
                    <span className="text-slate-900">0.247</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-slate-900 mb-4">Nearest Neighbor Distance Distribution</p>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={privacyDistanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="distance" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#14b8a6" strokeWidth={2} dot={{ fill: '#14b8a6' }} />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-slate-500 text-sm mt-3">
                  Higher distances indicate better privacy protection. No synthetic records are suspiciously close to real data.
                </p>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-yellow-900 text-sm mb-1">Privacy Notice</p>
                  <p className="text-yellow-700 text-xs">
                    While privacy metrics look good, always conduct manual inspection before sharing synthetic data. 
                    Consider additional anonymization for highly sensitive columns.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Play, Cpu, Zap, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Slider } from '../ui/slider';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

interface GeneratorConfigProps {
  onNext: () => void;
  datasetId?: string | null;
  setJobId?: (id: string) => void;
}

const steps = [
  { number: 1, label: 'Upload data', active: false },
  { number: 2, label: 'Configure schema', active: false },
  { number: 3, label: 'Train generator', active: true },
  { number: 4, label: 'Evaluate', active: false },
  { number: 5, label: 'Download', active: false },
];

export function GeneratorConfig({ onNext, datasetId, setJobId }: GeneratorConfigProps) {
  const [trainingStatus, setTrainingStatus] = useState<'idle' | 'training' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);
  const [epochs, setEpochs] = useState([300]);
  const [privacyStrength, setPrivacyStrength] = useState([50]);
  const [multiplier, setMultiplier] = useState('10');
  const [enablePrivacy, setEnablePrivacy] = useState(true);

  const startTraining = () => {
    if (!datasetId) {
      alert('No dataset selected. Please upload a dataset first.');
      return;
    }

    (async () => {
      try {
        setTrainingStatus('training');
        setProgress(0);
        const rows = Number(multiplier) * 5240;
        const res = await fetch('/api/train', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ datasetId, options: { rows } }),
        });
        if (!res.ok) throw new Error('Failed to start training');
        const data = await res.json();
        const jobId = data.jobId;
        setJobId?.(jobId);

        const poll = setInterval(async () => {
          try {
            const s = await fetch(`/api/status/${jobId}`);
            if (!s.ok) throw new Error('Status fetch failed');
            const st = await s.json();
            setProgress(st.progress || 0);
            if (st.status === 'completed') {
              clearInterval(poll);
              setTrainingStatus('completed');
            }
          } catch (err) {
            console.error('Polling error', err);
          }
        }, 1000);
      } catch (err) {
        console.error(err);
        setTrainingStatus('idle');
        alert('Failed to start training');
      }
    })();
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-slate-900">Configure synthetic generator</h1>
          <p className="text-slate-600 mt-2">
            Set up your generative model parameters and privacy settings
          </p>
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
          <div className="col-span-6 space-y-6">
            <Card className="p-6">
              <h2 className="text-slate-900 mb-6">Model configuration</h2>
              
              <div className="space-y-6">
                {/* Model Type */}
                <div>
                  <Label htmlFor="model-type">Model type</Label>
                  <Select defaultValue="ctgan">
                    <SelectTrigger id="model-type" className="mt-2">
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ctgan">CTGAN (Conditional Tabular GAN)</SelectItem>
                      <SelectItem value="tvae">TVAE (Tabular VAE)</SelectItem>
                      <SelectItem value="copulagan">CopulaGAN</SelectItem>
                      <SelectItem value="gaussiancopula">Gaussian Copula</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-slate-500 text-sm mt-2">
                    CTGAN works best for mixed categorical and numerical data
                  </p>
                </div>

                {/* Synthetic Size */}
                <div>
                  <Label htmlFor="multiplier">Synthetic size multiplier</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Input
                      id="multiplier"
                      type="number"
                      value={multiplier}
                      onChange={(e) => setMultiplier(e.target.value)}
                      className="w-24"
                    />
                    <span className="text-slate-600">× original size</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-2">
                    Generate {Number(multiplier) * 5240} synthetic rows (from 5,240 real rows)
                  </p>
                </div>

                {/* Training Epochs */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Training epochs</Label>
                    <span className="text-slate-900 text-sm">{epochs[0]}</span>
                  </div>
                  <Slider
                    value={epochs}
                    onValueChange={setEpochs}
                    min={100}
                    max={1000}
                    step={50}
                    className="mt-2"
                  />
                  <div className="flex justify-between text-slate-400 text-xs mt-1">
                    <span>100</span>
                    <span>1000</span>
                  </div>
                </div>

                {/* Privacy Section */}
                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <Label htmlFor="privacy-toggle">Apply extra privacy protection</Label>
                      <p className="text-slate-500 text-sm mt-1">
                        Add differential privacy noise to sensitive columns
                      </p>
                    </div>
                    <Switch
                      id="privacy-toggle"
                      checked={enablePrivacy}
                      onCheckedChange={setEnablePrivacy}
                    />
                  </div>

                  {enablePrivacy && (
                    <div className="space-y-4 bg-blue-50 p-4 rounded-lg">
                      <div>
                        <Label>Sensitive / ID columns</Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                            customer_id
                          </Badge>
                          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                            ssn
                          </Badge>
                          <Button variant="outline" size="sm" className="h-6">
                            + Add column
                          </Button>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label>Privacy strictness</Label>
                          <span className="text-slate-900 text-sm">
                            {privacyStrength[0]}%
                          </span>
                        </div>
                        <Slider
                          value={privacyStrength}
                          onValueChange={setPrivacyStrength}
                          min={0}
                          max={100}
                          step={10}
                        />
                        <div className="flex justify-between text-slate-400 text-xs mt-1">
                          <span>Low</span>
                          <span>Medium</span>
                          <span>High</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-4 space-y-6">
            <Card className="p-6">
              <h3 className="text-slate-900 mb-4">Training summary</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-slate-600 text-sm">Dataset</span>
                  <span className="text-slate-900 text-sm">Customer Demographics</span>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-slate-600 text-sm">Model</span>
                  <Badge variant="outline">CTGAN</Badge>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-slate-600 text-sm">Training time</span>
                  <span className="text-slate-900 text-sm">~8-12 min</span>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-slate-600 text-sm">Synthetic rows</span>
                  <span className="text-slate-900 text-sm">52,400</span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600 text-sm">Compute</span>
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-teal-600" />
                    <span className="text-slate-900 text-sm">GPU Available</span>
                  </div>
                </div>

                {trainingStatus === 'idle' && (
                  <Button onClick={startTraining} className="w-full mt-6" size="lg">
                    <Play className="w-4 h-4 mr-2" />
                    Start training
                  </Button>
                )}

                {trainingStatus === 'training' && (
                  <div className="space-y-3 mt-6">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-blue-600">
                        <Zap className="w-4 h-4 animate-pulse" />
                        <span>Training in progress...</span>
                      </div>
                      <span className="text-slate-900">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <p className="text-slate-500 text-xs">
                      Epoch {Math.floor(progress * 3)} of 300
                    </p>
                  </div>
                )}

                {trainingStatus === 'completed' && (
                  <div className="space-y-4 mt-6">
                    <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-center">
                      <p className="text-teal-700">Training completed!</p>
                    </div>
                    <Button onClick={onNext} className="w-full" size="lg">
                      View evaluation
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {trainingStatus !== 'idle' && (
              <Card className="p-6 bg-blue-50 border-blue-200">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-blue-900 text-sm mb-1">Training tips</p>
                    <p className="text-blue-700 text-xs">
                      You can leave this page while training continues in the background. 
                      We'll notify you when it's complete.
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

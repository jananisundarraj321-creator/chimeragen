import { Download as DownloadIcon, FileText, Database, CheckCircle, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

const steps = [
  { number: 1, label: 'Upload data', active: false },
  { number: 2, label: 'Configure schema', active: false },
  { number: 3, label: 'Train generator', active: false },
  { number: 4, label: 'Evaluate', active: false },
  { number: 5, label: 'Download', active: true },
];

export function Download() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-slate-900">Download & Export</h1>
          <p className="text-slate-600 mt-2">
            Export your synthetic data and privacy reports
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
                          : step.number < 5
                          ? 'bg-teal-100 text-teal-600'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {step.number < 5 ? <CheckCircle className="w-4 h-4" /> : step.number}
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
            {/* Export Card */}
            <Card className="p-6">
              <h2 className="text-slate-900 mb-6">Export synthetic data</h2>
              
              <div className="space-y-4">
                <Button className="w-full justify-start h-auto p-4" variant="outline">
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <FileSpreadsheet className="w-6 h-6 text-teal-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-900">Download CSV</p>
                      <p className="text-slate-500 text-sm">Standard comma-separated format (5.2 MB)</p>
                    </div>
                    <DownloadIcon className="w-5 h-5 text-slate-400" />
                  </div>
                </Button>

                <Button className="w-full justify-start h-auto p-4" variant="outline">
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Database className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-900">Download Parquet</p>
                      <p className="text-slate-500 text-sm">Compressed columnar format (1.8 MB)</p>
                    </div>
                    <DownloadIcon className="w-5 h-5 text-slate-400" />
                  </div>
                </Button>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-slate-600" />
                    <div>
                      <Label htmlFor="include-report" className="cursor-pointer">
                        Include data card & privacy report (PDF)
                      </Label>
                      <p className="text-slate-500 text-xs mt-1">
                        Comprehensive documentation of generation process
                      </p>
                    </div>
                  </div>
                  <Switch id="include-report" defaultChecked />
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-3">
                <p className="text-slate-600 text-sm">Additional exports</p>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Export model configuration (JSON)
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Database className="w-4 h-4 mr-2" />
                  Export trained model weights
                </Button>
              </div>
            </Card>

            {/* Ethical & Bias Notes */}
            <Card className="p-6">
              <h3 className="text-slate-900 mb-4">Ethical & bias notes</h3>
              
              <div className="space-y-4 text-sm">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-yellow-900 mb-2">
                        Synthetic data inherits patterns from source data
                      </p>
                      <p className="text-yellow-700 text-xs">
                        If your original dataset contains biases related to protected attributes 
                        (age, gender, race, etc.), these patterns will be reflected in the synthetic data. 
                        Always assess fairness metrics before deploying ML models.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-slate-600">
                  <p>Key considerations:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs ml-2">
                    <li>Synthetic data is not suitable for legal compliance documentation</li>
                    <li>Privacy guarantees depend on proper column classification</li>
                    <li>Manual review recommended before external sharing</li>
                    <li>Consider fairness audits if used for consequential decisions</li>
                  </ul>
                </div>

                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View detailed bias assessment report →
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-4 space-y-6">
            <Card className="p-6">
              <h3 className="text-slate-900 mb-4">Run summary</h3>
              
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Dataset</span>
                  <span className="text-slate-900 text-sm text-right">Customer Demographics 2024</span>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Model used</span>
                  <Badge variant="outline">CTGAN</Badge>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Training time</span>
                  <span className="text-slate-900 text-sm">11m 34s</span>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Original rows</span>
                  <span className="text-slate-900 text-sm">5,240</span>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Synthetic rows</span>
                  <span className="text-slate-900 text-sm">52,400</span>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Privacy status</span>
                  <Badge className="bg-teal-100 text-teal-700">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Protected
                  </Badge>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">ML Efficacy</span>
                  <span className="text-slate-900 text-sm">97.8%</span>
                </div>
                
                <Separator />
                
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 text-sm">Privacy score</span>
                  <span className="text-slate-900 text-sm">94.2/100</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-teal-50 border-blue-200">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-slate-900">Generation Complete!</p>
                    <p className="text-slate-600 text-sm">Ready to download</p>
                  </div>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600">
                  <DownloadIcon className="w-4 h-4 mr-2" />
                  Download all files
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-slate-600 text-sm mb-3">Need to make changes?</p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start text-sm">
                  Adjust privacy settings
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm">
                  Retrain with different model
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm">
                  Start new project
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

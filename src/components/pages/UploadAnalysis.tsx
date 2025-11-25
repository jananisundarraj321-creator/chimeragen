import { useState, useRef } from 'react';
import { Upload, FileText, Check, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UploadAnalysisProps {
  onNext: () => void;
  setDatasetId: (id: string) => void;
}

const steps = [
  { number: 1, label: 'Upload data', active: true },
  { number: 2, label: 'Configure schema', active: false },
  { number: 3, label: 'Train generator', active: false },
  { number: 4, label: 'Evaluate', active: false },
  { number: 5, label: 'Download', active: false },
];

const mockColumns = [
  { name: 'customer_id', type: 'categorical', role: 'ID' },
  { name: 'age', type: 'numeric', role: 'feature' },
  { name: 'income', type: 'numeric', role: 'feature' },
  { name: 'credit_score', type: 'numeric', role: 'target' },
  { name: 'ssn', type: 'categorical', role: 'sensitive' },
  { name: 'category', type: 'categorical', role: 'feature' },
];

const mockHistogramData1 = [
  { range: '18-25', count: 45 },
  { range: '26-35', count: 120 },
  { range: '36-45', count: 95 },
  { range: '46-55', count: 78 },
  { range: '56+', count: 62 },
];

const mockHistogramData2 = [
  { range: '0-30k', count: 32 },
  { range: '30-50k', count: 88 },
  { range: '50-75k', count: 115 },
  { range: '75-100k', count: 92 },
  { range: '100k+', count: 73 },
];

export function UploadAnalysis({ onNext, setDatasetId }: UploadAnalysisProps) {
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-slate-900">Upload & analyze dataset</h1>
          <p className="text-slate-600 mt-2">
            Upload your tabular data for analysis and synthetic generation
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Steps Sidebar */}
          <div className="col-span-2">
            <Card className="p-4">
              <div className="space-y-4">
                {steps.map((step, idx) => (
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
              <h2 className="text-slate-900 mb-4">Upload real dataset</h2>
              
              {/* Drag and Drop Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const files = e.dataTransfer.files;
                  if (files.length > 0) {
                    uploadFile(files[0]);
                  }
                }}
              >
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                {fileName ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2 text-slate-900">
                        <FileText className="w-5 h-5" />
                        <span>{fileName}</span>
                        <Check className="w-5 h-5 text-teal-500" />
                      </div>
                      <p className="text-slate-600 text-sm">File uploaded successfully</p>
                    </div>
                ) : (
                  <>
                    <p className="text-slate-900 mb-2">
                      Drag and drop your CSV file here
                    </p>
                    <p className="text-slate-500 text-sm mb-4">or</p>
                    <>
                      <input
                        ref={(el) => (fileInputRef.current = el)}
                        type="file"
                        accept=".csv"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files && e.target.files[0];
                          if (f) uploadFile(f);
                        }}
                      />
                      <Button
                        variant="outline"
                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      >
                        Browse files
                      </Button>
                      {uploading && <p className="text-sm text-slate-500 mt-2">Uploading...</p>}
                    </>
                    <p className="text-slate-400 text-sm mt-4">
                      Supports CSV files up to 500MB
                    </p>
                  </>
                )}
              </div>

              {/* Form Fields */}
              <div className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="dataset-name">Dataset name</Label>
                  <Input
                    id="dataset-name"
                    placeholder="e.g., Customer Demographics 2024"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description (optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description of the dataset and its purpose..."
                    className="mt-2"
                    rows={3}
                  />
                </div>
              </div>
            </Card>

            {/* Charts Section */}
            <Card className="p-6">
              <h3 className="text-slate-900 mb-4">Feature distributions</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-slate-600 text-sm mb-3">Age distribution</p>
                  <ResponsiveContainer width="100%" height={150}>
                    <BarChart data={mockHistogramData1}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <p className="text-slate-600 text-sm mb-3">Income distribution</p>
                  <ResponsiveContainer width="100%" height={150}>
                    <BarChart data={mockHistogramData2}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-slate-100 rounded grid grid-cols-3 gap-0.5 p-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-gradient-to-br from-blue-400 to-teal-400 rounded-sm" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm">Correlation matrix preview</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 text-center text-slate-500 text-sm">
                Full correlation heatmap will appear after upload
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-4 space-y-6">
            <Card className="p-6">
              <h3 className="text-slate-900 mb-4">Schema preview & stats</h3>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="secondary" className="bg-blue-50 text-blue-600">
                  5,240 Rows
                </Badge>
                <Badge variant="secondary" className="bg-teal-50 text-teal-600">
                  6 Columns
                </Badge>
                <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                  0.3% Missing
                </Badge>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Column</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Role</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockColumns.map((col, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="text-sm">{col.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {col.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              col.role === 'sensitive'
                                ? 'bg-red-50 text-red-600'
                                : col.role === 'target'
                                ? 'bg-purple-50 text-purple-600'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {col.role}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>

            <Button onClick={onNext} className="w-full" size="lg">
              Continue to configuration
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  async function uploadFile(file: File) {
    try {
      setUploading(true);
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      setFileName(file.name);
      // inform parent of datasetId and navigate
      setDatasetId?.(data.datasetId);
      setUploading(false);
      onNext();
    } catch (err) {
      console.error(err);
      setUploading(false);
      alert('Upload failed');
    }
  }
}

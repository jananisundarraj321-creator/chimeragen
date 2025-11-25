import { Sparkles, Database, Shield, ArrowRight, BookOpen, Layers, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { FeatureCard } from '../FeatureCard';
import { MetricCard } from '../MetricCard';

interface LandingProps {
  onStartProject: () => void;
}

export function Landing({ onStartProject }: LandingProps) {
  return (
    <div className="p-8 space-y-12">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Privacy-preserving synthetic data generation</span>
        </div>
        
        <h1 className="text-slate-900">
          ChimeraGen
        </h1>
        
        <p className="text-slate-600 max-w-2xl mx-auto">
          Privacy-preserving synthetic tabular data generator for data scientists and ML engineers. 
          Generate high-quality synthetic datasets while protecting sensitive information.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <Button onClick={onStartProject} size="lg" className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600">
            Start new project
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" size="lg">
            <BookOpen className="w-4 h-4 mr-2" />
            View documentation
          </Button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={Database}
            title="Analyze real data patterns"
            description="Upload your dataset and get comprehensive statistical analysis, distribution insights, and correlation patterns."
          />
          <FeatureCard
            icon={Layers}
            title="Generate 10x synthetic data"
            description="Train state-of-the-art generative models like CTGAN and TVAE to create unlimited synthetic records."
          />
          <FeatureCard
            icon={Shield}
            title="Evaluate quality and privacy"
            description="Validate synthetic data utility and privacy metrics to ensure safe deployment without data leakage."
          />
        </div>
      </div>

      {/* Metrics Row */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-slate-900 mb-6 text-center">Platform statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            label="Datasets processed"
            value="2,847"
            icon={Database}
            trend="+12% this month"
          />
          <MetricCard
            label="Avg. privacy score"
            value="94.2%"
            icon={Shield}
            trend="Excellent protection"
          />
          <MetricCard
            label="Models trained"
            value="1,523"
            icon={TrendingUp}
            trend="+23% this month"
          />
        </div>
      </div>

      {/* Use Cases Section */}
      <div className="max-w-4xl mx-auto text-center space-y-6 py-8">
        <h2 className="text-slate-900">
          Built for data scientists and ML engineers
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Perfect for testing ML pipelines, sharing data with partners, augmenting training sets, 
          and complying with privacy regulations like GDPR and HIPAA.
        </p>
      </div>
    </div>
  );
}

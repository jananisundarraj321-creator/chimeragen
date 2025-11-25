import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: string;
  className?: string;
}

export function MetricCard({ label, value, icon: Icon, trend, className = '' }: MetricCardProps) {
  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-600 text-sm">{label}</p>
          <p className="text-slate-900 mt-2">{value}</p>
          {trend && (
            <p className="text-teal-600 text-sm mt-1">{trend}</p>
          )}
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <Icon className="w-5 h-5 text-blue-600" />
          </div>
        )}
      </div>
    </Card>
  );
}

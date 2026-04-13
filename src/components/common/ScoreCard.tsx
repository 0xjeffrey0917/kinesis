import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface ScoreCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  change?: { value: number; direction: 'up' | 'down' | 'same' };
  size?: 'sm' | 'lg';
}

export default function ScoreCard({ label, value, subtitle, change, size = 'sm' }: ScoreCardProps) {
  return (
    <div className="bg-navy-900 rounded-2xl p-5 border border-navy-700">
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{label}</p>
      <div className="flex items-end gap-2">
        <span className={`font-bold ${size === 'lg' ? 'text-4xl' : 'text-2xl'}`}>
          {value}
        </span>
        {change && change.direction !== 'same' && (
          <span
            className={`flex items-center gap-0.5 text-sm font-medium ${
              change.direction === 'up' ? 'text-accent-green' : 'text-accent-red'
            }`}
          >
            {change.direction === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
            {change.value}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );
}

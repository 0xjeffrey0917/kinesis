import React from 'react';
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { DimensionConfig } from '../../data/config/sports';

interface RadarChartProps {
  dimensions: DimensionConfig[];
  scores: Record<string, number>;
  previousScores?: Record<string, number>;
}

export default function RadarChart({ dimensions, scores, previousScores }: RadarChartProps) {
  const data = dimensions.map((dim) => ({
    dimension: dim.label,
    current: scores[dim.key] || 0,
    previous: previousScores ? previousScores[dim.key] || 0 : undefined,
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke="#1e2844" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#4b5563', fontSize: 10 }}
            axisLine={false}
          />
          {previousScores && (
            <Radar
              name="Previous"
              dataKey="previous"
              stroke="#4b5563"
              fill="#4b5563"
              fillOpacity={0.1}
              strokeDasharray="4 4"
            />
          )}
          <Radar
            name="Current"
            dataKey="current"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#161d35',
              border: '1px solid #2a3558',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}

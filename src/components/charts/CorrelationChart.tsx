'use client';

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CorrelationChartProps {
  data: Array<{
    x: number;
    y: number;
    name: string;
  }>;
  xLabel: string;
  yLabel: string;
}

export const CorrelationChart = ({ data, xLabel, yLabel }: CorrelationChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
        <XAxis type="number" dataKey="x" name={xLabel} stroke="#666666" />
        <YAxis type="number" dataKey="y" name={yLabel} stroke="#666666" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        <Scatter name="Data" data={data} fill="#8B5CF6" />
      </ScatterChart>
    </ResponsiveContainer>
  );
};


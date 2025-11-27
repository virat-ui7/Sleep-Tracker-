'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SleepTrendChartProps {
  data: Array<{
    date: string;
    duration: number;
    quality: number;
  }>;
}

export const SleepTrendChart = ({ data }: SleepTrendChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
        <XAxis dataKey="date" stroke="#666666" />
        <YAxis stroke="#666666" />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="duration" stroke="#8B5CF6" strokeWidth={2} name="Duration (hours)" />
        <Line type="monotone" dataKey="quality" stroke="#10B981" strokeWidth={2} name="Quality (1-10)" />
      </LineChart>
    </ResponsiveContainer>
  );
};


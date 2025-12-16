'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { MonthlyData } from '@/lib/types';

interface ComparisonChartProps {
  data: MonthlyData[];
}

export default function ComparisonChart({ data }: ComparisonChartProps) {
  const chartData = data.map((month) => ({
    month: month.month,
    'Triaged on Time': month.metrics.triagedOnTimePercentage,
    'Think Sepsis Completed': month.metrics.thinkSepsisCompletedPercentage,
    'Sepsis Tool Completed': month.metrics.sepsisToolCompletedPercentage,
    'Screening Received': month.metrics.screeningReceivedPercentage,
    'Sepsis 6 Completed': month.metrics.sepsis6CompletedPercentage,
  }));

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Month-to-Month Comparison
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="Triaged on Time" fill="#3b82f6" />
          <Bar dataKey="Think Sepsis Completed" fill="#10b981" />
          <Bar dataKey="Sepsis Tool Completed" fill="#f59e0b" />
          <Bar dataKey="Screening Received" fill="#8b5cf6" />
          <Bar dataKey="Sepsis 6 Completed" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

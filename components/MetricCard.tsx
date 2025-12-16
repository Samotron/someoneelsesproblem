interface MetricCardProps {
  title: string;
  value: number;
  percentage: number;
  total: number;
  description?: string;
}

export default function MetricCard({ 
  title, 
  value, 
  percentage, 
  total,
  description 
}: MetricCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-gray-900">
          {percentage.toFixed(1)}%
        </p>
        <p className="text-sm text-gray-600">
          ({value} / {total})
        </p>
      </div>
      {description && (
        <p className="mt-2 text-xs text-gray-500">{description}</p>
      )}
    </div>
  );
}

'use client';

import { MonthlyData } from '@/lib/types';
import MetricCard from './MetricCard';

interface MonthlyDetailProps {
  monthData: MonthlyData;
}

export default function MonthlyDetail({ monthData }: MonthlyDetailProps) {
  const { month, metrics, patients } = monthData;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{month}</h2>
        <p className="text-gray-600">Total Patients: {metrics.totalPatients}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          title="Triaged Within 15 Minutes"
          value={metrics.triagedOnTime}
          percentage={metrics.triagedOnTimePercentage}
          total={metrics.totalPatients}
          description="Patients triaged on time"
        />
        <MetricCard
          title="Triggered for Sepsis"
          value={metrics.triggeredForSepsis}
          percentage={metrics.triggeredForSepsisPercentage}
          total={metrics.totalPatients}
          description="AMBER or RED alert triggered"
        />
        <MetricCard
          title="Think Sepsis Completed"
          value={metrics.thinkSepsisCompleted}
          percentage={metrics.thinkSepsisCompletedPercentage}
          total={metrics.totalPatients}
          description="Think Sepsis assessment done"
        />
        <MetricCard
          title="Sepsis Tool Completed"
          value={metrics.sepsisToolCompleted}
          percentage={metrics.sepsisToolCompletedPercentage}
          total={metrics.totalPatients}
          description="Full sepsis tool used"
        />
        <MetricCard
          title="Screening Received"
          value={metrics.screeningReceived}
          percentage={metrics.screeningReceivedPercentage}
          total={metrics.totalPatients}
          description="Patients who received screening"
        />
        <MetricCard
          title="Sepsis 6 Completed"
          value={metrics.sepsis6Completed}
          percentage={metrics.sepsis6CompletedPercentage}
          total={metrics.totalPatients}
          description="Sepsis 6 bundle within 1 hour"
        />
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Patient Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hospital No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Age
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Triaged 15min
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Triggered
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tool Completed
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sepsis 6
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Comments
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {patients.map((patient, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {patient.hospitalNo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        patient.triagedWithin15Min
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {patient.triagedWithin15Min ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        patient.triggeredForSepsis
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {patient.triggeredForSepsis ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        patient.sepsisToolCompleted
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {patient.sepsisToolCompleted ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        patient.sepsis6Completed
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {patient.sepsis6Completed ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {patient.additionalComments || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

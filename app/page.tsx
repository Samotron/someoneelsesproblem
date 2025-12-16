'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import MonthlyDetail from '@/components/MonthlyDetail';
import ComparisonChart from '@/components/ComparisonChart';
import { parseExcelFile } from '@/lib/excel-parser';
import { generateReport } from '@/lib/report-generator';
import { DashboardData } from '@/lib/types';

export default function Home() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [view, setView] = useState<'monthly' | 'comparison'>('monthly');

  const handleFileUpload = (fileData: ArrayBuffer) => {
    try {
      const data = parseExcelFile(fileData);
      setDashboardData(data);
      if (data.months.length > 0) {
        setSelectedMonth(data.months[0].month);
      }
    } catch (error) {
      console.error('Error parsing Excel file:', error);
      alert('Error parsing Excel file. Please check the file format.');
    }
  };

  const selectedMonthData = dashboardData?.months.find(
    (m) => m.month === selectedMonth
  );

  const handleExportReport = () => {
    if (!dashboardData) return;
    
    if (view === 'monthly' && selectedMonth) {
      generateReport(dashboardData, selectedMonth);
    } else {
      generateReport(dashboardData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Someone Else&apos;s Problem
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Upload your sepsis audit Excel file to view metrics and comparisons
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!dashboardData ? (
          <div className="py-12">
            <FileUpload onFileUpload={handleFileUpload} />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Controls */}
            <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex gap-2">
                  <button
                    onClick={() => setView('monthly')}
                    className={`px-4 py-2 rounded-md font-medium transition-colors ${
                      view === 'monthly'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Monthly View
                  </button>
                  <button
                    onClick={() => setView('comparison')}
                    className={`px-4 py-2 rounded-md font-medium transition-colors ${
                      view === 'comparison'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Comparison View
                  </button>
                </div>

                {view === 'monthly' && (
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium text-gray-700">
                      Select Month:
                    </label>
                    <select
                      value={selectedMonth || ''}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {dashboardData.months.map((month) => (
                        <option key={month.month} value={month.month}>
                          {month.month}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={handleExportReport}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Export Report
                  </button>
                  <button
                    onClick={() => {
                      setDashboardData(null);
                      setSelectedMonth(null);
                    }}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                  >
                    Upload New File
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            {view === 'monthly' && selectedMonthData ? (
              <MonthlyDetail monthData={selectedMonthData} />
            ) : view === 'comparison' ? (
              <ComparisonChart data={dashboardData.months} />
            ) : null}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          <p>
            All data is processed locally in your browser. No information is
            stored on any server.
          </p>
        </div>
      </footer>
    </div>
  );
}

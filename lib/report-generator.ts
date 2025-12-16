import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DashboardData, MonthlyData } from './types';

export function generateReport(data: DashboardData, selectedMonth?: string) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let yPosition = 20;

  // Title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Sepsis Audit Report', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 10;

  // Date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const reportDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  doc.text(`Generated: ${reportDate}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 15;

  if (selectedMonth) {
    // Single month report
    const monthData = data.months.find((m) => m.month === selectedMonth);
    if (monthData) {
      generateMonthlyReport(doc, monthData, yPosition);
    }
  } else {
    // Full report with all months
    generateFullReport(doc, data, yPosition);
  }

  // Save the PDF
  const filename = selectedMonth
    ? `sepsis_audit_report_${selectedMonth.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`
    : `sepsis_audit_report_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(filename);
}

function generateMonthlyReport(doc: jsPDF, monthData: MonthlyData, startY: number) {
  let yPosition = startY;

  // Month title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(`Month: ${monthData.month}`, 14, yPosition);
  yPosition += 10;

  // Summary metrics
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Summary Metrics', 14, yPosition);
  yPosition += 5;

  const metrics = [
    ['Total Patients', monthData.metrics.totalPatients.toString()],
    [
      'Triaged Within 15 Minutes',
      `${monthData.metrics.triagedOnTime} (${monthData.metrics.triagedOnTimePercentage.toFixed(1)}%)`,
    ],
    [
      'Triggered for Sepsis',
      `${monthData.metrics.triggeredForSepsis} (${monthData.metrics.triggeredForSepsisPercentage.toFixed(1)}%)`,
    ],
    [
      'Think Sepsis Completed',
      `${monthData.metrics.thinkSepsisCompleted} (${monthData.metrics.thinkSepsisCompletedPercentage.toFixed(1)}%)`,
    ],
    [
      'Sepsis Tool Completed',
      `${monthData.metrics.sepsisToolCompleted} (${monthData.metrics.sepsisToolCompletedPercentage.toFixed(1)}%)`,
    ],
    [
      'Screening Received',
      `${monthData.metrics.screeningReceived} (${monthData.metrics.screeningReceivedPercentage.toFixed(1)}%)`,
    ],
    [
      'Sepsis 6 Completed',
      `${monthData.metrics.sepsis6Completed} (${monthData.metrics.sepsis6CompletedPercentage.toFixed(1)}%)`,
    ],
  ];

  autoTable(doc, {
    startY: yPosition,
    head: [['Metric', 'Value']],
    body: metrics,
    theme: 'striped',
    headStyles: { fillColor: [59, 130, 246] },
    margin: { left: 14, right: 14 },
  });

  yPosition = (doc as any).lastAutoTable.finalY + 15;

  // Patient records
  if (yPosition > 200) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Patient Records', 14, yPosition);
  yPosition += 5;

  const patientData = monthData.patients.map((p) => [
    p.hospitalNo,
    String(p.age),
    p.triagedWithin15Min ? 'Yes' : 'No',
    p.triggeredForSepsis ? 'Yes' : 'No',
    p.sepsisToolCompleted ? 'Yes' : 'No',
    p.sepsis6Completed ? 'Yes' : 'No',
    p.additionalComments || '-',
  ]);

  autoTable(doc, {
    startY: yPosition,
    head: [['Hospital No.', 'Age', 'Triaged 15min', 'Triggered', 'Tool', 'Sepsis 6', 'Comments']],
    body: patientData,
    theme: 'striped',
    headStyles: { fillColor: [59, 130, 246] },
    styles: { fontSize: 8 },
    margin: { left: 14, right: 14 },
    columnStyles: {
      6: { cellWidth: 40 },
    },
  });

  // Footer
  addFooter(doc);
}

function generateFullReport(doc: jsPDF, data: DashboardData, startY: number) {
  let yPosition = startY;

  // Executive Summary
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Executive Summary', 14, yPosition);
  yPosition += 10;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Total Months Analyzed: ${data.months.length}`, 14, yPosition);
  yPosition += 6;

  const totalPatients = data.months.reduce((sum, m) => sum + m.metrics.totalPatients, 0);
  doc.text(`Total Patients: ${totalPatients}`, 14, yPosition);
  yPosition += 15;

  // Monthly Comparison Table
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Monthly Comparison', 14, yPosition);
  yPosition += 5;

  const comparisonData = data.months.map((m) => [
    m.month,
    m.metrics.totalPatients.toString(),
    `${m.metrics.triagedOnTimePercentage.toFixed(1)}%`,
    `${m.metrics.triggeredForSepsisPercentage.toFixed(1)}%`,
    `${m.metrics.sepsisToolCompletedPercentage.toFixed(1)}%`,
    `${m.metrics.sepsis6CompletedPercentage.toFixed(1)}%`,
  ]);

  autoTable(doc, {
    startY: yPosition,
    head: [['Month', 'Patients', 'Triaged 15min', 'Triggered', 'Tool Complete', 'Sepsis 6']],
    body: comparisonData,
    theme: 'striped',
    headStyles: { fillColor: [59, 130, 246] },
    styles: { fontSize: 9 },
    margin: { left: 14, right: 14 },
  });

  // Detailed monthly breakdowns
  data.months.forEach((monthData) => {
    doc.addPage();
    generateMonthlyReport(doc, monthData, 20);
  });

  // Footer on first page
  doc.setPage(1);
  addFooter(doc);
}

function addFooter(doc: jsPDF) {
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  doc.setFontSize(8);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(128, 128, 128);
  doc.text(
    'This report contains confidential patient data. Handle in accordance with data protection policies.',
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );
}

# Someone Else's Problem

A Next.js dashboard application for visualizing sepsis audit data from Excel spreadsheets.

## Features

- **Client-side Excel Processing**: Upload Excel files that are processed entirely in your browser - no data is sent to or stored on any server
- **Monthly Metrics View**: View detailed metrics for individual months including:
  - Triage time compliance (within 15 minutes)
  - Sepsis trigger rates
  - Think Sepsis completion rates
  - Sepsis tool completion rates
  - Screening received rates
  - Sepsis 6 completion rates
- **Month-to-Month Comparison**: Interactive charts comparing metrics across multiple months
- **Patient Records Table**: Detailed view of all patient records with color-coded status indicators
- **Professional Report Export**: Generate and download comprehensive PDF reports
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine

### Installation

1. Navigate to the project directory:
```bash
cd sepsis-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

The static site will be exported to the `out` directory.

## Deployment

This application is configured for deployment to GitHub Pages. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

Quick deploy steps:
1. Create a GitHub repository named `someoneelsesproblem`
2. Enable GitHub Pages with source set to "GitHub Actions"
3. Push your code to the main branch
4. GitHub Actions will automatically build and deploy

Your site will be available at: `https://YOUR_USERNAME.github.io/someoneelsesproblem/`

## How to Use

1. **Upload Excel File**: Click the upload area or drag and drop your sepsis audit Excel file (.xlsx or .xls)
2. **View Monthly Data**: Use the month selector to view individual month metrics and patient records
3. **Compare Months**: Switch to "Comparison View" to see charts comparing all months
4. **Export Report**: Click "Export Report" to generate a professional PDF report
5. **Upload New File**: Click "Upload New File" to analyze a different spreadsheet

## Expected Excel Format

The application expects Excel files with:
- Multiple sheets, one per month (e.g., "Jan", "FEB 2024", "MAR", etc.)
- Each sheet containing patient records with columns for:
  - Hospital Number
  - Age
  - Triage time (within 15 minutes)
  - Think Sepsis completion
  - Sepsis trigger status
  - Sepsis tool completion
  - Screening status
  - Sepsis 6 completion
  - Additional comments

## Privacy & Security

All Excel file processing happens entirely in your browser using client-side JavaScript. No data is uploaded to any server or stored anywhere except temporarily in your browser's memory while viewing the dashboard.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **xlsx** - Excel file parsing library
- **Recharts** - Charting library for data visualization
- **jsPDF** - PDF generation for reports

## License

MIT

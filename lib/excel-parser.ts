import * as XLSX from 'xlsx';
import { PatientRecord, MonthlyData, MonthlyMetrics, DashboardData } from './types';

/**
 * Normalize boolean values from Excel
 */
function normalizeBoolean(value: any): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const lower = value.toLowerCase().trim();
    return lower === 'true' || lower === 'yes';
  }
  return false;
}

/**
 * Parse a single sheet into patient records
 */
function parseSheet(worksheet: XLSX.WorkSheet): PatientRecord[] {
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: null });
  
  if (jsonData.length === 0) return [];
  
  const patients: PatientRecord[] = [];
  
  // Skip the first row if it's a header
  const dataRows = jsonData.slice(0);
  
  for (const row of dataRows) {
    const record = row as any;
    
    // Find hospital number (can be in different columns)
    const hospitalNo = record['Hospital No.'] || record['Sepsis Audit'] || '';
    
    // Skip if no hospital number
    if (!hospitalNo || hospitalNo === 'Hospital No.' || hospitalNo === 'Month') continue;
    
    const patient: PatientRecord = {
      hospitalNo: String(hospitalNo),
      age: record['Age (Yrs)'] || record['__EMPTY_1'] || '',
      triagedWithin15Min: normalizeBoolean(
        record['Tick colum below if  patient WAS triaged within 15 minutes'] || 
        record['__EMPTY_2']
      ),
      thinkSepsisCompleted: normalizeBoolean(
        record["Tick if 'Think Sepsis' was completed"] ||
        record['__EMPTY_3']
      ),
      triggeredForSepsis: normalizeBoolean(
        record['Have they triggered for Sepsis either AMBER or RED? (YES/NO) '] ||
        record['Have they triggered for Sepsis either AMBER or RED? (tick if yes) '] ||
        record['__EMPTY_3']
      ),
      sepsisToolCompleted: normalizeBoolean(
        record['Tick if the Sepsis tool was completed'] ||
        record['Tick if the Sepsis tool WAS completed'] ||
        record['__EMPTY_4']
      ),
      deEscalatedByClinician: normalizeBoolean(
        record['Tick if the patient DID NOT need a Sepsis screen and has been de-escalated by a Clinician'] ||
        record['__EMPTY_5']
      ),
      screeningReceived: normalizeBoolean(
        record['Tick column below if the patient NEEDED sepsis screening according to the local protocol and RECEIVED sepsis screening '] ||
        record['__EMPTY_6']
      ),
      screeningNotReceived: normalizeBoolean(
        record['Tick column below if the patient NEEDED sepsis screening according to the local protocol but DID NOT receive sepsis screening'] ||
        record['__EMPTY_7']
      ),
      sepsis6Completed: normalizeBoolean(
        record['Tick if Sepsis 6 was completed within the hour'] ||
        record['__EMPTY_8']
      ),
      additionalComments: record['Additional Comments'] || record['__EMPTY_9'] || null,
    };
    
    patients.push(patient);
  }
  
  return patients;
}

/**
 * Calculate metrics for a month
 */
function calculateMetrics(patients: PatientRecord[]): MonthlyMetrics {
  const total = patients.length;
  
  if (total === 0) {
    return {
      totalPatients: 0,
      triagedOnTime: 0,
      triagedOnTimePercentage: 0,
      triggeredForSepsis: 0,
      triggeredForSepsisPercentage: 0,
      thinkSepsisCompleted: 0,
      thinkSepsisCompletedPercentage: 0,
      sepsisToolCompleted: 0,
      sepsisToolCompletedPercentage: 0,
      screeningReceived: 0,
      screeningReceivedPercentage: 0,
      sepsis6Completed: 0,
      sepsis6CompletedPercentage: 0,
    };
  }
  
  const triagedOnTime = patients.filter(p => p.triagedWithin15Min).length;
  const triggeredForSepsis = patients.filter(p => p.triggeredForSepsis).length;
  const thinkSepsisCompleted = patients.filter(p => p.thinkSepsisCompleted).length;
  const sepsisToolCompleted = patients.filter(p => p.sepsisToolCompleted).length;
  const screeningReceived = patients.filter(p => p.screeningReceived).length;
  const sepsis6Completed = patients.filter(p => p.sepsis6Completed).length;
  
  return {
    totalPatients: total,
    triagedOnTime,
    triagedOnTimePercentage: (triagedOnTime / total) * 100,
    triggeredForSepsis,
    triggeredForSepsisPercentage: (triggeredForSepsis / total) * 100,
    thinkSepsisCompleted,
    thinkSepsisCompletedPercentage: (thinkSepsisCompleted / total) * 100,
    sepsisToolCompleted,
    sepsisToolCompletedPercentage: (sepsisToolCompleted / total) * 100,
    screeningReceived,
    screeningReceivedPercentage: (screeningReceived / total) * 100,
    sepsis6Completed,
    sepsis6CompletedPercentage: (sepsis6Completed / total) * 100,
  };
}

/**
 * Parse Excel file and extract all monthly data
 */
export function parseExcelFile(file: ArrayBuffer): DashboardData {
  const workbook = XLSX.read(file, { type: 'array' });
  
  const months: MonthlyData[] = [];
  
  // Skip summary sheets like 'Sheet1', 'Sheet2'
  const dataSheets = workbook.SheetNames.filter(
    name => !name.toLowerCase().includes('sheet')
  );
  
  for (const sheetName of dataSheets) {
    const worksheet = workbook.Sheets[sheetName];
    const patients = parseSheet(worksheet);
    
    if (patients.length > 0) {
      const metrics = calculateMetrics(patients);
      months.push({
        month: sheetName,
        patients,
        metrics,
      });
    }
  }
  
  return { months };
}

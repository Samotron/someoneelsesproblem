export interface PatientRecord {
  hospitalNo: string;
  age: string | number;
  triagedWithin15Min: boolean;
  thinkSepsisCompleted: boolean;
  triggeredForSepsis: boolean;
  sepsisToolCompleted: boolean;
  deEscalatedByClinician: boolean;
  screeningReceived: boolean;
  screeningNotReceived: boolean;
  sepsis6Completed: boolean;
  additionalComments: string | null;
}

export interface MonthlyData {
  month: string;
  patients: PatientRecord[];
  metrics: MonthlyMetrics;
}

export interface MonthlyMetrics {
  totalPatients: number;
  triagedOnTime: number;
  triagedOnTimePercentage: number;
  triggeredForSepsis: number;
  triggeredForSepsisPercentage: number;
  thinkSepsisCompleted: number;
  thinkSepsisCompletedPercentage: number;
  sepsisToolCompleted: number;
  sepsisToolCompletedPercentage: number;
  screeningReceived: number;
  screeningReceivedPercentage: number;
  sepsis6Completed: number;
  sepsis6CompletedPercentage: number;
}

export interface DashboardData {
  months: MonthlyData[];
}

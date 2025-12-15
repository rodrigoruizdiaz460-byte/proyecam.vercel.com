
export interface Question {
  id: string;
  category: 'permits' | 'air' | 'waste' | 'water' | 'risk';
  text: string;
  legalReference?: string;
  criticality: 'high' | 'medium'; // high = Red light risk, medium = Yellow
}

export interface Answer {
  questionId: string;
  value: 'yes' | 'no' | 'na';
}

export interface CompanyProfile {
  name: string;
  sector: string;
  location: string;
  size: 'micro' | 'small' | 'medium' | 'large';
  highRiskActivities: boolean; // Manejo de residuos peligrosos, etc.
}

export interface AppState {
  profile: CompanyProfile | null;
  answers: Record<string, Answer['value']>;
  isDiagnosisComplete: boolean;
  hasPaid: boolean; // Tracks if the user has paid for the report
}

export interface ComplianceScore {
  totalQuestions: number;
  compliant: number; // Yes
  nonCompliant: number; // No
  notApplicable: number; // NA
  scorePercentage: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export enum Page {
  HOME = 'HOME',
  DIAGNOSIS = 'DIAGNOSIS',
  DASHBOARD = 'DASHBOARD',
  ASSISTANT = 'ASSISTANT',
  DOCUMENTS = 'DOCUMENTS',
  ADMIN = 'ADMIN' // Nueva página para el administrador
}

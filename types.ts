export enum PatientStatus {
  ADMITTED = 'Admitted',
  IN_PROGRESS = 'In Progress',
  PENDING_APPROVAL = 'Pending Approval',
  DISCHARGED = 'Discharged'
}

export enum Department {
  CARDIOLOGY = 'Cardiology',
  ORTHOPEDICS = 'Orthopedics',
  NEUROLOGY = 'Neurology',
  GENERAL = 'General'
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  bedNumber: string;
  department: Department;
  status: PatientStatus;
  admissionDate: string;
  progress: number; // 0-100
  flags: number;
  insuranceStatus: 'Verified' | 'Pending' | 'Rejected';
  avatar: string;
}

export interface Metric {
  label: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}

export interface Alert {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  timestamp: string;
  patientId: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
}
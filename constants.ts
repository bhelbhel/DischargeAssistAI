import { Patient, PatientStatus, Department, Metric, Alert, ChartDataPoint } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P-1024',
    name: 'Robert Fox',
    age: 45,
    bedNumber: 'ICU-04',
    department: Department.CARDIOLOGY,
    status: PatientStatus.IN_PROGRESS,
    admissionDate: '2023-10-24',
    progress: 65,
    flags: 1,
    insuranceStatus: 'Verified',
    avatar: 'https://picsum.photos/id/1005/200/200'
  },
  {
    id: 'P-1025',
    name: 'Esther Howard',
    age: 72,
    bedNumber: 'GEN-12',
    department: Department.ORTHOPEDICS,
    status: PatientStatus.PENDING_APPROVAL,
    admissionDate: '2023-10-22',
    progress: 90,
    flags: 2,
    insuranceStatus: 'Pending',
    avatar: 'https://picsum.photos/id/1011/200/200'
  },
  {
    id: 'P-1026',
    name: 'Jenny Wilson',
    age: 29,
    bedNumber: 'NEU-02',
    department: Department.NEUROLOGY,
    status: PatientStatus.ADMITTED,
    admissionDate: '2023-10-26',
    progress: 25,
    flags: 0,
    insuranceStatus: 'Verified',
    avatar: 'https://picsum.photos/id/1027/200/200'
  },
  {
    id: 'P-1027',
    name: 'Guy Hawkins',
    age: 58,
    bedNumber: 'CAR-08',
    department: Department.CARDIOLOGY,
    status: PatientStatus.DISCHARGED,
    admissionDate: '2023-10-20',
    progress: 100,
    flags: 0,
    insuranceStatus: 'Verified',
    avatar: 'https://picsum.photos/id/1006/200/200'
  }
];

export const METRICS: Metric[] = [
  {
    label: 'Total Patients Today',
    value: 24,
    change: '+2 from yesterday',
    trend: 'up',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
  },
  {
    label: 'Discharged Successfully',
    value: 8,
    change: 'On track',
    trend: 'neutral',
    color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
  },
  {
    label: 'Pending Approvals',
    value: 5,
    change: '2 Urgent',
    trend: 'down',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
  },
  {
    label: 'Avg. Discharge Time',
    value: '92min',
    change: '-15% vs last month',
    trend: 'up',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
  }
];

export const MOCK_ALERTS: Alert[] = [
  { id: 'A-1', title: 'Missing TPA Authorization', priority: 'High', timestamp: '10 min ago', patientId: 'P-1025' },
  { id: 'A-2', title: 'Lab Report Delayed', priority: 'Medium', timestamp: '25 min ago', patientId: 'P-1024' },
  { id: 'A-3', title: 'Discharge Summary Pending', priority: 'Low', timestamp: '1 hour ago', patientId: 'P-1026' },
];

export const DISCHARGE_TREND_DATA: ChartDataPoint[] = [
  { name: 'Mon', value: 12, value2: 4 },
  { name: 'Tue', value: 19, value2: 8 },
  { name: 'Wed', value: 15, value2: 6 },
  { name: 'Thu', value: 22, value2: 9 },
  { name: 'Fri', value: 28, value2: 14 },
  { name: 'Sat', value: 18, value2: 12 },
  { name: 'Sun', value: 10, value2: 4 },
];

export const DEPARTMENT_DATA: ChartDataPoint[] = [
  { name: 'Cardiology', value: 35 },
  { name: 'Orthopedics', value: 25 },
  { name: 'Neurology', value: 20 },
  { name: 'General', value: 20 },
];
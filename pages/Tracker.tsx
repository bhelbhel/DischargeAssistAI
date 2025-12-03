import React from 'react';
import { MOCK_PATIENTS } from '../constants';
import { PatientStatus } from '../types';
import { MoreHorizontal, Clock, CheckCircle, AlertTriangle, Activity } from 'lucide-react';

const KanbanColumn = ({ title, status, count, icon: Icon, color }: { title: string, status: string, count: number, icon: any, color: string }) => {
  const patients = MOCK_PATIENTS.filter(p => p.status === status);

  return (
    <div className="flex-1 min-w-[300px] bg-slate-50 dark:bg-slate-800/30 rounded-xl p-4 flex flex-col h-full border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded bg-white dark:bg-slate-700 shadow-sm ${color}`}>
            <Icon size={16} />
          </div>
          <h3 className="font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
          <span className="bg-white dark:bg-slate-700 px-2 py-0.5 rounded-full text-xs font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-600">
            {patients.length}
          </span>
        </div>
        <button className="text-slate-400 hover:text-slate-600">
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar">
        {patients.map(patient => (
          <div 
            key={patient.id} 
            className="bg-white dark:bg-surface-dark p-4 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing"
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-mono font-medium text-slate-400">{patient.id}</span>
              {patient.flags > 0 && (
                <span className="bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
                  {patient.flags} Flag{patient.flags > 1 ? 's' : ''}
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-3 mb-3">
               <img src={patient.avatar} alt={patient.name} className="w-8 h-8 rounded-full" />
               <div>
                 <h4 className="font-medium text-slate-800 dark:text-slate-200 text-sm">{patient.name}</h4>
                 <p className="text-xs text-slate-500">{patient.department}</p>
               </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Progress</span>
                <span>{patient.progress}%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    patient.progress === 100 ? 'bg-green-500' : 'bg-primary-500'
                  }`}
                  style={{ width: `${patient.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock size={12} /> {patient.admissionDate}
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                 patient.insuranceStatus === 'Verified' ? 'border-green-200 text-green-600 bg-green-50 dark:bg-green-900/20 dark:border-green-800' : 'border-orange-200 text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-800'
              }`}>
                {patient.insuranceStatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Tracker() {
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-800 dark:text-white">Patient Tracker</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Drag and drop to update discharge status</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800">
             Filter
           </button>
           <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 shadow-lg shadow-primary-500/30">
             Add Patient
           </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-[1000px]">
          <KanbanColumn 
            title="In Treatment" 
            status={PatientStatus.ADMITTED} 
            count={4} 
            icon={Clock}
            color="text-blue-600"
          />
          <KanbanColumn 
            title="Discharge Planning" 
            status={PatientStatus.IN_PROGRESS} 
            count={2} 
            icon={Activity}
            color="text-indigo-600"
          />
          <KanbanColumn 
            title="Pending Approval" 
            status={PatientStatus.PENDING_APPROVAL} 
            count={5} 
            icon={AlertTriangle}
            color="text-orange-600"
          />
          <KanbanColumn 
            title="Discharged" 
            status={PatientStatus.DISCHARGED} 
            count={8} 
            icon={CheckCircle}
            color="text-green-600"
          />
        </div>
      </div>
    </div>
  );
}
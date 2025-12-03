import React from 'react';
import { AlertTriangle, Clock, CheckCircle2, ChevronRight, Filter } from 'lucide-react';
import { MOCK_ALERTS, MOCK_PATIENTS } from '../constants';

export default function SmartFlags() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-800 dark:text-white">Smart Flags</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">AI-detected bottlenecks requiring attention.</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
          <Filter size={16} />
          Filter Priority
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Summary Cards */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 p-6 rounded-xl flex items-center justify-between">
           <div>
             <p className="text-red-600 dark:text-red-400 font-semibold text-sm uppercase tracking-wide">High Priority</p>
             <p className="text-3xl font-bold text-red-900 dark:text-red-100 mt-1">3</p>
           </div>
           <div className="bg-red-100 dark:bg-red-800 p-3 rounded-full text-red-600 dark:text-red-200">
             <AlertTriangle size={24} />
           </div>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 p-6 rounded-xl flex items-center justify-between">
           <div>
             <p className="text-orange-600 dark:text-orange-400 font-semibold text-sm uppercase tracking-wide">Medium Priority</p>
             <p className="text-3xl font-bold text-orange-900 dark:text-orange-100 mt-1">5</p>
           </div>
           <div className="bg-orange-100 dark:bg-orange-800 p-3 rounded-full text-orange-600 dark:text-orange-200">
             <Clock size={24} />
           </div>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 p-6 rounded-xl flex items-center justify-between">
           <div>
             <p className="text-green-600 dark:text-green-400 font-semibold text-sm uppercase tracking-wide">Resolved Today</p>
             <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">12</p>
           </div>
           <div className="bg-green-100 dark:bg-green-800 p-3 rounded-full text-green-600 dark:text-green-200">
             <CheckCircle2 size={24} />
           </div>
        </div>
      </div>

      {/* Flags List */}
      <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {MOCK_ALERTS.map((alert) => {
             const patient = MOCK_PATIENTS.find(p => p.id === alert.patientId) || MOCK_PATIENTS[0];
             return (
               <div key={alert.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer">
                 <div className="flex items-center gap-4">
                   {/* Priority Indicator */}
                   <div className={`w-1.5 self-stretch rounded-full ${
                     alert.priority === 'High' ? 'bg-red-500' :
                     alert.priority === 'Medium' ? 'bg-orange-500' : 'bg-blue-500'
                   }`}></div>
                   
                   {/* Content */}
                   <div className="flex-1">
                     <div className="flex justify-between items-start mb-1">
                       <h3 className="font-semibold text-slate-800 dark:text-white">{alert.title}</h3>
                       <span className="text-xs text-slate-400">{alert.timestamp}</span>
                     </div>
                     <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">
                       Detected in <span className="font-medium text-slate-700 dark:text-slate-300">{patient.name}</span> ({patient.id}) • {patient.department}
                     </p>
                     
                     <div className="flex gap-2">
                       <button className="text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 px-3 py-1.5 rounded-lg border border-primary-100 dark:border-primary-800 hover:bg-primary-100 transition-colors">
                         Resolve
                       </button>
                       <button className="text-xs font-medium text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                         Assign to Team
                       </button>
                     </div>
                   </div>

                   <ChevronRight className="text-slate-300 group-hover:text-primary-500 transition-colors" />
                 </div>
               </div>
             );
          })}
        </div>
      </div>
    </div>
  );
}
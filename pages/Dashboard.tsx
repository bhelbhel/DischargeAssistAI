import React from 'react';
import { ArrowUpRight, ArrowDownRight, Clock, FileText, Activity, AlertCircle } from 'lucide-react';
import { METRICS, MOCK_PATIENTS } from '../constants';

export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-10">

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-primary-900 p-8 md:p-12 text-white shadow-xl">

        {/* PILOT BADGE */}
        <span
          className="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-md text-white text-xs font-semibold tracking-wide backdrop-blur-sm"
        >
          PILOT MODE ACTIVE
        </span>

        <div className="relative z-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            "Transforming Healthcare, <br/> One Discharge at a Time"
          </h1>

          <p className="text-primary-100 text-lg max-w-xl">
            AI-powered automation for seamless patient discharge coordination. 
            Review pending cases and optimize bed turnover.
          </p>

          {/* 30-DAY PERFORMANCE SNAPSHOT */}
          <div className="text-sm text-right text-primary-100 mt-6 leading-5 pr-4 opacity-90">
            Last 30 Days:
            <br /> • Avg discharge time reduced: <b>126 → 92 mins</b>
            <br /> • TPA queries dropped: <b>23 → 7</b>
            <br /> • Billing mismatches dropped: <b>41 → 18</b>
          </div>
        </div>

        {/* Decorative background blobs */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-primary-500/20 blur-3xl"></div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map((metric, index) => (
          <div key={index} className="bg-white dark:bg-surface-dark p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">{metric.label}</span>
              <div className={`p-2 rounded-lg ${metric.color}`}>
                {index === 0 ? <Activity size={18} /> : 
                 index === 1 ? <ArrowUpRight size={18} /> :
                 index === 2 ? <Clock size={18} /> : <FileText size={18} />}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-slate-800 dark:text-white">{metric.value}</span>
              <span className={`text-xs font-medium mb-1 ${
                metric.trend === 'up' ? 'text-green-500' : 
                metric.trend === 'down' ? 'text-red-500' : 'text-slate-400'
              }`}>
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Active Discharges Section */}
      <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white font-display">Active Discharges</h2>
          <button className="text-sm text-primary-600 font-medium hover:text-primary-700">View All</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Progress</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_PATIENTS.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={patient.avatar} alt={patient.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{patient.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{patient.id} • {patient.bedNumber}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      patient.status === 'Discharged' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      patient.status === 'Pending Approval' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' :
                      'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                    }`}>
                      {patient.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 w-48">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary-500 rounded-full transition-all duration-500"
                          style={{ width: `${patient.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{patient.progress}%</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        patient.department === 'Cardiology' ? 'bg-red-400' :
                        patient.department === 'Orthopedics' ? 'bg-blue-400' :
                        patient.department === 'Neurology' ? 'bg-purple-400' : 'bg-gray-400'
                      }`}></span>
                      <span className="text-sm text-slate-600 dark:text-slate-300">{patient.department}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {patient.flags > 0 && (
                        <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="View Flags">
                          <AlertCircle size={18} />
                        </button>
                      )}
                      <button className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400">
                        Manage
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

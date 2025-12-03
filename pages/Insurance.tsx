import React from 'react';
import { Shield, Search, FileCheck, AlertOctagon } from 'lucide-react';
import { MOCK_PATIENTS } from '../constants';

export default function Insurance() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-display font-bold text-slate-800 dark:text-white">Insurance & TPA</h1>
           <p className="text-slate-500 dark:text-slate-400">Manage claims, authorizations, and TPA queries.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search Policy ID or Patient..." 
            className="pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm w-full md:w-64 focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full text-blue-600">
                <Shield size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Active Claims</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">28</p>
              </div>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mt-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
            <p className="text-xs text-slate-500 mt-2">70% processed within 24hrs</p>
         </div>

         <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full text-green-600">
                <FileCheck size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Approved Today</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">$124,500</p>
              </div>
            </div>
            <p className="text-xs text-green-600 bg-green-50 dark:bg-green-900/20 inline-block px-2 py-1 rounded">+12% vs yesterday</p>
         </div>

         <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-full text-orange-600">
                <AlertOctagon size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Pending Queries</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">4</p>
              </div>
            </div>
             <p className="text-xs text-orange-600 bg-orange-50 dark:bg-orange-900/20 inline-block px-2 py-1 rounded">Action Required</p>
         </div>
      </div>

      <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-bold text-slate-800 dark:text-white">Recent Claims</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Provider</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Updated</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_PATIENTS.map((patient, i) => (
                <tr key={patient.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{patient.name}</p>
                    <p className="text-xs text-slate-500">ID: {patient.id}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                    BlueCross
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                    ${(Math.random() * 5000 + 1000).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      patient.insuranceStatus === 'Verified' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
                    }`}>
                      {patient.insuranceStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    2 hours ago
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">Details</button>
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
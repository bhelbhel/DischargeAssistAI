import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tracker from './pages/Tracker';
import Upload from './pages/Upload';
import SmartFlags from './pages/SmartFlags';
import Insurance from './pages/Insurance';
import Analytics from './pages/Analytics';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="tracker" element={<Tracker />} />
          <Route path="upload" element={<Upload />} />
          <Route path="flags" element={<SmartFlags />} />
          <Route path="insurance" element={<Insurance />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="admin" element={<div className="p-8 text-slate-500">Admin Panel Placeholder</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
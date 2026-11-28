import React from 'react';

export default function StaffDashboard(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Staff Dashboard</h1>
      <p className="mb-4">Quick links to modules, drills and history.</p>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow"><h4 className="font-semibold">Modules</h4><p className="text-sm text-slate-600">View & complete</p></div>
        <div className="bg-white p-4 rounded shadow"><h4 className="font-semibold">Drills</h4><p className="text-sm text-slate-600">Participate</p></div>
        <div className="bg-white p-4 rounded shadow"><h4 className="font-semibold">History</h4><p className="text-sm text-slate-600">Track progress</p></div>
      </div>
    </div>
  );
}

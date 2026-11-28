import React from 'react';

export default function RoleCard({ title, desc, onClick }){
  return (
    <div onClick={onClick} className="cursor-pointer bg-white rounded-lg shadow-md p-6 w-64 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-slate-600 mt-2">{desc}</p>
    </div>
  );
}

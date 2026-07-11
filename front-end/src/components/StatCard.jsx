import React from 'react';

export default function StatCard({ label, value, subtext, color = "text-slate-800" }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition">
      <div>
        <p className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-1">{label}</p>
        <p className={`text-3xl font-extrabold ${color}`}>{value}</p>
      </div>
      <p className="text-slate-400 text-[11px] font-medium leading-tight mt-3 pt-2 border-t border-slate-50">{subtext}</p>
    </div>
  );
}
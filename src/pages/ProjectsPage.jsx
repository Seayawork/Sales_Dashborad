import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ProjectsPage = () => {
  const { t } = useLanguage();

  return (
    <main className="p-xl flex-1 flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="font-h1 text-h1 text-slate-900">Project Pipeline & Status</h2>
          <p className="text-slate-500 mt-1 font-body-sm text-body-sm flex items-center gap-2">
            <span className="font-semibold text-slate-700">142</span> Active Projects Total
            <span className="w-1 h-1 rounded-full bg-slate-300 inline-block"></span>
            Q3 Forecast View
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select className="appearance-none bg-white border border-slate-200 text-slate-700 py-2 pl-4 pr-10 rounded-lg text-sm font-medium focus:ring-amber-500 focus:border-amber-500 shadow-sm">
              <option>All Segments</option>
              <option>Enterprise</option>
              <option>Mid-Market</option>
              <option>SMB</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-[18px]">expand_more</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 shadow-sm transition-colors">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            More Filters
          </button>
        </div>
      </div>

      <div className="bg-[#FDFCFB] rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white/50">
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
              <input className="pl-9 pr-4 py-1.5 w-64 rounded-md border-slate-200 text-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500" placeholder="Filter current view..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors">
              <span className="material-symbols-outlined text-[20px]">view_column</span>
            </button>
            <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors">
              <span className="material-symbols-outlined text-[20px]">refresh</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-[#F5F2EE]/50 border-b border-slate-200">
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600">Project Name</th>
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600">Customer</th>
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600">Stage</th>
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600 text-right">Amount ($)</th>
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600 text-center">Confidence</th>
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600">Status</th>
                <th className="py-3 px-6 font-label-md text-label-md text-slate-600 text-right">Aging</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <ProjectRow name="ABC Condo Dev" id="PRJ-2026-041" customer="Apex Holdings" stage="Negotiation" amount="450,000" confidence={80} status="Pending PO" aging="14 Days" />
              <ProjectRow name="Sky Residence Tower" id="PRJ-2026-088" customer="BlueRidge Construction" stage="Proposal" amount="1,200,000" confidence={45} status="In Review" aging="42 Days" isAtRisk />
              <ProjectRow name="Omega Logistics Hub" id="PRJ-2026-102" customer="Omega Corp" stage="Closed Won" amount="850,000" confidence={100} status="PO Received" aging="-" isSuccess />
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

const ProjectRow = ({ name, id, customer, stage, amount, confidence, status, aging, isAtRisk, isSuccess }) => (
  <tr className="border-b border-slate-100 hover:bg-[#F5EDE3]/30 transition-colors cursor-pointer group">
    <td className="py-4 px-6">
      <div className="font-semibold text-slate-800 group-hover:text-amber-700 transition-colors">{name}</div>
      <div className="text-xs text-slate-500 mt-0.5">ID: {id}</div>
    </td>
    <td className="py-4 px-6 text-slate-700">{customer}</td>
    <td className="py-4 px-6">
      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${stage === 'Negotiation' ? 'bg-[#E0F2FE] text-[#0369A1]' : stage === 'Closed Won' ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FCE7F3] text-[#BE185D]'}`}>
        {stage}
      </span>
    </td>
    <td className="py-4 px-6 text-right font-data-mono text-slate-800">{amount}</td>
    <td className="py-4 px-6 text-center">
      <div className="flex items-center justify-center gap-2">
        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full ${confidence > 70 ? 'bg-emerald-500' : 'bg-amber-500'} rounded-full`} style={{ width: `${confidence}%` }}></div>
        </div>
        <span className="text-xs font-semibold text-slate-700">{confidence}%</span>
      </div>
    </td>
    <td className="py-4 px-6">
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${isSuccess ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]/50' : isAtRisk ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]/50' : 'bg-[#FFEDD5] text-[#9A3412] border-[#FDBA74]/50'}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${isSuccess ? 'bg-[#15803D]' : isAtRisk ? 'bg-[#EF4444]' : 'bg-[#EA580C]'}`}></span> {status}
      </span>
    </td>
    <td className={`py-4 px-6 text-right ${isAtRisk ? 'text-rose-600 font-medium' : 'text-slate-600'}`}>{aging}</td>
  </tr>
);

export default ProjectsPage;

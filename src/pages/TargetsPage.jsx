import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const TargetsPage = () => {
  const { t } = useLanguage();

  return (
    <main className="p-xl">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-xl">
        <TargetKPI title="Total Annual Target" value="$12.5M" icon="monetization_on" subtitle="FY 2026" />
        <TargetKPI title="Current Attainment" value="68.4%" icon="trending_up" progress={68.4} />
        <TargetKPI title="Remaining Gap" value="$3.95M" icon="warning" isRisk subtitle="Requires +15% run rate" />
        <TargetKPI title="Projected Ach." value="104%" icon="lightbulb" isSuccess subtitle="On track to overperform" />
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex gap-4 border-b border-slate-200">
            <button className="pb-3 px-2 font-label-md text-amber-600 border-b-2 border-amber-600">View By Sales</button>
            <button className="pb-3 px-2 font-label-md text-slate-500 hover:text-slate-800 transition-colors">By Segment</button>
            <button className="pb-3 px-2 font-label-md text-slate-500 hover:text-slate-800 transition-colors">By Month</button>
          </div>

          <div className="bg-[#FDFCFB] border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-lg border-b border-slate-200 flex justify-between items-center bg-[#FFFBF5]">
              <h3 className="font-h3 text-on-surface">Category Targets vs Pipeline</h3>
              <button className="px-3 py-1.5 rounded bg-slate-100 text-slate-700 font-label-sm hover:bg-slate-200 transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>filter_list</span>
                Filter
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-label-sm text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="p-4 font-label-sm text-slate-500 uppercase tracking-wider">Target</th>
                    <th className="p-4 font-label-sm text-slate-500 uppercase tracking-wider">Pipeline</th>
                    <th className="p-4 font-label-sm text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="p-4 font-label-sm text-slate-500 uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="font-data-mono text-on-surface divide-y divide-slate-100">
                  <CategoryRow name="Enterprise Software" target="$5,000,000" pipeline="$3,200,000" status="64%" />
                  <CategoryRow name="Consulting Services" target="$3,500,000" pipeline="$2,800,000" status="80%" />
                  <CategoryRow name="Hardware Solutions" target="$2,000,000" pipeline="$900,000" status="45%" isWarning />
                  <CategoryRow name="Managed Services" target="$2,000,000" pipeline="$2,200,000" status="110%" isSuccess />
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#FDFCFB] border border-slate-200 rounded-xl p-lg shadow-sm h-full flex flex-col">
            <h3 className="font-h3 text-on-surface mb-6">Total Attainment</h3>
            <div className="flex-1 flex flex-col items-center justify-center relative">
              <div className="w-48 h-48 rounded-full relative flex items-center justify-center before:content-[''] before:absolute before:inset-4 before:bg-[#FDFCFB] before:rounded-full" style={{ background: 'conic-gradient(from -90deg at 50% 50%, #f59e0b 0%, #f59e0b 68.4%, #f0e0d1 68.4%, #f0e0d1 100%)' }}>
                <div className="relative z-10 flex flex-col items-center">
                  <span className="font-display-lg text-on-surface">68<span className="text-2xl">%</span></span>
                  <span className="font-label-sm text-slate-500 uppercase tracking-wider mt-1">Achieved</span>
                </div>
              </div>
              <div className="w-full mt-8 space-y-4">
                <DetailItem label="Closed Won" value="$8.55M" />
                <DetailItem label="Pipeline (Weighted)" value="$2.10M" />
                <div className="h-px bg-slate-100 w-full"></div>
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-on-surface">Target</span>
                  <span className="font-data-mono font-bold text-amber-600">$12.50M</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const TargetKPI = ({ title, value, icon, progress, isRisk, isSuccess, subtitle }) => (
  <div className="bg-[#FDFCFB] border border-slate-200 rounded-xl p-lg shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <h3 className="font-label-md text-slate-500 uppercase tracking-wider">{title}</h3>
      <div className={`p-2 ${isRisk ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'} rounded-lg`}>
        <span className="material-symbols-outlined">{icon}</span>
      </div>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="font-display-md text-on-surface">{value}</span>
    </div>
    {progress !== undefined ? (
      <div className="mt-4 w-full bg-slate-100 rounded-full h-1.5">
        <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
    ) : (
      <div className={`mt-4 flex items-center gap-2 ${isRisk ? 'text-rose-600' : isSuccess ? 'text-emerald-600' : 'text-slate-500'} font-label-sm`}>
        {subtitle}
      </div>
    )}
  </div>
);

const CategoryRow = ({ name, target, pipeline, status, isWarning, isSuccess }) => (
  <tr className="hover:bg-slate-50 transition-colors group">
    <td className="p-4 font-label-md">{name}</td>
    <td className="p-4">{target}</td>
    <td className="p-4">{pipeline}</td>
    <td className="p-4">
      <span className={`inline-flex items-center px-2 py-1 rounded font-label-sm ${isWarning ? 'bg-rose-50 text-rose-600' : isSuccess ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
        {status}
      </span>
    </td>
    <td className="p-4 text-right">
      <button className="text-slate-400 hover:text-amber-600">
        <span className="material-symbols-outlined">more_horiz</span>
      </button>
    </td>
  </tr>
);

const DetailItem = ({ label, value }) => (
  <div className="flex justify-between items-center text-sm">
    <span className="font-label-sm text-slate-500">{label}</span>
    <span className="font-data-mono text-on-surface">{value}</span>
  </div>
);

export default TargetsPage;

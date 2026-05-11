import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ReportsPage = () => {
  const { t } = useLanguage();

  return (
    <main className="p-xl max-w-container-max">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-h1 text-h1 text-slate-900 mb-2">Sales Intelligence Reports</h1>
          <p className="text-slate-500 font-body-md text-body-md">Advanced cross-dimensional analysis and strategic data slicing.</p>
        </div>
        <div className="flex gap-3">
          <ReportAction icon="download" label="Download PDF" />
          <ReportAction icon="table_view" label="Export to Excel" />
          <ReportAction icon="mail" label="Schedule Email" isPrimary />
        </div>
      </div>

      <div className="bg-[#FDFCFB] border border-slate-200 rounded-xl p-6 mb-8 shadow-sm">
        <div className="flex flex-wrap gap-6 items-end">
          <ReportFilter label="Group By" options={['Sales Region', 'Segment', 'Month', 'Customer Type']} />
          <ReportFilter label="Metrics" options={['Pipeline Revenue', 'Weighted Forecast', 'Actual Closed Won']} />
          <ReportFilter label="Timeframe" options={['FY 2026 - Q1', 'FY 2026 - Q2', 'FY 2026 - Q3', 'FY 2026 - Q4']} />
          <div>
            <button className="h-[42px] px-6 bg-slate-900 text-white rounded-lg font-label-md text-label-md hover:bg-slate-800 transition-colors shadow-sm">
              Generate View
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-gutter mb-8">
        <div className="col-span-12 lg:col-span-4 bg-[#FDFCFB] border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-h3 text-h3 text-slate-900">Segment Distribution</h3>
            <button className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined text-sm">more_vert</span></button>
          </div>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-lg bg-slate-50/50">
            <div className="text-center">
              <span className="material-symbols-outlined text-slate-300 text-4xl mb-2">pie_chart</span>
              <p className="text-slate-500 font-label-sm text-label-sm">Chart rendering visualization</p>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 bg-[#FDFCFB] border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-h3 text-h3 text-slate-900">Sales Owner Performance</h3>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 font-label-sm border border-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span> Pipeline
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 font-label-sm border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-slate-800"></span> Actual
              </span>
            </div>
          </div>
          <div className="h-64 flex items-end justify-around border-b border-l border-slate-100 pt-4 pr-4 pl-2">
            {[60, 40, 90, 30].map((val, i) => (
              <div key={i} className="w-16 flex flex-col justify-end gap-1 group relative">
                <div className="w-full bg-slate-800 rounded-t-sm" style={{ height: `${val}%` }}></div>
                <div className="w-full bg-amber-500 rounded-t-sm absolute bottom-0 opacity-80 mix-blend-multiply" style={{ height: `${val + 20}%` }}></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-500">Owner {String.fromCharCode(65 + i)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#FDFCFB] border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 bg-white flex justify-between items-center">
          <h3 className="font-h3 text-h3 text-slate-900">Pivot Summary</h3>
          <div className="flex gap-2">
            <button className="p-1.5 text-slate-400 hover:bg-slate-50 rounded"><span className="material-symbols-outlined text-sm">filter_list</span></button>
            <button className="p-1.5 text-slate-400 hover:bg-slate-50 rounded"><span className="material-symbols-outlined text-sm">fullscreen</span></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-label-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Dimension</th>
                <th className="px-6 py-4 font-medium text-right">Pipeline ($)</th>
                <th className="px-6 py-4 font-medium text-right">Forecast ($)</th>
                <th className="px-6 py-4 font-medium text-right">Actual ($)</th>
                <th className="px-6 py-4 font-medium text-right">Attainment %</th>
              </tr>
            </thead>
            <tbody className="font-data-mono text-slate-700 divide-y divide-slate-100">
              <PivotRow dimension="North America" pipeline="4,250,000" forecast="3,100,000" actual="2,850,000" attainment="91.9%" isUp />
              <PivotRow dimension="EMEA" pipeline="2,800,000" forecast="2,000,000" actual="1,600,000" attainment="80.0%" />
              <PivotRow dimension="APAC" pipeline="1,500,000" forecast="900,000" actual="650,000" attainment="72.2%" isDown />
              <tr className="bg-slate-50 font-bold border-t-2 border-slate-200">
                <td className="px-6 py-4 font-body-sm text-slate-900 uppercase">Total</td>
                <td className="px-6 py-4 text-right">8,550,000</td>
                <td className="px-6 py-4 text-right">6,000,000</td>
                <td className="px-6 py-4 text-right">5,100,000</td>
                <td className="px-6 py-4 text-right text-slate-900">85.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

const ReportAction = ({ icon, label, isPrimary }) => (
  <button className={`flex items-center gap-2 px-4 py-2 border rounded-lg font-label-md transition-colors shadow-sm ${isPrimary ? 'bg-amber-600 text-white border-transparent hover:bg-amber-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
    <span className="material-symbols-outlined text-sm">{icon}</span>
    {label}
  </button>
);

const ReportFilter = ({ label, options }) => (
  <div className="flex-1 min-w-[200px]">
    <label className="block font-label-sm text-slate-500 mb-2 uppercase tracking-wider">{label}</label>
    <select className="w-full border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:ring-amber-500 bg-white">
      {options.map(opt => <option key={opt}>{opt}</option>)}
    </select>
  </div>
);

const PivotRow = ({ dimension, pipeline, forecast, actual, attainment, isUp, isDown }) => (
  <tr className="hover:bg-slate-50/50 transition-colors">
    <td className="px-6 py-4 font-body-sm font-medium text-slate-900">{dimension}</td>
    <td className="px-6 py-4 text-right">{pipeline}</td>
    <td className="px-6 py-4 text-right">{forecast}</td>
    <td className="px-6 py-4 text-right">{actual}</td>
    <td className="px-6 py-4 text-right">
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded ${isUp ? 'text-emerald-600 bg-emerald-50' : isDown ? 'text-rose-600 bg-rose-50' : 'text-amber-600 bg-amber-50'}`}>
        <span className="material-symbols-outlined text-[14px]">{isUp ? 'arrow_upward' : isDown ? 'arrow_downward' : 'horizontal_rule'}</span> {attainment}
      </span>
    </td>
  </tr>
);

export default ReportsPage;

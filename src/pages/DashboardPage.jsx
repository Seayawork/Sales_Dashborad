import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const DashboardPage = () => {
  const { t } = useLanguage();

  return (
    <main className="flex-1 p-xl overflow-y-auto">
      {/* Page Header */}
      <div className="mb-lg">
        <h2 className="font-display-md text-display-md text-on-surface mb-2 tracking-tight">{t('dashboard_title')}</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">{t('dashboard_desc')}</p>
      </div>

      {/* Filter Bar */}
      <div className="glass-card rounded-xl p-4 mb-lg ambient-shadow-1 flex flex-wrap gap-3 items-center">
        <span className="font-label-md text-label-md text-on-surface-variant mr-2 flex items-center gap-1">
          <span className="material-symbols-outlined text-[18px]">filter_list</span> Filters:
        </span>
        <select className="rounded-lg border-slate-200 bg-white text-body-sm py-1.5 pl-3 pr-8 focus:ring-amber-500/20 focus:border-amber-500">
          <option>Year: 2026</option>
        </select>
        <select className="rounded-lg border-slate-200 bg-white text-body-sm py-1.5 pl-3 pr-8 focus:ring-amber-500/20 focus:border-amber-500">
          <option>All Months</option>
          <option>August</option>
        </select>
        <select className="rounded-lg border-slate-200 bg-white text-body-sm py-1.5 pl-3 pr-8 focus:ring-amber-500/20 focus:border-amber-500">
          <option>All Owners</option>
        </select>
        <select className="rounded-lg border-slate-200 bg-white text-body-sm py-1.5 pl-3 pr-8 focus:ring-amber-500/20 focus:border-amber-500">
          <option>All Segments</option>
        </select>
        <button className="ml-auto text-amber-600 font-label-md text-label-md hover:text-amber-700">Clear All</button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter mb-lg">
        <KPICard title={t('total_pipeline')} value="$42.5M" trend="+12.5% vs Last Year" icon="account_balance_wallet" />
        <KPICard title={t('weighted_forecast')} value="$28.1M" trend="+8.2% vs Target" icon="donut_large" />
        <KPICard title={t('actual_po')} value="$14.2M" progress={45} icon="task_alt" progressLabel="45% of Target" />
        <KPICard title={t('gap_to_target')} value="$3.4M" trend="High Risk in Q3" icon="warning" isError />
        <KPICard title={t('avg_confidence')} value="68%" trend="Stable vs Prev Month" icon="speed" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter mb-lg">
        <div className="glass-card rounded-xl p-6 ambient-shadow-1 lg:col-span-2 flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-h3 text-h3 text-on-surface">Annual Monthly Forecast</h3>
            <button className="text-slate-400 hover:text-amber-600 transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
          </div>
          <div className="flex-1 w-full bg-slate-50/50 rounded-lg border border-slate-100 flex items-end justify-between p-4 relative overflow-hidden">
            <div className="flex items-end justify-around w-full h-[80%] pb-6 relative z-10">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((month, i) => (
                <div key={month} className={`flex flex-col items-center gap-1 w-8 group ${month === 'Aug' ? 'relative' : ''}`}>
                  {month === 'Aug' && <div className="absolute -inset-2 bg-[#FFEDD5]/40 rounded-lg -z-10 border border-amber-200"></div>}
                  <div className="w-full bg-amber-200 rounded-t-sm transition-all group-hover:bg-amber-300" style={{ height: `${(40+i*5)%80}%` }}></div>
                  <div className="w-full bg-amber-500 rounded-t-sm -mt-1 transition-all group-hover:bg-amber-600" style={{ height: `${(30+i*5)%70}%` }}></div>
                  <span className={`font-label-sm text-label-sm mt-2 ${month === 'Aug' ? 'text-amber-800 font-bold' : 'text-slate-500'}`}>{month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="glass-card rounded-xl p-6 ambient-shadow-1 bg-[#FDFCFB]">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-h3 text-h3 text-on-surface">August 2026 Detail</h3>
              <span className="font-label-sm text-label-sm text-amber-600 font-semibold">Selected Month</span>
            </div>
            <span className="material-symbols-outlined text-slate-400">calendar_month</span>
          </div>
          <div className="space-y-6">
            <DetailRow label="Pipeline for Aug" value="$5.2M" />
            <DetailRow label="Weighted Forecast" value="$3.8M" isAmber />
            <DetailRow label="Expected POs" value="12" isEmerald />
            <div className="pt-2">
              <div className="flex justify-between mb-2">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Target Achievement</span>
                <span className="font-label-sm text-label-sm text-on-surface font-semibold">78%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <button className="w-full mt-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors font-label-md text-label-md font-semibold">View All August Projects</button>
          </div>
        </div>
      </div>
    </main>
  );
};

const KPICard = ({ title, value, trend, icon, progress, progressLabel, isError }) => (
  <div className={`glass-card rounded-xl p-6 ambient-shadow-1 hover:ambient-shadow-2 transition-shadow group ${isError ? 'border-l-4 border-l-error' : ''}`}>
    <div className="flex justify-between items-start mb-4">
      <span className="font-label-md text-label-md text-on-surface-variant">{title}</span>
      <div className={`w-8 h-8 rounded-lg ${isError ? 'bg-error-container text-on-error-container' : 'bg-primary-container/10 text-amber-600'} flex items-center justify-center group-hover:scale-110 transition-transform`}>
        <span className="material-symbols-outlined">{icon}</span>
      </div>
    </div>
    <div className="font-display-md text-display-md text-on-surface mb-2">{value}</div>
    {progress !== undefined ? (
      <>
        <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
          <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="mt-1 font-label-sm text-label-sm text-on-surface-variant text-right">{progressLabel}</div>
      </>
    ) : (
      <div className={`flex items-center gap-1 ${isError ? 'text-error' : 'text-emerald-600'} font-label-sm text-label-sm`}>
        {!isError && <span className="material-symbols-outlined text-[16px]">trending_up</span>}
        <span>{trend}</span>
      </div>
    )}
  </div>
);

const DetailRow = ({ label, value, isAmber, isEmerald }) => (
  <div className="flex justify-between items-end border-b border-slate-50 pb-3">
    <div className="text-on-surface-variant font-label-md text-label-md">{label}</div>
    <div className={`font-h2 text-h2 ${isAmber ? 'text-amber-600' : isEmerald ? 'text-emerald-600' : 'text-on-surface'}`}>{value}</div>
  </div>
);

export default DashboardPage;

import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="flex justify-between items-center w-full px-8 h-20 docked full-width top-0 sticky z-30 border-b border-slate-200 bg-[#FFFBF5]/80 backdrop-blur-md shadow-sm transition-all duration-150 ease-in-out">
      <div className="flex items-center gap-6 flex-1">
        {/* Language Switcher */}
        <div className="flex items-center bg-[#F5EDE3] p-1 rounded-xl border border-slate-200 shadow-inner">
          <button 
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === 'en' ? 'bg-white shadow-sm text-amber-600' : 'text-slate-500 hover:text-slate-800'}`}
            onClick={() => setLang('en')}
          >
            EN
          </button>
          <button 
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === 'th' ? 'bg-white shadow-sm text-amber-600' : 'text-slate-500 hover:text-slate-800'}`}
            onClick={() => setLang('th')}
          >
            TH
          </button>
        </div>

        <div className="relative w-64 group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors">search</span>
          <input 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 transition-all font-body-sm text-body-sm text-slate-800" 
            placeholder="Search projects, owners..." 
            type="text"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
          <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined">save</span>
          </button>
          <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error"></span>
          </button>
          <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg font-['Manrope'] text-sm font-semibold bg-[#F5EDE3] text-slate-800 hover:bg-[#eaddce] transition-colors border border-transparent">
            {t('export_report')}
          </button>
          <button className="px-4 py-2 rounded-lg font-['Manrope'] text-sm font-semibold bg-[#F59E0B] text-white hover:bg-amber-600 transition-colors shadow-sm">
            {t('set_target')}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

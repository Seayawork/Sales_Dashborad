import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Sidebar = () => {
  const { t } = useLanguage();

  const navItems = [
    { id: 'dashboard', label: t('nav_dashboard'), icon: 'dashboard', path: '/' },
    { id: 'projects', label: t('nav_projects'), icon: 'assignment', path: '/projects' },
    { id: 'targets', label: t('nav_targets'), icon: 'ads_click', path: '/targets' },
    { id: 'reports', label: t('nav_reports'), icon: 'assessment', path: '/reports' },
  ];

  return (
    <nav className="w-[260px] h-screen border-r fixed left-0 top-0 z-40 border-slate-200 bg-[#F5F2EE] flex flex-col py-6 px-4">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-lg">SF</div>
        <div>
          <h1 className="font-h3 text-h3 text-slate-800 font-extrabold tracking-tight leading-none">{t('app_title')}</h1>
          <span className="font-label-sm text-label-sm text-slate-500">{t('app_subtitle')}</span>
        </div>
      </div>
      
      <button className="w-full bg-primary-container text-white rounded-lg py-2.5 mb-6 font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-amber-600 transition-colors shadow-sm">
        <span className="material-symbols-outlined text-[18px]">add</span>
        <span>{t('new_forecast')}</span>
      </button>
      
      <ul className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <li key={item.id}>
            <NavLink 
              to={item.path} 
              className={({ isActive }) => 
                `nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg border-l-4 border-transparent text-slate-500 hover:text-slate-800 hover:bg-[#F5EDE3] transition-all duration-200 font-['Manrope'] text-sm font-medium tracking-tight ${isActive ? 'active' : ''}`
              }
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      
      <div className="mt-auto px-2 pt-4 border-t border-slate-200 flex items-center gap-3">
        <img 
          alt="Executive User" 
          className="w-8 h-8 rounded-full border border-slate-300" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBngi5LfkEp80jjdZ_hL4ObAjD31GvH27Fl-2yQ27GKPqvPuQWMEAr3QXeT3m8e3UDlJbjMSCW2NPuQhxrh3fLDLI57mUhjRR36Hgd5fWTkwtadiODkh72netTz7HnUSoyghb0gTH8C606cMxHJ-ICQRxxNmyC4kv8KJpiujfk5rfCFgLBx3_b7yJBq757m3Rt0I8yLTwsma5b36u8m-215PKJa0pKDNqdGpUkMFOyNSSMy0g9swpY9CF9zdbjHHsuZKu6DjlZKdezs"
        />
        <div className="flex flex-col">
          <span className="font-label-md text-label-md text-slate-800">Jane Executive</span>
          <span className="font-label-sm text-label-sm text-slate-500">VP Sales</span>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;

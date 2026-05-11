import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    app_title: "Sales Forecast",
    app_subtitle: "Strategic BI Tool",
    new_forecast: "New Forecast",
    nav_dashboard: "Dashboard",
    nav_projects: "Projects",
    nav_targets: "Targets",
    nav_reports: "Reports",
    export_report: "Export Report",
    set_target: "Set Target",
    dashboard_title: "Sales Pipeline & Project Forecast Dashboard 2026",
    dashboard_desc: "Track pipeline, confidence, monthly forecast, and pre-PO progress across all sales projects.",
    total_pipeline: "Total Pipeline",
    weighted_forecast: "Weighted Forecast",
    actual_po: "Actual PO",
    gap_to_target: "Gap to Target",
    avg_confidence: "Avg Confidence",
    // Add more as needed
  },
  th: {
    app_title: "พยากรณ์ยอดขาย",
    app_subtitle: "เครื่องมือ BI เชิงกลยุทธ์",
    new_forecast: "เพิ่มการพยากรณ์",
    nav_dashboard: "แดชบอร์ด",
    nav_projects: "โครงการ",
    nav_targets: "เป้าหมาย",
    nav_reports: "รายงาน",
    export_report: "ส่งออกรายงาน",
    set_target: "ตั้งเป้าหมาย",
    dashboard_title: "แดชบอร์ดพยากรณ์โครงการและยอดขาย 2026",
    dashboard_desc: "ติดตามไปป์ไลน์, ความเชื่อมั่น, การพยากรณ์รายเดือน และความคืบหน้าก่อนออกใบสั่งซื้อ",
    total_pipeline: "ยอดไปป์ไลน์รวม",
    weighted_forecast: "ยอดพยากรณ์ถ่วงน้ำหนัก",
    actual_po: "ใบสั่งซื้อจริง",
    gap_to_target: "ส่วนต่างเป้าหมาย",
    avg_confidence: "ความเชื่อมั่นเฉลี่ย",
    // Add more as needed
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  const t = (key) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

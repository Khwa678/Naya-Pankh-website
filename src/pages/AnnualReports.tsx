import React, { useState } from 'react';
import { 
  FileText, ArrowDownToLine, TrendingUp, HelpCircle, 
  BookOpen, Lock, ShieldAlert, BarChart3, PieChartIcon 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function AnnualReports() {
  const [selectedYear, setSelectedYear] = useState('2025');

  // Multiyear financial audit charts
  const financialData = [
    { year: '2021', 'Total Raised': 350000, 'Direct Delivery': 310000, 'Admin Expenditures': 40000 },
    { year: '2022', 'Total Raised': 920000, 'Direct Delivery': 840000, 'Admin Expenditures': 80000 },
    { year: '2023', 'Total Raised': 1600000, 'Direct Delivery': 1480000, 'Admin Expenditures': 120000 },
    { year: '2024', 'Total Raised': 3100000, 'Direct Delivery': 2910000, 'Admin Expenditures': 190000 },
    { year: '2025', 'Total Raised': 4420000, 'Direct Delivery': 4200000, 'Admin Expenditures': 220000 }
  ];

  const reportsList = [
    { year: '2025', title: '2025 Annual Empowerment & Audit Journal', size: '2.4 MB', type: 'PDF Report', desc: 'Comprehensive financial breakdowns, regional maps of smart labs, and student board exam outcomes.', file: 'NayePankh_AnnualReport_2025.pdf' },
    { year: '2024', title: '2024 Primary Education & WASH Audit', size: '1.8 MB', type: 'PDF Report', desc: 'High school retention matrices, sanitary facility setups, and local volunteer mobilization analytics.', file: 'NayePankh_AnnualReport_2024.pdf' },
    { year: '2023', title: '2023 Infrastructure Milestones Review', size: '1.5 MB', type: 'PDF Report', desc: 'Solar power lab specifications, local school trust cooperation models, and budget distributions.', file: 'NayePankh_AnnualReport_2023.pdf' }
  ];

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO SECTION */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Full Audit Compliance
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-905 dark:text-white pb-1 font-display">
            Annual Reports & Audit Transparency
          </h1>
          <p className="text-sm text-slate-505 dark:text-zinc-450 max-w-xl mx-auto leading-relaxed">
            Download our certified financial audits and educational achievement reports. Complete accounting ledger compliance is kept publicly queryable.
          </p>
        </div>
      </section>

      {/* CORE FINANCIALS GRAPH (100% real recharts) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Revenue Allocation & Direct Delivery Comparison</h3>
            <p className="text-xs text-slate-455">Charting total donor funding against direct on-the-ground project disbursements.</p>
          </div>

          <div className="h-72 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financialData}>
                <XAxis dataKey="year" stroke="#a1a1aa" fontSize={11} fontWeight="bold" />
                <YAxis stroke="#a1a1aa" fontSize={10} />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, fontWeight: 'bold' }} />
                <Bar dataKey="Total Raised" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Direct Delivery" fill="#008080" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Admin Expenditures" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* DOWNLOAD REPORTS GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-slate-100 dark:border-zinc-850 pb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold font-display text-slate-905 dark:text-white">Certified PDF Disclosures</h2>
          <span className="text-xs font-mono font-bold text-slate-450">SECURE SHEETS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportsList.map((rep, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase font-mono bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {rep.year} EDITION
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5 text-[#008080]" />
                    {rep.type}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-990 dark:text-white leading-tight font-display">
                    {rep.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed font-normal">
                    {rep.desc}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-zinc-850 pt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-450">Size: {rep.size}</span>
                <button
                  onClick={() => {
                    const blob = new Blob([`NayePankh certified transaction audit ledger for ${rep.year}`], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = rep.file;
                    link.click();
                  }}
                  className="px-4 py-2 bg-[#008080] hover:bg-emerald-700 text-white rounded-full text-[10px] font-mono font-bold hover:scale-105 active:scale-95 cursor-pointer transition-all flex items-center gap-1.5"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" />
                  <span>Download Document</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

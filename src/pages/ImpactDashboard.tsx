import React, { useState } from 'react';
import { 
  Heart, Users, BarChart3, TrendingUp, ShieldCheck, MapPin, 
  HelpCircle, Sparkles, Building, Calendar, ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, BarChart, Bar, Legend 
} from 'recharts';

export default function ImpactDashboard() {
  // Live Statistics counters
  const impactMetrics = [
    { label: "Total Lives Engaged", count: "18,250+", desc: "Primary computer literacy & literacy circles", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { label: "Volunteers Mobilized", count: "1,850+", desc: "Active youth coordinators across 12 sectors", color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40" },
    { label: "Nutritious Meals Served", count: "45,000+", desc: "Supplied during study camps", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" },
    { label: "Folk Trees Planted", count: "8,200+", desc: "Environmental greening campuses", color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40" }
  ];

  // Recharts interactive datasets
  const timelineData = [
    { year: '2021', beneficiaries: 1200, meals: 3000, donations: 310000 },
    { year: '2022', beneficiaries: 3500, meals: 9500, donations: 840000 },
    { year: '2023', beneficiaries: 7200, meals: 18000, donations: 1450000 },
    { year: '2024', beneficiaries: 12100, meals: 31000, donations: 2900000 },
    { year: '2025', beneficiaries: 18250, meals: 45000, donations: 4200000 }
  ];

  // Dynamic pie chart funds utilized
  const fundsUtilized = [
    { name: 'Rural Digital Software', value: 45, color: '#008080' },
    { name: 'Syllabus & Library Bundles', value: 25, color: '#2563eb' },
    { name: 'Outreach Camps & Meals', value: 15, color: '#f59e0b' },
    { name: 'Environment Greening', value: 10, color: '#10b981' },
    { name: 'Operation Administration', value: 5, color: '#64748b' }
  ];

  // Active rural milestones progress
  const projectsProgress = [
    { title: "NayePankh Primary Internet Lab", state: "Uttarakhand Hill Sectors", progress: 92, target: "Configuring local routing & software setups" },
    { title: "Syllabus Curriculum Distribution 2026", state: "Delhi NCR State Districts", progress: 78, target: "Dispatching 4,000 verified language bundles" },
    { title: "Computer Lab Setup Phase 4", state: "Kanpur Slum Settlements", progress: 100, target: "25 machine lab completed and operational" },
    { title: "Winter Warmth Blanket Drive", state: "Uttar Pradesh Slum Borders", progress: 100, target: "4,500 premium quilts distributed" }
  ];

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO BAR COVER */}
      <section className="bg-slate-50/50 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Direct Accountability Portal
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">
            Real-Time NGO Impact Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            NayePankh maps out every rupee of donation funding direct to children. High transparency statistics are audit-tracked against real community milestones.
          </p>
        </div>
      </section>

      {/* 2. STATS COUNT TICKERS CARDS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactMetrics.map((card, i) => (
            <div 
              key={i} 
              className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 rounded-3xl shadow-sm flex flex-col justify-between hover:scale-103 transition-transform"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-slate-450 uppercase font-mono tracking-wider">Live Metrics</span>
                <span className={`p-1.5 rounded-lg text-xs font-black ${card.color}`}>
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
              <div className="my-4">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white font-display">
                  {card.count}
                </h3>
                <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 block mt-1">{card.label}</span>
                <p className="text-[10px] text-slate-450 mt-1 leading-snug">{card.desc}</p>
              </div>
              <div className="text-[9px] font-bold text-emerald-600 bg-emerald-500/5 py-1 px-2.5 rounded-full border border-emerald-500/10 flex items-center justify-center gap-1 font-mono uppercase tracking-wide">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Audited Registry</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CHART INTERACTIVES GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Timeline growth chart (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Beneficiary Outreach Over Time</h3>
              <p className="text-xs text-slate-450">Compound expansion indexing total unique students served through state setups.</p>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                    <linearGradient id="colorBeneficiaries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#008080" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#008080" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#a1a1aa" fontSize={11} fontWeight="bold" />
                  <YAxis stroke="#a1a1aa" fontSize={10} />
                  <Tooltip contentStyle={{ fontSize: 11, fontWeight: 'bold' }} />
                  <Area type="monotone" dataKey="beneficiaries" stroke="#008080" strokeWidth={3} fillOpacity={1} fill="url(#colorBeneficiaries)" name="Unique Children" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Allocation Breakdown donut chart (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Allocation & Financial Transparency</h3>
              <p className="text-xs text-slate-450">Precision breakdown showing how every dollar of funding is utilized.</p>
            </div>

            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={fundsUtilized}
                    cx="50%"
                    cy="48%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {fundsUtilized.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* List labels */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-850">
              {fundsUtilized.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full block" style={{ backgroundColor: item.color }}></span>
                    <span className="text-slate-650 dark:text-zinc-300">{item.name}</span>
                  </div>
                  <span className="font-mono text-slate-900 dark:text-white text-xs">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. ACTIVE CAMPAIGNS & MILESTONES FIELD-REPORTS PROGRESS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-black text-slate-905 dark:text-white font-display">Active Educational Infrastructure Projects</h3>
            <p className="text-xs text-slate-450">Verifiable milestone tracker charting construction phases inside assigned states.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectsProgress.map((proj, i) => (
              <div 
                key={i} 
                className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 dark:bg-zinc-950 dark:border-zinc-850 space-y-3"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-display">{proj.title}</h4>
                    <span className="text-[11px] font-medium font-mono text-[#008080] flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {proj.state}
                    </span>
                  </div>
                  <span className="font-mono font-black text-sm text-[#008080]">{proj.progress}%</span>
                </div>

                <div className="h-1.5 w-full bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#008080] to-emerald-500 rounded-full"
                    style={{ width: `${proj.progress}%` }}
                  ></div>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-500 font-normal">
                  <span className="font-bold uppercase text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 block mr-1.5 shrink-0">Current phase</span>
                  <p className="line-clamp-1">{proj.target}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

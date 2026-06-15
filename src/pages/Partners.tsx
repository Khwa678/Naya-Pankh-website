import React from 'react';
import { 
  Building, ShieldCheck, Award, Handshake, Users, 
  MapPin, CheckCircle, ExternalLink, Globe, Landmark 
} from 'lucide-react';

export default function Partners() {
  const corporatePartners = [
    { name: "Tata Steel Foundation", scope: "Primary Lab Grants", location: "Mumbai HQ", desc: " टाटा Steel supplies direct tooling hardware and solar backup assemblies for hill station schools.", logo: "TATA" },
    { name: "HDFC Charity Foundation", scope: "Hygiene Sanitry Setup", location: "New Delhi", desc: "Matching 1:1 up to $15,000 for female WASH sanitation facilities inside sub-district high schools.", logo: "HDFC" },
    { name: "Reliance Green Grants", scope: "Primary Afforestation", location: "Ahmedabad", desc: "Funding direct saplings supply of 5,000 indigenous trees across 12 dry rural school clusters.", logo: "RGG" },
    { name: "Delhi Technological University", scope: "University Volunteering Pipeline", location: "Delhi", desc: "Academic partnership routing technology students to lead basic software training bootcamps.", logo: "DTU" }
  ];

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO HERO COVER */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Collective Global Alliances
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-905 dark:text-white pb-1 font-display">
            Partner Organizations & Sponsors
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Cooperating with corporate matching grants, state school trusts, and tech foundations to create lasting educational infrastructure.
          </p>
        </div>
      </section>

      {/* PARTNER LIST SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-slate-100 dark:border-zinc-850 pb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold font-display text-slate-905 dark:text-white">Corporate & Academic Alliances Portfolio</h2>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-[10px] font-extrabold font-mono rounded-full border border-emerald-500/10">MATCHING AVAILABLE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {corporatePartners.map((part, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between hover:scale-101 transition-transform"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-[#008080]/10 text-[#008080] dark:text-teal-400 font-black flex items-center justify-center text-lg font-display shrink-0 border border-[#008080]/10 shadow-sm">
                    {part.logo}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-905 dark:text-white font-display">
                      {part.name}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap text-[10px] font-mono text-slate-450 uppercase mt-0.5">
                      <span>{part.scope}</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5">
                        <MapPin className="h-3 w-3" />
                        {part.location}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-zinc-450 leading-relaxed">
                  {part.desc}
                </p>
              </div>

              <div className="border-t border-slate-100 dark:border-zinc-850 pt-4 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold font-mono uppercase tracking-wide bg-emerald-50 dark:bg-emerald-950/20 py-0.5 px-2 rounded-full border border-emerald-500/10">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Vetted Grant Partner</span>
                </span>
                <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="text-[#008080] dark:text-teal-400 font-bold hover:underline flex items-center gap-1 font-mono">
                  <span>Audit Logs</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVOLVING COLLABORATION GRANTS METRIC LISTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 p-6 sm:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center items-center">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold font-mono text-slate-450 uppercase">TOTAL GRANT COLLABORATION</span>
            <strong className="text-3xl font-black text-slate-905 dark:text-white font-display block">$215,000+</strong>
            <p className="text-[10px] text-slate-505">Since 2021 financial inception audits</p>
          </div>
          <div className="space-y-1 border-y md:border-y-0 md:border-x border-slate-205 dark:border-zinc-800 py-6 md:py-0">
            <span className="text-[10px] font-extrabold font-mono text-slate-450 uppercase">Active School Clusters</span>
            <strong className="text-3xl font-black text-[#008080] dark:text-teal-400 font-display block">28 Sites</strong>
            <p className="text-[10px] text-slate-505">Fully funded with matching solar grids</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold font-mono text-slate-450 uppercase">Corporate Match Ratio</span>
            <strong className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-display block">1:1 matching</strong>
            <p className="text-[10px] text-slate-505">On single individual pledges up to $500</p>
          </div>
        </div>
      </section>

    </div>
  );
}

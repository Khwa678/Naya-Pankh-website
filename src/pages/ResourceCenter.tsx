import React, { useState } from 'react';
import { 
  FileText, Search, ArrowDownToLine, BookOpen, 
  Sparkles, Compass, CheckCircle, Info 
} from 'lucide-react';

interface Resource {
  title: string;
  category: 'Curriculum' | 'Hygiene Guide' | 'Operations' | 'Teaching Materials';
  format: string;
  size: string;
  desc: string;
  file: string;
}

export default function ResourceCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const resources: Resource[] = [
    { title: "NayePankh Primary Alphabet & Math Syllabus", category: "Curriculum", format: "PDF", size: "1.2 MB", desc: "A progressive 60-day visual guide designed for volunteers teaching first-generation learners basic English orthography and arithmetic.", file: "NayePankh_Primary_Syllabus.pdf" },
    { title: "Menstrual Hygiene & Health Circles Manual", category: "Hygiene Guide", format: "PDF", size: "850 KB", desc: "Interactive physical training curriculum for high school teachers conducting female sanitization assemblies.", file: "Menstrual_Hygiene_Assembly_Guide.pdf" },
    { title: "Volunteer Onboarding & Field Ethics Charter", category: "Operations", format: "PDF", size: "540 KB", desc: "Behavioral code of conduct, safe photography guidelines, and student tutoring logs compliance charts.", file: "NayePankh_Volunteer_Onboarding.pdf" },
    { title: "Interactive Hindi-English Vocabulary Flashcards", category: "Teaching Materials", format: "ZIP Files", size: "4.5 MB", desc: "Downloadable cards containing high-contrast vectors paired with literal translations to make classroom spelling games engaging.", file: "Hindi_English_Flashcards.zip" }
  ];

  // Filtering
  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    res.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO SECTION */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Educational Materials Store
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-905 dark:text-white pb-1 font-display">
            Volunteer & Intern Resource Center
          </h1>
          <p className="text-sm text-slate-505 dark:text-zinc-455 max-w-xl mx-auto leading-relaxed">
            Free open-source training curricula, child safety handbooks, classroom flashcards, and hygiene manuals curated for field coordinators.
          </p>
        </div>
      </section>

      {/* SEARCH AND RESOURCES GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Search bar */}
        <div className="relative max-w-lg mx-auto">
          <span className="absolute left-4 top-3.5 text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search curricula, handbook guides, or files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/40 py-3.5 pl-11 pr-5 outline-none font-medium focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((res, i) => (
            <div 
              key={i}
              className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[8.5px] font-extrabold uppercase font-mono bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-500/10">
                    {res.category}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">
                    Format: {res.format}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight font-display">
                    {res.title}
                  </h3>
                  <p className="text-[11px] text-slate-505 dark:text-zinc-400 font-normal leading-relaxed">
                    {res.desc}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-zinc-850 pt-4 flex items-center justify-between text-[11px] font-mono text-zinc-450">
                <span>File size: {res.size}</span>
                <button
                  onClick={() => {
                    const blob = new Blob([`NayePankh Resource: ${res.title}`], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = res.file;
                    link.click();
                  }}
                  className="px-4 py-2 bg-[#008080] hover:bg-emerald-700 text-white rounded-full text-[10px] font-bold hover:scale-105 active:scale-95 cursor-pointer transition-all flex items-center gap-1.5 font-sans"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" />
                  <span>Download File</span>
                </button>
              </div>
            </div>
          ))}

          {filteredResources.length === 0 && (
            <div className="col-span-2 text-center p-12 bg-slate-50 dark:bg-zinc-900 rounded-3xl border border-dashed text-slate-450 text-xs">
              No matching files or guides found in library indexes.
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

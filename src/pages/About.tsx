import React from 'react';
import { Target, Heart, Eye, ShieldCheck, Users, Milestone } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Radical Transparency',
      desc: 'All financial balances, ledgers, and field progress journals are directly available to direct sponsors on demand.',
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500 dark:text-emerald-400" />
    },
    {
      title: 'Grassroots First',
      desc: 'We operate inside communities directly, using local volunteers and leaders rather than expensive nested administrations.',
      icon: <Users className="h-6 w-6 text-emerald-500 dark:text-emerald-400" />
    },
    {
      title: 'Durable Dignity',
      desc: 'We construct capability models (like sewing machines and computational drills) rather than transient superficial aids.',
      icon: <Heart className="h-6 w-6 text-emerald-500 dark:text-emerald-400" />
    }
  ];

  const team = [
    {
      name: 'Prashant Shukla',
      role: 'President & Creative Founder',
      bio: 'Prashant founded NayePankh with the core objective of streamlining section-8 micro-charities, ensuring direct delivery of corporate and individual funds to ground deployments.',
      pic: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Dr. Savita Rawat',
      role: 'Head of Child Development',
      bio: 'Savita directs curriculum design for our Bridge-IT classes. She leverages twenty years of experience in state-school curriculum boards to maximize child focus retention.',
      pic: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Rohan Deshmukh',
      role: 'Director of Operations',
      bio: 'Rohan oversees volunteer grids, coordinate logistics for the GreenDrive tree plant, and ensure desktops are transferred from tech donors securely to classroom centers.',
      pic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div className="space-y-20 pb-20 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO CHARTER */}
      <section className="relative overflow-hidden bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            NayePankh Mission
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white font-display">
            Giving Flights of Hope and Independence
          </h1>
          <p className="text-lg text-slate-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed font-normal">
            We are a registered Section 8 NGO that constructs educational libraries, installs functional recycling desks, and offers vocational independence workshops directly inside suburban clusters.
          </p>
        </div>
      </section>

      {/* 2. MISSION & VISION BLOCK */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          <div className="p-8 rounded-3xl bg-slate-50/50 border border-slate-200/60 dark:bg-zinc-900/10 dark:border-zinc-800 space-y-4 shadow-sm">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">Our Mission</h2>
            <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed font-normal">
              To systematically dismantle resource inequality inside suburban low-income states by installing robust learning centers, tech computers, and tailoring skill sets. We aim to equip 100K children with practical computer literacy by 2030.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-teal-500/5 border border-teal-500/10 dark:bg-zinc-900/10 dark:border-zinc-800 space-y-4 shadow-sm">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-teal-500 text-white shadow-sm">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">Our Vision</h2>
            <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed font-normal">
              A country where a child&apos;s educational outcomes and dreams are not pre-determined by their parent&apos;s daily wage status. We envision a sustainable circle of education, eco-preservation, and family-unit micro sufficiency.
            </p>
          </div>

        </div>
      </section>

      {/* 3. OUR STORY ORIGIN */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="border border-slate-200/50 dark:border-zinc-900 shadow-2xl rounded-[40px] overflow-hidden aspect-video relative">
          <img
            src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800"
            alt="Empowerment workshop ground photo"
            className="h-full w-full object-cover"
          />
        </div>
        
        <div className="space-y-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450">Origin Story</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">How Three Volunteers Sparked a Winged Movement</h2>
          <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed">
            In January 2024, our founders visited high-density municipal camps in outer Delhi for a cleanliness audit. What they discovered was shocking: bright children in secondary grades who could explain complex science principles but could not type a sentence on a terminal because their schools had zero hardware.
          </p>
          <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed">
            Determined to act, they gathered 4 scrap laptops from engineering colleagues, cleaned them, set up folding chairs under a canvas tent, and started offering weekend courses. Within weeks, over sixty children were piling around the tent, demanding custom lessons in spreadsheets, typing, and basics of code.
          </p>
          <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed">
            That humble tent drive gave birth to NayePankh (&ldquo;New Wings&rdquo;). Registered as a Sections-8 non-profit with full 80G tax benefits, the foundation has expanded into sewing empowerment loops and environmental upcycling benches across New Delhi.
          </p>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="max-w-xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450">Values First</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">Our Core Operational Principles</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.title} className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-805 text-center space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="h-12 w-12 mx-auto flex items-center justify-center rounded-xl bg-emerald-500/10">
                {v.icon}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base font-display">{v.title}</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TEAM MEMBERS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450">Dedicated Minds</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1 font-display">Our Board of Trustees</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((t) => (
            <div key={t.name} className="bg-white dark:bg-zinc-900 rounded-[32px] border border-slate-200/50 dark:border-zinc-805 overflow-hidden shadow-sm hover:shadow-md transition-all">
              <img
                src={t.pic}
                alt={t.name}
                className="h-64 w-full object-cover"
              />
              <div className="p-6 space-y-2 text-center">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">{t.name}</h3>
                <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">{t.role}</span>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-2">{t.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

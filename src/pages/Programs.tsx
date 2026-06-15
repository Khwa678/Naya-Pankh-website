import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Scissors, Sprout, ShieldAlert, Sparkles, Heart, CheckCircle } from 'lucide-react';

export default function Programs() {
  const [activeTab, setActiveTab] = useState<'all' | 'edu' | 'women' | 'env' | 'welfare'>('all');

  const programs = [
    {
      id: 'edu',
      title: 'Digital Bridge Literacy Classroom',
      category: 'Education',
      desc: 'Our flagship classroom setup program. We collect recycled business laptops, engineer robust offline computer laboratories, and run standard computational classes inside public municipality schools.',
      stats: { lives: '4,500+ Children Daily', metric: '25 Active Schools', target: '100% Computer Literacy' },
      syllabus: [
        'Hands-on typing, keyboard ergonomics & shortcuts',
        'Word formatting, document layouts & structural resumes design',
        'Computational thinking, block-based coding, and web navigation guides',
        'Email communications & safety basics'
      ],
      icon: <BookOpen className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      colorClass: 'border-slate-100 bg-white dark:border-zinc-900 dark:bg-zinc-900/40',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'women',
      title: 'Dwarka Mothers Skill Sewing Cohorts',
      category: 'Women Empowerment',
      desc: 'An intensive six-month master vocational workshop. Women are provided with personal heavy embroidery stitchers, patterns for school and industry clothes, and complete accounting blueprints.',
      stats: { lives: '180+ Self-directed Women', metric: '4 Mini-collectives', target: '₹15K+ Monthly Family Income' },
      syllabus: [
        'Advanced apparel cut blueprints & styling metrics',
        'Bulk sourcing mechanics from local Delhi bazaars',
        'Registering on e-commerce, creating catalogues & managing WhatsApp sales circles',
        'Basic accounting entries and billing standards'
      ],
      icon: <Scissors className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      colorClass: 'border-slate-100 bg-white dark:border-zinc-900 dark:bg-zinc-900/40',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'env',
      title: 'Desks-from-Debris Upcycling Drive',
      category: 'Environment',
      desc: 'We clean high-density community lanes of PET plastics and recycle them under heavy thermal compressors into strong, fireproof compound blocks. The panels are then assembled into post-safe double classroom benches.',
      stats: { lives: '24kg Plastics Upcycled Per Desk', metric: '1,200+ Desks Deployed', target: '40 Tons Cleaned' },
      syllabus: [
        'Coordinating urban dry waste extraction campaigns',
        'Liaising with thermal melting contractors',
        'Constructing ergonomic double desks with secure steel support',
        'Distributing sturdy desks to Government entities lacking benches'
      ],
      icon: <Sprout className="h-6 w-6 text-emerald-600 dark:text-emerald-450" />,
      colorClass: 'border-slate-100 bg-white dark:border-zinc-900 dark:bg-zinc-900/40',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'welfare',
      title: 'Child NutriWings Feeding Camp',
      category: 'Child Welfare',
      desc: 'Dismantling malnutrition-led dropout levels in high-density resettlement colonies by funding daily hot breakfasts, customized multivitamin packets, and milk-protein shakes.',
      stats: { lives: '45,050+ Hot Meals Served', metric: '6 Hub centers', target: 'Zero nutritional dropout' },
      syllabus: [
        'Providing verified daily safe food cycles (Dalia, porridge, eggs and milk)',
        'Quarterly growth charts auditing (Stature, Weight, blood iron quotients)',
        'Hygiene seminars on handwashing & safe water storage indicators'
      ],
      icon: <Sparkles className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      colorClass: 'border-slate-100 bg-white dark:border-zinc-900 dark:bg-zinc-900/40',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const filtered = activeTab === 'all' ? programs : programs.filter(p => p.id === activeTab);

  return (
    <div className="space-y-20 pb-20 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HEADER */}
      <section className="bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">Curriculum Portfolios</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white font-display">What we execute on the ground</h1>
          <p className="text-sm sm:text-base text-slate-550 text-slate-650 max-w-xl mx-auto font-normal dark:text-zinc-350">
            Take a deep look at the specialized curriculums, active metrics, and physical progress parameters we manage across Delhi suburbs.
          </p>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${activeTab === 'all' ? 'bg-emerald-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-805'}`}
              id="filter-all-programs"
            >
              All Direct Initiatives
            </button>
            <button
              onClick={() => setActiveTab('edu')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${activeTab === 'edu' ? 'bg-emerald-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-805'}`}
              id="filter-edu-program"
            >
              Primary Education
            </button>
            <button
              onClick={() => setActiveTab('women')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${activeTab === 'women' ? 'bg-emerald-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-805'}`}
              id="filter-women-program"
            >
              Women Empowerment
            </button>
            <button
              onClick={() => setActiveTab('env')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${activeTab === 'env' ? 'bg-emerald-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-805'}`}
              id="filter-env-program"
            >
              Environment Preserve
            </button>
            <button
              onClick={() => setActiveTab('welfare')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${activeTab === 'welfare' ? 'bg-emerald-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-805'}`}
              id="filter-welfare-program"
            >
              Child Welfare
            </button>
          </div>
        </div>
      </section>

      {/* 2. DETAILED LISTING */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {filtered.map((prog) => (
          <div
            key={prog.id}
            className={`border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-350 p-6 sm:p-8 flex flex-col lg:flex-row gap-10 items-stretch ${prog.colorClass} border-slate-250 dark:border-zinc-900`}
          >
            {/* Visual Header */}
            <div className="lg:w-2/5 rounded-2xl overflow-hidden aspect-video lg:aspect-auto min-h-[250px] relative shrink-0">
              <img
                src={prog.image}
                alt={prog.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white/95 text-slate-900 dark:bg-zinc-900 dark:text-white px-3 py-1 text-xs font-extrabold rounded-lg border shadow-sm">
                {prog.category}
              </div>
            </div>

            {/* Core Info */}
            <div className="flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
                  {prog.icon}
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight font-display">{prog.title}</h2>
                </div>
                <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed font-normal">
                  {prog.desc}
                </p>
              </div>

              {/* Syllabus points */}
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-teal-600 dark:text-emerald-400 uppercase tracking-widest block">Operational Syllabus Modules</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {prog.syllabus.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats Block */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-200/50 dark:border-zinc-850 pt-4 text-center sm:text-left">
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lives Enrolled</span>
                  <span className="block sm:text-sm text-xs font-bold text-slate-900 dark:text-white font-mono">{prog.stats.lives}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Deployments</span>
                  <span className="block sm:text-sm text-xs font-bold text-slate-900 dark:text-white font-mono">{prog.stats.metric}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">2030 Portfolio Target</span>
                  <span className="block sm:text-sm text-xs font-bold text-slate-900 dark:text-white font-mono">{prog.stats.target}</span>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/donate"
                  className="px-6 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 shadow-md hover:from-emerald-700 hover:to-teal-700 active:scale-95 transition-all"
                >
                  Sponsor this Program
                </Link>
                <Link
                  to="/volunteer"
                  className="px-6 py-3 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 text-slate-700 active:scale-95 transition-all border border-slate-200/40 dark:border-zinc-800"
                >
                  Join as Instructor
                </Link>
              </div>

            </div>
          </div>
        ))}
      </section>

    </div>
  );
}

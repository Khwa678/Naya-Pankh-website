import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Award, Sprout, Milestone, ArrowRight, Quote, BookOpen, Star } from 'lucide-react';

interface HomeProps {
  onAddToast: (msg: string, type: 'success' | 'error') => void;
}

export default function Home({ onAddToast }: HomeProps) {
  const [stats, setStats] = useState({
    livesImpacted: 15420,
    volunteersMobilized: 1850,
    mealsServed: 45000,
    treesPlanted: 8200
  });

  const [tickStats, setTickStats] = useState({
    lives: 0,
    vols: 0,
    meals: 0,
    trees: 0
  });

  useEffect(() => {
    // Fetch real-time live server metrics!
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        if (data && data.livesImpacted) {
          setStats({
            livesImpacted: data.livesImpacted,
            volunteersMobilized: data.volunteersMobilized,
            mealsServed: data.mealsServed,
            treesPlanted: data.treesPlanted
          });
        }
      })
      .catch(() => {
        // Fallback to static props
      });
  }, []);

  // Animating the counters smoothly
  useEffect(() => {
    let startTime: number | null = null;
    const duration = 1500; // ms

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setTickStats({
        lives: Math.floor(progress * stats.livesImpacted),
        vols: Math.floor(progress * stats.volunteersMobilized),
        meals: Math.floor(progress * stats.mealsServed),
        trees: Math.floor(progress * stats.treesPlanted)
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [stats]);

  const successStories = [
    {
      name: "Chhoti Kumar",
      achievement: "Awarded Secondary Scholarship",
      story: "Daughter of an auto-rickshaw driver, Chhoti joined NayePankh education centers in 2024. Today, she scores 94% in board sciences and dreams of becoming an aeronautics scholar.",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
      location: "Dwarka Basti, Delhi"
    },
    {
      name: "Pooja Yadav",
      achievement: "Now independent Entrepreneur",
      story: "Pooja joined our tailoring program after losing support channels during lockdowns. She now owns an independent alterations boutique, mentoring three of her neighbors in Dwarka.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      location: "Noida Resettlement Area"
    }
  ];

  return (
    <div className="space-y-20 pb-20 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-50/30 dark:bg-zinc-950/20 py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/30 via-transparent to-transparent dark:from-emerald-950/10 -z-10"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/60 dark:bg-emerald-950/40 border border-emerald-500/10 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-450">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-505 bg-emerald-500"></span>
              </span>
              Campaign Live: Direct Winter Support
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1] font-display">
              Giving Wings to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Infinite Dreams.</span>
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Empowering marginalized communities through sustainable education, healthcare support, and certified vocational training hubs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link
                to="/donate"
                className="flex items-center justify-center gap-1.5 px-8 py-4 bg-slate-900 text-white dark:bg-emerald-600 dark:hover:bg-emerald-700 hover:bg-slate-800 rounded-xl font-bold shadow-xl transition-all text-base"
                id="hero-donate-button"
              >
                <Heart className="h-5 w-5 fill-white" />
                Sponsor a Student
              </Link>
              <Link
                to="/volunteer"
                className="flex items-center justify-center gap-1 px-8 py-4 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 text-slate-700 dark:text-gray-200 hover:border-emerald-200 hover:bg-emerald-50/50 dark:hover:bg-zinc-800/40 rounded-xl font-bold shadow-sm transition-all text-base"
                id="hero-volunteer-button"
              >
                Become a Volunteer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Hero Illustrative Block */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-[40px] rotate-3 scale-102 opacity-10 blur-xl"></div>
            <div className="relative border-8 border-white dark:border-zinc-900 shadow-2xl rounded-[40px] overflow-hidden aspect-video lg:aspect-[4/5] bg-emerald-800">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=850"
                alt="Children holding notebooks and smiling"
                className="h-full w-full object-cover mix-blend-overlay transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-8 left-8 right-8 text-white z-20">
                <p className="text-emerald-300 font-bold uppercase tracking-widest text-xs mb-2">Featured Story</p>
                <h3 className="text-xl font-bold leading-snug mb-4">How community mentoring bridges digital limits for children.</h3>
                <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold border-b border-white/40 pb-1 hover:border-white transition-all">
                  Read Impact Stories →
                </Link>
              </div>
            </div>

            {/* Glassmorphism Floating Badge style */}
            <div className="absolute top-12 -left-6 bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 dark:border-zinc-800/50 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Star className="w-5 h-5 fill-emerald-600 dark:fill-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest leading-none">Top Rated NGO</p>
                <p className="text-sm font-black text-slate-800 dark:text-white mt-1">Platinum 2026</p>
              </div>
            </div>
          </div>

        </div>

        {/* Partner Trust Bar & Monthly Funding Progress */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
          <div className="bg-white/65 dark:bg-zinc-900/40 backdrop-blur-md border border-slate-200/60 dark:border-zinc-800/60 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Partner Organizations</span>
              <div className="flex flex-wrap items-center gap-6 justify-center opacity-40 grayscale dark:invert dark:opacity-60">
                <span className="text-lg font-black tracking-tighter text-slate-800">UNICEF</span>
                <span className="text-lg font-black tracking-tighter text-slate-800">CRY</span>
                <span className="text-lg font-black tracking-tighter text-slate-800">GiveIndia</span>
                <span className="text-lg font-black tracking-tighter text-slate-800">SaveTheChildren</span>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Monthly Core Goal</p>
                <div className="w-36 sm:w-44 h-2 bg-slate-100 dark:bg-zinc-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="w-[72%] h-full bg-emerald-500"></div>
                </div>
              </div>
              <p className="text-lg font-black text-slate-800 dark:text-zinc-200">72% Funded</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
              Giving Flights of Wings (Pankh) to Secondary Opportunities
            </h2>
            <p className="text-slate-600 dark:text-zinc-300 leading-relaxed font-normal">
              NayePankh Foundation is one of the fastest growing grassroot Section 8 non-profits in Northern India. Operating in New Delhi, Noida, and adjoining village clusters, we build hyper-local empowerment nodes directly inside communities in need.
            </p>
            <p className="text-slate-600 dark:text-zinc-300 leading-relaxed font-normal">
              By working collaboratively with local municipal boards, corporate CSR donors, and over 1,800 active youth volunteers, we construct self-sustaining programs that offer education, upcycling resources, and micro-employment channels.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-350 transition-colors"
              >
                Learn our complete origin story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          
          {/* Graphical Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-100 bg-emerald-500/5 dark:border-zinc-900 dark:bg-zinc-900/20 space-y-3 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">Grassroots Mobilization</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                We hire locally, empower community leads, and maintain zero external administrative middlemen in high-priority zones.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 bg-teal-500/5 dark:border-zinc-900 dark:bg-zinc-900/20 space-y-3 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-450">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">Active Audit Transparencies</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Full ledger balances, field photo journals, and school progress files are distributed to our direct donors quarterly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC METRICS COUNTER SECTION */}
      <section className="bg-slate-900 text-white py-16 dark:bg-zinc-950 dark:border-y dark:border-zinc-900 text-center transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">Global Verified Impact Indicators</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">Our Numbers Stand on True Ground Stories</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 font-display">
                {tickStats.lives.toLocaleString()}+
              </span>
              <span className="block text-xs sm:text-sm text-slate-400 uppercase tracking-wider font-bold">Lives Impacted</span>
            </div>
            
            <div className="space-y-1">
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 font-display">
                {tickStats.vols.toLocaleString()}+
              </span>
              <span className="block text-xs sm:text-sm text-slate-400 uppercase tracking-wider font-bold">Active Volunteers</span>
            </div>

            <div className="space-y-1">
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 font-display">
                {tickStats.meals.toLocaleString()}+
              </span>
              <span className="block text-xs sm:text-sm text-slate-400 uppercase tracking-wider font-bold">Hot Meals Served</span>
            </div>

            <div className="space-y-1">
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 font-display">
                {tickStats.trees.toLocaleString()}+
              </span>
              <span className="block text-xs sm:text-sm text-slate-400 uppercase tracking-wider font-bold">Trees Planted</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROGRAMS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Core Portfolios</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">Actionable Initiatives We Manage Daily</h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">Empowerment isn&apos;t a hollow concept—it requires physical equipment and structured local mentoring.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="group border border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-900/40 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-6 font-bold text-xl font-display">
              01
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Bridge-IT Primary Literacy</h3>
            <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed mb-4">
              Procuring refurbished computers and running daily secondary functional classes inside schools lacking basic computer syllabus.
            </p>
            <Link to="/programs" className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-350">
              Read Curriculum
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="group border border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-900/40 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 mb-6 font-bold text-xl font-display">
              02
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Dwarka Seamstress Labs</h3>
            <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed mb-4">
              6-month tailored modules for local mothers, equipping them with heavy professional sewing machines, uniforms design blueprints, and sales guides.
            </p>
            <Link to="/programs" className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-350">
              Read Curriculum
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="group border border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-900/40 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 mb-6 font-bold text-xl font-display">
              03
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Desks-from-Debris (Recycling)</h3>
            <p className="text-sm text-slate-600 dark:text-zinc-350 leading-relaxed mb-4">
              Collecting neighborhood consumer plastics, processing them into strong rigid compound boards, and crafting double-seater benches for low-income government classes.
            </p>
            <Link to="/programs" className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-350">
              Read Curriculum
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. SUCCESS STORIES */}
      <section className="bg-slate-50/50 dark:bg-zinc-900/20 py-16 rounded-3xl mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border border-slate-200/60 dark:border-zinc-800">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Stories of Wings</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1 font-display">Real Lives Transformed</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {successStories.map((story) => (
            <div
              key={story.name}
              className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/50 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 items-center sm:items-start"
            >
              <img
                src={story.img}
                alt={story.name}
                className="h-24 w-24 rounded-2xl object-cover shrink-0 border border-slate-100 dark:border-zinc-800"
              />
              <div className="space-y-3 text-center sm:text-left">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">{story.name}</h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-750 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-md">
                    {story.achievement}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-zinc-400 italic">
                  &ldquo;{story.story}&rdquo;
                </p>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {story.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Kind Words</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1 font-display">What Partners & Board Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-3xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 relative space-y-4 shadow-sm">
            <Quote className="h-10 w-10 text-emerald-500/15 absolute right-6 top-6" />
            <p className="text-sm text-slate-600 dark:text-zinc-300 italic leading-relaxed">
              &ldquo;NayePankh has completely redefined grassroots transparency. When our corporate group funded the desktop recycling unit, we received active construction spreadsheets containing GPS coordinates and pictures of the benches delivered. Truly outstanding design.&rdquo;
            </p>
            <div>
              <span className="block font-bold text-sm text-slate-900 dark:text-white font-display">Rajeev Shrivastava</span>
              <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold mt-1">CSR lead, TechWorks India</span>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 relative space-y-4 shadow-sm">
            <Quote className="h-10 w-10 text-emerald-500/15 absolute right-6 top-6" />
            <p className="text-sm text-slate-600 dark:text-zinc-300 italic leading-relaxed">
              &ldquo;Volunteering at their weekend literacy camp was a transforming event for myself too. Seeing the sheer joy on a child&apos;s face when they trigger their first console loop on a browser is worth every hour of commute. Highly support this NGO.&rdquo;
            </p>
            <div>
              <span className="block font-bold text-sm text-slate-900 dark:text-white font-display">Kriti Deshmukh</span>
              <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold mt-1">Senior Frontend Dev & Volunteer</span>
            </div>
          </div>

        </div>
      </section>

      {/* 7. COMBINED CTAS CALLS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-8 sm:p-10 rounded-3xl text-white space-y-4 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-40 w-40 bg-white/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-500"></div>
            <h3 className="text-2xl font-black font-display text-white">Ready to support with resources?</h3>
            <p className="text-sm text-white/90 leading-relaxed font-normal">
              Our impact is restricted purely by the resources we deploy. Sponsor textbook bags, hot nutritious lunches, or sewing machine toolkits to directly fuel micro entrepreneurship.
            </p>
            <div className="pt-2">
              <Link
                to="/donate"
                className="inline-flex items-center gap-1 bg-white hover:bg-slate-50 text-emerald-700 font-bold px-6 py-2.5 rounded-full text-sm shadow-sm transition-all"
                id="cta-donate-redirect"
              >
                Launch Impact Calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl space-y-4 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group border border-slate-800 dark:bg-zinc-900 dark:border-zinc-800">
            <div className="absolute top-0 right-0 h-40 w-40 bg-emerald-500/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-500"></div>
            <h3 className="text-2xl font-black font-display text-emerald-400">Give your time and skills</h3>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Whether you are an engineer, mass media content writer, English teacher, or graphic designer, your contribution can create immense value in our weekend literacy drives.
            </p>
            <div className="pt-2">
              <Link
                to="/volunteer"
                className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-full text-sm shadow-sm transition-all"
                id="cta-volunteer-redirect"
              >
                Join Volunteering Class
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

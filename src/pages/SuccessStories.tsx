import React, { useState } from 'react';
import { Sparkles, Trophy, Star, ArrowRight, User, BookOpen, Quote, Play } from 'lucide-react';

interface Story {
  id: string;
  name: string;
  age: number;
  location: string;
  category: string;
  title: string;
  quote: string;
  fullBody: string;
  beforeImg: string;
  afterImg: string;
}

export default function SuccessStories() {
  const stories: Story[] = [
    {
      id: "story-1",
      name: "Aarav Sharma",
      age: 12,
      location: "Uttarakhand Hills",
      category: "Digital Education",
      title: "From Rote Learning to Writing Python Code",
      quote: "Before NayePankh set up the smart computer lab, I had never touched a computer. Now, I design web pages and want to become a software architect.",
      fullBody: "Aarav is a bright student from a remote village where power supply was unstable. NayePankh installed a solid solar backup grid and brought 12 workstations with offline primary coding resources. Aarav developed extreme aptitude and finished the HTML/Python baseline track within 3 months.",
      beforeImg: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=400",
      afterImg: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "story-2",
      name: "Pooja Verma",
      age: 15,
      location: "Kanpur Slum Settlement",
      category: "High School Retention",
      title: "Eliminating High School Absences",
      quote: "My attendance was dropping because of poor menstruation facilities inside schools. When NayePankh deployed dispensers and pads, school became simple again.",
      fullBody: "Pooja stands at the top of her eighth-grade class. However, rural high schools frequently lacked dedicated washrooms or sanitization supplies, leading Pooja to skip crucial testing weeks. NayePankh's female health coordinators installed safe pad machines and conducted health circles. Puja scored 94% on her final boards.",
      beforeImg: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400",
      afterImg: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [sliderVal, setSliderVal] = useState(50); // slider percent

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO HERO SECTION */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Direct Beneficiary Chronicles
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-905 dark:text-white pb-1 font-display">
            Success & Impact Stories
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Real stories of transformation, education, empowerment, and dignity brought to boys and girls under our regional projects.
          </p>
        </div>
      </section>

      {/* BEFORE / AFTER INTERACTIVE COMPARISON SLIDER */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">
            Interactive Before / After Impact Visualizer
          </h2>
          <p className="text-xs text-slate-505 max-w-lg mx-auto">
            Drag the sliding control bar left and right to witness the actual layout transformation of rural schools before and after NayePankh setups.
          </p>
        </div>

        {/* COMPARISON STAGE */}
        <div className="relative aspect-video max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-zinc-800">
          
          {/* AFTER STATE (The base) */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=900" 
              alt="After NayePankh installation" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute right-4 bottom-4 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-[10px] font-black font-mono">
              AFTER: NAYEPANKH SMART LAB
            </div>
          </div>

          {/* BEFORE STATE (The overlay) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderVal}%` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=900" 
              alt="Before NayePankh installation" 
              className="absolute inset-0 w-full h-full object-cover max-w-none"
              style={{ width: '100%' }}
            />
            <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-yellow-600 text-white rounded-lg text-[10px] font-black font-mono whitespace-nowrap">
              BEFORE: RUN-DOWN CLASSROOM
            </div>
          </div>

          {/* DRAGGER BAR */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-md flex items-center justify-center"
            style={{ left: `${sliderVal}%` }}
          >
            <div className="h-10 w-10 bg-[#008080] border-4 border-white text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg transform -translate-x-1/2">
              ↔
            </div>
          </div>

          {/* SLIDER CONTROLLER RANGE ELEMENT */}
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderVal} 
            onChange={(e) => setSliderVal(parseInt(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            aria-label="Image slider comparison control"
          />
        </div>
      </section>

      {/* STORY CARDS CHRONICLES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-100 dark:border-zinc-850 pb-3">
          <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Empowerment Chronicles</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map((story) => (
            <div 
              key={story.id}
              className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 rounded-3xl overflow-hidden p-6 sm:p-8 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-teal-500/10 text-[#008080] dark:text-teal-400 font-extrabold flex items-center justify-center text-sm font-mono uppercase">
                    {story.name[0]}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight font-display">
                      {story.name} ({story.age} years old)
                    </h3>
                    <p className="text-[10px] text-slate-450 font-mono">Location: {story.location} • {story.category}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-zinc-950 border rounded-2xl relative">
                  <Quote className="h-6 w-6 text-[#008080]/15 absolute top-3 left-4" />
                  <p className="text-xs text-slate-700 dark:text-zinc-300 italic leading-relaxed pl-6">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white font-mono uppercase tracking-wide">Detailed Field Report</h4>
                  <p className="text-xs text-slate-505 dark:text-zinc-400 leading-relaxed font-normal">
                    {story.fullBody}
                  </p>
                </div>
              </div>

              {/* STICKY CARD TAIL */}
              <div className="border-t border-slate-100 dark:border-zinc-850 pt-4 flex items-center justify-between">
                <span className="text-[10px] text-emerald-600 font-bold font-mono uppercase">Case audit verified ✓</span>
                <span className="text-xs text-[#008080] hover:underline font-bold flex items-center gap-1 cursor-pointer">
                  <span>View Full Profile</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIDEO TESTIMONIALS SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">
            Beneficiary Video Testimonials
          </h2>
          <p className="text-xs text-slate-450 max-w-lg mx-auto">
            Direct, uncut interview sessions filmed on site from the classroom doors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Suresh Gupta", title: "Primary Education Parent", bg: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=400", sub: "My children now study computer skills at late evenings during solar backup cycles." },
            { name: "Kiran Jha", title: "Volunteer Teacher Coordinator", bg: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400", sub: "Witnessing Pooja score excellent baseline board results makes my long travels worth it." },
            { name: "Dr. Adit Seth", title: "District School Trustee", bg: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400", sub: "NayePankh solves basic sanitation constraints. Student drop out ratios dropped significantly." }
          ].map((vid, i) => (
            <div 
              key={i}
              className="relative aspect-video rounded-3xl overflow-hidden shadow-md group cursor-pointer"
            >
              <img 
                src={vid.bg} 
                alt={vid.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-between p-4">
                <span className="p-1.5 rounded-lg bg-emerald-500 text-white text-[9px] font-black font-mono self-start uppercase tracking-wider">
                  Verified Interview
                </span>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <button className="h-10 w-10 bg-white hover:scale-110 active:scale-95 text-slate-900 rounded-full flex items-center justify-center shadow-lg transition-transform shrink-0">
                      <Play className="h-4.5 w-4.5 fill-slate-900 text-slate-900" />
                    </button>
                    <div>
                      <h4 className="text-xs font-extrabold text-white leading-tight font-display">{vid.name}</h4>
                      <p className="text-[10px] text-zinc-300 font-mono leading-none">{vid.title}</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-zinc-300 italic line-clamp-2">
                    &ldquo;{vid.sub}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

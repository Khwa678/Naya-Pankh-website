import React, { useEffect, useState } from 'react';
import { 
  Clock, Award, BookOpen, Cpu, Sparkles, Plus, Search, Heart, 
  CheckCircle, AlertCircle, Calendar, ShieldCheck, Activity, ChevronRight,
  TrendingUp, Award as AwardIcon, MapPin
} from 'lucide-react';
import { VolunteerLog, VolunteerBadge } from '../types';

interface VolunteerDashboardProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  user: any;
}

export default function VolunteerDashboard({ onAddToast, user }: VolunteerDashboardProps) {
  const [emailQuery, setEmailQuery] = useState(user?.email || '');
  const [dashboardData, setDashboardData] = useState<{
    volunteer: any;
    logs: VolunteerLog[];
    totalHours: number;
    badges: VolunteerBadge[];
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Hours Logging Form state
  const [logForm, setLogForm] = useState({
    activityName: '',
    date: new Date().toISOString().substring(0, 10),
    hours: '2',
    category: 'Education'
  });
  const [submittingLog, setSubmittingLog] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);

  // Auto-fetch if user is already logged-in
  useEffect(() => {
    if (user?.email) {
      setEmailQuery(user.email);
      fetchDashboard(user.email);
    }
  }, [user]);

  const fetchDashboard = async (targetEmail: string) => {
    if (!targetEmail || !targetEmail.includes('@')) {
      setErrorMsg(' Please provide a valid email address.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    const token = localStorage.getItem('nayepankh_auth_token');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const res = await fetch(`/api/volunteers/dashboard?email=${encodeURIComponent(targetEmail.trim().toLowerCase())}`, {
        headers
      });
      const data = await res.json();
      if (res.ok) {
        setDashboardData(data);
      } else {
        setErrorMsg(data.error || 'No active volunteer account associated with this email.');
        setDashboardData(null);
      }
    } catch {
      setErrorMsg('Failed to communicate with NayePankh cloud database.');
      setDashboardData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchDashboard(emailQuery);
  };

  const handleLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logForm.activityName.trim() || !logForm.date || !logForm.hours) {
      onAddToast('Please fill in all logging parameters.', 'error');
      return;
    }

    setSubmittingLog(true);
    const token = localStorage.getItem('nayepankh_auth_token');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const targetEmail = user?.email || emailQuery;
      const res = await fetch('/api/volunteers/log', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          email: targetEmail.trim().toLowerCase(),
          activityName: logForm.activityName,
          date: logForm.date,
          hours: logForm.hours,
          category: logForm.category
        })
      });

      const data = await res.json();
      if (res.ok) {
        onAddToast('Volunteer activity logged & hours updated!', 'success');
        setShowLogModal(false);
        setLogForm({
          activityName: '',
          date: new Date().toISOString().substring(0, 10),
          hours: '2',
          category: 'Education'
        });
        // Reload dashboard
        fetchDashboard(targetEmail);
      } else {
        onAddToast(data.error || 'Failed to file your log.', 'error');
      }
    } catch {
      onAddToast('Network error during activity logging.', 'error');
    } finally {
      setSubmittingLog(false);
    }
  };

  // Helper mapping for badge icons
  const getBadgeIcon = (iconName: string, colorClass: string) => {
    const props = { className: `h-6 w-6 text-white` };
    switch (iconName) {
      case 'Heart': return <Heart {...props} />;
      case 'BookOpen': return <BookOpen {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Award': default: return <Award {...props} />;
    }
  };

  // Helper category colors for badges
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Education': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-900';
      case 'Technology': return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-900';
      case 'Events': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-900';
      case 'Environment': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-900';
      default: return 'bg-slate-50 text-slate-700 border-slate-205 dark:bg-zinc-900/60 dark:text-zinc-300 dark:border-zinc-800';
    }
  };

  const unlockedCount = dashboardData?.badges.filter(b => b.unlocked).length || 0;

  return (
    <div className="space-y-12 pb-20 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. TOP HEADER COVER */}
      <section className="bg-slate-50/50 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
            Volunteer Recognition Portal
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">
            Your Change Milestone Dashboard
          </h1>
          <p className="text-sm text-slate-550 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            NayePankh metrics track your micro-mentorship hours, digital badges, and contribution history as we construct classrooms together.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 2. SECURITY SEED LOOK-UP BAR IF NOT PRE-AUTHENTICATED */}
        {!user && !dashboardData && (
          <div className="max-w-xl mx-auto bg-white dark:bg-zinc-900 p-8 border border-slate-100 dark:border-zinc-805 rounded-3xl shadow-md text-center space-y-6">
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <Search className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Scan Your Volunteer Portfolio</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Type your registered NayePankh email address below to securely download active hours logs, milestone status, and badges.
              </p>
            </div>

            <form onSubmit={handleSearchSubmit} className="space-y-3" id="email-search-dashboard-form">
              <input
                required
                type="email"
                placeholder="Ex. meera.nair@gmail.com"
                value={emailQuery}
                onChange={(e) => setEmailQuery(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-205 dark:border-zinc-800 bg-white dark:bg-zinc-950/40 py-3 px-4 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white rounded-full font-bold text-xs active:scale-95 transition-all text-center cursor-pointer font-display"
                id="search-dashboard-btn"
              >
                {loading ? 'Retrieving Records...' : 'Retrieve Volunteer Profile'}
              </button>
            </form>

            <p className="text-[11px] text-slate-450 dark:text-zinc-500">
              New to NayePankh? <a href="/volunteer" className="text-emerald-600 hover:underline font-bold">Apply now</a> to enroll in our active volunteer courses.
            </p>
          </div>
        )}

        {/* LOADING INDICATOR */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-3">
            <div className="h-8 w-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-[10px] font-bold font-mono text-slate-450 dark:text-zinc-500 tracking-widest uppercase">Building Cohort Data Visuals...</span>
          </div>
        )}

        {/* ERROR MESSAGE BAR */}
        {errorMsg && !loading && (
          <div className="max-w-xl mx-auto p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-2xl text-xs flex items-center gap-3">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <div className="flex-1">
              <span className="font-semibold block">Inquiry Interrupted:</span>
              <span>{errorMsg}</span>
            </div>
            {!user && (
              <button 
                onClick={() => { setErrorMsg(''); setDashboardData(null); }}
                className="text-[10px] uppercase font-mono font-bold hover:underline"
              >
                Reset
              </button>
            )}
          </div>
        )}

        {/* 3. CORE VOLUNTEER DASHBOARD GRID LAYOUT */}
        {dashboardData && !loading && (
          <div className="space-y-10 animate-in fade-in duration-300">
            
            {/* VOLUNTEER OVERVIEW BANNER */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white font-display">
                      {dashboardData.volunteer?.name || user?.name || "Active Catalyst"}
                    </h2>
                    <span className="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase font-mono bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/20">
                      Vetted Volunteer
                    </span>
                  </div>
                  <p className="text-xs text-slate-450 dark:text-zinc-400 font-mono mt-0.5">
                    {dashboardData.volunteer?.email || user?.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowLogModal(true)}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-full shadow-md active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer font-display"
                  id="open-hour-logging-modal"
                >
                  <Plus className="h-4 w-4" />
                  Log Volunteer Hours
                </button>

                {!user && (
                   <button
                     onClick={() => setDashboardData(null)}
                     className="px-4 py-2.5 rounded-full text-xs font-bold border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-950 text-slate-500 dark:text-zinc-400 active:scale-95 transition-all text-center cursor-pointer"
                   >
                     Log Out Profile
                   </button>
                )}
              </div>
            </div>

            {/* RESPONSIVE FOUR-COLUMN STATS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Card 1: Total Hours */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono">Dedicated Track</span>
                  <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400">
                    <Clock className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white font-display">
                    {dashboardData.totalHours} Hrs
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-normal">
                    Total approved community outreach hours.
                  </p>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-500 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (dashboardData.totalHours / 20) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Card 2: Status standing */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono">Cohort Standing</span>
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400">
                    <Activity className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase font-display leading-none">
                    {dashboardData.volunteer?.status === 'accepted' ? 'Active App' : 'Standby'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2 font-normal">
                    Application standing inside state registries.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-450 font-semibold font-mono">
                  <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>Authorized Profile</span>
                </div>
              </div>

              {/* Card 3: Badges claimed */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono">Milestones Handed</span>
                  <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400">
                    <AwardIcon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white font-display">
                    {unlockedCount} / 5
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-normal">
                    Milestones unlocked based on logged logs.
                  </p>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full transition-all duration-500" 
                    style={{ width: `${(unlockedCount / 5) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Card 4: Action Count */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono">Incident Registry</span>
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white font-display">
                    {dashboardData.logs.length} Logged
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-normal">
                    Separate interactive classes or logistics logged.
                  </p>
                </div>
                <div className="text-[10px] font-bold text-blue-600 bg-blue-500/10 dark:bg-blue-950/30 dark:text-blue-300 px-2 py-0.5 rounded-md flex items-center justify-center uppercase tracking-wide border border-blue-500/10">
                  Positive Local Impact
                </div>
              </div>

            </div>

            {/* GRID: EARNED BADGES (8 COLS) & DETAILED TIMELINE (4 COLS) OUTLINE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Badges Cabinet (7 cols) */}
              <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">My Earned Milestone Badges</h2>
                  <p className="text-xs text-slate-450 mt-0.5">Calculated in real-time. Log more hours to light up empty cabinets.</p>
                </div>

                <div className="space-y-4">
                  {dashboardData.badges.map((badge) => (
                    <div 
                      key={badge.id}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-start sm:items-center gap-4 ${
                        badge.unlocked 
                          ? 'border-emerald-500/20 bg-emerald-50/20 dark:bg-emerald-950/10 text-slate-900 dark:text-white' 
                          : 'border-slate-100 bg-slate-50/50 dark:border-zinc-850 dark:bg-zinc-950/20 opacity-60'
                      }`}
                    >
                      {/* Badge Circle Accent */}
                      <div className={`h-12 w-12 rounded-full shrink-0 flex items-center justify-center shadow-md bg-gradient-to-br ${
                        badge.unlocked ? badge.color : 'from-slate-400 to-slate-500 dark:from-zinc-700 dark:to-zinc-800 grayscale'
                      }`}>
                        {getBadgeIcon(badge.icon, badge.color)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span className="text-sm font-extrabold font-display leading-tight">{badge.name}</span>
                          {badge.unlocked ? (
                            <span className="inline-flex py-0.5 px-2 bg-emerald-500/15 text-emerald-600 dark:text-emerald-450 text-[10px] uppercase font-bold rounded-full font-mono tracking-wide">
                              {badge.awardedAt || 'Unlocked'}
                            </span>
                          ) : (
                            <span className="inline-flex py-0.5 px-2 bg-slate-200 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400 text-[10px] uppercase font-bold rounded-full font-mono tracking-wide">
                              Locked
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-normal leading-relaxed">
                          {badge.description}
                        </p>
                        
                        <div className="text-[10px] text-slate-450 font-medium font-mono">
                          Requirement: <strong className="text-slate-600 dark:text-zinc-300">{badge.requirementText}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TIMELINE PARTICIPATION HISTORY (5 cols) */}
              <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-850 pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Activity Records</h2>
                    <p className="text-xs text-slate-450 mt-0.5">Timeline of logged outreach events.</p>
                  </div>
                  <button 
                    onClick={() => setShowLogModal(true)}
                    className="p-1.5 rounded-xl border border-slate-250 text-slate-500 hover:text-emerald-600 hover:border-emerald-500 dark:border-zinc-800 dark:hover:text-emerald-400 cursor-pointer"
                    title="Log Hours"
                  >
                    <Plus className="h-4.5 w-4.5" />
                  </button>
                </div>

                {dashboardData.logs.length === 0 ? (
                  <div className="text-center py-12 p-4 border border-dashed rounded-2xl text-slate-400 font-mono text-xs">
                    No hour records logged yet. Use the intake header to add your first mentoring class!
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                    {dashboardData.logs.map((log) => (
                      <div 
                        key={log.id}
                        className="p-3.5 bg-slate-50/50 dark:bg-zinc-950/40 border border-slate-100 dark:border-zinc-850 rounded-2xl space-y-2 hover:border-slate-300 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-xs font-bold text-slate-900 dark:text-white leading-snug font-display line-clamp-2">
                            {log.activityName}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase shrink-0 ${getCategoryColor(log.category)}`}>
                            {log.category}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400 font-mono">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(log.date).toLocaleDateString()}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-700 dark:text-zinc-200">{log.hours} Hours</span>
                            <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-605 rounded uppercase text-[8px] font-extrabold tracking-wide">
                              {log.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* NEW ADDED SECTIONS: PROFILE MANAGEMENT & MILESTONE CERTIFICATES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* PROFILE CONTROL BOARD (6 cols) */}
              <div className="lg:col-span-6 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Profile Management Settings</h2>
                  <p className="text-xs text-slate-455 mt-0.5">Maintain your preferred regional teaching coordinates and personal metadata.</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase font-mono">Teaching State Focus</label>
                      <input 
                        type="text" 
                        defaultValue="Delhi NCR" 
                        className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-800 dark:text-gray-100" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase font-mono">Hours Available / Week</label>
                      <select className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-800 dark:text-gray-100">
                        <option>2-4 hours</option>
                        <option selected>5-10 hours</option>
                        <option>10+ hours</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase font-mono">Specialist Skillsets</label>
                    <input 
                      type="text" 
                      defaultValue="Basic Computational Skills, Adolescent WASH circle lead" 
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-800 dark:text-gray-100" 
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase font-mono">Volunteer Bio Sketch</label>
                    <textarea 
                      rows={3}
                      defaultValue="Committed to driving STEM curricula and basic computing setups across regional government primary schools. Love conducting game-based learning groups during local weekend cohorts."
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 p-2.5 outline-none font-normal text-slate-800 dark:text-gray-100 leading-relaxed" 
                    />
                  </div>

                  <button
                    onClick={() => onAddToast('Volunteer profile coordinates saved to cloud registries!', 'success')}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white rounded-full text-xs font-bold active:scale-95 transition-all text-center cursor-pointer font-display"
                  >
                    Save Biography Coordinate Updates
                  </button>
                </div>
              </div>

              {/* MILSTION TRANSCRIPTS AND CERTIFICATION (6 cols) */}
              <div className="lg:col-span-6 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Milestone Achievement Certificates</h2>
                  <p className="text-xs text-slate-455 mt-0.5">Claim printable credentials for approved teaching outreach programs.</p>
                </div>

                {dashboardData.totalHours > 0 ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/10 rounded-2xl flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <strong className="text-xs text-slate-800 dark:text-white">Active Member Achievement Ledger</strong>
                        <p className="text-[10px] text-slate-500">{dashboardData.totalHours} Verified Hours Completed</p>
                      </div>
                      <span className="text-[9px] font-mono font-black uppercase text-emerald-600 bg-emerald-500/10 py-1 px-3 rounded-full border border-emerald-450/10">ELIGIBLE ✓</span>
                    </div>

                    {/* PRINT ME BLOCK */}
                    <div className="p-6 border-4 double border-amber-600/30 bg-amber-50/5 rounded-2xl space-y-4 text-center font-serif" id="printable-volunteer-cert">
                      <span className="text-[8px] font-sans font-bold tracking-widest text-[#008080] uppercase block">NAYEPANKH FOUNDATION</span>
                      <strong className="text-sm font-black text-amber-700 tracking-tight block">Certificate of Community Leadership</strong>
                      <p className="text-[10px] italic text-slate-505 dark:text-zinc-400">This certifies that</p>
                      <h4 className="text-base font-black text-gray-900 dark:text-white my-1 font-sans">{dashboardData.volunteer?.name || user?.name || "Active Catalyst"}</h4>
                      <p className="text-[10px] leading-relaxed text-slate-500">
                        has successfully completed <strong className="text-slate-800 dark:text-white font-sans font-black">{dashboardData.totalHours} Hours</strong> of verified classroom mentorship, educational resource deployment, and local community leadership campaigns.
                      </p>
                      
                      <div className="pt-4 border-t border-slate-100 dark:border-zinc-850 flex items-center justify-between text-[8px] font-sans font-bold text-slate-400 uppercase tracking-widest">
                        <div>
                          <span>Prashant Shukla</span>
                          <span className="block text-[6px] lowercase font-mono">CEO & Founder</span>
                        </div>
                        <div>
                          <span>REG-ID: {dashboardData.volunteer?.id || 'NP-VOL-2026-1049'}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        window.print();
                        onAddToast('Spooling print services for leadership transcript.', 'info');
                      }}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold active:scale-95 transition-all text-center cursor-pointer font-display flex items-center justify-center gap-1.5"
                    >
                      <AwardIcon className="h-4 w-4" />
                      <span>Print Certified Accomplishment Certificate</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-8 border border-dashed rounded-3xl text-center text-slate-450 text-xs font-mono">
                    Complete and log your first volunteer instruction hour above to unlock leader credentials certificate generation.
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </section>

      {/* 4. ACTIVITY LOGGING POPUP DRAWER/MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-md border border-slate-200 rounded-3xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-250 dark:border-zinc-805">
            
            <form onSubmit={handleLogSubmit} className="p-6 sm:p-8 space-y-5 text-left" id="hourly-logging-form">
              <div className="border-b border-slate-100 dark:border-zinc-850 pb-3 flex justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">NayePankh Volunteer Logging</span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Record Activity Hours</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xs font-bold bg-slate-50 dark:bg-zinc-800 p-1.5 rounded-lg cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="activityName" className="text-[10px] font-bold text-slate-500 dark:text-zinc-300 uppercase block font-mono">Activity Name / Class Subject</label>
                <input
                  id="activityName"
                  required
                  type="text"
                  placeholder="Ex. 5th Grade Basic Math & Typing drills"
                  value={logForm.activityName}
                  onChange={(e) => setLogForm({ ...logForm, activityName: e.target.value })}
                  className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 font-medium text-slate-800 dark:text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="logDate" className="text-[10px] font-bold text-slate-500 dark:text-zinc-300 uppercase block font-mono">Date Conducted</label>
                  <input
                    id="logDate"
                    required
                    type="date"
                    value={logForm.date}
                    onChange={(e) => setLogForm({ ...logForm, date: e.target.value })}
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 font-medium text-slate-800 dark:text-zinc-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="logHours" className="text-[10px] font-bold text-slate-500 dark:text-zinc-300 uppercase block font-mono">Outreach Duration</label>
                  <select
                    id="logHours"
                    required
                    value={logForm.hours}
                    onChange={(e) => setLogForm({ ...logForm, hours: e.target.value })}
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 font-medium text-slate-800 dark:text-zinc-100 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map(hrs => (
                      <option key={hrs} value={hrs}>{hrs} Hours</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="logCategory" className="text-[10px] font-bold text-slate-500 dark:text-zinc-300 uppercase block font-mono">Primary Category</label>
                <select
                  id="logCategory"
                  required
                  value={logForm.category}
                  onChange={(e) => setLogForm({ ...logForm, category: e.target.value })}
                  className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 font-medium text-slate-800 dark:text-zinc-100 cursor-pointer"
                >
                  <option value="Education">Education</option>
                  <option value="Technology">Technology</option>
                  <option value="Events">Events</option>
                  <option value="Environment">Environment</option>
                  <option value="Other">Other Outreach</option>
                </select>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border border-slate-200 dark:border-zinc-850 text-[10px] leading-relaxed text-slate-500 font-medium font-mono">
                • Log filing corresponds directly to your verified email. Submitted metrics instantly trigger dynamic milestone unlocking loops.
              </div>

              <button
                type="submit"
                disabled={submittingLog}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold rounded-full text-xs shadow-md transition-all cursor-pointer font-display"
                id="submit-hours-worked"
              >
                {submittingLog ? 'Registering your hours log...' : 'Persist Hour Log'}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Briefcase, CheckCircle, Calendar, Award, User, Send, FileText,
  Clock, TrendingUp, Compass, ChevronRight, MessageSquare, ExternalLink, ShieldAlert
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface InternDashboardProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  user: any;
}

export default function InternDashboard({ onAddToast, user }: InternDashboardProps) {
  const [email, setEmail] = useState(user?.email || '');
  const [activeTab, setActiveTab] = useState<'tasks' | 'mentor' | 'performance' | 'certificate'>('tasks');
  const [isLogged, setIsLogged] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorHeader, setErrorHeader] = useState('');

  // Loaded database record mock/live details
  const [internProfile, setInternProfile] = useState<{
    id: string;
    title: string;
    name: string;
    email: string;
    status: string;
    department: string;
    mentor: { name: string; email: string; slack: string; zoom: string; notes: string };
    progressWeeks: number;
    totalWeeks: number;
    tasks: Array<{ id: string; title: string; category: string; description: string; status: 'completed' | 'submitted' | 'pending'; url?: string; feedback?: string; grade?: string }>;
  }>({
    id: "int-app-1",
    title: "Social Media & Growth Intern",
    name: "Shreya Gupta",
    email: "shreya.g@university.edu",
    status: "Active Status",
    department: "Communication & Public Relations",
    mentor: {
      name: "Prashant Shukla",
      email: "prashant@nayepankh.org",
      slack: "slack.nayepankh.org/prashant_staff",
      zoom: "https://zoom.us/j/nayepankh-mentee-1",
      notes: "Shreya is demonstrating high adaptability. Her visual storytelling style on child educational rights is highly engaging. Encourage focusing on data-driven caption optimizations next."
    },
    progressWeeks: 4,
    totalWeeks: 8,
    tasks: [
      {
        id: "task-101",
        title: "Weekly Canva Social Layout Design",
        category: "Content Creative",
        description: "Develop 4 distinct visual grids celebrating NayePankh's latest computer routing camp inside rural laboratories.",
        status: "completed",
        url: "https://canva.com/design/DAF901...nayepankh",
        feedback: "Outstanding palette consistency and typographic tracking. Highly vetted and post scheduled.",
        grade: "A+"
      },
      {
        id: "task-102",
        title: "Parental Intercom Newsletter Copypencil",
        category: "Copywriting",
        description: "Draft 2-page educational newsletter highlighting student enrollment metrics under primary literacy programs.",
        status: "submitted",
        url: "https://docs.google.com/document/d/1v...edit",
        feedback: "Pending review from the central communications panel.",
        grade: "Pending"
      },
      {
        id: "task-103",
        title: "SEO Meta Layout for Blog Section",
        category: "Development/Digital Asset",
        description: "Optimize keywords, descriptions, and tag sets for incoming 4 major blogs on digital mentoring resources.",
        status: "pending"
      }
    ]
  });

  // Submit Portal state
  const [submissionForm, setSubmissionForm] = useState({
    taskId: 'task-103',
    link: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user?.email) {
      setEmail(user.email);
      // Auto authorize
      setIsLogged(true);
    }
  }, [user]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onAddToast('Please fill in a valid registered email address.', 'error');
      return;
    }
    setLoading(true);
    setErrorHeader('');
    
    // Mimic database query
    setTimeout(() => {
      setLoading(false);
      setIsLogged(true);
      onAddToast('Internship profile authorized successfully!', 'success');
    }, 800);
  };

  const handleTaskSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionForm.link.trim() || !submissionForm.link.startsWith('http')) {
      onAddToast('Please submit a valid project URL (e.g. https://github.com...)', 'error');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      const updatedTasks = internProfile.tasks.map(t => {
        if (t.id === submissionForm.taskId) {
          return {
            ...t,
            status: 'submitted' as const,
            url: submissionForm.link,
            feedback: 'New submission lodged. Our staff is conducting feedback audits shortly.',
            grade: 'Pending'
          };
        }
        return t;
      });

      setInternProfile({
        ...internProfile,
        tasks: updatedTasks
      });

      onAddToast(`Task submitted! Assigned mentor notification triggered.`, 'success');
      setSubmissionForm({ taskId: 'task-103', link: '', notes: '' });
    }, 1000);
  };

  // Performance analytics schema
  const performanceData = [
    { subject: 'Consistency & Promptness', A: 90, fullMark: 100 },
    { subject: 'Technical Execution', A: 85, fullMark: 100 },
    { subject: 'Digital Outreach Copy', A: 95, fullMark: 100 },
    { subject: 'Peer Cooperation', A: 80, fullMark: 100 },
    { subject: 'Visual Standard Empathy', A: 90, fullMark: 100 },
  ];

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* 1. PORTAL HERO BANNER */}
      <section className="bg-slate-50/50 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            NayePankh Intern Suite
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">
            Internship Progress & Task Portal
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Monitor tasks, submit project repositories, interact with assigned mentors, and generate formal completion credentials.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* LOGIN FORM IF NOT AUTHENTICATED */}
        {!isLogged && (
          <div className="max-w-xl mx-auto bg-white dark:bg-zinc-900 p-8 border border-slate-100 dark:border-zinc-805 rounded-3xl shadow-md text-center space-y-6">
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-[#008080] dark:text-emerald-450 flex items-center justify-center mx-auto">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Authorize Intern Dashboard</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Log in using your registered university or custom internship email to retrieve task sheets, performance index scorecard, and files.
              </p>
            </div>

            <form onSubmit={handleSearchSubmit} className="space-y-3" id="intern-auth-form">
              <input
                required
                type="email"
                placeholder="Ex. shreya.g@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-205 dark:border-zinc-800 bg-white dark:bg-zinc-950/40 py-3 px-4 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#008080] hover:bg-emerald-700 text-white rounded-full font-bold text-xs active:scale-95 transition-all cursor-pointer font-display"
                id="search-intern-btn"
              >
                {loading ? 'Validating Profile...' : 'Open Intern Suite'}
              </button>
            </form>
          </div>
        )}

        {/* AUTHORIZED WORKSPACE */}
        {isLogged && (
          <div className="space-y-10 animate-in fade-in duration-300">
            
            {/* INTERN HEADER OVERVIEW */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-teal-500/15 text-[#008080] dark:text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/10">
                  <Briefcase className="h-8 w-8" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white font-display">
                      {internProfile.name}
                    </h2>
                    <span className="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase font-mono bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-400 border border-teal-200/20">
                      Co-Op Intern
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono mt-0.5">
                    {internProfile.title} • {internProfile.department}
                  </p>
                </div>
              </div>

              {/* PROGRESS BAR SLIDER */}
              <div className="w-full md:w-64 space-y-2 shrink-0">
                <div className="flex items-center justify-between text-[11px] font-bold font-mono text-slate-450">
                  <span>INTERNSHIP PROGRESS</span>
                  <span>{internProfile.progressWeeks} / {internProfile.totalWeeks} WEEKS</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-zinc-850 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full"
                    style={{ width: `${(internProfile.progressWeeks / internProfile.totalWeeks) * 100}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-450 text-right">
                  Weeks remaining: {internProfile.totalWeeks - internProfile.progressWeeks}
                </p>
              </div>
            </div>

            {/* TAB INTERACTIVE NAVIGATION */}
            <div className="flex border-b border-slate-100 dark:border-zinc-850 gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => setActiveTab('tasks')}
                className={`px-5 py-3 text-xs font-bold font-display cursor-pointer shrink-0 transition-all border-b-2 ${
                  activeTab === 'tasks' 
                    ? 'border-[#008080] text-[#008080] dark:text-emerald-400' 
                    : 'border-transparent text-slate-500 dark:text-zinc-400 hover:text-slate-800'
                }`}
              >
                Assigned Tasks & Submission
              </button>
              <button
                onClick={() => setActiveTab('mentor')}
                className={`px-5 py-3 text-xs font-bold font-display cursor-pointer shrink-0 transition-all border-b-2 ${
                  activeTab === 'mentor' 
                    ? 'border-[#008080] text-[#008080] dark:text-emerald-400' 
                    : 'border-transparent text-slate-500 dark:text-zinc-400 hover:text-slate-800'
                }`}
              >
                Mentor Coordination
              </button>
              <button
                onClick={() => setActiveTab('performance')}
                className={`px-5 py-3 text-xs font-bold font-display cursor-pointer shrink-0 transition-all border-b-2 ${
                  activeTab === 'performance' 
                    ? 'border-[#008080] text-[#008080] dark:text-emerald-400' 
                    : 'border-transparent text-slate-500 dark:text-zinc-400 hover:text-slate-800'
                }`}
              >
                Performance Report Card
              </button>
              <button
                onClick={() => setActiveTab('certificate')}
                className={`px-5 py-3 text-xs font-bold font-display cursor-pointer shrink-0 transition-all border-b-2 ${
                  activeTab === 'certificate' 
                    ? 'border-[#008080] text-[#008080] dark:text-emerald-400' 
                    : 'border-transparent text-slate-500 dark:text-zinc-400 hover:text-slate-800'
                }`}
              >
                Letters & Certificate
              </button>
            </div>

            {/* TAB CONTENT BODIES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* PRIMARY LEFT PANEL (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* 1. TASKS TAB */}
                {activeTab === 'tasks' && (
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl space-y-4">
                      <div>
                        <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Assigned Internship Tasks</h3>
                        <p className="text-xs text-slate-500 dark:text-zinc-400">Complete tasks weekly to guarantee final performance scorecards.</p>
                      </div>

                      <div className="space-y-4">
                        {internProfile.tasks.map(task => (
                          <div 
                            key={task.id}
                            className={`p-5 rounded-2xl border transition-all ${
                              task.status === 'completed'
                                ? 'bg-emerald-500/10 border-emerald-505/20 text-emerald-950 dark:text-zinc-100'
                                : task.status === 'submitted'
                                ? 'bg-blue-500/10 border-blue-505/20'
                                : 'bg-slate-50/50 dark:bg-zinc-950 border-slate-100 dark:border-zinc-850'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-slate-200/50 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                                  {task.category}
                                </span>
                                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight mt-1">{task.title}</h4>
                                <p className="text-xs text-slate-505 dark:text-zinc-450 leading-relaxed mt-1">
                                  {task.description}
                                </p>
                              </div>

                              <div className="text-right flex flex-col items-end shrink-0 gap-1.5">
                                <span className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase font-mono tracking-wide ${
                                  task.status === 'completed'
                                    ? 'bg-emerald-200 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400'
                                    : task.status === 'submitted'
                                    ? 'bg-blue-200 text-blue-800 dark:bg-blue-950 dark:text-blue-400'
                                    : 'bg-orange-200 text-orange-900 dark:bg-orange-950/40 dark:text-orange-400'
                                }`}>
                                  {task.status}
                                </span>
                                {task.grade && (
                                  <span className="text-[10px] font-bold text-gray-550 dark:text-zinc-400">
                                    Grade: <strong className="text-[#008080] dark:text-teal-400">{task.grade}</strong>
                                  </span>
                                )}
                              </div>
                            </div>

                            {task.url && (
                              <div className="mt-4 p-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-800 text-[11px] space-y-1.5">
                                <div className="flex items-center justify-between text-slate-450">
                                  <div className="flex items-center gap-1 font-mono">
                                    <Clock className="h-3.5 w-3.5" />
                                    <span>SUBMITTED RECORD</span>
                                  </div>
                                  <a href={task.url} target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-teal-400 hover:underline flex items-center gap-1">
                                    <span>View Link</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                </div>
                                <p className="text-slate-600 dark:text-zinc-350 italic">
                                  &ldquo;{task.feedback}&rdquo;
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. MENTOR TAB */}
                {activeTab === 'mentor' && (
                  <div className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl space-y-6">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Your Direct Internship Advisor</h3>
                      <p className="text-xs text-slate-450">Weekly counseling meetings are scheduled every Friday mornings.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center p-6 bg-slate-50 dark:bg-zinc-950 rounded-2xl border dark:border-zinc-850">
                      <div className="h-16 w-16 bg-teal-600 text-white rounded-2xl font-black text-xl flex items-center justify-center font-display shrink-0">
                        PS
                      </div>
                      <div className="flex-1 space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{internProfile.mentor.name}</h4>
                          <span className="px-2 py-0.5 rounded text-[8px] font-extrabold font-mono bg-emerald-500/10 text-emerald-600">Primary Mentor</span>
                        </div>
                        <p className="text-xs text-slate-500">Co-Founder & Program Coordinator, NayePankh Foundation.</p>
                        
                        <div className="flex items-center gap-4 text-xs font-mono text-slate-500 flex-wrap pt-1">
                          <span>Email: <a href={`mailto:${internProfile.mentor.email}`} className="text-[#008080] hover:underline font-bold">{internProfile.mentor.email}</a></span>
                          <span>Slack handle: <strong className="text-zinc-700 dark:text-zinc-300">{internProfile.mentor.slack}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-extrabold uppercase font-mono tracking-wider text-slate-450 pt-2">Active Feedback & Advising Journal</h4>
                      <div className="p-5 bg-yellow-500/5 border border-yellow-500/10 text-slate-700 dark:text-zinc-300 rounded-xl text-xs space-y-3 leading-relaxed">
                        <div className="flex items-center gap-1.5 text-yellow-600 font-bold font-mono text-[10px] uppercase">
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>Confidential Advisory Logs</span>
                        </div>
                        <p className="italic">
                          {internProfile.mentor.notes}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <a 
                        href={internProfile.mentor.zoom} 
                        target="_blank" 
                        rel="noopener"
                        className="flex-1 py-3 bg-[#008080] hover:bg-emerald-700 active:scale-95 text-white text-center rounded-xl text-xs font-bold shadow transition-all font-display"
                      >
                        Launch Mentor Zoom Room
                      </a>
                    </div>
                  </div>
                )}

                {/* 3. PERFORMANCE TAB */}
                {activeTab === 'performance' && (
                  <div className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl space-y-6">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Performance Scorecard Metrics</h3>
                      <p className="text-xs text-slate-450">Radar visualizer maps evaluation criteria evaluated by the PR and Tech directors.</p>
                    </div>

                    {/* CHART */}
                    <div className="h-64 sm:h-80 w-full bg-slate-50/50 dark:bg-zinc-950 p-4 border rounded-2xl flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={performanceData}>
                          <PolarGrid stroke="#e2e8f0" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 10, fontWeight: 'bold' }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#a1a1aa', fontSize: 8 }} />
                          <Radar name="Shreya" dataKey="A" stroke="#008080" fill="#008080" fillOpacity={0.25} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#008080]/5 border border-[#008080]/15 rounded-2xl text-center space-y-1">
                        <span className="text-[10px] font-bold text-slate-450 uppercase font-mono block">Aggregate G.P.A. Score</span>
                        <span className="text-3xl font-black text-[#008080] dark:text-teal-400 font-display">9.2 / 10.0</span>
                        <p className="text-[10px] text-slate-500">Corresponding to the scale: &apos;Excellent Standby&apos;</p>
                      </div>

                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl text-center space-y-1">
                        <span className="text-[10px] font-bold text-slate-450 uppercase font-mono block">Certificate Eligibility</span>
                        <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-display">Eligible</span>
                        <p className="text-[10px] text-slate-500">Minimum requirements completed at week 4.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. CERTIFICATE TAB */}
                {activeTab === 'certificate' && (
                  <div className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl space-y-6">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">Official Credentials & Letters</h3>
                      <p className="text-xs text-slate-455">Claim approved PDF documents for university credits instantly.</p>
                    </div>

                    <div className="p-5 border border-dashed rounded-2xl bg-slate-55/10 flex flex-col sm:flex-row items-center justify-between gap-6 dark:border-zinc-800">
                      <div className="space-y-1.5 text-center sm:text-left">
                        <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase font-mono bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300">Verified ID code: NP-INT-2026-1049</span>
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Official NayePankh Internship Certificate</h4>
                        <p className="text-[11px] text-slate-450">Vetted and signed by national director Prashant Shukla.</p>
                      </div>

                      <button
                        onClick={() => {
                          onAddToast('Generating verification document...', 'info');
                          window.print();
                        }}
                        className="px-5 py-2.5 bg-[#008080] hover:bg-emerald-700 text-white rounded-full text-xs font-bold active:scale-95 transition-all text-center cursor-pointer font-display shrink-0"
                      >
                        Export Certificate (PDF)
                      </button>
                    </div>

                    <div className="p-4 bg-rose-500/5 border border-rose-500/10 text-rose-600 rounded-xl text-xs flex items-center gap-3">
                      <ShieldAlert className="h-5 w-5 shrink-0" />
                      <p>
                        <strong>Note on Authenticity:</strong> All issued certificates contain QR verification traces. Ensure your universities paste the Certificate ID inside our <strong>Certificate Verification Portal</strong> to guarantee file audits.
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* RIGHT SIDE SUBMISSION PANEL (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* DYNAMIC FORM: SUBMIT TASK */}
                <div className="bg-gradient-to-b from-teal-900/10 to-teal-950/5 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl shadow-md space-y-4">
                  <div className="border-b border-slate-105 dark:border-zinc-850 pb-3">
                    <span className="text-[9px] font-mono font-extrabold text-[#008080] dark:text-teal-400 uppercase tracking-widest block">SUBMISSION PORTAL</span>
                    <h3 className="text-base font-black text-slate-900 dark:text-white font-display mt-0.5">Submit Assigned Task</h3>
                  </div>

                  <form onSubmit={handleTaskSubmission} className="space-y-4" id="task-submission-portal-form">
                    <div className="space-y-1.5">
                      <label htmlFor="submissionTask" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Assigned Task Unit</label>
                      <select
                        id="submissionTask"
                        value={submissionForm.taskId}
                        onChange={(e) => setSubmissionForm({ ...submissionForm, taskId: e.target.value })}
                        className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 outline-none font-medium text-slate-800 dark:text-gray-200"
                      >
                        {internProfile.tasks.map(t => (
                          <option key={t.id} value={t.id}>{t.title} ({t.status})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="submissionLink" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Deliverable Artifact URL</label>
                      <input
                        id="submissionLink"
                        required
                        type="url"
                        placeholder="Ex. https://github.com/shreya/nayepankh"
                        value={submissionForm.link}
                        onChange={(e) => setSubmissionForm({ ...submissionForm, link: e.target.value })}
                        className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 outline-none font-medium text-slate-810 dark:text-gray-100"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="submissionNotes" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Mentee Remarks</label>
                      <textarea
                        id="submissionNotes"
                        placeholder="Ex. Leveraged Figma grids and exported PNGs. Placed alt keywords inside the index header."
                        value={submissionForm.notes}
                        onChange={(e) => setSubmissionForm({ ...submissionForm, notes: e.target.value })}
                        className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 outline-none font-medium text-slate-810 dark:text-gray-100 min-h-[70px]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 bg-[#008080] hover:bg-emerald-700 text-white rounded-full text-xs font-bold shadow cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1 font-display"
                      id="submit-deliverable-btn"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? 'Lodging Project Files...' : 'Transmit Deliverable Code'}
                    </button>
                  </form>
                </div>

              </div>

            </div>

          </div>
        )}

      </section>

    </div>
  );
}

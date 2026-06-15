import React, { useEffect, useState } from 'react';
import { 
  Building, LayoutDashboard, Users, FileSpreadsheet, CalendarRange, 
  Heart, BookOpen, Settings, Check, X, ShieldAlert, Plus, Trash2, ArrowRight
} from 'lucide-react';

interface AdminDashboardProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  user: any;
}

export default function AdminDashboard({ onAddToast, user }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'volunteers' | 'internships' | 'bookings' | 'donations' | 'blogs'>('analytics');
  const [loading, setLoading] = useState(true);

  // Administrative collection states
  const [analytics, setAnalytics] = useState<any>(null);
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [internships, setInternships] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);

  // Blog publishing states in Tab 6
  const [blogTitle, setBlogTitle] = useState('');
  const [blogSummary, setBlogSummary] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogCategory, setBlogCategory] = useState('Education');
  const [blogReadTime, setBlogReadTime] = useState('4 Mins');
  const [blogImage, setBlogImage] = useState('');
  const [blogTags, setBlogTags] = useState('');
  const [publishingBlog, setPublishingBlog] = useState(false);

  // General Fetch Trigger
  const fetchAllAdminData = async () => {
    setLoading(true);
    const token = localStorage.getItem('nayepankh_auth_token');
    const headers = { 'Authorization': `Bearer ${token}` };

    try {
      // Parallel fetch execution for fast startup
      const [resAnal, resVol, resInt, resBook, resDon, resBlog] = await Promise.all([
        fetch('/api/admin/analytics', { headers }),
        fetch('/api/admin/volunteers', { headers }),
        fetch('/api/admin/internships', { headers }),
        fetch('/api/admin/events/registrations', { headers }),
        fetch('/api/admin/donations', { headers }),
        fetch('/api/blogs') // Public list which gets updated
      ]);

      if (resAnal.ok && resVol.ok && resInt.ok && resBook.ok && resDon.ok && resBlog.ok) {
        setAnalytics(await resAnal.json());
        setVolunteers(await resVol.json());
        setInternships(await resInt.json());
        setBookings(await resBook.json());
        setDonations(await resDon.json());
        setBlogs(await resBlog.json());
      } else {
        onAddToast('Failed to load administrative scopes completely.', 'error');
      }
    } catch {
      onAddToast('Full-stack connection error gathering admin files.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAdminData();
  }, [activeTab]);

  // Patch Actions trigger for pipelines
  const updateVolunteerStatus = async (id: string, status: 'accepted' | 'rejected') => {
    const token = localStorage.getItem('nayepankh_auth_token');
    try {
      const res = await fetch(`/api/admin/volunteers/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setVolunteers(volunteers.map(v => v.id === id ? { ...v, status } : v));
        onAddToast(`Volunteer application marked ${status}!`, 'success');
      } else {
        onAddToast('Vetting change failed.', 'error');
      }
    } catch {
      onAddToast('Failed to connect to patch API.', 'error');
    }
  };

  const updateInternshipStatus = async (id: string, status: string) => {
    const token = localStorage.getItem('nayepankh_auth_token');
    try {
      const res = await fetch(`/api/admin/internships/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setInternships(internships.map(i => i.id === id ? { ...i, status } : i));
        onAddToast(`Candidate recruiting pipeline set: ${status.toUpperCase()}`, 'success');
      } else {
        onAddToast('Vetting change failed.', 'error');
      }
    } catch {
      onAddToast('Failed to patch candidate profile.', 'error');
    }
  };

  const handlePublishBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle || !blogSummary || !blogContent) {
      onAddToast('Please compile all required article entries.', 'error');
      return;
    }

    setPublishingBlog(true);
    const token = localStorage.getItem('nayepankh_auth_token');
    
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: blogTitle.trim(),
          summary: blogSummary.trim(),
          content: blogContent.trim(),
          image: blogImage.trim() || undefined,
          category: blogCategory,
          readTime: blogReadTime,
          tags: blogTags ? blogTags.split(',').map(t => t.trim()) : undefined,
          author: user.name
        })
      });

      if (res.ok) {
        const added = await res.json();
        setBlogs([added, ...blogs]);
        onAddToast('Blog article published onto live server, section completed!', 'success');
        
        // Reset inputs
        setBlogTitle('');
        setBlogSummary('');
        setBlogContent('');
        setBlogImage('');
        setBlogTags('');
      } else {
        onAddToast('Blog publish check returned error.', 'error');
      }
    } catch {
      onAddToast('Network error publishing article.', 'error');
    } finally {
      setPublishingBlog(false);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm('Are you absolutely sure you want to delete this blog post? This is irreversible.')) return;
    const token = localStorage.getItem('nayepankh_auth_token');
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setBlogs(blogs.filter(b => b.id !== id));
        onAddToast('Article removed successfully from directory.', 'success');
      } else {
        onAddToast('Delete failed.', 'error');
      }
    } catch {
      onAddToast('Failed to dispatch deletion payload.', 'error');
    }
  };

  const downloadBase64Resume = (base64: string, name: string) => {
    // Allows downloading client-simulated PDF files
    const link = document.createElement('a');
    link.href = base64;
    link.download = name || 'candidate_cv.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onAddToast('Resume binary download toggled!', 'info');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-24 text-center space-y-4 dark:bg-zinc-950 dark:text-gray-150">
        <div className="h-12 w-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin mx-auto"></div>
        <h2 className="text-sm font-bold font-mono uppercase text-gray-400">Loading NayePankh Operations Databases...</h2>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 dark:bg-zinc-950 dark:text-gray-150 transition-colors animate-in fade-in duration-350">
      
      {/* Header panel */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-gray-900 text-white dark:bg-zinc-90 w-auto dark:bg-zinc-900/50 p-6 sm:p-8 rounded-3xl border border-gray-800 shadow relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 h-40 w-40 bg-radial-gradient from-red-500/10 to-transparent blur-xl"></div>
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-widest text-[10px] text-red-400">
            <ShieldAlert className="h-3.5 w-3.5 text-red-400 animate-pulse" />
            Administrative Portal V8
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">NayePankh Command Center</h1>
          <p className="text-xs text-gray-400">Operator active session: <strong>{user.name}</strong> • Node: Online</p>
        </div>
        <button
          onClick={fetchAllAdminData}
          className="self-start sm:self-center px-4 py-1.5 rounded-lg border border-gray-700 bg-gray-800 text-xs font-bold hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all text-center cursor-pointer text-white"
        >
          Refresh Live Databases
        </button>
      </div>

      {/* Grid Tabs panel Selector */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-gray-200 dark:border-zinc-850 pb-3">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl cursor-pointer ${activeTab === 'analytics' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100 text-gray-550 dark:hover:bg-zinc-900'}`}
        >
          <LayoutDashboard className="h-4 w-4" />
          Analytics Dashboard
        </button>
        <button
          onClick={() => setActiveTab('volunteers')}
          className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl cursor-pointer ${activeTab === 'volunteers' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100 text-gray-550 dark:hover:bg-zinc-900'}`}
          id="tab-manage-volunteers"
        >
          <Users className="h-4 w-4" />
          Volunteers Pipeline ({volunteers.length})
        </button>
        <button
          onClick={() => setActiveTab('internships')}
          className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl cursor-pointer ${activeTab === 'internships' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100 text-gray-550 dark:hover:bg-zinc-900'}`}
          id="tab-manage-internships"
        >
          <Building className="h-4 w-4" />
          Internships Recruitment ({internships.length})
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl cursor-pointer ${activeTab === 'bookings' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100 text-gray-550 dark:hover:bg-zinc-900'}`}
          id="tab-manage-bookings"
        >
          <CalendarRange className="h-4 w-4" />
          Event Ticketing ({bookings.length})
        </button>
        <button
          onClick={() => setActiveTab('donations')}
          className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl cursor-pointer ${activeTab === 'donations' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100 text-gray-550 dark:hover:bg-zinc-900'}`}
          id="tab-manage-donations"
        >
          <Heart className="h-4 w-4" />
          Financial Ledgers ({donations.length})
        </button>
        <button
          onClick={() => setActiveTab('blogs')}
          className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl cursor-pointer ${activeTab === 'blogs' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100 text-gray-550 dark:hover:bg-zinc-900'}`}
          id="tab-manage-blogs"
        >
          <BookOpen className="h-4 w-4" />
          Manage Blog Stories
        </button>
      </div>

      {/* VIEW DISPLAY MODULE PANELS */}
      
      {/* PANEL 1: ANALYTICS OVERVIEW */}
      {activeTab === 'analytics' && analytics && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Counters Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-100 dark:border-zinc-805 space-y-1 text-center sm:text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Donation Cash</span>
              <span className="text-2xl font-black text-amber-500 font-mono">₹{analytics.counters.totalDonatedAmount.toLocaleString()}</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-100 dark:border-zinc-805 space-y-1 text-center sm:text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Volunteers Active</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white font-mono">{analytics.counters.volunteersCount} Applicants</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-100 dark:border-zinc-805 space-y-1 text-center sm:text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Internship Inflow</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white font-mono">{analytics.counters.internshipsCount} Applications</span>
            </div>

            <div className="bg-white dark:bg-zinc-905 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-100 dark:border-zinc-805 space-y-1 text-center sm:text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Event Tickets Booked</span>
              <span className="text-2xl font-black text-emerald-500 font-mono">{analytics.counters.eventTicketsBooked} slots</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch font-medium text-xs text-gray-500">
            
            {/* Donations Portfolio division (Progress percentage bars representation) */}
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-gray-150 dark:border-zinc-805 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 block">Funds Allocation</span>
                <h3 className="text-base font-bold text-gray-950 dark:text-white">Programmatic Distribution</h3>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900 dark:text-white font-bold">Bridge-IT Laptops Classroom (Education)</span>
                    <strong className="text-gray-900 dark:text-white font-mono">₹{analytics.programBreakdown.education.toLocaleString()}</strong>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (analytics.programBreakdown.education / (analytics.counters.totalDonatedAmount || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900 dark:text-white font-bold">Sewing machines & Collectives (Empowerment)</span>
                    <strong className="text-gray-900 dark:text-white font-mono">₹{analytics.programBreakdown.women_empowerment.toLocaleString()}</strong>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-rose-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (analytics.programBreakdown.women_empowerment / (analytics.counters.totalDonatedAmount || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900 dark:text-white font-bold">Desks upcycling & Ecology (Environment)</span>
                    <strong className="text-gray-900 dark:text-white font-mono">₹{analytics.programBreakdown.environment.toLocaleString()}</strong>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (analytics.programBreakdown.environment / (analytics.counters.totalDonatedAmount || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900 dark:text-white font-bold">General Operations Hub</span>
                    <strong className="text-gray-900 dark:text-white font-mono">₹{analytics.programBreakdown.general.toLocaleString()}</strong>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (analytics.programBreakdown.general / (analytics.counters.totalDonatedAmount || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated analytics activity feed */}
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-gray-150 dark:border-zinc-805 space-y-6 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 block font-mono">Ledger Log</span>
                <h3 className="text-base font-bold text-gray-950 dark:text-white">Active System Activity</h3>
              </div>
              
              <div className="space-y-3 flex-1 pt-2">
                <div className="p-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-850 rounded-xl">
                  📄 Database verified {volunteers.filter(v => v.status === 'pending').length} volunteer files awaiting approval tags.
                </div>
                <div className="p-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-850 rounded-xl">
                  💼 Receiving {internships.filter(i => i.status === 'applied').length} newly uploaded candidate resumes.
                </div>
                <div className="p-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-850 rounded-xl">
                  💵 Last simulated donation entry logged on {donations[0]?.date ? new Date(donations[0]?.date).toLocaleDateString() : 'N/A'}.
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* PANEL 2: VOLUNTEERS PIPELINE */}
      {activeTab === 'volunteers' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-805 overflow-hidden shadow animate-in fade-in duration-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-850 font-bold uppercase tracking-wider text-gray-500">
                  <th className="py-4 px-6">Candidate Details</th>
                  <th className="py-4 px-6">Availability</th>
                  <th className="py-4 px-6">Selected Skills</th>
                  <th className="py-4 px-6">Motivation Cover</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-center">Decisions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-850 leading-relaxed font-normal">
                {volunteers.map((v) => (
                  <tr key={v.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-950/20 transition-colors">
                    <td className="py-4 px-6">
                      <strong className="block text-gray-950 dark:text-white font-bold">{v.name}</strong>
                      <span className="block text-gray-450 text-[10px] font-mono leading-none pt-0.5">{v.email} • {v.phone}</span>
                    </td>
                    <td className="py-4 px-6 uppercase tracking-wider font-semibold text-amber-600 dark:text-amber-505">{v.availability}</td>
                    <td className="py-4 px-6 max-w-[180px]">
                      <div className="flex flex-wrap gap-1">
                        {v.skills.map((s: string, idx: number) => (
                          <span key={idx} className="bg-blue-50 text-blue-900 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 max-w-[220px] truncate" title={v.motivation}>{v.motivation}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${v.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : v.status === 'rejected' ? 'bg-rose-100 text-rose-800' : 'bg-gray-100 text-gray-500'}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center whitespace-nowrap">
                      {v.status === 'pending' ? (
                        <div className="flex gap-1.5 justify-center">
                          <button
                            onClick={() => updateVolunteerStatus(v.id, 'accepted')}
                            className="p-1 px-2.5 bg-emerald-500 hover:bg-emerald-600 font-bold text-white rounded text-[10px] flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="h-3 w-3" /> Approve
                          </button>
                          <button
                            onClick={() => updateVolunteerStatus(v.id, 'rejected')}
                            className="p-1 px-2.5 bg-rose-500 hover:bg-rose-605 font-bold text-white rounded text-[10px] flex items-center gap-1 cursor-pointer"
                          >
                            <X className="h-3 w-3" /> Decline
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-400 font-semibold italic text-[10px]">Onboard vetting complete</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PANEL 3: INTERNSHIPS RECRUITING */}
      {activeTab === 'internships' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-805 overflow-hidden shadow animate-in fade-in duration-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-850 font-bold uppercase tracking-wider text-gray-500">
                  <th className="py-4 px-6">Candidate/Education</th>
                  <th className="py-4 px-6">Position</th>
                  <th className="py-4 px-6">Resume Attachment</th>
                  <th className="py-4 px-6">Recruiting Status</th>
                  <th className="py-4 px-6 text-center">Set Pipeline Stages</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-850 leading-relaxed font-normal">
                {internships.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-950/20 transition-colors">
                    <td className="py-4 px-6">
                      <strong className="block text-gray-950 dark:text-white font-bold">{candidate.name}</strong>
                      <span className="block text-[10px] text-gray-400 font-medium pb-1">{candidate.email} • {candidate.phone}</span>
                      <span className="bg-amber-500/10 text-amber-600 dark:text-amber-500 text-[10px] font-bold px-1.5 py-0.5 rounded">{candidate.education}</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900 dark:text-white uppercase text-[10px]">{candidate.title}</td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => downloadBase64Resume(candidate.resumeUrl, candidate.resumeFileName)}
                        className="inline-flex items-center gap-1.5 p-1 px-2.5 bg-gray-50 dark:bg-zinc-950 hover:bg-gray-100 dark:hover:bg-zinc-850 text-amber-600 dark:text-amber-500 border rounded-lg text-[10px] font-bold cursor-pointer"
                        title="Render/Download Resume binary string"
                      >
                        📄 {candidate.resumeFileName.substring(0, 15)}...
                      </button>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        candidate.status === 'applied' ? 'bg-blue-500/10 text-blue-600 border-blue-500/10' :
                        candidate.status === 'reviewing' ? 'bg-amber-500/10 text-amber-600 border-amber-500/10' :
                        candidate.status === 'shortlisted' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/10' :
                        'bg-rose-500/10 text-rose-600 border-rose-500/10'
                      }`}>
                        {candidate.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex flex-wrap gap-1 justify-center">
                        <button
                          onClick={() => updateInternshipStatus(candidate.id, 'reviewing')}
                          className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 dark:bg-zinc-950 dark:text-amber-300 font-bold text-[9px] border hover:bg-amber-100 cursor-pointer"
                        >
                          Review
                        </button>
                        <button
                          onClick={() => updateInternshipStatus(candidate.id, 'shortlisted')}
                          className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 dark:bg-zinc-950 dark:text-emerald-300 font-bold text-[9px] border hover:bg-emerald-100 cursor-pointer"
                        >
                          Shortlist
                        </button>
                        <button
                          onClick={() => updateInternshipStatus(candidate.id, 'rejected')}
                          className="px-2 py-0.5 rounded bg-rose-50 text-rose-900 dark:bg-zinc-950 dark:text-rose-300 font-bold text-[9px] border hover:bg-rose-100 cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PANEL 4: EVENT BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-805 overflow-hidden shadow animate-in fade-in duration-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-850 font-bold uppercase tracking-wider text-gray-500">
                  <th className="py-4 px-6">Participant details</th>
                  <th className="py-4 px-6">Event Title</th>
                  <th className="py-4 px-6">Registered Tickets</th>
                  <th className="py-4 px-6">Booking Date</th>
                  <th className="py-4 px-6 text-center">Permit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-850 leading-relaxed font-normal">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-950/20 transition-colors">
                    <td className="py-4 px-6">
                      <strong className="block text-gray-950 dark:text-white font-bold">{b.name}</strong>
                      <span className="block text-gray-450 text-[10px] pb-0.5">{b.email} • {b.phone}</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900 dark:text-white uppercase tracking-tight max-w-[200px] truncate">{b.eventTitle}</td>
                    <td className="py-4 px-6 font-bold text-amber-600 dark:text-amber-505 font-mono text-center sm:text-left">{b.tickets} spots</td>
                    <td className="py-4 px-6 text-gray-400 font-mono">{new Date(b.createdAt).toLocaleDateString()}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-emerald-500 font-bold uppercase text-[9px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">Pass Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PANEL 5: FINANCIAL LEDGER */}
      {activeTab === 'donations' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-805 overflow-hidden shadow animate-in fade-in duration-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-850 font-bold uppercase tracking-wider text-gray-500">
                  <th className="py-4 px-6">Donor Details</th>
                  <th className="py-4 px-6">Allocated Program</th>
                  <th className="py-4 px-6">Donated Amount (₹)</th>
                  <th className="py-4 px-6">Accounting Date</th>
                  <th className="py-4 px-6">Anonymous Flag</th>
                  <th className="py-4 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-850 leading-relaxed font-normal">
                {donations.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-950/20 transition-colors">
                    <td className="py-4 px-6">
                      <strong className="block text-gray-950 dark:text-white font-bold">{d.donorName}</strong>
                      <span className="block text-gray-450 text-[10px] font-mono leading-none pt-0.5">{d.donorEmail}</span>
                    </td>
                    <td className="py-4 px-6 uppercase tracking-wider font-semibold text-blue-800 dark:text-amber-505 text-[10px]">{d.program.replace('_', ' ')}</td>
                    <td className="py-4 px-6 font-bold text-emerald-500 dark:text-emerald-450 font-mono text-base">₹{d.amount.toLocaleString()}</td>
                    <td className="py-4 px-6 text-gray-400 font-mono">{new Date(d.date).toLocaleDateString()}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${d.isAnonymous ? 'bg-orange-100 text-orange-850' : 'bg-gray-100 text-gray-500'}`}>
                        {d.isAnonymous ? 'ANONYMOUS' : 'REPRESENTED'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-emerald-500 font-bold uppercase text-[9px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">Success</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PANEL 6: MANAGE BLOG STORIES */}
      {activeTab === 'blogs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch animate-in fade-in duration-200">
          
          {/* Admin Blog Composer (5 cols) */}
          <form onSubmit={handlePublishBlog} className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-805 p-6 rounded-3xl space-y-4 shadow-md text-left" id="article-creation-form">
            <div className="border-b border-gray-100 dark:border-zinc-850 pb-2.5">
              <h3 className="text-sm font-black text-gray-950 dark:text-white flex items-center gap-1">
                <Plus className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                Draft New Article
              </h3>
              <p className="text-[10px] text-gray-455">Create and host stories representing local progress instantly.</p>
            </div>

            <div className="space-y-1">
              <label htmlFor="blog-draft-title" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Article Title</label>
              <input
                id="blog-draft-title"
                required
                type="text"
                placeholder="Ex. Layout of high-speed centers"
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
                className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label htmlFor="blog-draft-category" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Category</label>
                <select
                  id="blog-draft-category"
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
                >
                  <option value="Education">Education</option>
                  <option value="Women Empowerment">Women Empowerment</option>
                  <option value="Environment">Environment</option>
                  <option value="Inside NayePankh">Inside NayePankh</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="blog-draft-readtime" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Read Time</label>
                <input
                  id="blog-draft-readtime"
                  required
                  type="text"
                  placeholder="Ex. 4 Mins"
                  value={blogReadTime}
                  onChange={(e) => setBlogReadTime(e.target.value)}
                  className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="blog-draft-summary" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Summary Caption</label>
              <input
                id="blog-draft-summary"
                required
                type="text"
                placeholder="Enter summary sentence..."
                value={blogSummary}
                onChange={(e) => setBlogSummary(e.target.value)}
                className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="blog-draft-image" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Image URL (JPEG Unsplash etc.)</label>
              <input
                id="blog-draft-image"
                type="text"
                placeholder="Ex. https://images.unsplash.com/..."
                value={blogImage}
                onChange={(e) => setBlogImage(e.target.value)}
                className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="blog-draft-tags" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Tags (Comma-divided)</label>
              <input
                id="blog-draft-tags"
                type="text"
                placeholder="Ex. Digital, Laptops, Delhi"
                value={blogTags}
                onChange={(e) => setBlogTags(e.target.value)}
                className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="blog-draft-content" className="text-[10px] font-bold text-gray-700 dark:text-zinc-350 uppercase font-mono block">Article Content Body (Markdown enabled)</label>
              <textarea
                id="blog-draft-content"
                required
                rows={6}
                placeholder="Write full article here..."
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
                className="w-full text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-amber-500"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={publishingBlog}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 font-bold text-white text-xs rounded-xl hover:scale-101 active:scale-95 shadow transition-all cursor-pointer placeholder:text-gray-400"
            >
              {publishingBlog ? 'Broadcasting onto live server...' : 'Host and Publish Article'}
            </button>
          </form>

          {/* Active directory manager list (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-90 w-auto dark:bg-zinc-900 border border-gray-150 dark:border-zinc-805 p-6 rounded-3xl space-y-4 text-left">
            <h3 className="text-sm font-black text-gray-950 dark:text-white">Active Blog Directory ({blogs.length} articles)</h3>
            <p className="text-[10px] text-gray-400 leading-none">Delete obsolete articles or monitor metrics.</p>

            <div className="space-y-3 max-h-[580px] overflow-y-auto pr-2">
              {blogs.map((b) => (
                <div key={b.id} className="p-4 bg-gray-550/5 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-850 rounded-2xl flex items-center justify-between text-xs gap-4">
                  <div>
                    <strong className="block text-gray-900 dark:text-white font-bold leading-tight truncate max-w-[280px]">{b.title}</strong>
                    <span className="block text-[10px] text-amber-550 uppercase tracking-wider font-semibold text-amber-500">{b.category} • Likes: {b.likes} • Comments: {b.comments.length}</span>
                    <span className="block text-[10px] text-gray-400 font-medium">Published: {new Date(b.publishedAt).toLocaleDateString()}</span>
                  </div>
                  
                  <button
                    onClick={() => handleDeleteBlog(b.id)}
                    className="p-1 px-3 border border-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-600 rounded-lg text-[10px] font-bold shrink-0 transition-colors cursor-pointer"
                    title="Remove Article"
                  >
                    Delete Story
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Briefcase, Calendar, MapPin, Search, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { InternshipListing } from '../types';

interface InternshipProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function Internship({ onAddToast }: InternshipProps) {
  const [listings, setListings] = useState<InternshipListing[]>([]);
  const [loadingListings, setLoadingListings] = useState(true);
  
  // Apply application states
  const [selectedJob, setSelectedJob] = useState<InternshipListing | null>(null);
  const [applyForm, setApplyForm] = useState({
    name: '',
    email: '',
    phone: '',
    education: ''
  });
  const [resumeData, setResumeData] = useState<{ fileName: string; base64: string } | null>(null);
  const [applyError, setApplyError] = useState('');
  const [submittingApply, setSubmittingApply] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  // Status tracking states
  const [trackEmail, setTrackEmail] = useState('');
  const [trackResults, setTrackResults] = useState<any[]>([]);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [hasTracked, setHasTracked] = useState(false);

  useEffect(() => {
    fetch('/api/internships/listings')
      .then(res => res.json())
      .then(data => {
        setListings(data);
        setLoadingListings(false);
      })
      .catch(() => {
        setLoadingListings(false);
      });
  }, []);

  const handleApplyClick = (job: InternshipListing) => {
    setSelectedJob(job);
    setApplyError('');
    setApplySuccess(false);
    setResumeData(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setApplyForm({
      ...applyForm,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      onAddToast('Resume size must block at 2MB limit.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setResumeData({
        fileName: file.name,
        base64: reader.result as string
      });
      onAddToast('Resume loaded and compressed safely.', 'info');
    };
    reader.readAsDataURL(file);
  };

  const submitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplyError('');

    if (!applyForm.name || !applyForm.email || !applyForm.phone || !applyForm.education) {
      return setApplyError('Please input all form blocks.');
    }
    if (!resumeData) {
      return setApplyError('Please upload your resume (PDF/Word).');
    }

    setSubmittingApply(true);
    try {
      const resp = await fetch('/api/internships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          internshipId: selectedJob?.id,
          title: selectedJob?.title,
          name: applyForm.name.trim(),
          email: applyForm.email.trim().toLowerCase(),
          phone: applyForm.phone.trim(),
          education: applyForm.education.trim(),
          resumeName: resumeData.fileName,
          resumeBase64: resumeData.base64
        })
      });

      const data = await resp.json();
      if (resp.ok) {
        setApplySuccess(true);
        onAddToast('Internship application submitted successfully!', 'success');
        setApplyForm({ name: '', email: '', phone: '', education: '' });
        setResumeData(null);
      } else {
        setApplyError(data.error || 'Failed to apply.');
        onAddToast(data.error || 'Apply failed', 'error');
      }
    } catch {
      setApplyError('Failed to communicate with the NGO database.');
    } finally {
      setSubmittingApply(false);
    }
  };

  const checkApplicationTracking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackEmail) return;

    setTrackingLoading(true);
    setHasTracked(true);
    try {
      const res = await fetch(`/api/internships/track?email=${encodeURIComponent(trackEmail.trim())}`);
      const data = await res.json();
      if (res.ok) {
        setTrackResults(data);
      } else {
        onAddToast(data.error || 'Failed to check status', 'error');
      }
    } catch {
      onAddToast('Tracking inquiry failed.', 'error');
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO CHARTER */}
      <section className="bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">NGO Internships 2026</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">Start Your Social Sector Apprenticeship</h1>
          <p className="text-sm sm:text-base text-slate-550 dark:text-zinc-350 max-w-xl mx-auto leading-relaxed font-normal">
            Gain certified exposure in public relations, tech management, and grassroots strategy. Apply for our curated 2-3 months structured internships.
          </p>
        </div>
      </section>

      {/* 2. DUAL LAYOUT: VACANCY LISTS & TRACKING PORTAL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Vacancies Listing (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">Active Internship Postings</h2>

          {loadingListings ? (
            <div className="space-y-4">
              {[1, 2].map(n => (
                <div key={n} className="h-32 bg-slate-50 dark:bg-zinc-900 animate-pulse rounded-2xl"></div>
              ))}
            </div>
          ) : listings.length === 0 ? (
            <div className="p-8 border border-dashed rounded-3xl text-center text-slate-400 font-mono text-xs">
              No vacancies are listed currently. Check back next week!
            </div>
          ) : (
            <div className="space-y-6">
              {listings.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300 space-y-4 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 dark:border-zinc-850 pb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">{job.title}</h3>
                      <span className="text-xs font-bold text-emerald-605 text-emerald-600 dark:text-emerald-400">{job.department}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/10 text-emerald-950 dark:bg-zinc-950 dark:text-emerald-300 border border-emerald-500/20">
                        <Briefcase className="h-3 w-3" />
                        {job.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-slate-105 text-slate-900 dark:bg-zinc-950 dark:text-zinc-300 border border-slate-200 uppercase font-mono">
                        <MapPin className="h-3 w-3" />
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-650 dark:text-zinc-350 font-normal leading-relaxed">
                    {job.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium text-slate-500 dark:text-zinc-400 pt-2">
                    <div>
                      <span className="text-slate-900 dark:text-white font-bold block mb-1 font-display">Target Eligibility:</span>
                      <ul className="list-disc list-inside space-y-0.5">
                        {job.requirements.slice(0, 3).map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                    <div>
                      <span className="text-slate-900 dark:text-white font-bold block mb-1 font-display">Primary Deliverables:</span>
                      <ul className="list-disc list-inside space-y-0.5">
                        {job.responsibilities.slice(0, 3).map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-zinc-850">
                    <span className="text-xs font-semibold text-slate-400">Open Vacancies: <strong className="text-emerald-650 dark:text-emerald-400 font-bold">{job.openings} spots</strong></span>
                    <button
                      onClick={() => handleApplyClick(job)}
                      className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 active:scale-95 transition-all shadow-md cursor-pointer font-display"
                      id={`apply-button-${job.id}`}
                    >
                      Fill Application Form
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Application Tracking Portal (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-50/50 dark:bg-zinc-900/40 border border-slate-100 dark:border-zinc-805 p-6 rounded-3xl space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-1.5 leading-tight font-display">
              <Search className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
              Recruitment Tracker
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Check real-time vetting stages from NayePankh recruiters here by searching your registered address.
            </p>

            <form onSubmit={checkApplicationTracking} className="space-y-2" id="tracking-search-form">
              <input
                required
                type="email"
                placeholder="Enter registered email"
                value={trackEmail}
                onChange={(e) => setTrackEmail(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-205 dark:border-zinc-800 bg-white dark:bg-zinc-950/40 py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="submit"
                disabled={trackingLoading}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-xs active:scale-95 transition-all text-center cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-700 font-display"
              >
                {trackingLoading ? 'Scanning records...' : 'Track My Interview Progress'}
              </button>
            </form>

            {hasTracked && (
              <div className="pt-2 animate-in slide-in-from-top-3 duration-200">
                <hr className="border-slate-100 dark:border-zinc-850 my-3" />
                {trackResults.length === 0 ? (
                  <div className="p-3 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 text-xs text-center rounded-xl font-medium border border-emerald-500/15">
                    No active application found for this email address. Please make sure to apply first!
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Linked Applications</span>
                    {trackResults.map((app) => {
                      const statusColors: Record<string, string> = {
                        applied: 'bg-emerald-500/10 text-emerald-605 dark:text-emerald-400 border-emerald-500/10',
                        reviewing: 'bg-teal-500/10 text-teal-650 dark:text-teal-400 border-teal-500/10',
                        shortlisted: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/10',
                        rejected: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/10',
                        offered: 'bg-green-500 text-white dark:bg-green-600 border-green-500'
                      };
                      return (
                        <div key={app.id} className="p-3 bg-white dark:bg-zinc-950 border border-slate-150 dark:border-zinc-850 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white block truncate max-w-[130px] font-display">{app.title}</span>
                            <span className="text-[10px] text-slate-400 font-medium font-mono">Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold border uppercase ${statusColors[app.status] || 'bg-slate-100'}`}>
                            {app.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </section>

      {/* 3. APPLICATION COMPOSER LAYER TRIGGERED VIA JOB CLICKS */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-xl border border-slate-200 rounded-3xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-250 dark:border-zinc-805">
            
            {/* Success Container */}
            {applySuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white font-display">Application Received!</h3>
                <p className="text-xs text-slate-550 dark:text-zinc-300 leading-relaxed max-w-sm mx-auto">
                  Thank you, <span className="font-bold text-slate-900 dark:text-white">{applyForm.name}</span>! Your CV has been successfully uploaded for the **{selectedJob.title}** program. You can track recruitment status on this page anytime.
                </p>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-6 py-2.5 bg-slate-950 text-white rounded-full text-xs font-bold pointer cursor-pointer dark:bg-emerald-600 hover:bg-emerald-700 font-display"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={submitApplication} className="p-6 sm:p-8 space-y-4 text-left" id="internship-apply-form">
                <div className="border-b border-slate-100 dark:border-zinc-850 pb-3 flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">Applicant Application</span>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white truncate max-w-[350px] font-display">{selectedJob.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xs font-bold bg-slate-50 dark:bg-zinc-800 p-1.5 rounded-lg cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                {applyError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl text-xs flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{applyError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="name-apply" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Full Name</label>
                  <input
                    id="name-apply"
                    name="name"
                    required
                    type="text"
                    value={applyForm.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="email-apply" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Email</label>
                    <input
                      id="email-apply"
                      name="email"
                      required
                      type="email"
                      value={applyForm.email}
                      onChange={handleInputChange}
                      placeholder="name@domain.com"
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="phone-apply" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Phone</label>
                    <input
                      id="phone-apply"
                      name="phone"
                      required
                      type="text"
                      value={applyForm.phone}
                      onChange={handleInputChange}
                      placeholder="Ex. +91 91122..."
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="education-apply" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Academic Qualification / Year of Study</label>
                  <input
                    id="education-apply"
                    name="education"
                    required
                    type="text"
                    value={applyForm.education}
                    onChange={handleInputChange}
                    placeholder="Ex. B.Tech Computer Science, 3rd Year"
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                {/* File Resume upload interface */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Upload Resume (PDF/Word under 2MB)</span>
                  <div className="relative border border-dashed border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-950/40 rounded-2xl p-4 text-center cursor-pointer transition-colors block">
                    <input
                      required
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                      id="resume-file-picker"
                    />
                    <div className="space-y-1 flex flex-col items-center">
                      <Upload className="h-6 w-6 text-slate-400 shrink-0" />
                      {resumeData ? (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-450 font-semibold animation-pulse">
                          <FileText className="h-4 w-4 shrink-0" />
                          <span className="truncate max-w-[200px]">{resumeData.fileName}</span>
                        </div>
                      ) : (
                        <div>
                          <span className="block text-xs font-bold text-slate-700 dark:text-zinc-300 font-display">Click to browse file</span>
                          <span className="block text-[10px] text-slate-450 font-medium font-mono">Accepting PDF, Docx files up to 2MB</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submittingApply}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white font-bold rounded-full text-xs shadow-md transition-all cursor-pointer font-display"
                  id="submit-applied-internship"
                >
                  {submittingApply ? 'Compressing resume & registering...' : 'Submit Final Application'}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

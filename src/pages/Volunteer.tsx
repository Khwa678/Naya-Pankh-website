import React, { useState } from 'react';
import { ShieldCheck, Heart, Calendar, FileText, Check, AlertCircle } from 'lucide-react';

interface VolunteerProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function Volunteer({ onAddToast }: VolunteerProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    motivation: '',
    availability: 'weekends' as 'weekdays' | 'weekends' | 'flexible'
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const availableSkills = [
    'Teaching Primary English',
    'Mathematics tutoring',
    'Graphic Designing & Canva',
    'Content/Blogs Copywriting',
    'Social Media Management',
    'Photography & Reels Editing',
    'Eco-plantation Logistics',
    'State Board Communications'
  ];

  const handleSkillToggle = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validation
    const phoneRegex = /^[+]?[0-9\s-]{10,13}$/;
    if (!formData.name.trim()) return setErrorMsg('Name cannot be left blank.');
    if (!formData.email.trim() || !formData.email.includes('@')) return setErrorMsg('Provide a valid email address.');
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) return setErrorMsg('Provide a valid phone number (around 10-12 digits).');
    if (selectedSkills.length === 0) return setErrorMsg('Please choose at least one volunteering skill.');
    if (formData.motivation.trim().length < 30) return setErrorMsg('Please describe your motivation in at least 30 characters.');

    setLoading(true);
    try {
      const resp = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          skills: selectedSkills
        })
      });

      const body = await resp.json();
      if (resp.ok) {
        setSubmitted(true);
        onAddToast('Volunteer application submitted successfully!', 'success');
      } else {
        setErrorMsg(body.error || 'Submission failed');
        onAddToast(body.error || 'Server rejected application', 'error');
      }
    } catch {
      setErrorMsg('Failed to connect to full-stack server endpoints.');
      onAddToast('Connection failure to API', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-6 animate-in zoom-in-95 duration-350 dark:bg-zinc-950 dark:text-gray-150">
        <div className="h-16 w-16 bg-emerald-500/10 text-emerald-600 rounded-full mx-auto flex items-center justify-center border border-emerald-500/20 shadow-md">
          <ShieldCheck className="h-8 w-8 text-emerald-500" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-display">Request Queued Successfully!</h1>
        <p className="text-sm text-slate-650 dark:text-zinc-300 leading-relaxed font-normal">
          Thank you, <span className="font-bold text-slate-900 dark:text-white">{formData.name}</span>! Our volunteer onboarding coordinator, Rohan, will review your selected skills (<span className="font-bold text-emerald-600">{selectedSkills.length} selected</span>) and schedule a short WhatsApp onboarding call within 48 hours.
        </p>
        <div className="p-4 bg-slate-50 dark:bg-zinc-900 rounded-2xl border border-slate-205 dark:border-zinc-805 text-left text-xs text-slate-500 space-y-1">
          <div className="font-extrabold uppercase tracking-wider text-slate-600 dark:text-zinc-400 mb-1">Application Record Overview:</div>
          <div>• **Registrant**: {formData.name} ({formData.email})</div>
          <div>• **Target Availability**: Weekly {formData.availability}</div>
          <div>• **Vetted Positions**: {selectedSkills.join(', ')}</div>
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', phone: '', motivation: '', availability: 'weekends' });
            setSelectedSkills([]);
          }}
          className="px-6 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 shadow-md hover:from-emerald-700 hover:to-teal-700 active:scale-95 transition-all cursor-pointer font-display"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO DESCRIPTION */}
      <section className="bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">Resource Mobilization</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">Become a Catalyst for Flight</h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-zinc-350 max-w-xl mx-auto leading-relaxed">
            Our centers operate entirely through skilled, empathetic mentors. Bring your weekend hours and mentor children in government labs.
          </p>
        </div>
      </section>

      {/* 2. MAIN ADMISSIONS MODULE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Helper Instructions Column (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl border border-slate-150 bg-white dark:border-zinc-900 dark:bg-zinc-900/30 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white font-display">Requirements to Enroll:</h2>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                  <Calendar className="h-4.5 w-4.5 animate-pulse" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-200">Time Commitment</span>
                  <span className="block text-xs text-slate-500 dark:text-zinc-400">At least 4 weekend hours weekly to maintain kids program continuity.</span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-lg bg-teal-500/15 text-teal-650 flex items-center justify-center shrink-0">
                  <FileText className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-200">Age Barrier</span>
                  <span className="block text-xs text-slate-500 dark:text-zinc-400">Minimum 16 years of age with basic language fluency in English/Hindi.</span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/15 text-emerald-650 flex items-center justify-center shrink-0">
                  <Heart className="h-4.5 w-4.5 text-emerald-500" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-200">Vetted Check</span>
                  <span className="block text-xs text-slate-500 dark:text-zinc-400 font-normal">All student mentors undergo reference and documentation review.</span>
                </div>
              </div>
            </div>
            
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/15 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs leading-relaxed font-semibold">
              **Note**: We do not charge volunteer fees. Beware of fake sites claiming fee requirements under the name of NayePankh.
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Registration Form (7 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white dark:bg-zinc-900 p-6 sm:p-8 border border-slate-100 dark:border-zinc-805 rounded-3xl shadow-sm space-y-6" id="volunteer-registration-form">
          <div className="border-b border-slate-100 dark:border-zinc-800 pb-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Volunteer Intake Form 2026</h2>
            <p className="text-xs text-slate-450 mt-0.5">Please provide authentic answers to speed up coordination loops.</p>
          </div>

          {/* Validation Banner */}
          {errorMsg && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">FullName</label>
              <input
                id="name"
                name="name"
                required
                type="text"
                placeholder="Ex. Meera Rawat"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950/40 py-2.5 px-3 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">Email Address</label>
              <input
                id="email"
                name="email"
                required
                type="email"
                placeholder="meera@domain.com"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950/40 py-2.5 px-3 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">Contact Phone Number</label>
              <input
                id="phone"
                name="phone"
                required
                type="text"
                placeholder="Ex. +91 9312154560"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950/40 py-2.5 px-3 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="availability" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">Target Availability</label>
              <select
                id="availability"
                name="availability"
                value={formData.availability}
                onChange={handleInputChange}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950/40 py-2.5 px-3 focus:ring-1 focus:ring-emerald-500 focus:outline-none cursor-pointer"
              >
                <option value="weekends">Saturdays & Sundays (Preferred)</option>
                <option value="weekdays">Weekdays (Mornings)</option>
                <option value="flexible">Completely Flexible Schedules</option>
              </select>
            </div>
          </div>

          {/* Skill Sets Boxes Check grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-305 uppercase block">Choose Your Skill Sets (Multi-select)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {availableSkills.map((skill) => {
                const checked = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleSkillToggle(skill)}
                    className={`flex items-center gap-2 px-3 py-2 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950 font-semibold dark:bg-emerald-950/30 dark:text-emerald-250'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600 dark:border-zinc-800 dark:hover:bg-zinc-900/40 dark:text-zinc-300'
                    }`}
                  >
                    <div className={`h-4 w-4 rounded flex items-center justify-center border ${checked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-zinc-750'}`}>
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Motivation field */}
          <div className="space-y-1.5">
            <label htmlFor="motivation" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block font-display">Why do you want to join NayePankh?</label>
            <textarea
              id="motivation"
              name="motivation"
              required
              rows={4}
              placeholder="Ex. I believe digital capabilities create immediate structural leaps. Having worked in React and computing, I want to lead our weekend state literacy drives to..."
              value={formData.motivation}
              onChange={handleInputChange}
              className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950/40 py-2.5 px-3 focus:ring-1 focus:ring-emerald-500 focus:outline-none placeholder:text-gray-400"
            ></textarea>
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>Must describe in at least 30 characters</span>
              <span>{formData.motivation.length} characters</span>
            </div>
          </div>

          {/* Action button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 hover:scale-[1.01] active:scale-95 transition-all text-sm shadow-md cursor-pointer font-display"
            id="volunteer-submit-button"
          >
            {loading ? 'Validating Application & Registering...' : 'Submit Voluntary Application Now'}
          </button>

        </form>

      </section>

    </div>
  );
}

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ContactProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function Contact({ onAddToast }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // FAQ Accordion indexing state
  const [oppenedFaq, setOpenedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is NayePankh Foundation a registered Section 8 entity?',
      a: 'Yes! NayePankh Foundation is registered as an official Section-8 non-profit organization with the Ministry of Corporate Affairs, Government of India. We are strictly audited annually, and hold valid 12A and 80G certificates.'
    },
    {
      q: 'How can I avail the 80G tax benefit certificate?',
      a: 'When you donate through our online platform, you can opt to specify your PAN ID. Our system automatically records this, registers the transaction with the income tax portal, and lets you generate an official tax certificate. You also receive deep ledger backups on email.'
    },
    {
      q: 'Can I donate physical assets like older computers and laptops?',
      a: 'Absolutely! Our biggest educational limitation is hardware supply. If you possess older corporate laptops or operational computers in good working conditions, please reach out to our Dwarka center directly at contact@nayepankh.org to arrange free courier pickups.'
    },
    {
      q: 'How can I verify that my contribution actually reached the ground children?',
      a: 'We publish "Desks-from-Debris" construction grids and "Bridge-IT Classroom" spreadsheets showing student headcounts, photos, and exact physical GPS coordinates of deployed benches. Individual donors can even schedule weekend visits to our municipal classrooms.'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      return setErrorMsg('Please complete all message blocks.');
    }

    setLoading(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await resp.json();
      if (resp.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        onAddToast('Message received! We will follow up soon.', 'success');
      } else {
        setErrorMsg(data.error || 'Failed to submit.');
      }
    } catch {
      setErrorMsg('Failed to establish backend sync connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-16 pb-20 dark:bg-zinc-950 dark:text-gray-150 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO DESC */}
      <section className="bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">Connect with NayePankh</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">Get in Touch with our Teams</h1>
          <p className="text-sm sm:text-base text-slate-550 max-w-xl mx-auto leading-relaxed dark:text-zinc-350 font-normal">
            Have questions about CSR funding channels, event bookings, or planning laptop pickups? Message our coordination office.
          </p>
        </div>
      </section>

      {/* 2. DUAL INTERFACES: CONTACT INFO + MAP & DESK */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Col: Contacts & Maps (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="bg-slate-50/50 dark:bg-zinc-900/30 p-6 rounded-3xl border border-slate-100 dark:border-zinc-805 space-y-6 flex-1">
            <h2 className="text-lg font-black text-slate-900 dark:text-white font-display">NGO Central Command Channels</h2>
            
            <div className="space-y-4 text-xs font-semibold text-slate-650 dark:text-zinc-300">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-650 dark:text-emerald-400 mt-0.5 shrink-0 animate-pulse" />
                <div>
                  <span className="block text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1 font-mono">Office Location</span>
                  <span className="text-slate-700 dark:text-zinc-300">Registered Dwarka Sector 10 Basti, New Delhi - 110075, India</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-650 dark:text-emerald-400 shrink-0" />
                <div>
                  <span className="block text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1 font-mono">Coordinators Calls</span>
                  <span className="text-slate-700 dark:text-zinc-300 font-mono">+91 9312154560</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-650 dark:text-emerald-400 shrink-0" />
                <div>
                  <span className="block text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1 font-mono">Direct Enquiries</span>
                  <span className="text-slate-700 dark:text-zinc-300 font-mono">contact@nayepankh.org</span>
                </div>
              </div>
            </div>

            {/* Premium Simulated interactive Map */}
            <div className="rounded-2xl border border-slate-200 overflow-hidden dark:border-zinc-805 h-44 relative bg-slate-50 flex items-center justify-center shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#334155_1px,transparent_1px)]"></div>
              <div className="relative text-center p-4 space-y-2 z-10 animate-in fade-in">
                <MapPin className="h-6 w-6 text-emerald-600 mx-auto animate-bounce" />
                <span className="block text-xs font-extrabold text-slate-800 dark:text-white font-display">Delhi Dwarka Sector-10 Hub</span>
                <span className="block text-[10px] text-slate-450 max-w-xs mx-auto">Click to open directions route on direct Google Maps page</span>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="absolute inset-0 bg-transparent"
              ></a>
            </div>
          </div>
        </div>

        {/* Right Col: validated message form (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-zinc-805 shadow-sm flex flex-col justify-center">
          
          {success ? (
            <div className="p-8 text-center space-y-4 animate-in zoom-in-95 duration-250">
              <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">Message Dispatched!</h2>
              <p className="text-xs text-slate-550 dark:text-zinc-300 max-w-xs mx-auto leading-relaxed">
                Thank you for reaching out. A copy of your inquiry ledger has been categorized and forwarded onto President Prashant&apos;s desk. We will respond within 24 working hours.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full text-xs font-bold shadow-md cursor-pointer font-display"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-feedback-submit-form">
              <div className="pb-3 border-b border-slate-100 dark:border-zinc-855">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Dispatch Message Desk</h3>
                <p className="text-xs text-slate-450 mt-0.5 font-medium">Connect with NayePankh Executive officers immediately.</p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl text-xs flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name-con" className="text-[10px] font-bold text-slate-500 dark:text-zinc-350 uppercase tracking-wider block font-mono">Your Name</label>
                  <input
                    id="name-con"
                    name="name"
                    required
                    type="text"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-55/40 dark:bg-zinc-950/30 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email-con" className="text-[10px] font-bold text-slate-500 dark:text-zinc-350 uppercase tracking-wider block font-mono">Your Email Address</label>
                  <input
                    id="email-con"
                    name="email"
                    required
                    type="email"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-55/40 dark:bg-zinc-950/30 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sub-con" className="text-[10px] font-bold text-slate-500 dark:text-zinc-350 uppercase tracking-wider block font-mono">Message Subject</label>
                <input
                  id="sub-con"
                  name="subject"
                  required
                  type="text"
                  placeholder="Ex. Corporate Laptop Donations Sponsorship"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-55/40 dark:bg-zinc-950/30 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="msg-con" className="text-[10px] font-bold text-slate-500 dark:text-zinc-350 uppercase tracking-wider block font-mono">Detailed Message Context</label>
                <textarea
                  id="msg-con"
                  name="message"
                  required
                  rows={4}
                  placeholder="Explain details of inquiry..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-55/40 dark:bg-zinc-950/30 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-bold rounded-full text-xs active:scale-95 disabled:opacity-50 transition-all text-center cursor-pointer tracking-wider uppercase font-display"
                id="contact-submit-button"
              >
                {loading ? 'Transmitting message...' : 'Dispatch Message Securely'}
              </button>
            </form>
          )}

        </div>
      </section>

      {/* 3. FAQ ACCORDION DECK */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <HelpCircle className="h-8 w-8 text-emerald-650 dark:text-emerald-400 mx-auto" />
          <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">Frequently Audited Questions</h2>
          <p className="text-xs text-slate-450 font-medium">Everything donors and volunteers need to know before collaborating.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = oppenedFaq === idx;
            return (
              <div
                key={idx}
                className="border border-slate-150 dark:border-zinc-850 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenedFaq(isOpen ? null : idx)}
                  className="w-full py-4 px-5 text-left flex justify-between items-center bg-slate-50/50 dark:bg-zinc-900/50 hover:bg-slate-100/40 dark:hover:bg-zinc-950/30 transition-all cursor-pointer font-display"
                  id={`faq-accordion-toggle-${idx}`}
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{faq.q}</span>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-emerald-600 shrink-0" /> : <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="p-5 text-xs sm:text-sm text-slate-500 dark:text-zinc-350 leading-relaxed font-normal bg-white dark:bg-zinc-900 border-t border-slate-100 dark:border-zinc-850 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}

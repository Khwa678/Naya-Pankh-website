import React, { useState } from 'react';
import { 
  Award, ShieldCheck, ShieldAlert, Search, RefreshCw, 
  MapPin, Calendar, Clock, ArrowRight, User 
} from 'lucide-react';

interface VerifiedCert {
  id: string;
  recipient: string;
  role: 'Volunteer' | 'Intern';
  hours: number;
  issueDate: string;
  program: string;
  status: 'valid' | 'revoked' | 'expired';
}

export default function CertificateVerification() {
  const [certId, setCertId] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<VerifiedCert | null>(null);

  // Database of preloaded verified certificates
  const certDb: Record<string, VerifiedCert> = {
    "NP-VOL-2026-1049": {
      id: "NP-VOL-2026-1049",
      recipient: "Meera Nair",
      role: "Volunteer",
      hours: 45,
      issueDate: "2026-05-30",
      program: "Primary English Teaching",
      status: "valid"
    },
    "NP-INT-2026-1049": {
      id: "NP-INT-2026-1049",
      recipient: "Shreya Gupta",
      role: "Intern",
      hours: 120,
      issueDate: "2026-06-12",
      program: "Social Media & Growth",
      status: "valid"
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;

    setLoading(true);
    setSearched(false);
    
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
      const match = certDb[certId.trim().toUpperCase()];
      if (match) {
        setResult(match);
      } else {
        setResult(null);
      }
    }, 900);
  };

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO SECTION */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Integrity Verification
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-905 dark:text-white pb-1 font-display">
            Certificate & Credentials Verification Portal
          </h1>
          <p className="text-sm text-slate-505 dark:text-zinc-450 max-w-xl mx-auto leading-relaxed">
            Verify official NayePankh Foundation certificates. Enter the Certificate ID located at the bottom-left coordinate of your documents.
          </p>
        </div>
      </section>

      {/* SEARCH AND VERIFY MODULE */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* L: Search tool (5 cols) */}
          <div className="md:col-span-12 bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-lg font-black text-slate-905 dark:text-white font-display">Verify Official Recipient Code</h2>
              <p className="text-xs text-slate-455">Example credentials codes for testing: <strong className="text-[#008080] font-mono">NP-VOL-2026-1049</strong> or <strong className="text-[#008080] font-mono">NP-INT-2026-1049</strong></p>
            </div>

            <form onSubmit={handleVerify} className="flex gap-3" id="certificate-verify-form">
              <input
                required
                type="text"
                placeholder="Ex. NP-VOL-2026-1049"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                className="flex-1 text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-3 px-4 outline-none font-extrabold uppercase tracking-widest font-mono text-center focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="py-3 px-6 bg-[#008080] hover:bg-emerald-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all flex items-center justify-center gap-1.5 font-display shadow cursor-pointer shrink-0"
              >
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                {loading ? 'Querying...' : 'Verify Trace'}
              </button>
            </form>

            {/* RESULTS STATE PANEL */}
            {searched && (
              <div className="pt-4 border-t border-slate-100 dark:border-zinc-850 animate-in fade-in duration-300">
                {result ? (
                  <div className="p-6 bg-emerald-500/10 border border-emerald-555/20 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
                    <div className="space-y-4 text-center sm:text-left">
                      <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <span className="p-1 rounded bg-emerald-500 text-white">
                          <ShieldCheck className="h-4.5 w-4.5" />
                        </span>
                        <span className="text-xs font-black text-emerald-800 dark:text-emerald-400 font-mono uppercase tracking-wider">
                          VALID & CERTIFIED CO-OP RECORD
                        </span>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-450 font-mono">{result.role.toUpperCase()} PATH RECIPIENT</span>
                        <h4 className="text-lg font-black text-slate-900 dark:text-white font-display leading-tight">{result.recipient}</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-350">
                          Granted for completing: <strong>{result.program}</strong> Program.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-500 pt-2 border-t border-emerald-500/10">
                        <div>
                          <span>Verified Hours:</span>
                          <strong className="text-slate-800 dark:text-white block">{result.hours} hours logged</strong>
                        </div>
                        <div>
                          <span>Issue Date:</span>
                          <strong className="text-slate-800 dark:text-white block">{result.issueDate}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-center gap-2 p-4 bg-white dark:bg-zinc-950 border rounded-2xl">
                      {/* Interactive mock QR UI */}
                      <div className="h-24 w-24 bg-slate-50 dark:bg-zinc-900 border flex flex-col items-center justify-center p-1 font-mono text-[6px] text-slate-400 select-none relative">
                        {/* Mock QR grid squares using css */}
                        <div className="grid grid-cols-5 gap-1.5 w-16 h-16 opacity-75">
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div></div>
                          <div></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div className="bg-slate-900 dark:bg-zinc-300"></div>
                          <div className="bg-slate-900 dark:bg-zinc-305"></div>
                        </div>
                        <span className="text-[5px] mt-1 text-slate-450 block font-mono">NP-SECURE QR</span>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-slate-450 uppercase">Verified Secure</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-rose-500/10 border border-rose-555/20 rounded-2xl text-center space-y-3">
                    <div className="h-10 w-10 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center mx-auto">
                      <ShieldAlert className="h-6 w-6" />
                    </div>
                    <div className="space-y-1 text-rose-900 dark:text-rose-300">
                      <h4 className="text-sm font-extrabold font-display">Credential ID Not Found</h4>
                      <p className="text-xs text-rose-600/80">
                        The entered identification string did not resolve against NayePankh&apos;s cryptographic audit ledger. Ensure spelling matches exactly.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}

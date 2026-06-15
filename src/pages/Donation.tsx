import React, { useState } from 'react';
import { Heart, Award, ShieldCheck, HelpCircle, Activity, Sparkles, AlertCircle, Copy, Check } from 'lucide-react';

interface DonationProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function Donation({ onAddToast }: DonationProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(2500);
  const [customAmount, setCustomAmount] = useState('2500');
  const [selectedProgram, setSelectedProgram] = useState<'education' | 'women_empowerment' | 'environment' | 'general'>('education');
  
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Simulated transaction phases
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'simulating' | 'receipt'>('details');
  const [savedReceiptData, setSavedReceiptData] = useState<any | null>(null);

  const presets = [1000, 2500, 5000, 10000];

  const getActiveAmount = (): number => {
    if (selectedPreset === 'custom') {
      const amt = parseFloat(customAmount);
      return isNaN(amt) ? 0 : amt;
    }
    return selectedPreset;
  };

  // Real-time Impact Calculator (Highly premium feature requested in Specifications)
  const calculateImpact = (amount: number) => {
    return {
      computerLessonsHrs: Math.floor(amount / 50),
      nutritiousMeals: Math.floor(amount / 40),
      treesSown: Math.floor(amount / 120),
      upcycledPlasticKgs: Math.floor(amount / 8),
      taxExemptionBenefit: Math.floor(amount / 2),
    };
  };

  const activeAmount = getActiveAmount();
  const impact = calculateImpact(activeAmount);

  const startCheckoutSimulation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeAmount <= 0) {
      onAddToast('Please nominate a donation amount greater than 0.', 'error');
      return;
    }
    if (!isAnonymous && !donorName.trim()) {
      onAddToast('Enter donor full name for tax accounting receipts.', 'error');
      return;
    }
    if (!donorEmail.trim() || !donorEmail.includes('@')) {
      onAddToast('Provide a valid email destination.', 'error');
      return;
    }

    setCheckoutStep('simulating');
    
    // Simulate payment clearing latency
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const resp = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName: isAnonymous ? 'Anonymous' : donorName.trim(),
          donorEmail: donorEmail.trim().toLowerCase(),
          amount: activeAmount,
          program: selectedProgram,
          paymentMethod: 'Simulated Card/UPI Endpoint',
          isAnonymous,
          message: panNumber ? `PAN Verification Number: ${panNumber.toUpperCase()}` : undefined
        })
      });

      const body = await resp.json();
      if (resp.ok) {
        setSavedReceiptData({
          receiptId: 'NP-' + Math.floor(10000000 + Math.random() * 90000000),
          donorName: isAnonymous ? 'Anonymous Pathmaker' : donorName,
          donorEmail: donorEmail,
          pan: panNumber ? panNumber.toUpperCase() : 'N/A (No receipt claim requested)',
          amount: activeAmount,
          program: selectedProgram === 'education' ? 'Child Bridge-IT Laptop Classrooms' : selectedProgram === 'women_empowerment' ? 'Dwarka Seamstress collective' : selectedProgram === 'environment' ? 'GreenWings local afforestations' : 'General operational pool',
          date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
        });
        setCheckoutStep('receipt');
        onAddToast('Transaction completed! Tax certificate ready.', 'success');
      } else {
        onAddToast(body.error || 'Failed donation transaction', 'error');
        setCheckoutStep('details');
      }
    } catch {
      onAddToast('Simulation network failure.', 'error');
      setCheckoutStep('details');
    }
  };

  const copyReceiptID = () => {
    if (!savedReceiptData) return;
    navigator.clipboard.writeText(savedReceiptData.receiptId);
    setIsCopied(true);
    onAddToast('Receipt ID copied to clipboard!', 'info');
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (checkoutStep === 'simulating') {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-4 animate-in fade-in duration-300 dark:bg-zinc-950 dark:text-gray-150">
        <div className="relative h-20 w-20 mx-auto animate-pulse">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100 dark:border-zinc-850"></div>
          <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"></div>
        </div>
        <h2 className="text-xl font-black font-display">Interfacing Secure Sandbox Gateway...</h2>
        <p className="text-xs text-slate-400">Please do not refresh nor navigate away from donation gateway during compliance check.</p>
      </div>
    );
  }

  if (checkoutStep === 'receipt' && savedReceiptData) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 space-y-8 animate-in zoom-in-95 duration-350 dark:bg-zinc-950 dark:text-gray-150">
        <div className="text-center space-y-2">
          <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 mx-auto flex items-center justify-center border border-emerald-500/20 animate-bounce">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white font-display">Tax-exempt Transaction Completed!</h1>
          <p className="text-sm text-slate-500 dark:text-zinc-300">Your direct funding helps construct local state schools setups instantly.</p>
        </div>

        {/* 80G Premium Certificate rendering template */}
        <div className="bg-gradient-to-tr from-emerald-500/5 to-teal-500/5 dark:from-zinc-900 dark:to-zinc-900 border-2 border-slate-200/50 dark:border-zinc-805 p-6 sm:p-10 rounded-3xl relative overflow-hidden space-y-6 shadow-xl animate-in fade-in" id="donation-receipt-card">
          <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-2xl"></div>
          
          <div className="flex justify-between items-start border-b border-slate-250 pb-4">
            <div>
              <span className="block text-[8px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450">Official Section 80G Certificate</span>
              <span className="text-lg font-bold text-slate-950 dark:text-white font-display">NayePankh Foundation</span>
              <span className="block text-[8px] text-slate-400">Gov. Regd NGO • 80G Tax Exclusion Claimable</span>
            </div>
            <span className="text-emerald-600 dark:text-emerald-400 font-black text-lg font-mono">₹{savedReceiptData.amount.toLocaleString()}</span>
          </div>

          <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs leading-normal">
            <div>
              <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Donor Identity</span>
              <strong className="text-slate-900 dark:text-white">{savedReceiptData.donorName}</strong>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Email Track</span>
              <span className="font-mono text-slate-900 dark:text-white truncate block max-w-[150px]">{savedReceiptData.donorEmail}</span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Vested Program Portfolio</span>
              <strong className="text-slate-900 dark:text-white">{savedReceiptData.program}</strong>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Pan Registration ID</span>
              <strong className="text-slate-900 dark:text-white font-mono uppercase">{savedReceiptData.pan}</strong>
            </div>
          </div>

          <hr className="border-dashed border-slate-200/40 dark:border-zinc-800" />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 text-xs font-medium text-slate-400">
            <div>
              <span>Receipt Ref ID:</span>
              <div className="flex items-center gap-1.5 pt-1">
                <strong className="text-slate-950 dark:text-white font-mono">{savedReceiptData.receiptId}</strong>
                <button onClick={copyReceiptID} className="p-1 bg-slate-50 dark:bg-zinc-800 rounded hover:text-emerald-600 text-slate-450 cursor-pointer">
                  {isCopied ? <Check className="h-3 w-3 text-emerald-550" /> : <Copy className="h-3 w-3" />}
                </button>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="h-10 w-28 border border-dashed border-emerald-500/20 bg-emerald-500/5 mx-auto rounded flex items-center justify-center font-serif text-[10px] tracking-widest text-emerald-600 font-bold">
                PRASHANT S.
              </div>
              <span className="block text-[9px] text-slate-450 mt-1 uppercase font-semibold">Authorized Signature</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              setCheckoutStep('details');
              setDonorName('');
              setDonorEmail('');
              setPanNumber('');
            }}
            className="px-6 py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-full text-xs font-bold shadow-md active:scale-95 transition-all text-center cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-700"
          >
            Sponsor Another Classroom Program
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20 dark:bg-zinc-950 dark:text-gray-150 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO DESC */}
      <section className="bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">80G Tax Excluded</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white font-display">Give Flight to Classroom Desks</h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-zinc-355 max-w-xl mx-auto leading-relaxed">
            Your funding converts directly into upcycled plastic desks, high-speed libraries, or seamstress startup items.
          </p>
        </div>
      </section>

      {/* 2. DUAL ACTIONS: CALCULATOR (LEFT) & FORM (RIGHT) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Col: Real-Time Impact Calculator (5 cols) */}
        <div className="lg:col-span-5 bg-slate-50/50 dark:bg-zinc-900/30 p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-zinc-805 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-650 dark:text-emerald-400 block font-mono">Calculator Engine</span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight font-display">Your Direct Contribution Outcomes</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400">See what we construct on fields based on your exact funding value.</p>
          </div>

          <div className="p-4 bg-white dark:bg-zinc-950 border border-slate-250 rounded-2xl text-center space-y-1 font-mono shadow-sm">
            <span className="text-[10px] text-slate-400 font-extrabold block uppercase tracking-widest">Active Allocation</span>
            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">₹{activeAmount.toLocaleString()}</span>
          </div>

          {/* Interactive scales */}
          <div className="space-y-4 flex-1 pt-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                {impact.computerLessonsHrs}
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900 dark:text-white font-display">Hours of IT Computer Lessons</span>
                <span className="block text-[10px] text-slate-400">Hours of hardware operations funded.</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-teal-500/10 text-teal-600 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                {impact.nutritiousMeals}
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900 dark:text-white font-display">Nutritious Hot Meals Served</span>
                <span className="block text-[10px] text-slate-400 font-mono">School morning nutritious plates.</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-emerald-500/10 text-emerald-650 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                {impact.treesSown}
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900 dark:text-white font-display">Local Wood sapling Plantations</span>
                <span className="block text-[10px] text-slate-400">Long term forest seeds.</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-teal-500/10 text-teal-600 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                {impact.upcycledPlasticKgs}kg
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900 dark:text-white font-display">PET Waste Upcycled Desks</span>
                <span className="block text-[10px] text-slate-400">Amount of plastics molded to benches.</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/15 text-emerald-900 dark:text-emerald-300 rounded-xl text-xs font-semibold leading-relaxed">
            **Pan Tax Exclusion Benefit**: Claim an immediate tax exemption of ₹{impact.taxExemptionBenefit.toLocaleString()} on 80G filings.
          </div>
        </div>

        {/* Right Col: Checkout interactive form (7 cols) */}
        <form onSubmit={startCheckoutSimulation} className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6" id="donation-checkout-form">
          <div className="pb-3 border-b border-slate-100 dark:border-zinc-855">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Exclusion Funding Gateway 2026</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">Choose a preset block or nominate a custom amount.</p>
          </div>

          {/* Amount Presets Grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-350 uppercase tracking-wider block">Select Donation Amount (₹)</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {presets.map((amt) => {
                const checked = selectedPreset === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedPreset(amt);
                      setCustomAmount(amt.toString());
                    }}
                    className={`py-2 px-3 justify-center text-center font-bold rounded-xl text-xs transition-all border cursor-pointer ${
                      checked
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow font-display'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600 dark:border-zinc-800 dark:hover:bg-zinc-950/40 dark:text-zinc-300'
                    }`}
                  >
                    ₹{amt.toLocaleString()}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedPreset('custom')}
                className={`py-2 px-3 justify-center text-center font-bold rounded-xl text-xs transition-all border cursor-pointer text-nowrap select-none ${
                  selectedPreset === 'custom'
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow font-display'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600 dark:border-zinc-800 dark:hover:bg-zinc-950/40 dark:text-zinc-300'
                }`}
              >
                Other (Custom)
              </button>
            </div>
          </div>

          {/* Custom amount input slot */}
          {selectedPreset === 'custom' && (
            <div className="space-y-1.5 animate-in slide-in-from-top-2 duration-150">
              <label htmlFor="custom-amount-input" className="text-xs font-bold text-slate-500 dark:text-zinc-350 uppercase">Specify Custom Amount (₹)</label>
              <input
                id="custom-amount-input"
                required
                type="number"
                min={100}
                placeholder="Enter amount (Min ₹100)"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          )}

          {/* Program Allocation toggle selection */}
          <div className="space-y-1.5">
            <label htmlFor="program-allocation-selector" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">Program Portfolio Allocation</label>
            <select
              id="program-allocation-selector"
              value={selectedProgram}
              onChange={(e: any) => setSelectedProgram(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-805 bg-slate-50 dark:bg-zinc-950 py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="education">Bridge-IT Laptops Classrooms (Primary Education)</option>
              <option value="women_empowerment">Dwarka Seamstress Startup kits (Women Empowerment)</option>
              <option value="environment">Desks-from-Debris (Ecology Preservation)</option>
              <option value="general">NGO General Operations Pool (High Priority Nodes)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="donor-name-field" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block animate-in">Donor Registered Name</label>
              <input
                id="donor-name-field"
                disabled={isAnonymous}
                required={!isAnonymous}
                type="text"
                placeholder={isAnonymous ? 'Anonymous Pathmaker' : 'Enter billing name'}
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-955 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-50"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="donor-email-field" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">Receipt Target Email</label>
              <input
                id="donor-email-field"
                required
                type="email"
                placeholder="name@domain.com"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
            <div className="space-y-1.5">
              <label htmlFor="pan-id-field" className="text-xs font-bold text-slate-500 dark:text-zinc-300 uppercase block">PAN Identification (Optional, 80G Claim)</label>
              <input
                id="pan-id-field"
                type="text"
                maxLength={10}
                placeholder="Ex. ABCDE1234F"
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-955 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-555 uppercase font-mono"
              />
            </div>

            <div className="flex items-center gap-2 py-4">
              <input
                type="checkbox"
                id="is-anonymous-checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <label htmlFor="is-anonymous-checkbox" className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                Hide my identity representation (Donate Anonymously)
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white rounded-full font-bold text-xs shadow-md hover:scale-[1.01] active:scale-95 transition-all text-center cursor-pointer uppercase tracking-wider font-display"
            id="donation-checkout-submit"
          >
            Authorize Simulated Transaction (₹{activeAmount.toLocaleString()})
          </button>
        </form>

      </section>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  Heart, Sparkles, AlertCircle, Calendar, Users, 
  MapPin, CheckCircle, Shield, CreditCard, ChevronRight, User
} from 'lucide-react';

interface Campaign {
  id: string;
  title: string;
  description: string;
  goal: number;
  raised: number;
  banner: string;
  category: string;
  location: string;
  donorsCount: number;
  daysLeft: number;
}

interface FundraisingCampaignsProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function FundraisingCampaigns({ onAddToast }: FundraisingCampaignsProps) {
  // Mock data of Active Campaigns
  const campaigns: Campaign[] = [
    {
      id: "camp-01",
      title: "Digital Smart Lab Classrooms for 10 Rural Schools",
      description: "Equipping rural primary schools in Uttarakhand with sturdy computing hardware, keyboards, software servers, and specialized primary mathematics curricula.",
      goal: 25000,
      raised: 18750,
      banner: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800",
      category: "digital-education",
      location: "Uttarakhand Hill States",
      donorsCount: 340,
      daysLeft: 18
    },
    {
      id: "camp-02",
      title: "Winter Blankets & Thermal Protection Drive 2026",
      description: "Our annual program to insulate homeless people and rural slumbords from lethal freezing drafts during the severe local winter climates.",
      goal: 15400,
      raised: 12100,
      banner: "https://images.unsplash.com/photo-1515847049296-a281d6401047?auto=format&fit=crop&q=80&w=800",
      category: "rural-relief",
      location: "Uttar Pradesh Slum Borders",
      donorsCount: 220,
      daysLeft: 5
    },
    {
      id: "camp-03",
      title: "Support Hygienic Girls Sanitary Kits for High Schools",
      description: "Improving retention rates of rural high school girls by deploying clean sanitary pad dispensers and conducting direct health-hygiene circles.",
      goal: 8000,
      raised: 4800,
      banner: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      category: "health-hygiene",
      location: "Delhi NCR State Districts",
      donorsCount: 112,
      daysLeft: 24
    }
  ];

  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  
  // Multi-step Donation Form States
  const [donateStep, setDonateStep] = useState(1); // Steps 1, 2, 3
  const [paymentForm, setPaymentForm] = useState({
    amount: '30',
    campaignId: 'camp-01',
    name: '',
    email: '',
    pan: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [submitting, setSubmitting] = useState(false);

  // Triggering donations
  const handleDonationAmountClick = (amt: string) => {
    setPaymentForm(prev => ({ ...prev, amount: amt }));
  };

  const handleNextStep = (e: React.MouseEvent) => {
    e.preventDefault();
    if (donateStep === 1) {
      if (!paymentForm.campaignId) {
        onAddToast('Please choose an active campaign.', 'error');
        return;
      }
      setDonateStep(2);
    } else if (donateStep === 2) {
      if (!paymentForm.name.trim() || !paymentForm.email.trim()) {
        onAddToast('Please complete name and contact email fields.', 'error');
        return;
      }
      setDonateStep(3);
    }
  };

  const handleBackStep = () => {
    setDonateStep(prev => Math.max(1, prev - 1));
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentForm.cardNumber || paymentForm.cardNumber.length < 16) {
      onAddToast('Please fill in a valid simulated 16-digit credit card.', 'error');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onAddToast(`Donation of $${paymentForm.amount} received successfully! Receipt dispatched to ${paymentForm.email}.`, 'success');
      // Update our temporary local campaign raise metric!
      const targetCamp = campaigns.find(c => c.id === paymentForm.campaignId);
      if (targetCamp) {
        targetCamp.raised += parseInt(paymentForm.amount);
      }
      // Reset
      setDonateStep(1);
      setSelectedCampaign(null);
      setPaymentForm({
        amount: '30',
        campaignId: 'camp-01',
        name: '',
        email: '',
        pan: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
      });
    }, 1500);
  };

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO SECTION */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Empower Local Outreach
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-990 dark:text-white pb-1 font-display">
            Active Fundraising Campaigns
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Support NayePankh Foundation campaigns. Ensure that primary educational labs, warm blanket insulation, and hygiene centers reach local villages directly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* L: ACTIVE CAMPAIGNS SHEETS (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {campaigns.map((camp) => {
              const percentage = Math.min(100, Math.floor((camp.raised / camp.goal) * 100));

              return (
                <div 
                  key={camp.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row hover:shadow-md transition-all"
                >
                  <img 
                    src={camp.banner} 
                    alt={camp.title}
                    referrerPolicy="no-referrer"
                    className="w-full md:w-64 h-48 md:h-auto object-cover shrink-0" 
                  />
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded text-[8px] font-extrabold font-mono uppercase bg-emerald-500/10 text-emerald-600">
                          {camp.category}
                        </span>
                        <span className="text-[10px] text-slate-450 font-mono flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {camp.location}
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight font-display">
                        {camp.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-normal">
                        {camp.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-850">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-mono font-bold">
                          <span className="text-[#008080]">Raised: ${camp.raised.toLocaleString()}</span>
                          <span className="text-slate-450">Goal: ${camp.goal.toLocaleString()} ({percentage}%)</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-zinc-850 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[#008080] to-emerald-500" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 flex-wrap text-xs text-slate-500 font-mono mt-2">
                        <span>Donors: <strong>{camp.donorsCount}</strong></span>
                        <span>Days remaining: <strong className="text-rose-500">{camp.daysLeft} days</strong></span>
                        <button
                          onClick={() => {
                            setSelectedCampaign(camp);
                            setPaymentForm(prev => ({ ...prev, campaignId: camp.id }));
                            onAddToast(`Assigned ${camp.title} to current checkout.`, 'info');
                          }}
                          className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-[#008080] hover:scale-105 active:scale-95 text-white text-[10px] font-extrabold rounded-full font-display cursor-pointer transition-all uppercase tracking-wide"
                        >
                          Contribute Now →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* R: MULTI-STEP CHECKOUT WIDGET (4 cols) */}
          <div className="lg:col-span-4 self-sticky top-20 bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-6 rounded-3xl shadow-md space-y-6">
            <div className="pb-3 border-b border-slate-105 dark:border-zinc-850">
              <span className="text-[10px] font-bold font-mono text-[#008080] uppercase tracking-widest block">CHECKOUT ENROLLMENT</span>
              <h3 className="text-base font-black text-slate-905 dark:text-white font-display mt-1">Multi-Step Safe Donation</h3>
            </div>

            {/* STEP PROGRESS LOGS */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <span className={`py-1.5 rounded-lg text-[9px] font-extrabold uppercase font-mono border ${
                donateStep >= 1 ? 'bg-emerald-50 text-emerald-800 border-emerald-400/20' : 'bg-slate-50/50 text-slate-400'
              }`}>
                1. Budget
              </span>
              <span className={`py-1.5 rounded-lg text-[9px] font-extrabold uppercase font-mono border ${
                donateStep >= 2 ? 'bg-emerald-50 text-emerald-800 border-emerald-400/20' : 'bg-slate-50/50 text-slate-400'
              }`}>
                2. Giver Details
              </span>
              <span className={`py-1.5 rounded-lg text-[9px] font-extrabold uppercase font-mono border ${
                donateStep >= 3 ? 'bg-emerald-50 text-emerald-800 border-emerald-400/20' : 'bg-slate-50/50 text-slate-400'
              }`}>
                3. Payment
              </span>
            </div>

            {/* MULTI-STEP FORMS */}
            <form onSubmit={handleFinalSubmit} className="space-y-4" id="multistep-checkout-form">
              
              {/* STEP 1 */}
              {donateStep === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="campSelect" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Select Target Campaign</label>
                    <select
                      id="campSelect"
                      value={paymentForm.campaignId}
                      onChange={(e) => setPaymentForm({ ...paymentForm, campaignId: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-medium text-slate-800 dark:text-gray-100"
                    >
                      {campaigns.map(c => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Suggested Support Amounts</label>
                    <div className="grid grid-cols-4 gap-2">
                      {['15', '30', '60', '150'].map(a => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => handleDonationAmountClick(a)}
                          className={`py-2 text-xs font-mono font-black border rounded-xl cursor-pointer ${
                            paymentForm.amount === a
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white dark:bg-zinc-950 border-slate-200 dark:border-zinc-800 hover:bg-slate-50 text-slate-700 dark:text-zinc-300'
                          }`}
                        >
                          ${a}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="customAmt" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Or Custom Pledge Amount ($)</label>
                    <input
                      id="customAmt"
                      type="number"
                      placeholder="Ex. 250"
                      value={paymentForm.amount}
                      onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-800 dark:text-gray-100"
                    />
                  </div>

                  <button
                    onClick={handleNextStep}
                    className="w-full py-3 bg-[#008080] text-white rounded-full text-xs font-bold active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1 font-display mt-2"
                  >
                    <span>Proceed to Contact Info</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* STEP 2 */}
              {donateStep === 2 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="giverName" className="text-[10px] font-bold text-slate-500 uppercase block font-mono font-bold">Your Legal Name</label>
                    <input
                      id="giverName"
                      required
                      type="text"
                      placeholder="Ex. Rahul Sharma"
                      value={paymentForm.name}
                      onChange={(e) => setPaymentForm({ ...paymentForm, name: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-800 dark:text-gray-100"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="giverEmail" className="text-[10px] font-bold text-slate-500 uppercase block font-mono font-bold">Direct Email Address</label>
                    <input
                      id="giverEmail"
                      required
                      type="email"
                      placeholder="Ex. rahul.sharma@gmail.com"
                      value={paymentForm.email}
                      onChange={(e) => setPaymentForm({ ...paymentForm, email: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-880 dark:text-gray-100"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="giverPan" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">PAN or tax registration ID</label>
                    <input
                      id="giverPan"
                      type="text"
                      placeholder="Ex. ABCDE1234F"
                      value={paymentForm.pan}
                      onChange={(e) => setPaymentForm({ ...paymentForm, pan: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-880 dark:text-gray-100"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleBackStep}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200 rounded-full text-xs font-bold transition-all text-center cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="flex-1 py-2.5 bg-[#008080] text-white rounded-full text-xs font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>Proceed to Pay</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {donateStep === 3 && (
                <div className="space-y-4">
                  <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/10 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">Summary Giver Pledge</span>
                    <strong className="text-sm text-slate-900 dark:text-white">${paymentForm.amount} USD</strong>
                    <p className="text-[9px] text-slate-450">Redirected to: {campaigns.find(c => c.id === paymentForm.campaignId)?.title}</p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="payCard" className="text-[10px] font-bold text-slate-500 uppercase block font-mono font-bold">16-Digit Card Number</label>
                    <input
                      id="payCard"
                      required
                      maxLength={16}
                      type="text"
                      placeholder="Ex. 4111 2222 3333 4444"
                      value={paymentForm.cardNumber}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-bold text-slate-800 dark:text-gray-100 font-mono text-center tracking-widest"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label htmlFor="payExpiry" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">Expiry MM/YY</label>
                      <input
                        id="payExpiry"
                        required
                        type="text"
                        placeholder="12/28"
                        value={paymentForm.expiry}
                        onChange={(e) => setPaymentForm({ ...paymentForm, expiry: e.target.value })}
                        className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-880 dark:text-gray-100 text-center font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="payCvv" className="text-[10px] font-bold text-slate-500 uppercase block font-mono">CVV</label>
                      <input
                        id="payCvv"
                        required
                        type="password"
                        maxLength={3}
                        placeholder="***"
                        value={paymentForm.cvv}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value })}
                        className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 outline-none font-semibold text-slate-880 dark:text-gray-100 text-center font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleBackStep}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200 rounded-full text-xs font-bold transition-all text-center cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold active:scale-95 transition-all text-center cursor-pointer flex items-center justify-center gap-1 font-display"
                    >
                      <CreditCard className="h-4 w-4" />
                      {submitting ? 'Charging...' : `Pay $${paymentForm.amount}`}
                    </button>
                  </div>
                </div>
              )}

              <div className="text-[10px] text-slate-450 border-t border-slate-100 dark:border-zinc-850 pt-3 text-center flex items-center justify-center gap-1 text-slate-400">
                <Shield className="h-4 w-4 text-emerald-600" />
                <span>Simulated Secure Enclave Sandbox Payment</span>
              </div>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}

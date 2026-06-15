import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Send } from 'lucide-react';

interface FooterProps {
  onAddToast: (msg: string, type: 'success' | 'error') => void;
}

export default function Footer({ onAddToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        onAddToast(data.message || 'Subscribed successfully!', 'success');
        setEmail('');
      } else {
        onAddToast(data.error || 'Failed to subscribe', 'error');
      }
    } catch {
      onAddToast('Network error while subscribing', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 dark:bg-zinc-950 dark:border-t dark:border-zinc-900 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Organization Quote */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 shadow-md shadow-emerald-600/20">
                <Heart className="h-4.5 w-4.5 text-white fill-white" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white font-display">
                  Naye<span className="text-emerald-500">Pankh</span>
                </span>
                <span className="block text-[8px] font-bold tracking-widest text-slate-500 uppercase">
                  Foundation
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              NayePankh Foundation is a registered NGO dedicated to child education, women empowerment, environment preservation, and rural skill development. Giving flight to dreams, one story at a time.
            </p>
            <div className="flex gap-3 text-xs font-semibold text-slate-500">
              <span>Section 8 NGO</span> • <span>80G Tax Exempt</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">
              Our Initiatives
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/programs" className="hover:text-emerald-400 transition-colors">
                  Digital Literacy Classrooms
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-emerald-400 transition-colors">
                  Women Tailoring Centers
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-emerald-400 transition-colors">
                  Desks-from-Debris Upcycling
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-emerald-400 transition-colors">
                  Run For Education Charity
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contacts */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">
              Contact Channels
            </h3>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Dwarka Sector 10, New Delhi, India - 110075</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-emerald-500" />
              <span>+91 9312154560</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-emerald-500" />
              <span>contact@nayepankh.org</span>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Newsletter Subscription
            </h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Subscribe to receive verified field stories and quarterly tax-receipt reports.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-1.5" id="newsletter-form">
              <input
                type="email"
                required
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-xl bg-slate-800 text-sm py-2 px-3 border border-slate-700/50 text-white focus:outline-none focus:border-emerald-500 dark:bg-zinc-900 dark:border-zinc-800"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl active:scale-95 disabled:opacity-50 transition-all font-semibold cursor-pointer"
                id="newsletter-submit"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

        <hr className="border-gray-800 dark:border-zinc-900 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} NayePankh Foundation. All rights reserved. Registered section-8 NGO.</p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">FAQs</Link>
            <Link to="/auth" className="hover:underline">Staff Entrance</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

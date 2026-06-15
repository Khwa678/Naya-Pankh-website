import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, User, KeyRound, AlertTriangle } from 'lucide-react';

interface AuthProps {
  onAddToast: (msg: string, type: 'success' | 'error') => void;
  onLoginSuccess: (user: any) => void;
}

export default function Auth({ onAddToast, onLoginSuccess }: AuthProps) {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  // Inputs state fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const clearForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setErrorMsg('');
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) return setErrorMsg('Enter both email and password.');

    setLoading(true);
    try {
      const resp = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await resp.json();
      if (resp.ok) {
        localStorage.setItem('nayepankh_auth_token', data.token);
        onLoginSuccess(data.user);
        onAddToast(`Welcome back, ${data.user.name}!`, 'success');
        
        // If logged-in user is an admin, redirect to admin dashboard immediately!
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setErrorMsg(data.error || 'Authenication failed.');
      }
    } catch {
      setErrorMsg('Failed to connect to authentication server API.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !email.trim() || !password) {
      return setErrorMsg('Please complete all credential fields.');
    }
    if (password.length < 6) {
      return setErrorMsg('Password must be at least 6 characters in length.');
    }

    setLoading(true);
    try {
      const resp = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await resp.json();
      if (resp.ok) {
        localStorage.setItem('nayepankh_auth_token', data.token);
        onLoginSuccess(data.user);
        onAddToast(`Account registered! Welcome to the loop, ${data.user.name}.`, 'success');
        
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setErrorMsg(data.error || 'Registration failed.');
      }
    } catch {
      setErrorMsg('Failed to connect to backend registration endpoint.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email) return setErrorMsg('Please enter email address to prompt reset.');

    setLoading(true);
    try {
      const resp = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await resp.json();
      if (resp.ok) {
        onAddToast(data.message || 'Key recovery dispatched to email.', 'success');
        clearForm();
        setActiveTab('signin');
      } else {
        setErrorMsg(data.error || 'Failed to dispatch password code.');
      }
    } catch {
      setErrorMsg('Connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center py-16 px-4 bg-gradient-to-b from-amber-500/5 to-white min-h-[75vh] dark:from-zinc-950 dark:to-zinc-950 dark:text-gray-150 transition-colors animate-in fade-in duration-350" id="auth-portal-view">
      
      <div className="w-full max-w-md bg-white dark:bg-zinc-90 w-auto dark:bg-zinc-900 border border-gray-150 dark:border-zinc-805 p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
        
        {/* Brand identity */}
        <div className="text-center space-y-1">
          <div className="h-10 w-10 bg-gradient-to-tr from-amber-500 to-rose-600 rounded-xl mx-auto flex items-center justify-center shadow">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">NayePankh Portal</h1>
          <p className="text-xs text-gray-400">Secure staff entrance & user tracking profiles dashboard</p>
        </div>

        {/* Form Validation errors */}
        {errorMsg && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl text-xs flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Auth Forms */}
        {activeTab === 'signin' && (
          <form onSubmit={handleSignIn} className="space-y-4" id="sign-in-form">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-[10px] font-bold text-gray-750 dark:text-zinc-350 uppercase tracking-widest block font-mono">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  id="login-email"
                  required
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/40 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="login-password" className="text-[10px] font-bold text-gray-750 dark:text-zinc-350 uppercase tracking-widest block font-mono">Password</label>
                <button
                  type="button"
                  onClick={() => { clearForm(); setActiveTab('forgot'); }}
                  className="text-[10px] font-bold text-amber-500 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  id="login-password"
                  required
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/40 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl font-bold text-xs shadow hover:scale-101 active:scale-95 transition-all text-center cursor-pointer"
              id="signin-btn-submit"
            >
              {loading ? 'Authentrating secure credentials...' : 'Enter Dashboard'}
            </button>
            
            <div className="text-center text-xs text-gray-400">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => { clearForm(); setActiveTab('signup'); }}
                className="font-bold text-amber-500 hover:underline"
              >
                Sign Up
              </button>
            </div>
            
            <div className="p-3 rounded-xl bg-orange-550/5 border border-amber-500/10 text-[9px] text-gray-450 leading-relaxed text-center font-semibold">
              ✨ **Initial Seed Credentials** for Admin testing: <br />
              Email: <strong className="text-amber-600 dark:text-amber-500">admin@nayepankh.org</strong> / Password: <strong className="text-amber-600 dark:text-amber-500">adminpassword</strong>
            </div>
          </form>
        )}

        {/* SIGN UP */}
        {activeTab === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-4" id="registration-signup-form">
            <div className="space-y-1.5">
              <label htmlFor="reg-name" className="text-[10px] font-bold text-gray-750 dark:text-zinc-350 uppercase tracking-widest block font-mono">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  id="reg-name"
                  required
                  type="text"
                  placeholder="Ex. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/40 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reg-email" className="text-[10px] font-bold text-gray-750 dark:text-zinc-350 uppercase tracking-widest block font-mono">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  id="reg-email"
                  required
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/40 focus:outline-none"
                />
              </div>
              <p className="text-[9px] text-gray-400">Emails ending in `@nayepankh.org` are granted administrative authorization keys.</p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reg-password" className="text-[10px] font-bold text-gray-750 dark:text-zinc-350 uppercase tracking-widest block font-mono">Set Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  id="reg-password"
                  required
                  type="password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/40 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl font-bold text-xs shadow hover:scale-101 active:scale-95 transition-all text-center cursor-pointer"
              id="signup-btn-submit"
            >
              {loading ? 'Creating staff profile...' : 'Register Profile'}
            </button>

            <div className="text-center text-xs text-gray-400">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { clearForm(); setActiveTab('signin'); }}
                className="font-bold text-amber-500 hover:underline"
              >
                Sign In
              </button>
            </div>
          </form>
        )}

        {/* FORGOT PASSWORD */}
        {activeTab === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="space-y-4" id="forgot-password-card-form">
            <p className="text-xs text-gray-550 leading-relaxed font-normal text-center">
              Please enter your registered email. We will process a simulated password recovery link code.
            </p>

            <div className="space-y-1.5">
              <label htmlFor="forgot-email" className="text-[10px] font-bold text-gray-750 dark:text-zinc-350 uppercase tracking-widest block font-mono">Registered Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  id="forgot-email"
                  required
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/40 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white font-bold rounded-xl text-xs shadow active:scale-95 transition-transform cursor-pointer"
              id="forgot-btn-submit"
            >
              {loading ? 'Processing dispatch order...' : 'Dispatch Reset Directions link'}
            </button>

            <div className="text-center text-xs">
              <button
                type="button"
                onClick={() => { clearForm(); setActiveTab('signin'); }}
                className="font-bold text-amber-500 hover:underline"
              >
                Back to Sign In
              </button>
            </div>
          </form>
        )}

      </div>

    </div>
  );
}

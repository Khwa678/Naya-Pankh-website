import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Heart, User, LogOut, ShieldAlert, Award } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  user: any;
  onLogout: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode, user, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showEco, setShowEco] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Programs', path: '/programs' },
    { label: 'Events', path: '/events' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Blog', path: '/blog' },
    { label: 'Volunteer', path: '/volunteer' },
    { label: 'Internship', path: '/internship' },
    { label: 'Contact', path: '/contact' },
  ];

  const ecosystemLinks = [
    { label: 'Volunteer Hour Tracking', path: '/volunteer/dashboard' },
    { label: 'Internship Tracker', path: '/intern/dashboard' },
    { label: 'Direct Impact Meter', path: '/impact' },
    { label: 'Fundraising Actions', path: '/campaigns' },
    { label: 'Beneficiary Stories', path: '/success-stories' },
    { label: 'Sponsor Showcases', path: '/partners' },
    { label: 'Annual Reports', path: '/reports' },
    { label: 'Certificate Verify', path: '/verify-certificate' },
    { label: 'Study Resources Center', path: '/resources' },
    { label: 'Media Center', path: '/media-center' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/50 bg-white/75 backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-950/75 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 shadow-lg shadow-emerald-600/20 transform group-hover:scale-105 transition-transform duration-300">
                <Heart className="h-5 w-5 text-white animate-pulse" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
                  Naye<span className="text-emerald-600 font-extrabold">Pankh</span>
                </span>
                <span className="block text-[9px] font-bold tracking-widest text-slate-400 uppercase dark:text-zinc-500">
                  Foundation
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 text-nowrap">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-2.5 py-1.5 text-xs font-semibold tracking-tight transition-colors duration-300 rounded-lg ${
                  isActive(link.path)
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 dark:bg-zinc-900/50'
                    : 'text-slate-600 dark:text-zinc-350 hover:text-emerald-600 hover:bg-slate-50 dark:hover:text-white dark:hover:bg-zinc-900/30'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* NGO Ecosystem interactive dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowEco(!showEco)}
                onBlur={() => setTimeout(() => setShowEco(false), 250)}
                className="px-2.5 py-1.5 text-xs font-bold text-[#008080] hover:bg-emerald-50 dark:hover:bg-zinc-900/50 rounded-lg cursor-pointer flex items-center gap-1 select-none"
                id="ecosystem-dropdown-trigger"
              >
                <span>Ecosystem Hub</span>
                <span className="text-[8px]">▼</span>
              </button>

              {showEco && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 shadow-xl p-2.5 space-y-1 z-50 animate-in fade-in duration-150">
                  {ecosystemLinks.map((subLink, subIdx) => (
                    <Link
                      key={subIdx}
                      to={subLink.path}
                      className="block px-3 py-1.5 text-[11px] font-semibold text-slate-700 hover:text-emerald-600 hover:bg-slate-105 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-800 rounded-lg transition-all"
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Actions Menu */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Dark Mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-900 text-slate-600 dark:text-zinc-300 transition-all duration-300"
              aria-label="Toggle dark mode"
              id="desktop-darkmode-toggle"
            >
              {darkMode ? <Sun className="h-4 w-4 text-emerald-500" /> : <Moon className="h-4 w-4 text-slate-700" />}
            </button>

            {/* Authenticated State */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/volunteer/dashboard"
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 hover:scale-105 transition-all duration-300"
                  id="dashboard-navbar-link"
                >
                  <Award className="h-3 w-3 text-emerald-505" />
                  My Hours
                </Link>

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-500/20 hover:bg-red-500/20 hover:scale-105 transition-all duration-300"
                    id="admin-dashboard-link"
                  >
                    <ShieldAlert className="h-3 w-3 animate-bounce" />
                    Admin
                  </Link>
                )}
                
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 text-slate-800 dark:text-zinc-200">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-xs font-semibold truncate max-w-[100px]">{user.name.split(' ')[0]}</span>
                  <button
                    onClick={handleLogoutClick}
                    className="ml-1 p-0.5 hover:text-rose-500 transition-colors duration-200 rounded"
                    title="Log Out"
                    id="logout-button"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-1.5 rounded-full text-sm font-semibold border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-900 text-slate-700 dark:text-zinc-300 transition-all"
                id="login-cta"
              >
                Log In
              </Link>
            )}

            {/* Donation Highlight CTA */}
            <Link
              to="/donate"
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
              id="donate-cta"
            >
              <Heart className="h-4 w-4 fill-white animate-pulse" />
              Donate Now
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
               onClick={toggleDarkMode}
               className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-350"
               id="mobile-darkmode-toggle"
            >
              {darkMode ? <Sun className="h-4 w-4 text-emerald-500" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-900"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden h-[80vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-1.5 rounded-xl text-sm font-semibold ${
                isActive(link.path)
                  ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 dark:bg-zinc-900/50'
                  : 'text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-900/50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          
          <hr className="border-slate-100 dark:border-zinc-900 my-2" />
          <span className="px-3 text-[9px] font-extrabold uppercase font-mono tracking-widest text-[#008080] block">NGO Ecosystem Hub</span>
          
          <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50 dark:bg-zinc-900/40 rounded-2xl">
            {ecosystemLinks.map((subLink, subIdx) => (
              <Link
                key={subIdx}
                to={subLink.path}
                onClick={() => setIsOpen(false)}
                className="block p-2.5 text-[10px] font-bold text-slate-700 hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-white hover:bg-slate-105 dark:hover:bg-zinc-900 rounded-xl"
              >
                {subLink.label}
              </Link>
            ))}
          </div>
          
          <hr className="border-slate-100 dark:border-zinc-900 my-2" />
          
          <div className="flex flex-col gap-2 pt-2">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-zinc-900 rounded-xl">
                  <div className="flex items-center gap-2 text-slate-800 dark:text-zinc-200">
                    <User className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm font-semibold">{user.name}</span>
                  </div>
                  {user.role === 'admin' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400 rounded-md">
                      Admin
                    </span>
                  )}
                </div>
                <Link
                  to="/volunteer/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block text-center w-full py-2 border border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 font-bold rounded-xl text-sm"
                >
                  My Hours & Badges
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setIsOpen(false)}
                    className="block text-center w-full py-2 border border-red-500/20 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 font-bold rounded-xl text-sm"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogoutClick}
                  className="flex items-center justify-center gap-1 w-full py-2 border border-slate-205 dark:border-zinc-800 text-rose-500 text-sm font-semibold rounded-xl"
                  id="mobile-logout"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                onClick={() => setIsOpen(false)}
                className="block text-center w-full py-2 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold rounded-full text-sm"
              >
                Log In / Sign Up
              </Link>
            )}

            <Link
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 text-white bg-emerald-600 hover:bg-emerald-700 font-bold rounded-full text-sm shadow-md"
            >
              <Heart className="h-4 w-4 fill-white" />
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Importing beautiful crafted pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Volunteer from './pages/Volunteer';
import Internship from './pages/Internship';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Donation from './pages/Donation';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import InternDashboard from './pages/InternDashboard';
import ImpactDashboard from './pages/ImpactDashboard';
import FundraisingCampaigns from './pages/FundraisingCampaigns';
import SuccessStories from './pages/SuccessStories';
import Partners from './pages/Partners';
import AnnualReports from './pages/AnnualReports';
import CertificateVerification from './pages/CertificateVerification';
import ResourceCenter from './pages/ResourceCenter';
import MediaCenter from './pages/MediaCenter';
import AIChatAssistant from './components/AIChatAssistant';

// Shared notification visual toasts
interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    // Check initial user browser preference
    const saved = localStorage.getItem('nayepankh_theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Toast notification pipeline
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto purge toast after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Restore authenticated JWT profiles
  useEffect(() => {
    const token = localStorage.getItem('nayepankh_auth_token');
    if (!token) {
      setAuthChecking(false);
      return;
    }

    fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Stale or corrupted credential trace.');
      })
      .then((data) => {
        setUser(data.user);
      })
      .catch(() => {
        localStorage.removeItem('nayepankh_auth_token');
        setUser(null);
      })
      .finally(() => {
        setAuthChecking(false);
      });
  }, []);

  // Theme effect triggers
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('nayepankh_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nayepankh_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleLogout = () => {
    localStorage.removeItem('nayepankh_auth_token');
    setUser(null);
    addToast('You have logged out successfully.', 'info');
  };

  if (authChecking) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-gray-50 dark:bg-zinc-950">
        <div className="h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-[10px] font-bold font-mono text-gray-400 dark:text-zinc-500 uppercase tracking-widest mt-4">Verifying Credentials...</span>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between bg-white text-gray-900 dark:bg-zinc-950 dark:text-gray-100 transition-colors duration-300 font-sans">
        
        {/* Persistent Sticky Navigation Header */}
        <Navbar 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode} 
          user={user} 
          onLogout={handleLogout} 
        />

        {/* Dynamic Route Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onAddToast={addToast} />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/volunteer" element={<Volunteer onAddToast={addToast} />} />
            <Route path="/volunteer/dashboard" element={<VolunteerDashboard onAddToast={addToast} user={user} />} />
            <Route path="/intern/dashboard" element={<InternDashboard onAddToast={addToast} user={user} />} />
            <Route path="/impact" element={<ImpactDashboard />} />
            <Route path="/campaigns" element={<FundraisingCampaigns onAddToast={addToast} />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/reports" element={<AnnualReports />} />
            <Route path="/verify-certificate" element={<CertificateVerification />} />
            <Route path="/resources" element={<ResourceCenter />} />
            <Route path="/media-center" element={<MediaCenter />} />
            <Route path="/internship" element={<Internship onAddToast={addToast} />} />
            <Route path="/events" element={<Events onAddToast={addToast} />} />
            <Route path="/gallery" element={<Gallery onAddToast={addToast} />} />
            <Route path="/blog" element={<Blog onAddToast={addToast} user={user} />} />
            <Route path="/donate" element={<Donation onAddToast={addToast} />} />
            <Route path="/contact" element={<Contact onAddToast={addToast} />} />
            
            {/* Staff / Profile authentications */}
            <Route 
              path="/auth" 
              element={
                user ? (
                  user.role === 'admin' ? <Navigate to="/admin" replace /> : <Navigate to="/" replace />
                ) : (
                  <Auth onAddToast={addToast} onLoginSuccess={(u) => setUser(u)} />
                )
              } 
            />

            {/* Administrations Control dashboard (Requires active Admin token) */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute user={user} requiredRole="admin">
                  <AdminDashboard onAddToast={addToast} user={user} />
                </ProtectedRoute>
              } 
            />

            {/* 404 Catch All */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Dynamic Global Notification Toasts Floating Anchor layout */}
        <div className="fixed bottom-24 right-6 z-50 space-y-2 max-w-sm pointer-events-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`p-4 py-3 rounded-2xl border text-xs font-bold shadow-xl backdrop-blur-md flex items-center justify-between pointer-events-auto animate-in slide-in-from-bottom-5 duration-200 transition-all ${
                toast.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-500/10 text-emerald-900 dark:bg-emerald-950/90 dark:text-emerald-300 dark:border-emerald-800' 
                  : toast.type === 'error'
                  ? 'bg-rose-50 border-rose-500/10 text-rose-900 dark:bg-rose-950/90 dark:text-rose-300 dark:border-rose-800'
                  : 'bg-amber-50 border-amber-500/10 text-amber-900 dark:bg-amber-950/90 dark:text-amber-300 dark:border-amber-800'
              }`}
            >
              <span>{toast.message}</span>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="ml-3 font-extrabold text-[10px] hover:text-gray-900 dark:hover:text-white"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Persistent Floating AI Chat Assistant */}
        <AIChatAssistant />

        {/* Global Footer component */}
        <Footer onAddToast={addToast} />

      </div>
    </BrowserRouter>
  );
}

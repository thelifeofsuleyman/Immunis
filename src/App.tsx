/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, Info, ExternalLink, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type Page = 'lure' | 'reveal';

export default function App() {
  const [page, setPage] = useState<Page>('lure');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Log "Clicked Link" when the lure page is first loaded
  useEffect(() => {
    if (page === 'lure') {
      logAction('Clicked Link');
    }
  }, [page]);

  const logAction = async (actionType: string) => {
    try {
      await fetch('/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action_type: actionType }),
      });
    } catch (error) {
      console.error('Failed to log action:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsSubmitting(true);
    
    // Ethical requirement: Password is NOT stored. 
    // We only log that a form was submitted.
    await logAction('Submitted Form');
    
    // Simulate network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setPage('reveal');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <AnimatePresence mode="wait">
        {page === 'lure' ? (
          <LurePage 
            key="lure"
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            handleLogin={handleLogin}
            isSubmitting={isSubmitting}
          />
        ) : (
          <RevealPage key="reveal" />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Lure Page Component ---
function LurePage({ 
  email, setEmail, password, setPassword, showPassword, setShowPassword, handleLogin, isSubmitting 
}: any) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-4"
    >
      {/* Security Notice - High Pressure */}
      <div className="w-full max-w-md mb-6 bg-[#ED1C24] text-white p-4 rounded-lg shadow-lg flex items-start gap-3 border-l-4 border-white/20">
        <AlertTriangle className="shrink-0 mt-0.5" size={20} />
        <div>
          <p className="font-bold text-sm uppercase tracking-wide">Mandatory System Upgrade</p>
          <p className="text-xs mt-1 opacity-90">
            Please re-authenticate your account to maintain access to Moodle and Office 365. 
            Failure to do so within 24 hours may result in account suspension.
          </p>
        </div>
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-[#002D62] p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4 shadow-inner">
            <Shield className="text-[#002D62]" size={32} />
          </div>
          <h1 className="text-white text-2xl font-bold tracking-tight">UFAZ Student Portal</h1>
          <p className="text-white/70 text-sm mt-1">Single Sign-On Service</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="p-8 space-y-6">
          {/* Red Flag 2: UI Warning Simulation */}
          <div className="text-[10px] text-amber-600 font-mono bg-amber-50 p-2 rounded border border-amber-100 flex items-center gap-2">
            <Info size={12} />
            <span>Warning: This connection is not encrypted (HTTP). Your data may be visible.</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">University Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student.name@ufaz.az"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002D62] focus:border-transparent outline-none transition-all text-sm"
              />
            </div>
            <div className="relative">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Password</label>
              <input 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002D62] focus:border-transparent outline-none transition-all text-sm"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#002D62] hover:bg-[#001D42] text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Sign In <ArrowRight size={18} /></>
            )}
          </button>

          <div className="text-center">
            <a href="#" className="text-xs text-[#002D62] hover:underline font-medium">Forgot your password?</a>
          </div>
        </form>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
          {/* Red Flag 1: Typo in Footer */}
          <p className="text-[10px] text-slate-400">
            © 2026 French-Azerbaijani Univesrity (UFAZ). All rights reserved.
          </p>
        </div>
      </div>

      <div className="mt-8 flex gap-4 text-slate-400">
        <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest">
          <Shield size={12} /> Secure
        </div>
        <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest">
          <CheckCircle size={12} /> Verified
        </div>
      </div>
    </motion.div>
  );
}

// --- Reveal Page Component ---
function RevealPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-12 px-6"
    >
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="bg-emerald-600 p-10 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Info size={40} />
          </div>
          <h1 className="text-3xl font-bold">This was a Security Awareness Exercise</h1>
          <p className="text-emerald-100 mt-2 text-lg">Conducted by Group Epstein for Project Immunis</p>
        </div>

        <div className="p-10 space-y-12">
          {/* Introduction */}
          <section className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-slate-800">You've been "Phished" (Safely)</h2>
            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Don't worry! Your password was <strong>never stored or seen</strong>. This simulation is part of a university project 
              to help UFAZ students recognize real-world cyber threats.
            </p>
          </section>

          {/* Spot the Phish Section */}
          <section className="space-y-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <Eye className="text-emerald-600" />
              <h3 className="text-xl font-bold text-slate-800">Spot the Red Flags</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <FlagCard 
                number="01"
                title="The Footer Typo"
                description="The footer said 'Univesrity' instead of 'University'. Official institutions rarely have typos in their branding."
                icon={<AlertTriangle className="text-amber-500" />}
              />
              <FlagCard 
                number="02"
                title="The HTTP Warning"
                description="The page explicitly warned about a non-HTTPS connection. Real SSO portals always use secure HTTPS encryption."
                icon={<AlertTriangle className="text-amber-500" />}
              />
              <FlagCard 
                number="03"
                title="The Suspicious URL"
                description="The form action pointed to a non-standard path (http://ufaz.edu.az/auth/login-secure-v2). Always hover over buttons to see where they lead."
                icon={<AlertTriangle className="text-amber-500" />}
              />
            </div>
          </section>

          {/* Email Templates */}
          <section className="space-y-6 bg-slate-50 p-8 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-4">
              <Mail className="text-slate-600" />
              <h3 className="text-xl font-bold text-slate-800">The Lure Email Template</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-slate-500 uppercase text-xs tracking-widest">English Version</h4>
                <div className="bg-white p-4 rounded border border-slate-200 text-sm font-mono text-slate-700 whitespace-pre-wrap leading-relaxed">
                  Subject: [Urgent] Mandatory UFAZ Security Synchronization Required{"\n\n"}
                  Dear {"{{student_name}}"},{"\n\n"}
                  Our records indicate that your student account (ID: {"{{unique_tracking_id}}"}) has not yet been synchronized with the new UFAZ Security Protocol.{"\n\n"}
                  To prevent loss of access to Moodle, Office 365, and the Student Portal, you must re-authenticate your credentials immediately.{"\n\n"}
                  Click here to synchronize: [Link]{"\n\n"}
                  Regards,{"\n"}
                  UFAZ IT Security Department
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-slate-500 uppercase text-xs tracking-widest">Azerbaijani Version</h4>
                <div className="bg-white p-4 rounded border border-slate-200 text-sm font-mono text-slate-700 whitespace-pre-wrap leading-relaxed">
                  Mövzu: [Təcili] UFAZ Təhlükəsizlik Sinxronizasiyası Tələb Olunur{"\n\n"}
                  Hörmətli {"{{student_name}}"},{"\n\n"}
                  Qeydlərimiz göstərir ki, tələbə hesabınız (ID: {"{{unique_tracking_id}}"}) hələ yeni UFAZ Təhlükəsizlik Protokolu ilə sinxronlaşdırılmayıb.{"\n\n"}
                  Moodle, Office 365 və Tələbə Portalına girişin dayandırılmaması üçün dərhal məlumatlarınızı təsdiqləməlisiniz.{"\n\n"}
                  Sinxronizasiya üçün bura klikləyin: [Link]{"\n\n"}
                  Hörmətlə,{"\n"}
                  UFAZ İT Təhlükəsizlik Şöbəsi
                </div>
              </div>
            </div>
          </section>

          {/* Action Button */}
          <div className="text-center pt-6">
            <button 
              onClick={() => window.open('https://www.ufaz.az', '_blank')}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Report this Phish to UFAZ IT <ExternalLink size={18} />
            </button>
            <p className="text-slate-400 text-xs mt-4 italic">
              * In a real scenario, this button would link to an educational PDF guide.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FlagCard({ number, title, description, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-3xl font-black text-slate-100">{number}</span>
        {icon}
      </div>
      <h4 className="font-bold text-slate-800">{title}</h4>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}

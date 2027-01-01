import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, ShieldCheck, Waves } from 'lucide-react';

export default function LoginView({ onLogin }) {
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState('abcd@aeriv.com');
  const [password, setPassword] = useState('1234');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === 'abcd@aeriv.com' && password === '1234') {
      setError('');
      onLogin();
    } else {
      setError('Invalid credentials. Use abcd@aeriv.com / 1234');
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center bg-[#06140E]">
      <div className="w-full max-w-[430px] min-h-screen relative flex items-center justify-center bg-[#06140E] overflow-hidden p-4">
        {/* Real Pond Background Image */}
        <img
          src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80"
          alt="Aquaculture Pond"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140E] via-[#081812]/80 to-[#06140E]/50" />

        <div className="relative z-10 w-full max-w-md rounded-[32px] glass-card p-7 shadow-2xl border border-[#7ED321]/20">
          {/* Top Circular Logo */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Aeriv Logo"
                className="w-12 h-12 rounded-full object-cover bg-white p-0.5 ring-2 ring-[#7ED321]"
              />
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-white">AERIV</h1>
                <p className="text-[11px] text-[#7ED321] font-medium tracking-wide uppercase">
                  Smart Pond Watchman
                </p>
              </div>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#7ED321]/15 text-[#7ED321] font-semibold">
              Kalyani, WB
            </span>
          </div>

          {!showForm ? (
            <div className="space-y-6 pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs text-emerald-200">
                <Waves className="w-3.5 h-3.5 text-[#7ED321]" />
                Zero Underwater Probes • 24/7 AI Protection
              </div>

              <h2 className="text-4xl font-extrabold leading-[1.12] text-white">
                Your pond <span className="text-[#7ED321]">protected</span> every single night.
              </h2>

              <p className="text-sm text-emerald-100/75 leading-relaxed">
                Predict 3 AM Dissolved Oxygen crashes before you sleep, monitor full water health, and
                auto-start your existing pond aerator with one smart switch.
              </p>

              <button
                onClick={() => setShowForm(true)}
                className="w-full py-4 px-6 rounded-full bg-[#7ED321] hover:bg-[#8be02c] text-[#071810] font-bold text-base flex items-center justify-center gap-3 shadow-lg shadow-[#7ED321]/25 transition-all active:scale-[0.98]"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Admin Sign In</h2>
                <p className="text-xs text-emerald-200/70 mt-1">
                  Access live pond telemetry, alerts & ESP32 pump controls
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-200">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-emerald-100/80">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-300/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#091C14] border border-emerald-500/25 text-sm text-white focus:outline-none focus:border-[#7ED321]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-emerald-100/80">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-emerald-300/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#091C14] border border-emerald-500/25 text-sm text-white focus:outline-none focus:border-[#7ED321]"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-emerald-300/70 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#7ED321]" />
                Demo Access: <code className="text-white">abcd@aeriv.com</code> / <code className="text-white">1234</code>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#7ED321] hover:bg-[#8be02c] text-[#071810] font-bold text-sm shadow-lg shadow-[#7ED321]/25 transition-all"
              >
                Sign In as Admin
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
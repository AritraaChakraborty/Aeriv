import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, ChevronRight, ArrowLeft } from 'lucide-react';

export default function LoginView({ onLogin }) {
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState('abcd@aeriv.com');
  const [password, setPassword] = useState('1234');
  const [error, setError] = useState('');
  const [logoError, setLogoError] = useState(false);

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
    <div className="min-h-screen w-full bg-[#06140E] flex items-center justify-center">
      {/* Portrait Mobile Shell */}
      <div className="w-full max-w-[430px] min-h-screen bg-white relative overflow-hidden flex flex-col justify-between shadow-2xl">
        {/* Full-bleed Fish Pond Background Image */}
        <img
          src="/loginbg.jpeg"
          alt="Underwater Fish Pond"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Smooth Top White Fade matching reference */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 24%, rgba(255,255,255,0.88) 34%, rgba(255,255,255,0.0) 54%, rgba(6,20,14,0.35) 100%)',
          }}
        />

        {/* Top Editorial Header */}
        <div className="relative z-10 px-6 pt-10 space-y-4">
          {/* Circular Aeriv Logo */}
          <div className="flex items-center justify-between">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Aeriv Logo"
                onError={() => setLogoError(true)}
                className="w-12 h-12 rounded-full object-cover bg-white p-0.5 border border-[#15803D]/30 shadow-sm"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-[#15803D] text-white font-extrabold text-sm flex items-center justify-center">
                AE
              </div>
            )}
            <span className="text-xs font-semibold text-[#15803D] bg-[#15803D]/10 px-3 py-1 rounded-full">
              Aeriv • Kalyani
            </span>
          </div>

          {/* Two-Line Headline with Inline Pill Image */}
          <div className="space-y-1.5 pt-1">
            <h1 className="text-[32px] leading-[1.15] tracking-tight text-[#111D18]">
              <span className="font-extrabold text-[#15803D]">Smart</span>{' '}
              <span className="font-normal text-[#1F2937]">Solutions</span>
            </h1>

            <div className="flex items-center gap-2.5 text-[30px] leading-[1.15] tracking-tight">
              <img
                src="/loginbg.jpeg"
                alt="Pond Preview"
                className="w-14 h-8 rounded-full object-cover border border-[#15803D]/25 shrink-0"
              />
              <span className="font-normal text-[#1F2937]">Modern</span>
              <span className="font-extrabold text-[#15803D]">Farmers</span>
            </div>
          </div>

          <p className="text-[13px] text-[#4B5563] leading-relaxed max-w-[300px]">
            Predict 3 AM dissolved oxygen crashes from a pond photo and auto-start your aerator
            before fish suffocate.
          </p>
        </div>

        {/* Bottom Action Bar / Admin Sign-In Form */}
        <div className="relative z-10 px-5 pb-8">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full p-2 pr-5 rounded-full bg-[#111D18]/45 backdrop-blur-md border border-white/25 text-white flex items-center justify-between transition-transform duration-200 active:scale-[0.98]"
            >
              <span className="w-12 h-12 rounded-full bg-white text-[#15803D] flex items-center justify-center shadow-sm">
                <ArrowRight className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-white">Get Started</span>
              <span className="flex items-center text-white/75">
                <ChevronRight className="w-4 h-4 -mr-2" />
                <ChevronRight className="w-4 h-4 -mr-2" />
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] bg-white/95 backdrop-blur-md p-5 border border-white/60 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#111D18]">Admin Sign In</h2>
                  <p className="text-[11px] text-[#4B5563]">
                    Demo: abcd@aeriv.com / 1234
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#111D18] flex items-center justify-center"
                  title="Back"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>

              {error && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="space-y-2.5">
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F6F5] border border-[#D1D5DB] text-sm text-[#111D18] focus:outline-none focus:border-[#15803D]"
                    required
                  />
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F6F5] border border-[#D1D5DB] text-sm text-[#111D18] focus:outline-none focus:border-[#15803D]"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm transition-transform duration-200 active:scale-[0.98]"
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
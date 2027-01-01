import React from 'react';
import {
  Smartphone, Cloud, Droplets, Wind, Power, Zap,
  Radio, ShieldCheck, LogOut, AlertTriangle
} from 'lucide-react';
import { NEIGHBORHOOD_PONDS } from '../data/mockPonds';

export default function DesktopView({
  ponds,
  weather,
  onSelectPond,
  onOpenScan,
  onTogglePump,
  onSwitchToApp,
  onLogout,
}) {
  const avgDO = (ponds.reduce((acc, p) => acc + p.doLevel, 0) / ponds.length).toFixed(1);
  const avgHealth = Math.round(ponds.reduce((acc, p) => acc + p.healthIndex, 0) / ponds.length);

  return (
    <div className="min-h-screen bg-[#071610] text-white">
      {/* Desktop Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#081812]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Aeriv Logo"
              className="w-11 h-11 rounded-full object-cover bg-white p-0.5 ring-2 ring-[#7ED321]"
            />
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white">AERIV</h1>
              <p className="text-xs text-[#7ED321]">Desktop Command Center • Welcome, Admin</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenScan}
              className="px-4 py-2 rounded-full bg-red-500/20 border border-red-400/40 hover:bg-red-500/30 text-red-200 text-xs font-bold flex items-center gap-2 transition"
            >
              <Zap className="w-4 h-4" /> AI Scan & 3:30 AM Simulator
            </button>
            <button
              onClick={onSwitchToApp}
              className="px-4 py-2 rounded-full bg-[#7ED321] hover:bg-[#8be02c] text-[#071810] text-xs font-bold flex items-center gap-2 transition"
            >
              <Smartphone className="w-4 h-4" /> Switch to Mobile App
            </button>
            <button
              onClick={onLogout}
              className="p-2 rounded-full bg-white/10 hover:bg-white/15 text-emerald-200"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-7 space-y-7">
        {/* Top Metrics + Live Weather Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-5">
            <div className="text-xs text-emerald-200/70">Live Kalyani Weather</div>
            <div className="flex items-center gap-3 mt-2">
              <Cloud className="w-8 h-8 text-[#7ED321]" />
              <div>
                <div className="text-2xl font-extrabold">{weather.temp}°C</div>
                <div className="text-xs text-emerald-200/70">{weather.condition}</div>
              </div>
            </div>
            <div className="flex gap-3 text-[11px] text-emerald-200/70 mt-3">
              <span className="flex items-center gap-1"><Droplets className="w-3 h-3" /> {weather.humidity}%</span>
              <span className="flex items-center gap-1"><Wind className="w-3 h-3" /> {weather.windSpeed} km/h</span>
              <span>Cloud {weather.cloudCover}%</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="text-xs text-emerald-200/70">Average Dissolved Oxygen</div>
            <div className="text-3xl font-extrabold text-white mt-2">{avgDO} <span className="text-sm text-[#7ED321]">mg/L</span></div>
            <div className="text-xs text-emerald-300/80 mt-2">Zero underwater probes active</div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="text-xs text-emerald-200/70">Overall Pond Health</div>
            <div className="text-3xl font-extrabold text-[#7ED321] mt-2">{avgHealth}%</div>
            <div className="text-xs text-emerald-200/70 mt-2">{ponds.length} Monitored Ponds in Nadia</div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-[#7ED321]/35">
            <div className="flex items-center justify-between">
              <span className="text-xs text-emerald-200/70">Subscription Status</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#7ED321] text-[#071810]">ACTIVE</span>
            </div>
            <div className="text-2xl font-extrabold text-white mt-2">Aeriv Pro</div>
            <div className="text-xs text-emerald-200/75 mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7ED321]" /> ₹299/mo • ESP32 4G SIM Active
            </div>
          </div>
        </div>

        {/* Ponds Grid */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">Monitored Ponds & Smart Switch Controls</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ponds.map((pond) => (
              <div
                key={pond.id}
                onClick={() => onSelectPond(pond.id)}
                className="glass-card rounded-3xl overflow-hidden cursor-pointer hover:border-[#7ED321]/60 transition flex flex-col"
              >
                <div className="relative h-40">
                  <img src={pond.image} alt={pond.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F17] to-transparent" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 text-xs font-bold text-[#7ED321]">
                    DO: {pond.doLevel.toFixed(1)} mg/L
                  </div>
                  <div className="absolute bottom-3 left-4">
                    <h3 className="text-base font-bold text-white">{pond.name}</h3>
                    <p className="text-xs text-emerald-200/75">{pond.species} • {pond.area}</p>
                  </div>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-[#07150F] rounded-xl p-2">
                      <div className="font-bold">{pond.ph}</div>
                      <div className="text-[10px] text-emerald-200/60">pH</div>
                    </div>
                    <div className="bg-[#07150F] rounded-xl p-2">
                      <div className="font-bold">{pond.ammonia}</div>
                      <div className="text-[10px] text-emerald-200/60">Ammonia</div>
                    </div>
                    <div className="bg-[#07150F] rounded-xl p-2">
                      <div className={`font-bold ${pond.crashRisk > 55 ? 'text-red-400' : 'text-[#7ED321]'}`}>
                        {pond.crashRisk}%
                      </div>
                      <div className="text-[10px] text-emerald-200/60">3 AM Risk</div>
                    </div>
                  </div>

                  {pond.issues.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-red-500/15 border border-red-500/30 text-[11px] text-red-200 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" /> {pond.issues[0]}
                    </div>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePump(pond.id);
                    }}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 ${
                      pond.pumpOn ? 'bg-[#7ED321] text-[#071810]' : 'bg-white/10 hover:bg-white/15 text-white'
                    }`}
                  >
                    <Power className="w-4 h-4" />
                    {pond.pumpOn ? 'Aerator Running (Click to Stop)' : 'Start Smart Aerator'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2 km Neighborhood Network Bar */}
        <div className="glass-card rounded-3xl p-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
            <Radio className="w-4 h-4 text-[#7ED321]" /> 2 km Village Neighborhood Alert Network (Kalyani)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {NEIGHBORHOOD_PONDS.map((n, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-[#07150F] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{n.name}</div>
                  <div className="text-[11px] text-emerald-200/60">{n.distance}</div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300">
                  {n.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
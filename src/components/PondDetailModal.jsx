import React, { useState } from 'react';
import {
  X, Power, ShieldAlert, Droplets, Thermometer, Activity,
  Wifi, BatteryCharging, Sliders, CheckCircle2, AlertTriangle, Waves
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

export default function PondDetailModal({ pond, language = 'en', onClose, onTogglePump, onToggleAuto }) {
  const [skipFeed, setSkipFeed] = useState(false);
  const [runAerator, setRunAerator] = useState(pond.pumpOn);
  const [addLime, setAddLime] = useState(false);

  if (!pond) return null;
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const riskReduction = (skipFeed ? 18 : 0) + (runAerator ? 34 : 0) + (addLime ? 14 : 0);
  const simulatedRisk = Math.max(8, pond.crashRisk - riskReduction);

  const points = pond.historyDO
    .map((val, idx) => {
      const x = (idx / (pond.historyDO.length - 1)) * 280;
      const y = 90 - ((val - 1) / 7) * 80;
      return `${x},${Math.max(5, Math.min(88, y))}`;
    })
    .join(' ');

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto no-scrollbar rounded-t-[30px] sm:rounded-[30px] bg-[#0B1F17] border border-[#7ED321]/25 shadow-2xl text-white">
        <div className="relative h-44 w-full">
          <img src={pond.image} alt={pond.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F17] via-[#0B1F17]/40 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 backdrop-blur flex items-center justify-center text-white hover:bg-black/80"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between">
            <div>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#7ED321]/20 text-[#7ED321] font-semibold">
                {pond.species} • {pond.area}
              </span>
              <h2 className="text-xl font-extrabold text-white mt-1">{pond.name}</h2>
              <p className="text-xs text-emerald-200/75">{pond.location}</p>
            </div>
            <div className="text-right tabular-nums">
              <div className="text-2xl font-extrabold text-[#7ED321]">{pond.doLevel.toFixed(1)}</div>
              <div className="text-[10px] text-emerald-200/80 uppercase tracking-wider">mg/L DO</div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {pond.issues.length > 0 && (
            <div className="rounded-2xl bg-red-500/15 border border-red-500/35 p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-red-300">
                <AlertTriangle className="w-4 h-4" /> {t.issuesDetected}
              </div>
              {pond.issues.map((issue, idx) => (
                <p key={idx} className="text-xs text-red-100/90 pl-6">• {issue}</p>
              ))}
            </div>
          )}

          <div className="glass-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Waves className={`w-5 h-5 ${pond.pumpOn ? 'text-[#7ED321] animate-pulse' : 'text-emerald-300/60'}`} />
                <div>
                  <h3 className="text-sm font-bold text-white">{t.smartSwitchBox}</h3>
                  <p className="text-[11px] text-emerald-200/70">ESP32 + 4G LTE • 30A Relay</p>
                </div>
              </div>
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                  pond.pumpOn ? 'bg-[#7ED321]/20 text-[#7ED321]' : 'bg-white/10 text-emerald-200/70'
                }`}
              >
                {pond.pumpOn ? t.pumpRunning : t.standby}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px] bg-[#07150F] rounded-xl p-2.5 tabular-nums">
              <div className="flex items-center gap-1.5 text-emerald-200/80">
                <Wifi className="w-3.5 h-3.5 text-[#7ED321]" /> {pond.signal4G.split(' ')[0]}
              </div>
              <div className="flex items-center gap-1.5 text-emerald-200/80">
                <Activity className="w-3.5 h-3.5 text-amber-400" /> {pond.pumpOn ? '4.2A' : '0.0A'}
              </div>
              <div className="flex items-center gap-1.5 text-emerald-200/80">
                <BatteryCharging className="w-3.5 h-3.5 text-sky-400" /> {pond.batteryBackup}% UPS
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => onTogglePump(pond.id)}
                className={`flex-1 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                  pond.pumpOn
                    ? 'bg-red-500/20 border border-red-400/40 text-red-200 hover:bg-red-500/30'
                    : 'bg-[#7ED321] text-[#071810] hover:bg-[#8be02c]'
                }`}
              >
                <Power className="w-4 h-4" />
                {pond.pumpOn ? t.turnOff : t.turnOn}
              </button>
              <button
                onClick={() => onToggleAuto(pond.id)}
                className={`px-3.5 py-3 rounded-xl text-xs font-semibold border transition-all ${
                  pond.autoProtect
                    ? 'bg-emerald-500/20 border-[#7ED321]/40 text-[#7ED321]'
                    : 'bg-white/5 border-white/10 text-emerald-200/60'
                }`}
              >
                {t.auto}: {pond.autoProtect ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-200/70 mb-2.5">
              {t.completeTelemetry}
            </h3>
            <div className="grid grid-cols-3 gap-2.5 tabular-nums">
              {[
                { label: t.waterTemp, value: `${pond.temp}°C`, icon: Thermometer, ok: pond.temp < 31 },
                { label: t.phLevel, value: pond.ph, icon: Droplets, ok: pond.ph >= 6.8 && pond.ph <= 8.2 },
                { label: t.ammonia, value: `${pond.ammonia} mg/L`, icon: ShieldAlert, ok: pond.ammonia <= 0.04 },
                { label: t.algaeScore, value: `${pond.algaeIndex}%`, icon: Activity, ok: pond.algaeIndex < 60 },
                { label: t.turbidity, value: pond.turbidity.split(' ')[0], icon: Waves, ok: pond.algaeIndex < 60 },
                { label: t.waterDepth, value: pond.waterLevel, icon: Droplets, ok: true },
              ].map((m, i) => (
                <div key={i} className="rounded-2xl bg-[#112A1F] border border-white/5 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <m.icon className={`w-3.5 h-3.5 ${m.ok ? 'text-[#7ED321]' : 'text-amber-400'}`} />
                    <span className={`w-2 h-2 rounded-full ${m.ok ? 'bg-[#7ED321]' : 'bg-amber-400'}`} />
                  </div>
                  <div className="text-sm font-bold text-white">{m.value}</div>
                  <div className="text-[10px] text-emerald-200/60">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white">{t.doTrend}</span>
              <span className="text-[11px] text-[#7ED321] font-semibold tabular-nums">
                {t.health}: {pond.healthIndex}%
              </span>
            </div>
            <svg viewBox="0 0 280 95" className="w-full h-24 overflow-visible">
              <line x1="0" y1="56" x2="280" y2="56" stroke="#F59E0B" strokeDasharray="4 4" strokeWidth="1" opacity="0.6" />
              <polyline
                fill="none"
                stroke="#7ED321"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />
            </svg>
          </div>

          <div className="rounded-2xl bg-[#112A1F] border border-[#7ED321]/25 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#7ED321]" />
                <h3 className="text-xs font-bold text-white">{t.whatIfTitle}</h3>
              </div>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full tabular-nums ${
                  simulatedRisk > 60
                    ? 'bg-red-500/20 text-red-300'
                    : simulatedRisk > 35
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-[#7ED321]/20 text-[#7ED321]'
                }`}
              >
                {t.risk3am}: {simulatedRisk}%
              </span>
            </div>
            <p className="text-[11px] text-emerald-200/70">{t.whatIfSub}</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: t.skipFeed, sub: '-18%', active: skipFeed, set: setSkipFeed },
                { label: t.runAerator, sub: '-34%', active: runAerator, set: setRunAerator },
                { label: t.addLime, sub: '-14%', active: addLime, set: setAddLime },
              ].map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => opt.set(!opt.active)}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    opt.active
                      ? 'bg-[#7ED321]/20 border-[#7ED321] text-white'
                      : 'bg-[#081812] border-white/10 text-emerald-200/70'
                  }`}
                >
                  <div className="text-xs font-bold">{opt.label}</div>
                  <div className="text-[10px] text-[#7ED321] tabular-nums">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-200/70 mb-2">
              {t.recentActivity}
            </h3>
            <div className="space-y-2">
              {pond.activities.map((act, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[#10281E]">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7ED321]" />
                    <div>
                      <div className="text-xs font-semibold text-white">{act.title}</div>
                      <div className="text-[10px] text-emerald-200/60">{act.time}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-emerald-200">
                    {act.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import {
  Home, Waves, Plus, Bell, User, Monitor, Cloud, Droplets,
  Wind, AlertTriangle, CheckCircle2, Radio, CreditCard, LogOut,
  Power, ShieldCheck, ChevronRight, Settings, Globe
} from 'lucide-react';
import { NEIGHBORHOOD_PONDS } from '../data/mockPonds';
import { TRANSLATIONS } from '../data/translations';

export default function MobileAppView({
  ponds,
  weather,
  language = 'en',
  onChangeLanguage,
  onSelectPond,
  onOpenScan,
  onTogglePump,
  onSwitchToDesktop,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('home');
  const [logoError, setLogoError] = useState(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const avgDO = (ponds.reduce((acc, p) => acc + p.doLevel, 0) / ponds.length).toFixed(1);
  const avgHealth = Math.round(ponds.reduce((acc, p) => acc + p.healthIndex, 0) / ponds.length);
  const activePumps = ponds.filter((p) => p.pumpOn).length;
  const totalIssues = ponds.reduce((acc, p) => acc + p.issues.length, 0);

  return (
    <div className="min-h-screen bg-[#06140E] flex justify-center">
      {/* Mobile Shell */}
      <div className="w-full max-w-[430px] min-h-screen bg-[#081812] text-white relative pb-24 shadow-2xl border-x border-white/5">
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <main className="space-y-5">
            {/* Top Section (Navbar + Weather Card) Overlaid on /homebg.jpeg */}
            <div className="relative w-full overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5 border-b border-white/10">
              <img
                src="/homebg.jpeg"
                alt="Pond Underwater Background"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Lighter Scrim so homebg.jpeg shows through clearly */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#06140E]/35 via-[#081812]/20 to-[#081812]/65" />

              {/* Overlaid Navbar */}
              <header className="relative z-10 flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  {!logoError ? (
                    <img
                      src="/logo.png"
                      alt="Aeriv Logo"
                      onError={() => setLogoError(true)}
                      className="w-10 h-10 rounded-full object-cover bg-white p-0.5 ring-2 ring-[#7ED321]"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#7ED321] text-[#071810] font-extrabold text-xs flex items-center justify-center ring-2 ring-white/40">
                      AE
                    </div>
                  )}
                  <div>
                    <h1 className="text-sm font-bold text-white leading-tight drop-shadow">
                      {t.hiAdmin}
                    </h1>
                    <p className="text-[11px] text-emerald-100/90 drop-shadow">
                      {t.allMonitored}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onSwitchToDesktop}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 hover:bg-black/60 text-[11px] font-semibold text-emerald-100 transition"
                    title="Switch to Desktop View"
                  >
                    <Monitor className="w-3.5 h-3.5 text-[#7ED321]" />
                    {t.desktop}
                  </button>
                  <button
                    onClick={() => setActiveTab('alerts')}
                    className="relative w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                  >
                    <Bell className="w-4 h-4 text-emerald-100" />
                    {totalIssues > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
                        {totalIssues}
                      </span>
                    )}
                  </button>
                </div>
              </header>

              {/* Low-Opacity Weather Card */}
              <div className="relative z-10 rounded-[22px] bg-[#0B2017]/15 backdrop-blur-[2px] border border-[#7ED321]/30 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#7ED321]/20 flex items-center justify-center">
                    <Cloud className="w-7 h-7 text-[#7ED321]" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold tabular-nums drop-shadow">{weather.temp}°C</span>
                      <span className="text-xs text-emerald-100/95 drop-shadow">{weather.condition}</span>
                    </div>
                    <p className="text-[11px] text-emerald-100/85 drop-shadow">
                      Kalyani, Nadia • {weather.live ? t.liveApi : t.cached}
                    </p>
                  </div>
                </div>
                <div className="text-[11px] text-emerald-100/95 space-y-1 text-right tabular-nums drop-shadow">
                  <div className="flex items-center justify-end gap-1">
                    <Droplets className="w-3 h-3 text-sky-400" /> {weather.humidity}% {t.hum}
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <Cloud className="w-3 h-3 text-amber-300" /> {weather.cloudCover}% {t.cloud}
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <Wind className="w-3 h-3 text-emerald-300" /> {weather.windSpeed} km/h
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 space-y-5">
              {/* Active Warning Banner */}
              {totalIssues > 0 && (
                <button
                  onClick={() => setActiveTab('alerts')}
                  className="w-full text-left rounded-2xl bg-red-500/15 border border-red-500/35 p-3.5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 animate-pulse" />
                    <div>
                      <div className="text-xs font-bold text-red-200">
                        {totalIssues} {t.activeWarnings}
                      </div>
                      <div className="text-[11px] text-red-200/75">{t.tapToInspect}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-red-300" />
                </button>
              )}

              {/* Pond Overview 2x2 Grid */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h2 className="text-sm font-bold text-white">{t.pondOverview}</h2>
                  <span className="text-[11px] text-[#7ED321] font-semibold">{t.proActive}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card rounded-2xl p-3.5">
                    <div className="text-[11px] text-emerald-200/65">{t.avgDO}</div>
                    <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">
                      {avgDO} <span className="text-xs font-normal text-emerald-300">mg/L</span>
                    </div>
                    <div className="text-[10px] text-[#7ED321] mt-1">{t.safeThreshold}</div>
                  </div>
                  <div className="glass-card rounded-2xl p-3.5">
                    <div className="text-[11px] text-emerald-200/65">{t.overallHealth}</div>
                    <div className="text-2xl font-extrabold text-[#7ED321] mt-1 tabular-nums">{avgHealth}%</div>
                    <div className="text-[10px] text-emerald-200/70 mt-1">{t.acrossPonds}</div>
                  </div>
                  <div className="glass-card rounded-2xl p-3.5">
                    <div className="text-[11px] text-emerald-200/65">{t.smartAerators}</div>
                    <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">
                      {activePumps}/{ponds.length}
                    </div>
                    <div className="text-[10px] text-amber-300 mt-1">{t.autoProtectArmed}</div>
                  </div>
                  <div className="glass-card rounded-2xl p-3.5">
                    <div className="text-[11px] text-emerald-200/65">{t.acousticMic}</div>
                    <div className="text-lg font-extrabold text-emerald-300 mt-1.5">{t.listening}</div>
                    <div className="text-[10px] text-emerald-200/70 mt-1">{t.noGasping}</div>
                  </div>
                </div>
              </div>

              {/* Active Ponds Cards */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h2 className="text-sm font-bold text-white">{t.activePonds}</h2>
                  <button onClick={() => setActiveTab('ponds')} className="text-xs text-[#7ED321] font-semibold">
                    {t.viewAll}
                  </button>
                </div>
                <div className="space-y-3">
                  {ponds.map((pond) => (
                    <div
                      key={pond.id}
                      onClick={() => onSelectPond(pond.id)}
                      className="glass-card rounded-2xl p-3 flex items-center gap-3 cursor-pointer hover:border-[#7ED321]/50 transition"
                    >
                      <img
                        src={pond.image}
                        alt={pond.name}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-white truncate">{pond.name}</h3>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 tabular-nums ${
                              pond.doLevel < 4
                                ? 'bg-red-500/20 text-red-300'
                                : 'bg-[#7ED321]/20 text-[#7ED321]'
                            }`}
                          >
                            {pond.doLevel.toFixed(1)} mg/L
                          </span>
                        </div>
                        <p className="text-[11px] text-emerald-200/70 truncate">
                          {pond.species} • {pond.area}
                        </p>
                        <div className="flex items-center justify-between mt-2.5 text-[11px]">
                          <span className="text-emerald-200/80 tabular-nums">
                            {t.risk}:{' '}
                            <strong className={pond.crashRisk > 55 ? 'text-red-300' : 'text-[#7ED321]'}>
                              {pond.crashRisk}%
                            </strong>
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onTogglePump(pond.id);
                            }}
                            className={`px-2.5 py-1 rounded-lg font-bold text-[10px] flex items-center gap-1 ${
                              pond.pumpOn
                                ? 'bg-[#7ED321] text-[#071810]'
                                : 'bg-white/10 text-emerald-100'
                            }`}
                          >
                            <Power className="w-3 h-3" /> {pond.pumpOn ? t.pumpOn : t.pumpOff}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        )}

        {/* TAB 2: PONDS */}
        {activeTab === 'ponds' && (
          <main className="p-4 pt-6 space-y-4">
            <h2 className="text-lg font-extrabold text-white">{t.allMonitoredPonds}</h2>
            {ponds.map((pond) => (
              <div
                key={pond.id}
                onClick={() => onSelectPond(pond.id)}
                className="glass-card rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="relative h-28">
                  <img src={pond.image} alt={pond.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F17] to-transparent" />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex justify-between items-end">
                    <div>
                      <h3 className="text-sm font-bold text-white">{pond.name}</h3>
                      <p className="text-[11px] text-emerald-200/80">{pond.location}</p>
                    </div>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-black/60 text-[#7ED321] tabular-nums">
                      {t.health} {pond.healthIndex}%
                    </span>
                  </div>
                </div>
                <div className="p-3.5 grid grid-cols-4 gap-2 text-center text-[11px] tabular-nums">
                  <div className="bg-[#07150F] rounded-xl p-2">
                    <div className="font-bold text-white">{pond.doLevel.toFixed(1)}</div>
                    <div className="text-[9px] text-emerald-200/60">DO mg/L</div>
                  </div>
                  <div className="bg-[#07150F] rounded-xl p-2">
                    <div className="font-bold text-white">{pond.ph}</div>
                    <div className="text-[9px] text-emerald-200/60">pH</div>
                  </div>
                  <div className="bg-[#07150F] rounded-xl p-2">
                    <div className="font-bold text-white">{pond.ammonia}</div>
                    <div className="text-[9px] text-emerald-200/60">NH3</div>
                  </div>
                  <div className="bg-[#07150F] rounded-xl p-2">
                    <div className="font-bold text-[#7ED321]">{pond.pumpOn ? 'ON' : 'OFF'}</div>
                    <div className="text-[9px] text-emerald-200/60">{t.aerator}</div>
                  </div>
                </div>
              </div>
            ))}
          </main>
        )}

        {/* TAB 3: ALERTS & 2 KM NETWORK */}
        {activeTab === 'alerts' && (
          <main className="p-4 pt-6 space-y-5">
            <div>
              <h2 className="text-lg font-extrabold text-white">{t.liveAlerts}</h2>
              <p className="text-xs text-emerald-200/70">{t.alertsSub}</p>
            </div>

            <div className="space-y-2.5">
              {ponds.flatMap((p) =>
                p.issues.map((iss, idx) => (
                  <div key={`${p.id}-${idx}`} className="rounded-2xl bg-red-500/15 border border-red-500/35 p-3.5">
                    <div className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> {p.name}
                    </div>
                    <p className="text-xs text-red-100/90 mt-1">{iss}</p>
                  </div>
                ))
              )}
              {totalIssues === 0 && (
                <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#7ED321]" />
                  <span className="text-xs text-emerald-100">{t.allSafe}</span>
                </div>
              )}
            </div>

            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-[#7ED321]" /> {t.networkTitle}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#7ED321]/20 text-[#7ED321] font-semibold">
                  {t.active}
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/70">{t.networkSub}</p>
              <div className="space-y-2">
                {NEIGHBORHOOD_PONDS.map((n, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-[#07150F]">
                    <div>
                      <div className="text-xs font-semibold text-white">{n.name}</div>
                      <div className="text-[10px] text-emerald-200/60">{n.distance}</div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">
                      {n.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        )}

        {/* TAB 4: PLAN & SETTINGS */}
        {activeTab === 'account' && (
          <main className="p-4 pt-6 space-y-4">
            <div className="glass-card rounded-2xl p-4 flex items-center gap-3.5">
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="Admin"
                  onError={() => setLogoError(true)}
                  className="w-14 h-14 rounded-full object-cover bg-white p-0.5 ring-2 ring-[#7ED321]"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#7ED321] text-[#071810] font-extrabold flex items-center justify-center">
                  AD
                </div>
              )}
              <div>
                <h2 className="text-base font-extrabold text-white">Admin</h2>
                <p className="text-xs text-emerald-200/70">abcd@aeriv.com</p>
                <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-[#7ED321]/20 text-[#7ED321] font-bold">
                  {t.verifiedAdmin}
                </span>
              </div>
            </div>

            {/* Settings Card with Language Switcher */}
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#7ED321]" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">{t.settings}</h3>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-100">
                    <Globe className="w-4 h-4 text-[#7ED321]" /> {t.languageLabel}
                  </div>
                </div>
                <p className="text-[11px] text-emerald-200/65">{t.languageSub}</p>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'bn', label: 'বাংলা' },
                    { code: 'hi', label: 'हिन्दी' },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => onChangeLanguage(lang.code)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        language === lang.code
                          ? 'bg-[#7ED321] text-[#071810] border-[#7ED321]'
                          : 'bg-[#07150F] text-emerald-100 border-white/10 hover:border-[#7ED321]/40'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Subscription Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#163C2B] to-[#0B1F17] border border-[#7ED321]/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#7ED321]" />
                  <span className="text-xs font-bold text-white">{t.proSub}</span>
                </div>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#7ED321] text-[#071810]">
                  {t.active}
                </span>
              </div>
              <div className="flex items-baseline gap-1 tabular-nums">
                <span className="text-2xl font-extrabold text-white">₹299</span>
                <span className="text-xs text-emerald-200/70">{t.perMonth}</span>
              </div>
              <div className="space-y-1 text-[11px] text-emerald-100/80 pt-1 border-t border-white/10">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#7ED321]" /> {t.feat1}
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#7ED321]" /> {t.feat2}
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#7ED321]" /> {t.feat3}
                </div>
              </div>
              <div className="text-[10px] text-emerald-200/60">{t.nextBilling}</div>
            </div>

            <button
              onClick={onLogout}
              className="w-full py-3.5 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-200 font-bold text-xs flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" /> {t.signOut}
            </button>
          </main>
        )}

        {/* Bottom Navigation Bar */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#0B1F17]/95 backdrop-blur-lg border-t border-white/10 px-5 py-2.5 flex items-center justify-between z-40">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-[#7ED321]' : 'text-emerald-200/55'}`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{t.navHome}</span>
          </button>

          <button
            onClick={() => setActiveTab('ponds')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'ponds' ? 'text-[#7ED321]' : 'text-emerald-200/55'}`}
          >
            <Waves className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{t.navPonds}</span>
          </button>

          <button
            onClick={onOpenScan}
            className="-mt-7 w-14 h-14 rounded-full bg-[#7ED321] hover:bg-[#8be02c] text-[#071810] flex items-center justify-center shadow-xl shadow-[#7ED321]/35 ring-4 ring-[#081812] transition active:scale-95"
            title="AI Pond Scan & 3:30 AM Simulator"
          >
            <Plus className="w-7 h-7 stroke-[2.5]" />
          </button>

          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'alerts' ? 'text-[#7ED321]' : 'text-emerald-200/55'}`}
          >
            <Bell className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{t.navAlerts}</span>
          </button>

          <button
            onClick={() => setActiveTab('account')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'account' ? 'text-[#7ED321]' : 'text-emerald-200/55'}`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{t.navPlan}</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
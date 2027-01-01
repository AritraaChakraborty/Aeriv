import React, { useState } from 'react';
import { X, Camera, Zap, Volume2, Radio, CheckCircle2, AlertTriangle } from 'lucide-react';
import { analyzePondImage, speakBengaliAlert } from '../utils/weatherAndVision';

export default function ScanAndSimModal({ ponds, weather, onClose, onSimulateCrash }) {
  const [selectedPondId, setSelectedPondId] = useState(ponds[0].id);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [crashTriggered, setCrashTriggered] = useState(false);

  const selectedPond = ponds.find((p) => p.id === selectedPondId) || ponds[0];

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    const vision = await analyzePondImage(file);
    const weatherPenalty = Math.round(weather.cloudCover * 0.35 + (weather.humidity - 50) * 0.4);
    const riskScore = Math.min(96, Math.max(12, Math.round(vision.algaeScore * 0.65 + weatherPenalty)));
    setScanResult({
      ...vision,
      riskScore,
      safe: riskScore < 55,
    });
  };

  const triggerDemoCrash = () => {
    setCrashTriggered(true);
    onSimulateCrash(selectedPond.id);
    speakBengaliAlert(selectedPond.name);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto no-scrollbar rounded-t-[30px] sm:rounded-[30px] bg-[#0B1F17] border border-[#7ED321]/30 p-5 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-white">AI Water Scan & Simulator</h2>
            <p className="text-xs text-emerald-200/70">Zero-probe algae vision + 3:30 AM crash test</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Pond Selector */}
        <div>
          <label className="text-xs text-emerald-200/75 block mb-1.5">Select Pond</label>
          <select
            value={selectedPondId}
            onChange={(e) => setSelectedPondId(e.target.value)}
            className="w-full rounded-xl bg-[#10281E] border border-emerald-500/25 px-3.5 py-2.5 text-sm text-white focus:outline-none"
          >
            {ponds.map((p) => (
              <option key={p.id} value={p.id}>{p.name} ({p.species})</option>
            ))}
          </select>
        </div>

        {/* Real Browser Photo Upload Algae Scanner */}
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#7ED321]" /> Evening Water Photo Check
            </span>
            <span className="text-[10px] text-emerald-300/70">Cloud: {weather.cloudCover}%</span>
          </div>

          <label className="block border-2 border-dashed border-[#7ED321]/35 rounded-2xl p-4 text-center cursor-pointer hover:bg-[#7ED321]/5 transition">
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            {previewUrl ? (
              <img src={previewUrl} alt="Uploaded Pond" className="w-full h-32 object-cover rounded-xl" />
            ) : (
              <div className="py-3 space-y-1">
                <Camera className="w-7 h-7 text-[#7ED321] mx-auto" />
                <div className="text-xs font-semibold text-white">Tap to upload pond water photo</div>
                <div className="text-[11px] text-emerald-200/60">Analyzes green algae intensity + live Kalyani weather</div>
              </div>
            )}
          </label>

          {scanResult && (
            <div
              className={`p-3.5 rounded-xl border ${
                scanResult.safe
                  ? 'bg-[#7ED321]/15 border-[#7ED321]/40'
                  : 'bg-red-500/15 border-red-500/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{scanResult.waterLabel}</span>
                <span className="text-sm font-extrabold text-[#7ED321]">
                  {scanResult.riskScore}% Risk
                </span>
              </div>
              <p className="text-[11px] text-emerald-100/80 mt-1">
                Algae Score: {scanResult.algaeScore}% • Humidity: {weather.humidity}% •{' '}
                {scanResult.safe ? 'Tonight looks safe.' : 'High 3 AM DO crash risk — enable Auto-Protect!'}
              </p>
            </div>
          )}
        </div>

        {/* 1-Tap Judge Demo: 3:30 AM Crash Simulator */}
        <div className="rounded-2xl bg-gradient-to-br from-red-950/70 to-[#14281E] border border-red-500/35 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-red-300">
            <Zap className="w-4 h-4" /> Live Pitch Demo: 3:30 AM Oxygen Crash
          </div>
          <p className="text-[11px] text-emerald-100/80 leading-relaxed">
            Simulates a sudden DO drop to <strong>2.1 mg/L</strong>, fires a <strong>Bengali Voice Alarm</strong>, alerts nearby ponds within <strong>2 km</strong>, and auto-starts the ESP32 aerator.
          </p>

          <button
            onClick={triggerDemoCrash}
            className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-500/25 transition-all"
          >
            <Volume2 className="w-4 h-4" /> Trigger 3:30 AM Crash & Bengali Alert
          </button>

          {crashTriggered && (
            <div className="p-3 rounded-xl bg-black/40 border border-emerald-400/30 space-y-1.5 text-[11px]">
              <div className="flex items-center gap-1.5 text-red-300 font-bold">
                <AlertTriangle className="w-3.5 h-3.5" /> সতর্কতা! পুকুরে অক্সিজেন কমে ২.১ mg/L!
              </div>
              <div className="flex items-center gap-1.5 text-[#7ED321] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> ESP32 Relay CLOSED → Aerator Auto-Started
              </div>
              <div className="flex items-center gap-1.5 text-sky-300">
                <Radio className="w-3.5 h-3.5" /> 2 km Neighborhood Alert sent to 3 nearby ponds
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
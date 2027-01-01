import React, { useState, useEffect } from 'react';
import { INITIAL_PONDS } from './data/mockPonds';
import { fetchKalyaniWeather } from './utils/weatherAndVision';
import LoginView from './components/LoginView';
import MobileAppView from './components/MobileAppView';
import DesktopView from './components/DesktopView';
import PondDetailModal from './components/PondDetailModal';
import ScanAndSimModal from './components/ScanAndSimModal';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Auto-detect mobile (< 768px) vs desktop, with manual override from Navbar
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  );
  const [ponds, setPonds] = useState(INITIAL_PONDS);
  const [weather, setWeather] = useState({
    temp: 29,
    humidity: 78,
    cloudCover: 52,
    windSpeed: 10,
    condition: 'Partly Cloudy',
    live: false,
  });
  const [selectedPondId, setSelectedPondId] = useState(null);
  const [showScanModal, setShowScanModal] = useState(false);

  // Fetch live Kalyani weather on load
  useEffect(() => {
    fetchKalyaniWeather().then(setWeather);
  }, []);

  // Live DO recovery simulation whenever a pond's aerator pump is ON
  useEffect(() => {
    const timer = setInterval(() => {
      setPonds((prev) =>
        prev.map((pond) => {
          if (!pond.pumpOn) return pond;
          const nextDO = Math.min(6.5, Number((pond.doLevel + 0.15).toFixed(2)));
          const nextRisk = Math.max(15, pond.crashRisk - 3);
          return {
            ...pond,
            doLevel: nextDO,
            crashRisk: nextRisk,
            healthIndex: Math.min(95, pond.healthIndex + 1),
            issues: nextDO >= 4.2 ? [] : pond.issues,
          };
        })
      );
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleTogglePump = (pondId) => {
    setPonds((prev) =>
      prev.map((p) =>
        p.id === pondId
          ? {
              ...p,
              pumpOn: !p.pumpOn,
              motorAmps: !p.pumpOn ? 4.2 : 0.0,
              activities: [
                {
                  title: !p.pumpOn ? 'Aerator Switched ON by Admin' : 'Aerator Switched OFF by Admin',
                  time: 'Just now',
                  tag: !p.pumpOn ? 'Running' : 'Stopped',
                  color: 'emerald',
                },
                ...p.activities,
              ],
            }
          : p
      )
    );
  };

  const handleToggleAuto = (pondId) => {
    setPonds((prev) =>
      prev.map((p) => (p.id === pondId ? { ...p, autoProtect: !p.autoProtect } : p))
    );
  };

  const handleSimulateCrash = (pondId) => {
    setPonds((prev) =>
      prev.map((p) =>
        p.id === pondId
          ? {
              ...p,
              doLevel: 2.1,
              crashRisk: 91,
              healthIndex: 42,
              pumpOn: true,
              motorAmps: 4.4,
              issues: [
                'CRITICAL 3:30 AM DO CRASH (2.1 mg/L) — Bengali voice alert sent & aerator auto-started!',
              ],
              activities: [
                { title: 'CRITICAL DO Crash — Auto-Aerator Triggered', time: 'Just now', tag: 'Emergency', color: 'red' },
                ...p.activities,
              ],
            }
          : p
      )
    );
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={() => setIsAuthenticated(true)} />;
  }

  const selectedPond = ponds.find((p) => p.id === selectedPondId) || null;

  return (
    <>
      {viewMode === 'mobile' ? (
        <MobileAppView
          ponds={ponds}
          weather={weather}
          onSelectPond={setSelectedPondId}
          onOpenScan={() => setShowScanModal(true)}
          onTogglePump={handleTogglePump}
          onSwitchToDesktop={() => setViewMode('desktop')}
          onLogout={() => setIsAuthenticated(false)}
        />
      ) : (
        <DesktopView
          ponds={ponds}
          weather={weather}
          onSelectPond={setSelectedPondId}
          onOpenScan={() => setShowScanModal(true)}
          onTogglePump={handleTogglePump}
          onSwitchToApp={() => setViewMode('mobile')}
          onLogout={() => setIsAuthenticated(false)}
        />
      )}

      {selectedPond && (
        <PondDetailModal
          pond={selectedPond}
          onClose={() => setSelectedPondId(null)}
          onTogglePump={handleTogglePump}
          onToggleAuto={handleToggleAuto}
        />
      )}

      {showScanModal && (
        <ScanAndSimModal
          ponds={ponds}
          weather={weather}
          onClose={() => setShowScanModal(false)}
          onSimulateCrash={handleSimulateCrash}
        />
      )}
    </>
  );
}
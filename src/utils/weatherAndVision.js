// Fetches real live weather for Kalyani, West Bengal (22.9751° N, 88.4345° E) using free Open-Meteo API
export async function fetchKalyaniWeather() {
  try {
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=22.9751&longitude=88.4345&current=temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m,weather_code&timezone=Asia%2FKolkata'
    );
    if (!res.ok) throw new Error('Weather API unavailable');
    const data = await res.json();
    const c = data.current;
    return {
      temp: Math.round(c.temperature_2m),
      humidity: Math.round(c.relative_humidity_2m),
      cloudCover: Math.round(c.cloud_cover),
      windSpeed: Math.round(c.wind_speed_10m),
      condition: c.cloud_cover > 65 ? 'Heavy Clouds' : c.cloud_cover > 30 ? 'Partly Cloudy' : 'Clear Sky',
      live: true,
    };
  } catch {
    return {
      temp: 29,
      humidity: 82,
      cloudCover: 64,
      windSpeed: 9,
      condition: 'Humid & Cloudy',
      live: false,
    };
  }
}

// Analyzes an uploaded pond photo in the browser to estimate Green Algae Density (0-100%)
export function analyzePondImage(file) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 64;
      canvas.height = 64;
      ctx.drawImage(img, 0, 0, 64, 64);
      const { data } = ctx.getImageData(0, 0, 64, 64);
      let rSum = 0, gSum = 0, bSum = 0;
      const pixels = data.length / 4;
      for (let i = 0; i < data.length; i += 4) {
        rSum += data[i];
        gSum += data[i + 1];
        bSum += data[i + 2];
      }
      const r = rSum / pixels;
      const g = gSum / pixels;
      const b = bSum / pixels;
      // Green dominance + darkness indicator for murky algae blooms
      const greenRatio = (g - (r + b) / 2) / 255;
      const darkness = 1 - (r + g + b) / (3 * 255);
      const rawScore = Math.round(Math.min(96, Math.max(18, 45 + greenRatio * 180 + darkness * 35)));
      URL.revokeObjectURL(url);
      resolve({
        algaeScore: rawScore,
        waterLabel: rawScore > 70 ? 'Dense Algae Bloom' : rawScore > 45 ? 'Moderate Algae' : 'Healthy Clear Water',
      });
    };
    img.src = url;
  });
}

// Plays an instant Bengali + English emergency voice alert using browser Web Speech API
export function speakBengaliAlert(pondName) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(
    `সতর্কতা! ${pondName} পুকুরে অক্সিজেন দ্রুত কমে যাচ্ছে। এয়ারেটর পাম্প স্বয়ংক্রিয়ভাবে চালু করা হচ্ছে। Warning! Critical dissolved oxygen drop detected in ${pondName}. Starting aerator automatically.`
  );
  msg.lang = 'bn-IN';
  msg.rate = 0.95;
  window.speechSynthesis.speak(msg);
}
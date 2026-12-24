import { useState, useEffect } from 'react';

const WMO_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Slight showers',
  81: 'Moderate showers',
  82: 'Violent showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Severe thunderstorm',
};

export default function QuickInfoBar() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=31.88&longitude=78.63&current=temperature_2m,weather_code&timezone=Asia/Kolkata',
      { signal: controller.signal },
    )
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then((data) => {
        const temp = Math.round(data.current.temperature_2m);
        const code = data.current.weather_code;
        setWeather({ temp: `${temp}°C`, condition: WMO_CODES[code] || 'Nako' });
      })
      .catch(() => {
        if (!controller.signal.aborted) setWeather({ condition: 'Weather unavailable' });
      });
    return () => controller.abort();
  }, []);

  return (
    <p className="weather">
      {weather
        ? [weather.temp, weather.condition].filter(Boolean).join(' · ')
        : 'Checking local weather…'}
      <a href="https://open-meteo.com/">Open-Meteo ↗</a>
    </p>
  );
}

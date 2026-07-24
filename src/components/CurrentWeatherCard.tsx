import React from 'react';
import { Wind, Droplets, Thermometer, Compass, CloudSun, Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun } from 'lucide-react';
import { WeatherData, City } from '../types';
import { getWeatherDescription, getOutdoorRecommendation } from '../api';

interface CurrentWeatherCardProps {
  weather: WeatherData;
  city: City;
}

const getWeatherIcon = (code: number, className: string = "w-6 h-6") => {
  if (code <= 1) return <Sun className={`${className} text-amber-500`} />;
  if (code === 2) return <CloudSun className={`${className} text-amber-500`} />;
  if (code === 3) return <Cloud className={`${className} text-slate-400`} />;
  if (code >= 45 && code <= 48) return <CloudFog className={`${className} text-slate-400`} />;
  if (code >= 51 && code <= 57) return <CloudDrizzle className={`${className} text-blue-400`} />;
  if (code >= 61 && code <= 67) return <CloudRain className={`${className} text-blue-500`} />;
  if (code >= 71 && code <= 77) return <CloudSnow className={`${className} text-sky-300`} />;
  if (code >= 80 && code <= 82) return <CloudRain className={`${className} text-blue-600`} />;
  if (code >= 85 && code <= 86) return <CloudSnow className={`${className} text-sky-400`} />;
  if (code >= 95 && code <= 99) return <CloudLightning className={`${className} text-purple-500`} />;
  return <Sun className={`${className} text-amber-500`} />;
};

const getWindDirection = (degree: number) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(degree / 45) % 8];
};

export default function CurrentWeatherCard({ weather, city }: CurrentWeatherCardProps) {
  const current = weather.current_weather;
  const recommendation = getOutdoorRecommendation(weather.daily);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
      <div className="md:col-span-2 glass-card p-8 flex flex-col justify-between glow-blue">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-blue-400 font-medium mb-1 uppercase tracking-widest text-xs">Current Conditions</p>
            <h2 className="text-5xl font-light mb-1 text-white">{city.name}</h2>
            <p className="text-slate-400">
              {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
            </p>
          </div>
          <div className="bg-blue-500/10 p-3 rounded-2xl text-blue-400">
            {getWeatherIcon(current.weathercode, "w-12 h-12")}
          </div>
        </div>

        <div className="py-10 text-center">
          <span className="text-[120px] font-thin leading-none tracking-tighter text-white">
            {Math.round(current.temperature)}°
          </span>
          <p className="text-2xl text-slate-300 font-medium">
            {getWeatherDescription(current.weathercode)}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="glass-card p-6 flex-1 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Current Details</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
                  <Wind className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">Wind</span>
              </div>
              <span className="text-white font-semibold">{current.windspeed} km/h</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">Direction</span>
              </div>
              <span className="text-white font-semibold">{getWindDirection(current.winddirection)}</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 flex-1 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
             Intelligence Insight
          </h3>
          <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10">
            <p className="text-sm leading-relaxed text-blue-100">
              {recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

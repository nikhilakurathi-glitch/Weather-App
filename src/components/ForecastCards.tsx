import React from 'react';
import { format, parseISO, isToday } from 'date-fns';
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun, CloudSun, Wind } from 'lucide-react';
import { DailyForecast } from '../types';
import { getWeatherDescription } from '../api';

interface ForecastCardsProps {
  daily: DailyForecast;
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

export default function ForecastCards({ daily }: ForecastCardsProps) {
  return (
    <div className="mt-8">
      <h3 className="text-sm font-semibold mb-6 flex items-center gap-2 text-white">
        <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
        7-Day Forecast
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {daily.time.map((timeStr, index) => {
          const date = parseISO(timeStr);
          const isCurrentDay = isToday(date);
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);
          const code = daily.weathercode[index];
          const description = getWeatherDescription(code);

          return (
            <div 
              key={timeStr} 
              className={`flex flex-col items-center justify-between p-4 glass-card transition-all duration-300 hover:bg-white/5
                ${isCurrentDay 
                  ? 'border-blue-500/50 bg-blue-500/10 glow-blue scale-105 z-10' 
                  : 'opacity-80 hover:opacity-100'
                }`}
            >
              <span className={`text-[10px] uppercase font-bold mb-1 ${isCurrentDay ? 'text-blue-400' : 'text-slate-500'}`}>
                {isCurrentDay ? 'Today' : format(date, 'EEE')}
              </span>
              <span className={`text-xs mb-3 ${isCurrentDay ? 'text-blue-200' : 'text-slate-400'}`}>
                {format(date, 'MMM d')}
              </span>
              
              <div className="my-3">
                {getWeatherIcon(code, isCurrentDay ? "w-8 h-8 text-blue-400 drop-shadow-md" : "w-8 h-8 text-slate-400")}
              </div>
              
              <div className="flex flex-col items-center mt-2">
                <span className={`font-bold text-lg ${isCurrentDay ? 'text-white' : 'text-slate-200'}`}>
                  {maxTemp}°
                </span>
                <span className={`text-[10px] ${isCurrentDay ? 'text-blue-300' : 'text-slate-500'}`}>
                  {minTemp}°
                </span>
              </div>
              <span className={`text-[10px] text-center mt-2 line-clamp-2 min-h-8 flex items-center justify-center ${isCurrentDay ? 'text-blue-200' : 'text-slate-400'}`}>
                {description}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

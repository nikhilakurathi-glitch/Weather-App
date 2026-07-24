import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';
import { DailyForecast } from '../types';

interface WeatherChartProps {
  daily: DailyForecast;
}

export default function WeatherChart({ daily }: WeatherChartProps) {
  const data = daily.time.map((timeStr, index) => ({
    date: format(parseISO(timeStr), 'EEE, MMM d'),
    maxTemp: daily.temperature_2m_max[index],
    minTemp: daily.temperature_2m_min[index],
  }));

  return (
    <div className="w-full h-72 mt-8 glass-card p-6">
      <h3 className="text-sm font-semibold mb-6 flex items-center gap-2 text-white">
        <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
        Temperature Trends (7 Days)
      </h3>
      <div className="w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorMaxTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorMinTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              unit="°"
            />
            <Tooltip
              contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ fontSize: '14px', fontWeight: 500 }}
              labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
            />
            <Area
              type="monotone"
              dataKey="maxTemp"
              name="High"
              stroke="#38bdf8"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorMaxTemp)"
              activeDot={{ r: 6, strokeWidth: 0, fill: '#38bdf8' }}
            />
            <Area
              type="monotone"
              dataKey="minTemp"
              name="Low"
              stroke="#818cf8"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorMinTemp)"
              activeDot={{ r: 6, strokeWidth: 0, fill: '#818cf8' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

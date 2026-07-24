/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastCards from './components/ForecastCards';
import WeatherChart from './components/WeatherChart';
import { City, WeatherData, WeatherState } from './types';
import { fetchWeather } from './api';
import { CloudRain, AlertCircle, CloudSun } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<WeatherState>({
    city: null,
    weather: null,
    loading: false,
    error: null,
  });

  // Try to load a default city on mount, e.g., London
  useEffect(() => {
    const defaultCity: City = {
      id: 2643743,
      name: 'London',
      latitude: 51.50853,
      longitude: -0.12574,
      country: 'United Kingdom',
    };
    handleSelectCity(defaultCity);
  }, []);

  const handleSelectCity = async (city: City) => {
    setState((prev) => ({ ...prev, city, loading: true, error: null }));
    try {
      const data = await fetchWeather(city.latitude, city.longitude);
      setState({
        city,
        weather: data,
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error(error);
      setState((prev) => ({
        ...prev,
        loading: false,
        error: 'Failed to fetch weather data. Please try again.',
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#080b12] text-slate-100 font-sans pb-20 selection:bg-blue-500/30 relative overflow-hidden">
      <div className="absolute inset-0 weather-gradient -z-10 fixed"></div>
      <div className="absolute top-[0px] left-[0px] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] opacity-50 pointer-events-none fixed"></div>
      <div className="absolute bottom-[0px] right-[0px] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] opacity-30 pointer-events-none fixed"></div>

      <header className="py-8 px-6 mb-8 relative z-30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Weather<span className="text-blue-400 font-light">Intelligence</span>
            </h1>
            <p className="text-slate-400 text-sm">Strategic outdoor forecasting & data</p>
          </div>
          <div className="w-full md:w-auto flex-1">
            <SearchBar onSelectCity={handleSelectCity} />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 w-full">
        {state.loading && !state.weather && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-lg">Analyzing atmospheric data...</p>
          </div>
        )}

        {state.error && (
          <div className="glass-card bg-red-900/10 border-red-500/20 text-red-400 p-6 rounded-2xl flex items-start gap-4 mb-8">
            <AlertCircle className="h-6 w-6 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-lg text-red-300">Error</h3>
              <p>{state.error}</p>
            </div>
          </div>
        )}

        {state.weather && state.city && (
          <div className={`transition-opacity duration-500 ${state.loading ? 'opacity-50' : 'opacity-100'}`}>
            <CurrentWeatherCard weather={state.weather} city={state.city} />
            <ForecastCards daily={state.weather.daily} />
            <WeatherChart daily={state.weather.daily} />
          </div>
        )}

        {!state.loading && !state.error && !state.city && (
          <div className="flex flex-col items-center justify-center py-32 text-slate-400 text-center glass-card max-w-2xl mx-auto mt-12 p-12">
            <CloudRain className="h-20 w-20 mb-6 text-slate-600" />
            <h2 className="text-2xl font-semibold text-slate-300 mb-2">No Location Selected</h2>
            <p className="max-w-md text-slate-500">
              Search for a city above to see detailed forecasts, temperature trends, and outdoor planning recommendations.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

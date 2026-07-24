import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, MapPin } from 'lucide-react';
import { City } from '../types';
import { searchCities } from '../api';

interface SearchBarProps {
  onSelectCity: (city: City) => void;
}

export default function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchDebounced = setTimeout(async () => {
      if (query.length > 1) {
        setLoading(true);
        try {
          const data = await searchCities(query);
          setResults(data);
          setIsOpen(true);
        } catch (error) {
          console.error(error);
          setResults([]);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 500);

    return () => clearTimeout(fetchDebounced);
  }, [query]);

  const handleSelect = (city: City) => {
    onSelectCity(city);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl mx-auto">
      <div className="relative flex items-center">
        <Search className="absolute left-4 text-slate-500 h-5 w-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (results.length > 0) setIsOpen(true);
          }}
          placeholder="Search city (e.g. Reykjavik, IS)..."
          className="w-full pl-12 pr-12 py-3 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm placeholder:text-slate-500 text-slate-100"
        />
        {loading && (
          <Loader2 className="absolute right-4 text-blue-500 h-5 w-5 animate-spin" />
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full glass-card overflow-hidden z-50">
          <ul>
            {results.map((city) => (
              <li key={city.id}>
                <button
                  onClick={() => handleSelect(city)}
                  className="w-full text-left px-4 py-3 hover:bg-white/5 flex items-center gap-3 transition-colors border-b border-white/5 last:border-0"
                >
                  <div className="bg-blue-500/10 text-blue-400 p-2 rounded-full">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-slate-200 font-medium">{city.name}</span>
                    <span className="block text-sm text-slate-400">
                      {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {isOpen && query.length > 1 && !loading && results.length === 0 && (
        <div className="absolute top-full mt-2 w-full glass-card p-6 text-center z-50">
          <p className="text-slate-400">No cities found for "{query}"</p>
        </div>
      )}
    </div>
  );
}

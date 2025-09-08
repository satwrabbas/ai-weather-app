
import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto">
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="e.g., London, Tokyo, New York"
          className="w-full px-5 py-3.5 text-lg bg-slate-700/50 text-white rounded-full border-2 border-transparent focus:border-sky-500 focus:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-all duration-300 placeholder-slate-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !city.trim()}
          className="absolute inset-y-0 right-0 flex items-center justify-center px-6 text-lg font-semibold text-white bg-sky-600 rounded-full m-1.5 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300"
        >
          {isLoading ? '...' : 'Search'}
        </button>
      </div>
    </form>
  );
};

import React, { useState, KeyboardEvent } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';

interface NaturalLanguageInputProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const NaturalLanguageInput: React.FC<NaturalLanguageInputProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  const handleSend = () => {
    if (query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  return (
    <div className="relative mb-6">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Sparkles className={`h-5 w-5 ${isLoading ? 'text-amber-400 animate-pulse' : 'text-amber-500'}`} />
      </div>
      <input
        type="text"
        className="block w-full pl-10 pr-12 py-3 border border-amber-500/20 rounded-xl leading-5 bg-slate-800/50 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-200 sm:text-sm font-sans"
        placeholder="Ask Gemini... (e.g., 'What is 15% of 250?')"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-2">
        <button
          onClick={handleSend}
          disabled={!query.trim() || isLoading}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
          ) : (
            <ArrowRight className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
};

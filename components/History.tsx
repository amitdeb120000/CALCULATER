import React from 'react';
import { CalculationHistoryItem } from '../types';
import { Clock, Sparkles } from 'lucide-react';

interface HistoryProps {
  history: CalculationHistoryItem[];
  onSelect: (item: CalculationHistoryItem) => void;
  onClear: () => void;
}

export const History: React.FC<HistoryProps> = ({ history, onSelect, onClear }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-slate-700/50 flex justify-between items-center">
        <div className="flex items-center gap-2 text-calculator-textSecondary">
            <Clock size={16} />
            <span className="text-sm font-semibold uppercase tracking-wider">History</span>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="text-xs text-red-400 hover:text-red-300 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2">
            <Clock size={32} opacity={0.5} />
            <p className="text-sm">No calculations yet</p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelect(item)}
              className="group cursor-pointer p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-slate-700/50"
            >
              <div className="flex justify-between items-start mb-1">
                <div className="text-calculator-textSecondary text-sm font-mono truncate max-w-[180px]">
                  {item.expression}
                </div>
                {item.isAi && <Sparkles size={12} className="text-amber-400 shrink-0 mt-1" />}
              </div>
              <div className="text-calculator-text text-lg font-medium text-right">
                = {item.result}
              </div>
              {item.explanation && (
                <div className="mt-2 text-xs text-slate-500 bg-slate-800/50 p-2 rounded border-l-2 border-amber-500/50">
                  {item.explanation}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

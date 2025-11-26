import React, { useEffect, useRef } from 'react';

interface DisplayProps {
  expression: string;
  result: string;
  isAiThinking: boolean;
}

export const Display: React.FC<DisplayProps> = ({ expression, result, isAiThinking }) => {
  const resultRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic could go here if needed for long numbers
  
  return (
    <div className="w-full h-32 md:h-40 bg-calculator-display rounded-2xl mb-4 p-4 flex flex-col justify-end items-end shadow-inner-display relative overflow-hidden border border-slate-700/50">
      {/* Expression (History/Input) */}
      <div className="text-calculator-textSecondary text-sm md:text-lg font-mono mb-1 tracking-wide opacity-80 break-all text-right w-full">
        {expression || '\u00A0'}
      </div>

      {/* Main Result */}
      <div 
        ref={resultRef}
        className={`text-4xl md:text-6xl font-medium font-sans tracking-tight text-right w-full break-all transition-all duration-300 ${isAiThinking ? 'animate-pulse text-calculator-accent' : 'text-calculator-text'}`}
      >
        {isAiThinking ? 'Calculating...' : (result || '0')}
      </div>

      {/* Subtle scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-10 pointer-events-none bg-[length:100%_4px,3px_100%]"></div>
    </div>
  );
};

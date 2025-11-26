import React from 'react';
import { KeyType, CalculatorMode } from '../types';

interface KeypadProps {
  onKeyPress: (key: string, type: KeyType) => void;
  mode: CalculatorMode;
}

interface KeyConfig {
  label: string;
  value: string;
  type: KeyType;
  span?: string; // Col span class
  icon?: React.ReactNode;
}

export const Keypad: React.FC<KeypadProps> = ({ onKeyPress, mode }) => {
  
  const basicKeys: KeyConfig[] = [
    { label: 'C', value: 'clear', type: 'action', span: 'col-span-1 text-red-400' },
    { label: '⌫', value: 'backspace', type: 'action' },
    { label: '%', value: '%', type: 'function' },
    { label: '÷', value: '/', type: 'operator' },
    
    { label: '7', value: '7', type: 'number' },
    { label: '8', value: '8', type: 'number' },
    { label: '9', value: '9', type: 'number' },
    { label: '×', value: '*', type: 'operator' },
    
    { label: '4', value: '4', type: 'number' },
    { label: '5', value: '5', type: 'number' },
    { label: '6', value: '6', type: 'number' },
    { label: '-', value: '-', type: 'operator' },
    
    { label: '1', value: '1', type: 'number' },
    { label: '2', value: '2', type: 'number' },
    { label: '3', value: '3', type: 'number' },
    { label: '+', value: '+', type: 'operator' },
    
    { label: '0', value: '0', type: 'number', span: 'col-span-2' },
    { label: '.', value: '.', type: 'number' },
    { label: '=', value: '=', type: 'action', span: 'bg-calculator-accent text-white hover:bg-calculator-accentHover' },
  ];

  const scientificKeys: KeyConfig[] = [
    { label: 'sin', value: 'sin(', type: 'scientific' },
    { label: 'cos', value: 'cos(', type: 'scientific' },
    { label: 'tan', value: 'tan(', type: 'scientific' },
    { label: 'deg', value: 'deg', type: 'scientific' }, // Toggle? simplified for now
    { label: 'ln', value: 'log(', type: 'scientific' },
    { label: 'log', value: 'log10(', type: 'scientific' },
    { label: '(', value: '(', type: 'scientific' },
    { label: ')', value: ')', type: 'scientific' },
    { label: '√', value: 'sqrt(', type: 'scientific' },
    { label: '^', value: '^', type: 'scientific' },
    { label: 'π', value: 'pi', type: 'scientific' },
    { label: 'e', value: 'e', type: 'scientific' },
  ];

  const getButtonStyle = (key: KeyConfig) => {
    let base = "h-14 md:h-16 rounded-xl flex items-center justify-center text-lg md:text-xl font-medium transition-all duration-150 active:scale-95 select-none shadow-sm ";
    
    if (key.span?.includes('bg-calculator-accent')) {
        return base + key.span; // Special case for equals
    }

    switch (key.type) {
      case 'number':
        return base + "bg-calculator-surface text-calculator-text hover:bg-slate-700 " + (key.span || '');
      case 'operator':
        return base + "bg-calculator-surface text-calculator-operator hover:bg-slate-700/80";
      case 'action':
        return base + "bg-calculator-surface text-calculator-accent hover:bg-slate-700/80 " + (key.span || '');
      case 'function':
      case 'scientific':
        return base + "bg-slate-800 text-calculator-function hover:bg-slate-700 text-base";
      default:
        return base;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {mode === CalculatorMode.SCIENTIFIC && (
        <div className="grid grid-cols-4 gap-3 animate-fade-in-down mb-2 p-3 bg-slate-800/30 rounded-2xl border border-slate-700/30">
          {scientificKeys.map((key) => (
            <button
              key={key.label}
              className={getButtonStyle(key)}
              onClick={() => onKeyPress(key.value, key.type)}
            >
              {key.label}
            </button>
          ))}
        </div>
      )}
      
      <div className="grid grid-cols-4 gap-3 md:gap-4">
        {basicKeys.map((key) => (
          <button
            key={key.label}
            className={getButtonStyle(key)}
            onClick={() => onKeyPress(key.value, key.type)}
          >
            {key.label}
          </button>
        ))}
      </div>
    </div>
  );
};

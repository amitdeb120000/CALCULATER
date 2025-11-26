import React, { useState, useEffect, useCallback } from 'react';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { History } from './components/History';
import { NaturalLanguageInput } from './components/NaturalLanguageInput';
import { CalculatorMode, CalculationHistoryItem, KeyType } from './types';
import { solveMathProblem } from './services/geminiService';
import { Calculator, Grip, LayoutGrid } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<CalculatorMode>(CalculatorMode.STANDARD);
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastKey, setLastKey] = useState<string | null>(null);

  // Constants
  const MAX_HISTORY = 50;

  const calculateResult = useCallback((expr: string) => {
    try {
      // Basic sanitization to prevent unsafe code execution
      // Allowing basic math, parenthesis, and math functions
      const sanitized = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/sqrt\(/g, 'Math.sqrt(')
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/log\(/g, 'Math.log(')
        .replace(/log10\(/g, 'Math.log10(')
        .replace(/\^/g, '**');

      // Check for valid characters only
      if (/[^0-9+\-*/().% MathPIEerlogsinctsqrt*,]/.test(sanitized)) {
        throw new Error("Invalid characters");
      }

      // eslint-disable-next-line no-new-func
      const calcFn = new Function(`return ${sanitized}`);
      const val = calcFn();
      
      if (!isFinite(val) || isNaN(val)) {
        return "Error";
      }

      // Format to avoid long decimals
      const stringVal = String(val);
      if (stringVal.includes('.') && stringVal.length > 10) {
        return parseFloat(val).toPrecision(10).toString();
      }
      return stringVal;

    } catch (e) {
      return "Error";
    }
  }, []);

  const addToHistory = (expr: string, res: string, isAi = false, explanation?: string) => {
    const newItem: CalculationHistoryItem = {
      id: Date.now().toString(),
      expression: expr,
      result: res,
      timestamp: Date.now(),
      isAi,
      explanation
    };
    setHistory(prev => [newItem, ...prev].slice(0, MAX_HISTORY));
  };

  const handleKeyPress = (key: string, type: KeyType) => {
    setLastKey(key);

    if (key === 'clear') {
      setExpression('');
      setResult('');
      return;
    }

    if (key === 'backspace') {
      setExpression(prev => prev.slice(0, -1));
      return;
    }

    if (key === '=') {
      if (!expression) return;
      const calcResult = calculateResult(expression);
      setResult(calcResult);
      if (calcResult !== "Error") {
        addToHistory(expression, calcResult);
        // We do NOT clear expression immediately, allowing user to see what they typed
        // But if they type a number next, we should probably clear. 
        // For this simple implementation, we assume they clear manually or append.
      }
      return;
    }

    // Handle auto-clear if previous action was calculation and new key is number
    // (Simple logic: if result exists and user types number, start fresh)
    if (result && result !== "Error" && type === 'number' && lastKey === '=') {
        setExpression(key);
        setResult('');
        return;
    }
    
    // If result exists and user types operator, use result as starting point
    if (result && result !== "Error" && (type === 'operator' || type === 'scientific') && lastKey === '=') {
        setExpression(result + key);
        setResult('');
        return;
    }

    // Reset result display if continuing to type after an error or standard calc
    if (result) {
        setResult('');
    }

    setExpression(prev => prev + key);
  };

  const handleAISearch = async (query: string) => {
    setIsLoading(true);
    setExpression(query);
    setResult('Thinking...');
    
    try {
      const aiResponse = await solveMathProblem(query);
      setResult(String(aiResponse.result));
      addToHistory(query, String(aiResponse.result), true, aiResponse.explanation);
    } catch (error) {
      setResult("AI Error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-calculator-bg flex items-center justify-center p-4 md:p-8 font-sans">
      <div className="w-full max-w-5xl h-[85vh] flex gap-6 relative">
        
        {/* Main Calculator Body */}
        <div className="flex-1 flex flex-col bg-slate-900 rounded-3xl p-6 shadow-neumorphic border border-slate-800 relative z-10">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
             </div>
             <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
                <button 
                  onClick={() => setMode(CalculatorMode.STANDARD)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${mode === CalculatorMode.STANDARD ? 'bg-calculator-surface text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Std
                </button>
                <button 
                  onClick={() => setMode(CalculatorMode.SCIENTIFIC)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${mode === CalculatorMode.SCIENTIFIC ? 'bg-calculator-surface text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Sci
                </button>
             </div>
             <button 
                className="md:hidden text-slate-400"
                onClick={() => setIsHistoryOpen(!isHistoryOpen)}
             >
                {isHistoryOpen ? <LayoutGrid size={20} /> : <Calculator size={20} />}
             </button>
          </div>

          <Display expression={expression} result={result} isAiThinking={isLoading} />
          
          <NaturalLanguageInput onSearch={handleAISearch} isLoading={isLoading} />

          <div className="flex-1">
             <Keypad onKeyPress={handleKeyPress} mode={mode} />
          </div>

          <div className="mt-4 text-center">
            <p className="text-[10px] text-slate-600 font-mono">POWERED BY GEMINI 2.5 FLASH</p>
          </div>
        </div>

        {/* History Sidebar (Desktop) */}
        <div className={`
          absolute inset-0 z-20 md:static md:w-80 md:block transition-all duration-300 transform 
          ${isHistoryOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 md:translate-x-0 md:opacity-100 pointer-events-none md:pointer-events-auto'}
        `}>
          <div className="h-full bg-slate-900 md:bg-transparent p-4 md:p-0 rounded-3xl shadow-xl md:shadow-none">
             {/* Close button for mobile */}
            <button 
                className="md:hidden absolute top-4 right-4 text-white z-30"
                onClick={() => setIsHistoryOpen(false)}
            >
                ✕
            </button>
            <History 
                history={history} 
                onSelect={(item) => {
                    setExpression(item.expression);
                    setResult(item.result);
                    if (window.innerWidth < 768) setIsHistoryOpen(false);
                }}
                onClear={() => setHistory([])}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;

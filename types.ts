export enum CalculatorMode {
  STANDARD = 'STANDARD',
  SCIENTIFIC = 'SCIENTIFIC',
  AI = 'AI'
}

export interface CalculationHistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  isAi?: boolean;
  explanation?: string;
}

export interface AIResponse {
  result: string | number;
  explanation: string;
}

export type KeyType = 'number' | 'operator' | 'function' | 'action' | 'scientific';

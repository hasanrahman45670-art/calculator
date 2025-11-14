
export type Operation = '÷' | '×' | '-' | '+';

export interface CalculatorState {
  currentOperand: string;
  previousOperand: string | null;
  operation: Operation | null;
  overwrite: boolean;
  history: string[];
}
   
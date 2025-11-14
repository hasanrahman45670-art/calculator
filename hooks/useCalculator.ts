
import { useReducer } from 'react';
import { CalculatorState, Operation } from '../types';

type Action =
  | { type: 'ADD_DIGIT'; payload: string }
  | { type: 'CHOOSE_OPERATION'; payload: Operation }
  | { type: 'CALCULATE' }
  | { type: 'CLEAR' }
  | { type: 'DELETE_DIGIT' }
  | { type: 'TOGGLE_SIGN' }
  | { type: 'ADD_PERCENT' };

const initialState: CalculatorState = {
  currentOperand: '0',
  previousOperand: null,
  operation: null,
  overwrite: false,
  history: [],
};

const INTEGER_FORMATTER = new Intl.NumberFormat('en-us', {
  maximumFractionDigits: 0,
});

function formatOperand(operand: string | null): string {
  if (operand == null) return '';
  if (operand.includes('.')) {
    const [integer, decimal] = operand.split('.');
    return `${INTEGER_FORMATTER.format(Number(integer))}.${decimal}`;
  }
  return INTEGER_FORMATTER.format(Number(operand));
}

function evaluate({ currentOperand, previousOperand, operation }: CalculatorState): number {
  const prev = parseFloat(previousOperand || '0');
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return 0;
  let computation = 0;
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '×':
      computation = prev * current;
      break;
    case '÷':
      computation = prev / current;
      break;
  }
  return computation;
}

function reducer(state: CalculatorState, action: Action): CalculatorState {
  switch (action.type) {
    case 'ADD_DIGIT':
      if (state.overwrite) {
        return { ...state, currentOperand: action.payload, overwrite: false };
      }
      if (action.payload === '0' && state.currentOperand === '0') return state;
      if (action.payload === '.' && state.currentOperand.includes('.')) return state;
      if (state.currentOperand.length >= 15) return state; // Limit input length

      return {
        ...state,
        currentOperand: `${state.currentOperand === '0' && action.payload !== '.' ? '' : state.currentOperand}${action.payload}`,
      };

    case 'CHOOSE_OPERATION':
      if (state.currentOperand === '0' && state.previousOperand === null) {
        return state;
      }

      if (state.previousOperand == null) {
        return {
          ...state,
          operation: action.payload,
          previousOperand: state.currentOperand,
          currentOperand: '0',
        };
      }
      
      if (state.currentOperand === '0') {
        return { ...state, operation: action.payload };
      }

      const result = evaluate(state);
      return {
        ...state,
        operation: action.payload,
        previousOperand: String(result),
        currentOperand: '0',
        history: [...state.history, `${formatOperand(state.previousOperand)} ${state.operation} ${formatOperand(state.currentOperand)} = ${formatOperand(String(result))}`],
      };

    case 'CALCULATE':
      if (state.operation == null || state.previousOperand == null || state.currentOperand === '0') {
        return state;
      }
      const calculationResult = evaluate(state);
      const formattedCalculation = `${formatOperand(state.previousOperand)} ${state.operation} ${formatOperand(state.currentOperand)} = ${formatOperand(String(calculationResult))}`;
      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: String(calculationResult),
        history: [...state.history, formattedCalculation],
      };

    case 'CLEAR':
      return initialState;

    case 'DELETE_DIGIT':
      if (state.overwrite) {
        return { ...state, currentOperand: '0', overwrite: false };
      }
      if (state.currentOperand === '0') return state;
      if (state.currentOperand.length === 1) {
        return { ...state, currentOperand: '0' };
      }
      return { ...state, currentOperand: state.currentOperand.slice(0, -1) };
    
    case 'TOGGLE_SIGN':
        if (state.currentOperand === '0') return state;
        return {
            ...state,
            currentOperand: String(parseFloat(state.currentOperand) * -1)
        }

    case 'ADD_PERCENT':
        if(state.currentOperand === '0') return state;
        return {
            ...state,
            currentOperand: String(parseFloat(state.currentOperand) / 100)
        }

    default:
      return state;
  }
}

export const useCalculator = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addDigit = (digit: string) => dispatch({ type: 'ADD_DIGIT', payload: digit });
  const chooseOperation = (operation: Operation) => dispatch({ type: 'CHOOSE_OPERATION', payload: operation });
  const calculate = () => dispatch({ type: 'CALCULATE' });
  const clear = () => dispatch({ type: 'CLEAR' });
  const deleteDigit = () => dispatch({ type: 'DELETE_DIGIT' });
  const toggleSign = () => dispatch({ type: 'TOGGLE_SIGN' });
  const addPercent = () => dispatch({type: 'ADD_PERCENT' });

  return { state, addDigit, chooseOperation, calculate, clear, deleteDigit, toggleSign, addPercent };
};
   
import React from 'react';
import { Operation } from '../types';

interface CalculatorDisplayProps {
  currentOperand: string;
  previousOperand: string | null;
  operation: Operation | null;
}

const INTEGER_FORMATTER = new Intl.NumberFormat('en-us', {
    maximumFractionDigits: 0,
});

const formatOperand = (operand: string | null) => {
    if (operand == null) return '';
    if (operand === "Infinity" || operand === "-Infinity" || isNaN(parseFloat(operand))) return "Error";
    if (operand.length > 15) {
      return parseFloat(operand).toExponential(5);
    }
    const [integer, decimal] = operand.split('.');
    if (decimal == null) return INTEGER_FORMATTER.format(Number(integer));
    return `${INTEGER_FORMATTER.format(Number(integer))}.${decimal}`;
}

const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  currentOperand,
  previousOperand,
  operation,
}) => {
  const getFontSize = (operand: string) => {
    if (operand.length > 12) return 'text-3xl';
    if (operand.length > 8) return 'text-4xl';
    if (operand.length > 6) return 'text-5xl';
    return 'text-6xl';
  };

  return (
    <div className="text-right h-40 flex flex-col justify-end p-4 break-words">
      <div className="text-gray-400 text-2xl h-8">
        {formatOperand(previousOperand)} {operation}
      </div>
      <div className={`font-medium font-mono transition-all duration-200 ${getFontSize(currentOperand)}`}>
        {formatOperand(currentOperand)}
      </div>
    </div>
  );
};

export default CalculatorDisplay;
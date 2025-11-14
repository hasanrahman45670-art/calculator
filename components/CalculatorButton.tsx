import React from 'react';

interface CalculatorButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'operator' | 'special';
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({
  onClick,
  children,
  className = '',
  variant = 'default',
}) => {
  const baseClasses =
    'rounded-full text-3xl font-medium flex items-center justify-center aspect-square focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1a1a1a] focus:ring-purple-500 transition-all duration-200 ease-out transform hover:-translate-y-1 active:scale-95 active:brightness-90';

  const variantClasses = {
    default: 'bg-gray-500/20 hover:bg-gray-500/40 text-white',
    operator: 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-900/30 hover:shadow-lg hover:shadow-purple-600/40',
    special: 'bg-gray-300/30 hover:bg-gray-300/40 text-white',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default CalculatorButton;
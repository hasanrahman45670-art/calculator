import React from 'react';
import { History } from './Icons';

interface HistoryPanelProps {
  history: string[];
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history }) => {
  const reversedHistory = [...history].reverse();

  return (
    <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 h-full flex flex-col max-h-[580px]">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-300">
        <History className="w-6 h-6"/>
        Calculation History
      </h2>
      <div className="flex-grow overflow-y-auto pr-2">
        {reversedHistory.length === 0 ? (
          <p className="text-gray-500 text-center mt-8">No history yet.</p>
        ) : (
          <ul className="space-y-3">
            {reversedHistory.map((calculation, index) => {
                const [expr, result] = calculation.split(' = ');
                return (
                    <li key={index} className="text-right border-b border-white/10 pb-3">
                        <p className="text-gray-400 text-sm break-words">{expr}</p>
                        <p className="text-white text-lg font-medium break-words">{result}</p>
                    </li>
                );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
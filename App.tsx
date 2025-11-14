import React from 'react';
import { useCalculator } from './hooks/useCalculator';
import CalculatorDisplay from './components/CalculatorDisplay';
import CalculatorButton from './components/CalculatorButton';
import HistoryPanel from './components/HistoryPanel';
import { Github, History, Delete } from './components/Icons';

const App: React.FC = () => {
  const {
    state,
    addDigit,
    chooseOperation,
    calculate,
    clear,
    deleteDigit,
    toggleSign,
    addPercent,
  } = useCalculator();

  const [showHistory, setShowHistory] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#1a1a1a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white flex flex-col items-center justify-center font-sans p-4">
      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="relative w-full max-w-sm mx-auto bg-black/30 backdrop-blur-xl rounded-3xl shadow-2xl shadow-purple-900/20 border border-white/10 p-4 space-y-4">
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="text-gray-400 hover:text-white transition-colors duration-200"
              aria-label="Toggle History"
            >
              <History className="w-6 h-6" />
            </button>
          </div>

          <CalculatorDisplay
            currentOperand={state.currentOperand}
            previousOperand={state.previousOperand}
            operation={state.operation}
          />

          <div className="grid grid-cols-4 gap-3">
            <CalculatorButton onClick={clear} variant="special">
              {state.currentOperand === '0' && state.previousOperand === null ? 'AC' : 'C'}
            </CalculatorButton>
            <CalculatorButton onClick={toggleSign} variant="special">
              +/-
            </CalculatorButton>
            <CalculatorButton onClick={addPercent} variant="special">
              %
            </CalculatorButton>
            <CalculatorButton onClick={() => chooseOperation('÷')} variant="operator">
              ÷
            </CalculatorButton>

            <CalculatorButton onClick={() => addDigit('7')}>7</CalculatorButton>
            <CalculatorButton onClick={() => addDigit('8')}>8</CalculatorButton>
            <CalculatorButton onClick={() => addDigit('9')}>9</CalculatorButton>
            <CalculatorButton onClick={() => chooseOperation('×')} variant="operator">
              ×
            </CalculatorButton>

            <CalculatorButton onClick={() => addDigit('4')}>4</CalculatorButton>
            <CalculatorButton onClick={() => addDigit('5')}>5</CalculatorButton>
            <CalculatorButton onClick={() => addDigit('6')}>6</CalculatorButton>
            <CalculatorButton onClick={() => chooseOperation('-')} variant="operator">
              -
            </CalculatorButton>

            <CalculatorButton onClick={() => addDigit('1')}>1</CalculatorButton>
            <CalculatorButton onClick={() => addDigit('2')}>2</CalculatorButton>
            <CalculatorButton onClick={() => addDigit('3')}>3</CalculatorButton>
            <CalculatorButton onClick={() => chooseOperation('+')} variant="operator">
              +
            </CalculatorButton>

            <CalculatorButton onClick={() => addDigit('0')} className="col-span-2">
              0
            </CalculatorButton>
            <CalculatorButton onClick={() => addDigit('.')}>.</CalculatorButton>
            <CalculatorButton onClick={calculate} variant="operator">
              =
            </CalculatorButton>
          </div>
           <div className="flex justify-end pr-1 pt-1">
              <button onClick={deleteDigit} className="text-gray-400 hover:text-white p-2 rounded-full transition-colors duration-200 active:bg-gray-700/50">
                <Delete className="w-7 h-7" />
              </button>
           </div>
        </div>

        <div className={`w-full md:w-80 transition-all duration-300 ${showHistory ? 'max-h-screen opacity-100' : 'max-h-0 md:max-h-screen opacity-0 md:opacity-100'} overflow-hidden md:overflow-visible`}>
          <HistoryPanel history={state.history} />
        </div>
      </div>
       <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>
          Designed & Built by a World-Class React Engineer
        </p>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-purple-400 transition-colors">
          <Github className="w-4 h-4" />
          <span>View on GitHub</span>
        </a>
      </footer>
    </div>
  );
};

export default App;
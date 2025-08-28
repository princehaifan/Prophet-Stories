
import React from 'react';
import type { QuizResult } from '../types';
import Badge from './Badge';

interface QuizResultProps {
  result: QuizResult;
  prophetName: string;
  onGoHome: () => void;
}

const QuizResultComponent: React.FC<QuizResultProps> = ({ result, prophetName, onGoHome }) => {
  const percentage = Math.round((result.score / result.total) * 100);
  const passed = percentage >= 70;
  
  const message = passed ? "Masha'Allah! Well done!" : "Good try! Review the story and try again.";
  const messageColor = passed ? "text-green-600" : "text-amber-600";
  const bgColor = passed ? "bg-green-50" : "bg-amber-50";

  return (
    <div className={`text-center p-8 rounded-2xl shadow-2xl ${bgColor} animate-fade-in`}>
      <h2 className="text-4xl font-extrabold text-slate-700 mb-4">Quiz Complete!</h2>
      <p className={`text-2xl font-bold mb-6 ${messageColor}`}>{message}</p>
      
      <div className="bg-white rounded-xl shadow-inner p-6 mb-8 inline-block">
        <p className="text-lg text-slate-500">Your score for the story of</p>
        <p className="text-2xl font-bold text-slate-700 mb-4">{`Prophet ${prophetName}`}</p>
        <p className="text-6xl font-extrabold text-sky-500">{result.score}<span className="text-4xl text-slate-400">/{result.total}</span></p>
        <p className="text-xl font-bold text-sky-600 mt-2">{percentage}%</p>
      </div>

      {passed && (
        <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-600 mb-2">You've earned a new badge!</h3>
            <Badge prophetName={prophetName} />
        </div>
      )}

      <div>
        <button
          onClick={onGoHome}
          className="px-8 py-3 bg-sky-500 text-white text-lg font-bold rounded-full shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105"
        >
          Choose Another Story
        </button>
      </div>
    </div>
  );
};

export default QuizResultComponent;

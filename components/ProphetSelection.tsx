import React from 'react';
import type { Prophet } from '../types';

interface ProphetSelectionProps {
  prophets: Prophet[];
  onSelectProphet: (prophet: Prophet) => void;
}

const ProphetCard: React.FC<{ prophet: Prophet, onSelect: () => void }> = ({ prophet, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className={`group relative flex flex-col items-center justify-center p-6 rounded-2xl text-center shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-opacity-50 ${prophet.color} focus:ring-current`}
    >
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/0 rounded-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="p-4 bg-white/50 rounded-full mb-4 shadow-inner">
                {prophet.icon({ className: 'h-12 w-12' })}
            </div>
            <h3 className="text-xl font-bold">{prophet.name}</h3>
            <p className="text-sm opacity-80 mt-1">{prophet.description}</p>
        </div>
    </button>
  );
};

const ProphetSelection: React.FC<ProphetSelectionProps> = ({ prophets, onSelectProphet }) => {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-extrabold text-slate-700 mb-2">Choose a Prophet</h2>
      <p className="text-lg text-slate-500 mb-10">Select a story to begin your journey.</p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {prophets.map((prophet) => (
          <ProphetCard
            key={prophet.id}
            prophet={prophet}
            onSelect={() => onSelectProphet(prophet)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProphetSelection;
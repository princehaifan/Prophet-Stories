
import React from 'react';

interface HeaderProps {
    onGoHome: () => void;
    showHomeButton: boolean;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, showHomeButton }) => {
  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center max-w-4xl">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 011.056 0l3.294 1.55a1 1 0 00.788 0l3.294-1.55a1 1 0 011.056 0l2.646-1.248a1 1 0 000-1.84l-7-3zM5 9.442l.62-1.127a1 1 0 011.746 0L10 10.684l2.634-2.368a1 1 0 011.746 0L15 9.442V13a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1a1 1 0 00-1-1h-2a1 1 0 00-1 1v1a1 1 0 01-1 1H6a1 1 0 01-1-1V9.442z" />
                </svg>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-700">Prophet Stories</h1>
        </div>
        {showHomeButton && (
             <button
                onClick={onGoHome}
                className="flex items-center gap-2 bg-sky-500 text-white font-bold py-2 px-4 rounded-full hover:bg-sky-600 transition-colors duration-300 shadow-sm"
                >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                <span>Home</span>
            </button>
        )}
      </div>
    </header>
  );
};

export default Header;

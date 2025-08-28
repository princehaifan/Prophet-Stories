
import React from 'react';

interface BadgeProps {
  prophetName: string;
}

const Badge: React.FC<BadgeProps> = ({ prophetName }) => {
    return (
        <div className="inline-flex flex-col items-center animate-bounce-in">
            <div className="relative w-28 h-28">
                <div className="absolute inset-0 bg-yellow-400 rounded-full transform rotate-12"></div>
                <div className="absolute inset-0 bg-yellow-500 rounded-full"></div>
                <div className="absolute inset-2 bg-yellow-200 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 2.5a.5.5 0 01.5.5v2.879a.5.5 0 01.146.353l.708 3.542a.5.5 0 01-.97.194l-.5-2.5a.5.5 0 00-.97 0l-.5 2.5a.5.5 0 01-.97-.194l.708-3.542A.5.5 0 019.5 5.879V3a.5.5 0 01.5-.5zM10 18a.5.5 0 00.5-.5v-2.379a.5.5 0 00-.146-.353l-.708-3.542a.5.5 0 10-.97.194l.5 2.5a.5.5 0 01.97 0l.5-2.5a.5.5 0 10.97.194l-.708 3.542A.5.5 0 0010.5 15.121V17.5a.5.5 0 00.5.5zM2.5 10a.5.5 0 01.5-.5h2.879a.5.5 0 01.353.146l3.542.708a.5.5 0 01-.194.97l-2.5-.5a.5.5 0 000 .97l2.5-.5a.5.5 0 01.194.97l-3.542.708A.5.5 0 015.879 10.5H3a.5.5 0 01-.5-.5zm15 0a.5.5 0 00-.5.5h-2.879a.5.5 0 00-.353.146l-3.542.708a.5.5 0 10.194.97l2.5-.5a.5.5 0 010 .97l-2.5-.5a.5.5 0 10.194.97l3.542.708a.5.5 0 00.353-.146H17a.5.5 0 00.5-.5z" clipRule="evenodd" />
                    </svg>
                </div>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-600 bg-white/70 px-3 py-1 rounded-full">{`Prophet ${prophetName}`}</p>
        </div>
    );
};

export default Badge;


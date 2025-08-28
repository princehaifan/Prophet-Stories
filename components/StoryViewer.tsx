import React, { useState, useEffect } from 'react';
import type { StoryContent, Prophet } from '../types';
import { generateImage } from '../services/imageService';

interface StoryViewerProps {
  story: StoryContent;
  prophet: Prophet;
  onStartQuiz: () => void;
  onGoHome: () => void;
}

const PlayIcon: React.FC<{className?: string}> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
  </svg>
);

const PauseIcon: React.FC<{className?: string}> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-1.5 0v13.5a.75.75 0 001.5 0V5.25zm7.5 0a.75.75 0 00-1.5 0v13.5a.75.75 0 001.5 0V5.25z" clipRule="evenodd" />
  </svg>
);

const ImageLoadingSkeleton: React.FC = () => (
    <div className="w-full h-full bg-slate-200 animate-pulse flex items-center justify-center text-slate-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
        <span className="ml-3 font-semibold text-lg">Creating illustration...</span>
    </div>
);


const StoryViewer: React.FC<StoryViewerProps> = ({ story, prophet, onStartQuiz, onGoHome }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [playbackState, setPlaybackState] = useState<'playing' | 'paused' | 'stopped'>('stopped');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(true);
  
  const totalPages = story.length;
  const isLastPage = currentPage === totalPages - 1;
  const page = story[currentPage];

  useEffect(() => {
    window.speechSynthesis.cancel();
    setPlaybackState('stopped');

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [currentPage]);

  useEffect(() => {
    let isCancelled = false;
    const fetchImage = async () => {
      if (!page || !page.image_prompt) return;

      setIsImageLoading(true);
      setImageUrl(null);

      try {
        const url = await generateImage(page.image_prompt);
        if (!isCancelled) {
          setImageUrl(url);
        }
      } catch (error) {
        console.error("Failed to generate image:", error);
        if (!isCancelled) {
          // Fallback to a placeholder if generation fails
          setImageUrl(`https://picsum.photos/seed/error/800/450`); 
        }
      } finally {
        if (!isCancelled) {
          setIsImageLoading(false);
        }
      }
    };

    fetchImage();

    return () => {
      isCancelled = true;
    };
  }, [page]);

  const handleToggleSpeech = () => {
    const synth = window.speechSynthesis;

    if (playbackState === 'playing') {
      synth.pause();
      setPlaybackState('paused');
    } else if (playbackState === 'paused') {
      synth.resume();
      setPlaybackState('playing');
    } else { // 'stopped'
      const utterance = new SpeechSynthesisUtterance(page.text);
      utterance.onend = () => {
        setPlaybackState('stopped');
      };
      utterance.onerror = (event) => {
        console.error('SpeechSynthesis Error:', event);
        setPlaybackState('stopped');
      };
      synth.speak(utterance);
      setPlaybackState('playing');
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col items-center text-center animate-fade-in">
        <div className="w-full flex justify-between items-center mb-4">
            <h2 className="text-3xl font-extrabold text-slate-700">{`The Story of Prophet ${prophet.name}`}</h2>
            <span className="text-sm font-bold text-slate-500 bg-slate-100 py-1 px-3 rounded-full">{`Page ${currentPage + 1} of ${totalPages}`}</span>
        </div>
      
        <div className="w-full aspect-video bg-gray-200 rounded-lg mb-6 overflow-hidden shadow-inner flex items-center justify-center">
             {isImageLoading ? (
                <ImageLoadingSkeleton />
             ) : (
                imageUrl && <img 
                    src={imageUrl}
                    alt={page.image_prompt}
                    className="w-full h-full object-cover animate-fade-in"
                />
            )}
        </div>
        
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl min-h-[100px]">
            {page.text}
        </p>
        
        <div className="w-full mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 w-full sm:w-auto">
                <button
                    onClick={handleToggleSpeech}
                    className="w-14 h-14 flex-shrink-0 flex items-center justify-center bg-sky-500 text-white font-bold rounded-full shadow-lg hover:bg-sky-600 transition-all transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-sky-300"
                    aria-label={playbackState === 'playing' ? 'Pause narration' : 'Play narration'}
                >
                    {playbackState === 'playing' ? (
                        <PauseIcon className="w-6 h-6" />
                    ) : (
                        <PlayIcon className="w-6 h-6" />
                    )}
                </button>
                <button
                    onClick={goToPrevPage}
                    disabled={currentPage === 0}
                    className="w-full sm:w-auto px-6 py-3 bg-slate-200 text-slate-600 font-bold rounded-full shadow-sm hover:bg-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Previous
                </button>
            </div>
            
            {isLastPage ? (
                <button
                onClick={onStartQuiz}
                className="w-full sm:w-auto px-8 py-4 bg-green-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
                >
                Start Quiz!
                </button>
            ) : (
                <button
                onClick={goToNextPage}
                className="w-full sm:w-auto px-6 py-3 bg-sky-500 text-white font-bold rounded-full shadow-sm hover:bg-sky-600 transition-colors"
                >
                Next
                </button>
            )}
        </div>
    </div>
  );
};

export default StoryViewer;
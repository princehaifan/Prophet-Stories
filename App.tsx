
import React, { useState, useCallback } from 'react';
import { Prophet, AppState, StoryContent, QuizContent, QuizResult, ViewState } from './types';
import { PROPHETS } from './constants';
import { generateStoryAndQuiz } from './services/geminiService';
import Header from './components/Header';
import ProphetSelection from './components/ProphetSelection';
import StoryViewer from './components/StoryViewer';
import Quiz from './components/Quiz';
import QuizResultComponent from './components/QuizResult';
import LoadingSpinner from './components/LoadingSpinner';

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    view: ViewState.PROPHET_SELECTION,
    selectedProphet: null,
    story: null,
    quiz: null,
    result: null,
    isLoading: false,
    error: null,
  });

  const handleSelectProphet = useCallback(async (prophet: Prophet) => {
    setAppState(prev => ({ ...prev, isLoading: true, selectedProphet: prophet, error: null }));
    try {
      const content = await generateStoryAndQuiz(prophet.name);
      setAppState(prev => ({
        ...prev,
        story: content.story,
        quiz: content.quiz,
        view: ViewState.STORY,
        isLoading: false,
      }));
    } catch (err) {
      console.error("Error generating content:", err);
      setAppState(prev => ({
        ...prev,
        error: "Oops! We couldn't create the story. Please try again.",
        isLoading: false,
        view: ViewState.PROPHET_SELECTION
      }));
    }
  }, []);

  const handleStartQuiz = useCallback(() => {
    setAppState(prev => ({ ...prev, view: ViewState.QUIZ }));
  }, []);

  const handleQuizComplete = useCallback((result: QuizResult) => {
    setAppState(prev => ({ ...prev, result, view: ViewState.RESULT }));
  }, []);

  const handleGoHome = useCallback(() => {
    setAppState({
      view: ViewState.PROPHET_SELECTION,
      selectedProphet: null,
      story: null,
      quiz: null,
      result: null,
      isLoading: false,
      error: null,
    });
  }, []);

  const renderContent = () => {
    if (appState.isLoading) {
      return <LoadingSpinner message={`Creating a wonderful story about Prophet ${appState.selectedProphet?.name}...`} />;
    }

    switch (appState.view) {
      case ViewState.STORY:
        return appState.story && appState.selectedProphet && (
          <StoryViewer story={appState.story} prophet={appState.selectedProphet} onStartQuiz={handleStartQuiz} onGoHome={handleGoHome}/>
        );
      case ViewState.QUIZ:
        return appState.quiz && appState.selectedProphet && (
          <Quiz quiz={appState.quiz} prophet={appState.selectedProphet} onQuizComplete={handleQuizComplete} />
        );
      case ViewState.RESULT:
        return appState.result && appState.selectedProphet && (
          <QuizResultComponent result={appState.result} prophetName={appState.selectedProphet.name} onGoHome={handleGoHome} />
        );
      case ViewState.PROPHET_SELECTION:
      default:
        return <ProphetSelection prophets={PROPHETS} onSelectProphet={handleSelectProphet} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-emerald-100 text-slate-800 antialiased">
      <Header onGoHome={handleGoHome} showHomeButton={appState.view !== ViewState.PROPHET_SELECTION} />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {appState.error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-md" role="alert">
                <p className="font-bold">An Error Occurred</p>
                <p>{appState.error}</p>
            </div>
        )}
        {renderContent()}
      </main>
    </div>
  );
}

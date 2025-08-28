
import React, { useState } from 'react';
import type { QuizContent, QuizResult, Prophet } from '../types';

interface QuizProps {
  quiz: QuizContent;
  prophet: Prophet;
  onQuizComplete: (result: QuizResult) => void;
}

const Quiz: React.FC<QuizProps> = ({ quiz, prophet, onQuizComplete }) => {
  const [answers, setAnswers] = useState<(string | null)[]>(Array(quiz.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerSelect = (questionIndex: number, option: string) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = option;
    setAnswers(newAnswers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    let score = 0;
    quiz.forEach((q, index) => {
      if (answers[index] === q.correct_answer) {
        score++;
      }
    });
    // Add a small delay to show feedback before transitioning
    setTimeout(() => {
        onQuizComplete({ score, total: quiz.length });
    }, 1500);
  };

  const getOptionClasses = (questionIndex: number, option: string) => {
    const isSelected = answers[questionIndex] === option;
    let baseClasses = 'w-full text-left p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer text-lg';

    if (!submitted) {
        return `${baseClasses} ${isSelected ? 'bg-sky-200 border-sky-500 scale-105' : 'bg-white hover:bg-sky-50 border-slate-200'}`;
    }

    const isCorrect = option === quiz[questionIndex].correct_answer;
    if (isCorrect) {
        return `${baseClasses} bg-green-200 border-green-500`;
    }
    if (isSelected && !isCorrect) {
        return `${baseClasses} bg-red-200 border-red-500`;
    }
    return `${baseClasses} bg-slate-100 border-slate-200 opacity-70`;
  };

  const allAnswered = answers.every(answer => answer !== null);

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 animate-fade-in">
      <h2 className="text-3xl font-extrabold text-center text-slate-700 mb-8">{`Quiz: Prophet ${prophet.name}`}</h2>
      <form onSubmit={handleSubmit}>
        <div className="space-y-8">
          {quiz.map((q, qIndex) => (
            <div key={qIndex}>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{`${qIndex + 1}. ${q.question}`}</h3>
              <div className="space-y-3">
                {q.options.map((option, oIndex) => (
                  <button
                    type="button"
                    key={oIndex}
                    onClick={() => handleAnswerSelect(qIndex, option)}
                    disabled={submitted}
                    className={getOptionClasses(qIndex, option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button
            type="submit"
            disabled={!allAnswered || submitted}
            className="px-10 py-4 bg-green-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-105 disabled:bg-slate-300 disabled:cursor-not-allowed disabled:scale-100"
          >
            {submitted ? 'Finished!' : 'Submit Answers'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Quiz;

import React from 'react';
import { Question as QuestionType, UserAnswer } from '../types';
import { Button } from './Button';

interface ResultsScreenProps {
  userAnswers: UserAnswer[];
  questions: QuestionType[];
  onRestart: () => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ userAnswers, questions, onRestart }) => {
  const score = userAnswers.reduce((acc, answer) => {
    const question = questions.find(q => q.id === answer.questionId);
    if (question && question.correct_option === answer.selectedOptionId) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);
  const performanceColor = percentage >= 70 ? 'text-green-600' : percentage >= 40 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 bg-indigo-600 text-white text-center">
          <h2 className="text-4xl font-extrabold">Exam Results</h2>
          <p className="mt-2 text-indigo-200">Here's how you performed.</p>
        </div>
        
        <div className="p-8 text-center">
          <p className="text-lg text-slate-600">Your Score</p>
          <p className={`text-7xl font-bold my-2 ${performanceColor}`}>{score} <span className="text-5xl text-slate-400">/ {questions.length}</span></p>
          <p className={`text-2xl font-semibold ${performanceColor}`}>{percentage}%</p>
        </div>

        <div className="border-t border-slate-200 px-8 py-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Answer Review</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {questions.map((question, index) => {
              const userAnswer = userAnswers.find(a => a.questionId === question.id);
              const isCorrect = userAnswer && question.correct_option === userAnswer.selectedOptionId;
              const selectedOptionText = userAnswer ? question.options[userAnswer.selectedOptionId] : 'Not answered';
              const correctOptionText = question.options[question.correct_option];

              return (
                <div key={question.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="font-semibold text-slate-700">{index + 1}. {question.question_text}</p>
                  <div className="mt-2 flex items-center text-sm">
                    {isCorrect ? <CheckIcon /> : <XIcon />}
                    <span className={`ml-2 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      Your answer: {selectedOptionText}
                    </span>
                  </div>
                  {!isCorrect && (
                    <div className="mt-1 flex items-center text-sm text-green-700">
                        <CheckIcon />
                        <span className="ml-2">Correct answer: {correctOptionText}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-8 bg-slate-50 text-center">
          <Button onClick={onRestart} variant="primary">
            Try Another Subject
          </Button>
        </div>
      </div>
    </div>
  );
};

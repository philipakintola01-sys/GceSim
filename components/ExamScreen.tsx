
import React, { useState, useEffect, useCallback } from 'react';
import { Question as QuestionType, UserAnswer } from '../types';
import { Button } from './Button';
import { Question } from './Question';
import { Timer } from './Timer';

interface ExamScreenProps {
  questions: QuestionType[];
  subjectName: string;
  totalTimeInSeconds: number;
  onFinish: (answers: UserAnswer[]) => void;
}

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m-7-7h18" />
    </svg>
);

export const ExamScreen: React.FC<ExamScreenProps> = ({ questions, subjectName, totalTimeInSeconds, onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Map<string, string>>(new Map());
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  const handleFinish = useCallback(() => {
    setIsTimerRunning(false);
    const answersArray: UserAnswer[] = Array.from(userAnswers.entries()).map(([questionId, selectedOptionId]) => ({
      questionId,
      selectedOptionId,
    }));
    onFinish(answersArray);
  }, [userAnswers, onFinish]);

  const handleOptionSelect = (optionId: string) => {
    const newAnswers = new Map(userAnswers);
    newAnswers.set(questions[currentQuestionIndex].id, optionId);
    setUserAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };
  
  const answeredCount = userAnswers.size;
  const progressPercentage = (answeredCount / questions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <header className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-3xl font-bold text-slate-800">{subjectName} Exam</h2>
          <Timer durationInSeconds={totalTimeInSeconds} onTimeUp={handleFinish} isRunning={isTimerRunning} />
        </header>

        <div className="mb-6">
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-indigo-700">Progress</span>
                <span className="text-sm font-medium text-indigo-700">{answeredCount} of {questions.length} answered</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
            </div>
        </div>

        <main>
          <Question
            question={questions[currentQuestionIndex]}
            selectedOptionId={userAnswers.get(questions[currentQuestionIndex].id)}
            onOptionSelect={handleOptionSelect}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        </main>

        <footer className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Button onClick={goToPrevious} disabled={currentQuestionIndex === 0} variant="secondary">
            <ArrowLeftIcon />
            Previous
          </Button>
          {currentQuestionIndex < questions.length - 1 ? (
            <Button onClick={goToNext}>
              Next
              <ArrowRightIcon />
            </Button>
          ) : (
            <Button onClick={handleFinish} variant="primary">
              Submit Exam
            </Button>
          )}
        </footer>
      </div>
    </div>
  );
};

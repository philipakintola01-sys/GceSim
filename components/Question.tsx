import React from 'react';
import { Question as QuestionType } from '../types';

interface QuestionProps {
  question: QuestionType;
  selectedOptionId: string | undefined;
  onOptionSelect: (optionId: string) => void;
  questionNumber: number;
  totalQuestions: number;
}

export const Question: React.FC<QuestionProps> = ({ question, selectedOptionId, onOptionSelect, questionNumber, totalQuestions }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full animate-fade-in">
      <div className="mb-6">
        <p className="text-sm font-medium text-indigo-600">Question {questionNumber} of {totalQuestions}</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-800">{question.question_text}</h2>
      </div>
      <div className="space-y-4">
        {Object.entries(question.options).map(([optionId, optionText]) => {
          const isSelected = selectedOptionId === optionId;
          return (
            <button
              key={optionId}
              onClick={() => onOptionSelect(optionId)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center
                ${isSelected
                  ? 'bg-indigo-100 border-indigo-500 ring-2 ring-indigo-300'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
            >
              <span className={`flex-shrink-0 h-8 w-8 rounded-full border-2 flex items-center justify-center mr-4 font-bold
                ${isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-600 border-slate-300'
                }`}
              >
                {optionId}
              </span>
              <span className="text-slate-700 text-lg">{optionText}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

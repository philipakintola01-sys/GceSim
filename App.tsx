
import React, { useState } from 'react';
import { SubjectSelector } from './components/SubjectSelector';
import { ExamScreen } from './components/ExamScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { Header } from './components/Header';
import { SubjectId, Question, UserAnswer } from './types';
import { questionBank, QUESTIONS_PER_EXAM, TIME_PER_QUESTION_SECONDS } from './constants';

type AppScreen = 'SELECT_SUBJECT' | 'EXAM' | 'RESULTS';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('SELECT_SUBJECT');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [finalAnswers, setFinalAnswers] = useState<UserAnswer[]>([]);

  const startExam = (subject: SubjectId) => {
    // For a real app, you might fetch or select questions based on difficulty, etc.
    // Here we just shuffle and take the first N questions.
    const subjectQuestions = questionBank[subject]
      .sort(() => 0.5 - Math.random())
      .slice(0, QUESTIONS_PER_EXAM);
    
    setExamQuestions(subjectQuestions);
    setSelectedSubject(subject);
    setCurrentScreen('EXAM');
  };

  const finishExam = (answers: UserAnswer[]) => {
    setFinalAnswers(answers);
    setCurrentScreen('RESULTS');
  };

  const restart = () => {
    setSelectedSubject(null);
    setExamQuestions([]);
    setFinalAnswers([]);
    setCurrentScreen('SELECT_SUBJECT');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'EXAM':
        if (selectedSubject) {
          const subjectName = selectedSubject.charAt(0).toUpperCase() + selectedSubject.slice(1);
          return (
            <ExamScreen
              questions={examQuestions}
              subjectName={subjectName}
              totalTimeInSeconds={QUESTIONS_PER_EXAM * TIME_PER_QUESTION_SECONDS}
              onFinish={finishExam}
            />
          );
        }
        return null; // Should not happen
      
      case 'RESULTS':
        return (
          <ResultsScreen
            userAnswers={finalAnswers}
            questions={examQuestions}
            onRestart={restart}
          />
        );
      
      case 'SELECT_SUBJECT':
      default:
        return <SubjectSelector onSelectSubject={startExam} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main>
        {renderScreen()}
      </main>
    </div>
  );
};

export default App;

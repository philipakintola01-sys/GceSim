export interface Question {
  id: string;
  subject: string;
  topic: string;
  type?: 'mcq';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question_text: string;
  options: Record<string, string>;
  correct_option: string;
  explanation: string;
  marks?: number;
  time_limit_seconds?: number;
}

export enum SubjectId {
  Mathematics = 'mathematics',
  English = 'english',
  Physics = 'physics',
  Chemistry = 'chemistry',
  Biology = 'biology',
  Economics = 'economics',
  Geography = 'geography',
  Government = 'government',
  Literature = 'literature',
  Commerce = 'commerce',
  Accounting = 'accounting',
  ICT = 'ict',
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
}

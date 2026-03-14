export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
  correctOptionId: string;
  explanation?: string;
  imageUrl?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: Question[];
  category: string;
}

export interface QuizState {
  answers: Record<string, string>; // questionId -> optionId
  currentStep: number; // For pagination
  isCompleted: boolean;
  score: number;
}

export interface Stats {
  total: number;
  correct: number;
  wrong: number;
  empty: number;
  progress: number;
}
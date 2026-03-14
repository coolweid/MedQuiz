import React from 'react';
import { Quiz } from '../types';
import { Clock, HelpCircle, BrainCircuit, ChevronRight } from 'lucide-react';

interface QuizListProps {
  quizzes: Quiz[];
  onSelectQuiz: (quiz: Quiz) => void;
}

const QuizList: React.FC<QuizListProps> = ({ quizzes, onSelectQuiz }) => {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
          Tıp Eğitiminizi <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-600">Güçlendirin</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-600">
          Tıp fakültesi müfredatına uygun, uzmanlarca hazırlanmış klinik ve temel bilimler sınavlarıyla bilginizi test edin.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            onClick={() => onSelectQuiz(quiz)}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/10"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600 group-hover:bg-accent/10 group-hover:text-accent">
                {quiz.category}
              </span>
              <BrainCircuit className="h-5 w-5 text-slate-400 group-hover:text-accent" />
            </div>
            
            <h3 className="mb-2 text-xl font-bold text-slate-800 group-hover:text-accent">
              {quiz.title}
            </h3>
            
            <p className="mb-6 line-clamp-2 flex-grow text-sm text-slate-500">
              {quiz.description}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
              <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-1">
                  <HelpCircle className="h-3.5 w-3.5" />
                  {quiz.questions.length} Soru
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {quiz.durationMinutes} Dk
                </div>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 transition-colors group-hover:bg-accent group-hover:text-white">
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizList;
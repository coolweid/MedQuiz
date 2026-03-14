import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Quiz, Stats } from '../types';
import { calculatePercentage } from '../utils';
import StatsBar from './StatsBar';
import QuestionCard from './QuestionCard';
import ResultModal from './ResultModal';
import { ChevronLeft, ChevronRight, CheckSquare } from 'lucide-react';
import ReactGA from "react-ga4";

interface QuizRunnerProps {
  quiz: Quiz;
  onGoHome: () => void;
}

const QUESTIONS_PER_PAGE = 5;

const QuizRunner: React.FC<QuizRunnerProps> = ({ quiz, onGoHome }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  // To handle auto-scroll logic
  const lastAnsweredQuestionId = useRef<string | null>(null);

  const totalPages = Math.ceil(quiz.questions.length / QUESTIONS_PER_PAGE);
  const currentQuestions = quiz.questions.slice(
    currentPage * QUESTIONS_PER_PAGE,
    (currentPage + 1) * QUESTIONS_PER_PAGE
  );

  const stats: Stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let answeredCount = 0;

    Object.keys(answers).forEach((qId) => {
      const question = quiz.questions.find((q) => q.id === qId);
      if (question) {
        if (answers[qId] === question.correctOptionId) {
          correct++;
        } else {
          wrong++;
        }
        answeredCount++;
      }
    });

    return {
      total: quiz.questions.length,
      correct,
      wrong,
      empty: quiz.questions.length - answeredCount,
      progress: calculatePercentage(answeredCount, quiz.questions.length),
    };
  }, [answers, quiz.questions]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
    lastAnsweredQuestionId.current = questionId;

    // Auto-scroll logic
    setTimeout(() => {
        const currentIndexInPage = currentQuestions.findIndex(q => q.id === questionId);
        // If it's not the last question on the page, scroll to next
        if (currentIndexInPage < currentQuestions.length - 1) {
            const nextQuestionId = currentQuestions[currentIndexInPage + 1].id;
            const element = document.getElementById(`question-${nextQuestionId}`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, 600);
  };

  const handleFinish = () => {
    setIsFinished(true);
    
    // Track Completion
    // Check if GA is initialized by checking window object or simply firing
    // Ideally we assume App.tsx initialized it.
    try {
        const score = calculatePercentage(stats.correct, stats.total);
        ReactGA.event({
            category: "Quiz",
            action: "Complete Quiz",
            label: quiz.title,
            value: score
        });
    } catch (e) {
        // Ignore GA errors
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentPage(0);
    setIsFinished(false);
    window.scrollTo(0, 0);
    
    try {
        ReactGA.event({
            category: "Quiz",
            action: "Retry Quiz",
            label: quiz.title
        });
    } catch(e) {}
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <StatsBar stats={stats} />
      
      <div className="container mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-primary">{quiz.title}</h2>
            <span className="text-sm font-medium text-slate-400">
                Sayfa {currentPage + 1} / {totalPages}
            </span>
        </div>

        {currentQuestions.map((question, index) => (
          <QuestionCard
            key={question.id}
            index={currentPage * QUESTIONS_PER_PAGE + index}
            question={question}
            selectedOptionId={answers[question.id]}
            onSelectOption={handleSelectOption}
          />
        ))}

        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-8">
            <button
                onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                disabled={currentPage === 0}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent"
            >
                <ChevronLeft className="h-4 w-4" />
                Önceki Sayfa
            </button>

            {currentPage === totalPages - 1 ? (
                 <button
                 onClick={handleFinish}
                 className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-xl active:scale-95"
               >
                 <CheckSquare className="h-4 w-4" />
                 Sınavı Bitir
               </button>
            ) : (
                <button
                onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
                className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-accent shadow-sm ring-1 ring-slate-200 transition-all hover:bg-slate-50 hover:shadow-md"
              >
                Sonraki Sayfa
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
        </div>
      </div>

      {isFinished && (
        <ResultModal 
            stats={stats} 
            onRetry={handleRetry} 
            onGoHome={onGoHome} 
        />
      )}
    </div>
  );
};

export default QuizRunner;
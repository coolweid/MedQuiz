import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import QuizList from './components/QuizList';
import QuizRunner from './components/QuizRunner';
import ConfirmModal from './components/ConfirmModal';
import { Quiz } from './types';
import { quizzes } from './data/quizzes';
import ReactGA from "react-ga4";

// Google Analytics ID'nizi buraya yazın veya env dosyasından çekin
// Örnek: "G-XXXXXXXXXX"
const GA_MEASUREMENT_ID = process.env.GA_MEASUREMENT_ID || "G-XXXXXXXXXX"; 

export function App() {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  useEffect(() => {
    // Initialize GA only once
    if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
      ReactGA.initialize(GA_MEASUREMENT_ID);
      ReactGA.send({ hitType: "pageview", page: window.location.pathname });
    }
  }, []);

  const handleSelectQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    window.scrollTo(0, 0);
    
    // Track Quiz Start
    if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
      ReactGA.event({
        category: "Quiz",
        action: "Start Quiz",
        label: quiz.title
      });
    }
  };

  const handleGoHomeRequest = () => {
    if (activeQuiz) {
        setIsExitModalOpen(true);
    } else {
        setActiveQuiz(null);
    }
  };

  const handleConfirmExit = () => {
    setIsExitModalOpen(false);
    setActiveQuiz(null);
    
    // Track Abandonment
    if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
      ReactGA.event({
        category: "Quiz",
        action: "Abandon Quiz",
        label: activeQuiz?.title
      });
    }
  };

  const handleCancelExit = () => {
    setIsExitModalOpen(false);
  };

  // Used by the result modal to go home without confirmation
  const forceGoHome = () => {
    setActiveQuiz(null);
  }

  return (
    <div className="flex min-h-screen flex-col font-sans text-slate-900 antialiased">
      <Header 
        onGoHome={handleGoHomeRequest} 
        isQuizActive={!!activeQuiz} 
      />
      
      <main className="flex-grow">
        {!activeQuiz ? (
          <QuizList 
            quizzes={quizzes} 
            onSelectQuiz={handleSelectQuiz} 
          />
        ) : (
          <QuizRunner 
            quiz={activeQuiz} 
            onGoHome={forceGoHome} 
          />
        )}
      </main>

      <ConfirmModal
        isOpen={isExitModalOpen}
        onClose={handleCancelExit}
        onConfirm={handleConfirmExit}
        title="Sınavdan Çıkılıyor"
        message="Sınavdan çıkarsanız mevcut ilerlemeniz kaybolacak. Ana sayfaya dönmek istediğinize emin misiniz?"
      />
    </div>
  );
}
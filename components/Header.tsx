import React from 'react';
import { Stethoscope } from 'lucide-react';

interface HeaderProps {
  onGoHome: () => void;
  isQuizActive: boolean;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, isQuizActive }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div 
          className="flex cursor-pointer items-center gap-2 transition-opacity hover:opacity-80"
          onClick={onGoHome}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-blue-600 shadow-md">
            <Stethoscope className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">
            MedQuiz <span className="text-accent">Pro</span>
          </span>
        </div>
        
        {isQuizActive && (
          <button 
            onClick={onGoHome}
            className="text-sm font-medium text-slate-500 hover:text-error transition-colors"
          >
            Sınavdan Çık
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
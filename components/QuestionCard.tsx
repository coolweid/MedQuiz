import React, { useMemo, useState } from 'react';
import { Question, Option } from '../types';
import { Check, X, AlertCircle, Sparkles, Loader2 } from 'lucide-react';
import { shuffleArray } from '../utils';
import { explainQuestionWithAI } from '../services/ai';

interface QuestionCardProps {
  question: Question;
  selectedOptionId: string | undefined;
  onSelectOption: (questionId: string, optionId: string) => void;
  index: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOptionId,
  onSelectOption,
  index
}) => {
  const isAnswered = !!selectedOptionId;
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Memoize shuffled options to prevent re-shuffling on every render
  const shuffledOptions = useMemo(() => {
    return shuffleArray<Option>(question.options);
  }, [question.id, question.options]);

  const handleOptionClick = (optionId: string) => {
    if (isAnswered) return;
    onSelectOption(question.id, optionId);
  };

  const handleAIAnalyze = async () => {
    if (!selectedOptionId) return;
    
    setIsLoadingAI(true);
    const explanation = await explainQuestionWithAI(question, selectedOptionId, shuffledOptions);
    setAiExplanation(explanation);
    setIsLoadingAI(false);
  };

  return (
    <div 
      id={`question-${question.id}`}
      className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md sm:p-8"
    >
      <div className="mb-6 flex items-start gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-600">
          {index + 1}
        </span>
        <div className="flex-grow">
            <h3 className="text-lg font-semibold leading-relaxed text-slate-800">
            {question.text}
            </h3>
            {question.imageUrl && (
                <div className="mt-4 mb-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <img 
                        src={question.imageUrl} 
                        alt={`Soru ${index + 1} Görseli`} 
                        className="max-h-96 w-full object-contain"
                        loading="lazy"
                    />
                </div>
            )}
        </div>
      </div>

      <div className="grid gap-3">
        {shuffledOptions.map((option, optionIndex) => {
          const isSelected = selectedOptionId === option.id;
          const isCorrect = option.id === question.correctOptionId;
          
          let buttonClass = "group relative flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-200 ";
          
          if (!isAnswered) {
            buttonClass += "border-slate-200 bg-white hover:border-accent hover:bg-slate-50 cursor-pointer";
          } else {
            if (isSelected) {
              if (isCorrect) {
                buttonClass += "border-success bg-success/10 text-success-800 ring-1 ring-success";
              } else {
                buttonClass += "border-error bg-error/10 text-error-800 ring-1 ring-error";
              }
            } else if (isCorrect) {
                // Show correct answer if user picked wrong one, or just highlight it
                buttonClass += "border-success bg-success/5 text-success-700";
            } else {
              buttonClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-50";
            }
            buttonClass += " cursor-default";
          }

          // Positional label (A, B, C, D, E) based on the current index in the shuffled list
          const optionLabel = String.fromCharCode(65 + optionIndex);

          return (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              disabled={isAnswered}
              className={buttonClass}
            >
              <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-colors
                ${isAnswered && isCorrect ? 'border-success bg-success text-white' : ''}
                ${isAnswered && isSelected && !isCorrect ? 'border-error bg-error text-white' : ''}
                ${!isAnswered ? 'border-slate-300 group-hover:border-accent group-hover:text-accent text-slate-500' : ''}
                ${isAnswered && !isSelected && !isCorrect ? 'border-slate-200 text-slate-300' : ''}
              `}>
                {isAnswered && isCorrect && <Check className="h-3.5 w-3.5" />}
                {isAnswered && isSelected && !isCorrect && <X className="h-3.5 w-3.5" />}
                {!isAnswered && <span className="font-bold">{optionLabel}</span>}
              </div>
              
              <span className={`flex-grow text-sm font-medium ${isAnswered && !isSelected && !isCorrect ? '' : 'text-slate-700'}`}>
                {option.text}
              </span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="mt-6 space-y-4">
            {/* Static Explanation (if exists in data) */}
            <div className={`rounded-xl p-4 text-sm leading-relaxed ${selectedOptionId === question.correctOptionId ? 'bg-success/10 text-success-900' : 'bg-error/10 text-error-900'}`}>
                <div className="flex items-center gap-2 font-bold mb-1">
                    <AlertCircle className="h-4 w-4" />
                    Kısa Açıklama
                </div>
                {question.explanation || "Bu soru için kısa açıklama bulunmamaktadır."}
            </div>

            {/* AI Analysis Section */}
            {!aiExplanation && !isLoadingAI && (
                 <button 
                 onClick={handleAIAnalyze}
                 className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700 transition-all hover:bg-violet-100 hover:shadow-sm"
               >
                 <Sparkles className="h-4 w-4" />
                 Yapay Zeka ile Detaylı Analiz Et
               </button>
            )}

            {isLoadingAI && (
                 <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-100 bg-violet-50/50 px-4 py-6 text-sm text-violet-600">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Profesör soruyu inceliyor...
                 </div>
            )}

            {aiExplanation && (
                <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-white to-violet-50 p-5 shadow-sm ring-1 ring-violet-100">
                    <div className="mb-3 flex items-center gap-2 text-violet-700">
                        <Sparkles className="h-5 w-5" />
                        <h4 className="font-bold">AI Asistan Analizi</h4>
                    </div>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                        {aiExplanation}
                    </p>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
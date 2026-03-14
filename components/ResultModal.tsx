import React from 'react';
import { Stats } from '../types';
import { calculatePercentage } from '../utils';
import { Trophy, RotateCcw, Home, Award } from 'lucide-react';

interface ResultModalProps {
  stats: Stats;
  onRetry: () => void;
  onGoHome: () => void;
}

const ResultModal: React.FC<ResultModalProps> = ({ stats, onRetry, onGoHome }) => {
  const percentage = calculatePercentage(stats.correct, stats.total);
  
  let message = "";
  let colorClass = "";
  
  if (percentage >= 90) {
    message = "Efsanevi! Profesör kıskandıracak bir skor.";
    colorClass = "text-emerald-600";
  } else if (percentage >= 75) {
    message = "Harika İş! Konuya oldukça hakimsin.";
    colorClass = "text-accent";
  } else if (percentage >= 50) {
    message = "İyi Gayret. Biraz tekrarla mükemmel olabilir.";
    colorClass = "text-yellow-600";
  } else {
    message = "Daha çok çalışmalısın. Pes etmek yok!";
    colorClass = "text-red-500";
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md animate-[scaleIn_0.3s_ease-out] overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="bg-slate-50 p-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-slate-100">
                <Trophy className={`h-10 w-10 ${percentage >= 50 ? 'text-yellow-400' : 'text-slate-300'}`} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Sınav Tamamlandı</h2>
            <p className={`mt-2 text-sm font-medium ${colorClass}`}>{message}</p>
        </div>

        <div className="px-8 py-6">
            <div className="mb-8 flex justify-center">
                <div className="flex flex-col items-center">
                    <span className="text-5xl font-black text-slate-800">{percentage}%</span>
                    <span className="text-sm font-medium text-slate-400">Başarı Oranı</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-b border-slate-100 py-6">
                <div className="text-center">
                    <div className="text-lg font-bold text-success">{stats.correct}</div>
                    <div className="text-xs text-slate-400">Doğru</div>
                </div>
                <div className="text-center">
                    <div className="text-lg font-bold text-error">{stats.wrong}</div>
                    <div className="text-xs text-slate-400">Yanlış</div>
                </div>
                <div className="text-center">
                    <div className="text-lg font-bold text-slate-500">{stats.empty}</div>
                    <div className="text-xs text-slate-400">Boş</div>
                </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
                <button 
                    onClick={onRetry}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-bold text-white transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 active:scale-[0.98]"
                >
                    <RotateCcw className="h-4 w-4" />
                    Tekrar Çöz
                </button>
                <button 
                    onClick={onGoHome}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-800 active:scale-[0.98]"
                >
                    <Home className="h-4 w-4" />
                    Ana Sayfaya Dön
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;
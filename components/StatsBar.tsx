import React from 'react';
import { Stats } from '../types';
import { CheckCircle2, XCircle, Circle } from 'lucide-react';

interface StatsBarProps {
  stats: Stats;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  return (
    <div className="sticky top-16 z-30 w-full border-b border-slate-100 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm transition-all">
      <div className="container mx-auto flex max-w-4xl flex-col gap-3">
        
        {/* Progress Bar */}
        <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-500">İlerleme</span>
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div 
                    className="absolute h-full rounded-full bg-accent transition-all duration-500 ease-out"
                    style={{ width: `${stats.progress}%` }}
                />
            </div>
            <span className="text-xs font-bold text-slate-700">{stats.progress}%</span>
        </div>

        {/* Counters */}
        <div className="flex items-center justify-between sm:justify-start sm:gap-8">
            <div className="flex items-center gap-1.5 text-success">
                <CheckCircle2 className="h-5 w-5" />
                <div className="flex flex-col leading-none">
                    <span className="text-sm font-bold">{stats.correct}</span>
                    <span className="text-[10px] font-medium uppercase opacity-80">Doğru</span>
                </div>
            </div>
            
            <div className="flex items-center gap-1.5 text-error">
                <XCircle className="h-5 w-5" />
                <div className="flex flex-col leading-none">
                    <span className="text-sm font-bold">{stats.wrong}</span>
                    <span className="text-[10px] font-medium uppercase opacity-80">Yanlış</span>
                </div>
            </div>

            <div className="flex items-center gap-1.5 text-slate-400">
                <Circle className="h-5 w-5" />
                <div className="flex flex-col leading-none">
                    <span className="text-sm font-bold">{stats.empty}</span>
                    <span className="text-[10px] font-medium uppercase opacity-80">Boş</span>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StatsBar;
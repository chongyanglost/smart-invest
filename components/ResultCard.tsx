import React from 'react';
import { CalculationResult } from '../types';
import { formatCurrency } from '../utils/financial';
import { PiggyBank, Coins, TrendingUp } from 'lucide-react';

interface ResultCardProps {
  result: CalculationResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Monthly Contribution */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white p-6 rounded-2xl shadow-lg shadow-emerald-200 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <PiggyBank className="w-24 h-24" />
        </div>
        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3 opacity-90 text-sm font-semibold tracking-wide uppercase">
            <PiggyBank className="w-4 h-4" />
            每月需定投
            </div>
            <div className="text-4xl font-extrabold tracking-tight">
            {formatCurrency(result.monthlyContribution)}
            </div>
            <div className="text-xs mt-3 opacity-80 font-medium bg-white/20 inline-block px-2 py-1 rounded">
                坚持 {result.schedule.length} 期即可达成目标
            </div>
        </div>
      </div>

      {/* Total Earnings */}
      <div className="bg-white border border-amber-100 p-6 rounded-2xl shadow-sm flex flex-col justify-between relative overflow-hidden">
         <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50 rounded-bl-full -mr-4 -mt-4 transition-transform hover:scale-110"></div>
        <div>
            <div className="flex items-center gap-2 mb-2 text-amber-600 text-sm font-bold uppercase">
            <TrendingUp className="w-4 h-4" />
            预计累计收益
            </div>
            <div className="text-3xl font-bold text-slate-800">
            {formatCurrency(result.totalInterest)}
            </div>
        </div>
        <div className="mt-4 flex items-center text-xs font-medium text-amber-600 bg-amber-50 w-fit px-2 py-1 rounded-md">
          收益占比 {((result.totalInterest / result.totalAmount) * 100).toFixed(1)}%
        </div>
      </div>

      {/* Total Principal */}
      <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
        <div>
            <div className="flex items-center gap-2 mb-2 text-slate-500 text-sm font-bold uppercase">
            <Coins className="w-4 h-4" />
            累计投入本金
            </div>
            <div className="text-3xl font-bold text-slate-800">
            {formatCurrency(result.totalPrincipal)}
            </div>
        </div>
        <div className="mt-4 text-xs text-slate-400">
          实际从口袋掏出的钱
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
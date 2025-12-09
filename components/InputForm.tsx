import React from 'react';
import { InvestmentParams } from '../types';
import { Target, TrendingUp, CalendarClock } from 'lucide-react';
import { formatCurrency } from '../utils/financial';

interface InputFormProps {
  params: InvestmentParams;
  onChange: (newParams: InvestmentParams) => void;
}

const InputForm: React.FC<InputFormProps> = ({ params, onChange }) => {
  const handleChange = (field: keyof InvestmentParams, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      onChange({ ...params, [field]: numValue });
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100/50">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Target className="w-6 h-6 text-emerald-600" />
        定投目标设定
      </h2>

      <div className="space-y-7">
        {/* Target Amount */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            未来目标金额 (元)
          </label>
          <div className="relative group">
            <input
              type="number"
              value={params.targetAmount}
              onChange={(e) => handleChange('targetAmount', e.target.value)}
              className="w-full pl-4 pr-4 py-4 bg-emerald-50/50 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none font-bold text-xl text-emerald-900 placeholder-emerald-300"
              placeholder="1000000"
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-400 px-1">
             <span>{formatCurrency(params.targetAmount)}</span>
             <span>期望达成的财富总额</span>
          </div>
          <input
            type="range"
            min="100000"
            max="10000000"
            step="100000"
            value={params.targetAmount}
            onChange={(e) => handleChange('targetAmount', e.target.value)}
            className="w-full mt-3 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
        </div>

        {/* Expected Return Rate */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
            <span>预期年化收益率 (%)</span>
            <span className="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-bold">{params.rate}%</span>
          </label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <TrendingUp className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              value={params.rate}
              onChange={(e) => handleChange('rate', e.target.value)}
              step="0.1"
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none font-medium text-slate-800"
            />
          </div>
           <input
            type="range"
            min="1"
            max="20"
            step="0.5"
            value={params.rate}
            onChange={(e) => handleChange('rate', e.target.value)}
            className="w-full mt-3 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="mt-2 text-xs text-slate-500 flex justify-between px-1">
            <span>保守 (3%)</span>
            <span>稳健 (6-8%)</span>
            <span>进取 (10%+)</span>
          </div>
        </div>

        {/* Investment Duration */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
            <span>定投年限 (年)</span>
            <span className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full font-bold">{params.years} 年</span>
          </label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CalendarClock className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              value={params.years}
              onChange={(e) => handleChange('years', e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-medium text-slate-800"
            />
          </div>
           <input
            type="range"
            min="1"
            max="50"
            step="1"
            value={params.years}
            onChange={(e) => handleChange('years', e.target.value)}
            className="w-full mt-3 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
      </div>
    </div>
  );
};

export default InputForm;
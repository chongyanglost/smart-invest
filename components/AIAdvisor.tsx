import React, { useState, useEffect } from 'react';
import { InvestmentParams, CalculationResult } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { Sparkles, Loader2, Bot, Lightbulb } from 'lucide-react';

interface AIAdvisorProps {
  params: InvestmentParams;
  result: CalculationResult;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ params, result }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [hasFetched, setHasFetched] = useState<boolean>(false);

  useEffect(() => {
    setHasFetched(false);
  }, [params.targetAmount, params.rate, params.years]);

  const handleGetAdvice = async () => {
    setLoading(true);
    const text = await getFinancialAdvice(params, result);
    setAdvice(text);
    setLoading(false);
    setHasFetched(true);
  };

  return (
    <div className="bg-gradient-to-r from-violet-50 via-white to-fuchsia-50 p-1 rounded-2xl shadow-sm mt-8">
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-violet-100">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="bg-violet-100 p-2 rounded-lg">
                     <Bot className="w-5 h-5 text-violet-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">
                Gemini 智能投资顾问
                </h3>
            </div>
          
          {!loading && !hasFetched && (
            <button
              onClick={handleGetAdvice}
              className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              评估我的计划
            </button>
          )}
        </div>

        <div className="min-h-[80px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8 text-violet-500 gap-3">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-sm font-medium animate-pulse">正在分析您的投资目标与市场数据...</p>
            </div>
          ) : hasFetched ? (
            <div className="prose prose-violet prose-sm max-w-none text-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="bg-violet-50/50 p-4 rounded-lg border border-violet-100">
                <p className="whitespace-pre-line leading-relaxed text-base">{advice}</p>
              </div>
              <div className="flex justify-end mt-3">
                 <button 
                    onClick={handleGetAdvice} 
                    className="text-xs font-medium text-violet-500 hover:text-violet-700 hover:underline flex items-center gap-1"
                >
                    <Lightbulb className="w-3 h-3" />
                    重新生成建议
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="text-2xl">🤔</div>
                <div>
                    <p className="text-sm font-medium text-slate-700 mb-1">这个计划靠谱吗？</p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        点击上方按钮，让 AI 帮您评估：12% 的收益率是否过于激进？30年后这笔钱还值钱吗？
                    </p>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
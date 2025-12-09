import React, { useState, useMemo } from 'react';
import { InvestmentParams } from './types';
import { calculateSIP, formatCurrency } from './utils/financial';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';
import Charts from './components/Charts';
import AIAdvisor from './components/AIAdvisor';
import { Gem, ArrowUpRight } from 'lucide-react';

const App: React.FC = () => {
  const [params, setParams] = useState<InvestmentParams>({
    targetAmount: 1000000, // 1 Million default
    rate: 12.0,            // 12% default
    years: 30,             // 30 years default
  });

  const result = useMemo(() => calculateSIP(params), [params]);

  return (
    <div className="min-h-screen bg-[#f0fdf4] pb-12 font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-emerald-100 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2.5 rounded-xl shadow-lg shadow-emerald-200">
              <Gem className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">智能定投目标计算器</h1>
              <p className="text-xs text-slate-500 font-medium">规划您的财务自由之路</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full font-medium border border-emerald-100">
            <ArrowUpRight className="w-4 h-4" />
            复利是世界第八大奇迹
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <InputForm params={params} onChange={setParams} />
            
            {/* Quick Tips Box */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6 hidden lg:block shadow-sm">
              <h4 className="text-amber-900 font-bold mb-3 text-sm flex items-center gap-2">
                <span>💡</span> 理财小知识
              </h4>
              <ul className="text-amber-800/80 text-xs space-y-3 leading-relaxed list-disc pl-4">
                <li>
                  <span className="font-semibold text-amber-900">72法则：</span> 
                  用 72 除以年化收益率，大概就是资产翻倍所需的年数。例如 12% 的收益率，只需 6 年资产就能翻倍。
                </li>
                <li>
                  <span className="font-semibold text-amber-900">越早越好：</span> 
                  复利的魔力在于时间。前10年的投入往往占最终收益的一半以上。
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8">
            <ResultCard result={result} />
            <Charts result={result} />
            
            {/* AI Advisor Section */}
            <AIAdvisor params={params} result={result} />

            {/* Simple Table Preview */}
            <div className="mt-10">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                 前5年资产增长预览
              </h3>
              <div className="overflow-hidden rounded-xl border border-emerald-100 shadow-sm bg-white">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-emerald-50">
                    <thead className="bg-emerald-50/50">
                      <tr>
                        <th className="px-5 py-4 text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">年份</th>
                        <th className="px-5 py-4 text-right text-xs font-bold text-emerald-800 uppercase tracking-wider">当年投入</th>
                        <th className="px-5 py-4 text-right text-xs font-bold text-emerald-800 uppercase tracking-wider">当年产生利息</th>
                        <th className="px-5 py-4 text-right text-xs font-bold text-emerald-800 uppercase tracking-wider">年末总资产</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100">
                      {result.schedule.filter(r => r.period % 12 === 0).slice(0, 5).map((row) => (
                        <tr key={row.period} className="hover:bg-emerald-50/30 transition-colors">
                          <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-900 font-bold">第 {row.period / 12} 年</td>
                          <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-600 text-right font-medium">
                            {formatCurrency(row.contribution * 12)}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-sm text-amber-600 text-right font-bold">
                            +{formatCurrency(row.interestEarned * 12)} {/* Approximate annual interest for display simplicity */}
                          </td>
                           <td className="px-5 py-4 whitespace-nowrap text-sm text-emerald-600 text-right font-bold">
                            {formatCurrency(row.balance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
               <div className="text-center mt-4 text-xs text-slate-400">
                * 表格展示的是年度快照，实际计算按月复利
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
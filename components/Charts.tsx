import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { CalculationResult } from '../types';

interface ChartsProps {
  result: CalculationResult;
}

const COLORS = ['#cbd5e1', '#f59e0b']; // Slate for Principal, Amber for Earnings

const Charts: React.FC<ChartsProps> = ({ result }) => {
  const pieData = [
    { name: '投入本金', value: result.totalPrincipal },
    { name: '投资收益', value: result.totalInterest },
  ];

  // Downsample data for area chart
  const areaData = result.schedule.filter((_, index) => index % 12 === 0 || index === result.schedule.length - 1).map(row => ({
    name: `第${Math.ceil(row.period / 12)}年`,
    totalPrincipal: row.totalPrincipal,
    totalAmount: row.balance,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {/* Area Chart: Growth Curve */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center min-h-[340px]">
        <div className="w-full flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-700">资产增长曲线</h3>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">复利效应可视化</span>
        </div>
        
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart
            data={areaData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} interval="preserveStartEnd" stroke="#94a3b8" />
            <YAxis fontSize={10} tickFormatter={(val) => `${(val / 10000).toFixed(0)}w`} tickLine={false} axisLine={false} stroke="#94a3b8"/>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <RechartsTooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }).format(value)} 
            />
            <Area type="monotone" dataKey="totalAmount" stackId="2" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" name="总资产" />
            <Area type="monotone" dataKey="totalPrincipal" stackId="1" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPrincipal)" name="累计本金" />
            <Legend verticalAlign="top" height={36} iconType="circle"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart: Composition */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center min-h-[340px]">
        <h3 className="text-sm font-bold text-slate-700 mb-2 w-full text-left">最终资产构成</h3>
        <div className="relative w-full h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
                >
                {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                </Pie>
                <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }).format(value)} 
                />
                <Legend verticalAlign="bottom" iconType="circle"/>
            </PieChart>
            </ResponsiveContainer>
            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs text-slate-400">投资回报率</span>
                <span className="text-xl font-bold text-amber-500">
                    {((result.totalInterest / result.totalPrincipal) * 100).toFixed(0)}%
                </span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Charts;
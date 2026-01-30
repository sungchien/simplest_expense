
import React, { useMemo } from 'react';
import { Expense, Category } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ReportProps {
  expenses: Expense[];
}

const COLORS = ['#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe', '#eff6ff', '#1E3A8A'];

const Report: React.FC<ReportProps> = ({ expenses }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyData = useMemo(() => {
    const monthExpenses = expenses.filter(e => {
      const d = new Date(e.timestamp);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const total = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

    const categoryTotals: Record<string, number> = {};
    Object.values(Category).forEach(cat => categoryTotals[cat] = 0);
    
    monthExpenses.forEach(e => {
      categoryTotals[e.category] += e.amount;
    });

    const chartData = Object.entries(categoryTotals)
      .filter(([_, value]) => value > 0)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return { total, chartData };
  }, [expenses, currentMonth, currentYear]);

  return (
    <div className="flex flex-col px-6 pt-6 pb-24 animate-in fade-in duration-500">
      <div className="relative overflow-hidden bg-slate-200 rounded-3xl p-6 border border-slate-300/50 shadow-sm mb-6">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <span className="material-symbols-outlined text-7xl text-slate-900">account_balance_wallet</span>
        </div>
        <p className="text-slate-600 text-xs font-bold uppercase tracking-widest mb-1">本月總計 ({currentMonth + 1}月)</p>
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-slate-900 text-2xl font-bold">$</span>
          <h1 className="text-slate-900 text-5xl font-extrabold tracking-tight">{monthlyData.total.toLocaleString()}</h1>
        </div>
        <div className="inline-flex items-center gap-1.5 bg-slate-900/5 backdrop-blur-md rounded-full px-3 py-1">
          <span className="material-symbols-outlined text-sm text-primary">trending_up</span>
          <span className="text-slate-600 text-xs font-bold">目前累積消費額度</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-text-main text-lg font-bold">消費報表</h3>
            <p className="text-slate-400 text-xs">依消費類別統計</p>
          </div>
          <div className="bg-slate-50 text-slate-500 text-[10px] font-black px-3 py-1 rounded-full border border-slate-100 uppercase">
            {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </div>
        </div>

        {monthlyData.chartData.length > 0 ? (
          <div className="space-y-6">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData.chartData} layout="vertical" margin={{ left: -10, right: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={50} 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 700, fill: '#1E3A8A' }} 
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                    {monthlyData.chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-50">
               {monthlyData.chartData.map((item, idx) => {
                 const percentage = ((item.value / monthlyData.total) * 100).toFixed(1);
                 return (
                   <div key={item.name} className="flex items-center justify-between">
                     <div className="flex items-center gap-3">
                       <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                       <span className="text-xs font-bold text-slate-600">{item.name}</span>
                     </div>
                     <div className="flex items-center gap-3">
                       <span className="text-xs font-medium text-slate-400">{percentage}%</span>
                       <span className="text-xs font-bold text-text-main">${item.value.toLocaleString()}</span>
                     </div>
                   </div>
                 );
               })}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-slate-300">
            <span className="material-symbols-outlined text-4xl">insert_chart</span>
            <p className="mt-2 text-sm">本月尚無消費紀錄</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Report;

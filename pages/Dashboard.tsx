
import React from 'react';
import { Expense, Category } from '../types';

interface DashboardProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
  onNavigateToAdd: () => void;
}

const CategoryIcons: Record<string, string> = {
  [Category.FOOD]: 'coffee',
  [Category.TRANSPORT]: 'directions_bus',
  [Category.LEARNING]: 'book',
  [Category.ENTERTAINMENT]: 'subscriptions',
  [Category.SHOPPING]: 'shopping_cart',
  [Category.RENT]: 'home',
  [Category.SUBSCRIPTION]: 'calendar_month',
  [Category.OTHER]: 'category',
};

const Dashboard: React.FC<DashboardProps> = ({ expenses, onDelete, onEdit, onNavigateToAdd }) => {
  const recentExpenses = expenses.slice(0, 10);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    if (isToday) {
      return `今天, ${date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}`;
    }
    return `${date.toLocaleDateString('zh-TW', { month: 'long', day: 'numeric' })}, ${date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}`;
  };

  return (
    <div className="flex flex-col px-6 pt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight">最近消費紀錄</h1>
          <p className="text-sm text-slate-400 mt-1">追蹤你的每一筆日常花費</p>
        </div>
        <span className="text-[11px] font-bold px-3 py-1 bg-primary-light text-primary rounded-full uppercase tracking-wider">
          最近 {recentExpenses.length} 筆
        </span>
      </div>

      <div className="space-y-4">
        {recentExpenses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-30">
            <span className="material-symbols-outlined text-6xl">sentiment_dissatisfied</span>
            <p className="mt-4 font-bold">目前還沒有任何消費紀錄</p>
          </div>
        ) : (
          recentExpenses.map((expense) => (
            <div key={expense.id} className="bg-white rounded-[24px] p-5 flex items-center justify-between shadow-sm border border-blue-50/50 transition-all hover:shadow-md">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-2xl bg-primary-light text-primary size-14 shrink-0">
                  <span className="material-symbols-outlined text-2xl">{CategoryIcons[expense.category] || 'category'}</span>
                </div>
                <div>
                  <p className="text-text-main text-xl font-bold leading-none mb-1">-${expense.amount.toLocaleString()}</p>
                  <p className="text-slate-500 text-sm font-medium">{expense.description} • {expense.category}</p>
                  <p className="text-slate-300 text-xs mt-1">{formatDate(expense.timestamp)}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => onEdit(expense)}
                  className="text-slate-300 hover:text-primary p-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]">edit</span>
                </button>
                <button 
                  onClick={() => onDelete(expense.id)}
                  className="text-slate-300 hover:text-red-400 p-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]">delete</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="fixed bottom-24 left-0 right-0 max-w-[480px] mx-auto px-6 flex justify-center pointer-events-none">
        <button 
          onClick={onNavigateToAdd}
          className="pointer-events-auto flex items-center gap-3 bg-primary px-10 py-5 rounded-full text-white font-bold text-lg shadow-xl shadow-primary/30 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[24px]">add_circle</span>
          新增紀錄
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

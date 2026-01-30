
import React, { useState } from 'react';
import { AppView, User } from '../types';
import { getUsers } from '../services/localStorageService';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigate: (view: AppView) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('請輸入電子郵件和密碼');
      return;
    }
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('帳號或密碼錯誤');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col items-center pt-24 pb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-soft text-primary rounded-2xl mb-6 shadow-lg shadow-primary/10">
          <span className="material-symbols-outlined !text-4xl">account_balance_wallet</span>
        </div>
        <h1 className="text-text-main tracking-tight text-3xl font-bold leading-tight px-4 text-center">掌握你的生活消費</h1>
        <p className="text-text-muted text-base font-medium leading-normal pt-2 px-6 text-center">專為大學生設計，輕鬆管理每日支出。</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-8">
        <div className="flex flex-col gap-2">
          <label className="text-text-main text-sm font-semibold ml-1">電子郵件</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input w-full rounded-2xl text-text-main border-border-light bg-white h-14 p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
            placeholder="example@edu.tw" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-text-main text-sm font-semibold ml-1">密碼</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input w-full rounded-2xl text-text-main border-border-light bg-white h-14 p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
            placeholder="••••••••" 
          />
        </div>
        {error && <p className="text-red-500 text-sm font-medium px-1">{error}</p>}
        
        <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl text-lg mt-6 shadow-xl shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
          登入
          <span className="material-symbols-outlined text-[22px]">login</span>
        </button>
      </form>

      <div className="mt-auto pb-12 pt-10 text-center">
        <p className="text-text-main/70 text-base">
          還沒有帳號？
          <button 
            onClick={() => onNavigate('REGISTER')}
            className="text-primary font-bold ml-2 hover:text-primary-dark transition-colors"
          >
            立即註冊
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;

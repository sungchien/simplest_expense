
import React, { useState, useEffect, useCallback } from 'react';
import { 
  AppView, 
  User, 
  Expense, 
  Category 
} from './types';
import { 
  getCurrentUser, 
  setCurrentUser, 
  getUserExpenses, 
  saveExpense, 
  updateExpense, 
  deleteExpense 
} from './services/localStorageService';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Report from './pages/Report';
import ExpenseForm from './pages/ExpenseForm';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('LOGIN');
  const [user, setUser] = useState<User | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  // Initialize data on mount
  useEffect(() => {
    const savedUser = getCurrentUser();
    if (savedUser) {
      setUser(savedUser);
      setExpenses(getUserExpenses(savedUser.email));
      setView('DASHBOARD');
    }
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentUser(loggedInUser);
    setExpenses(getUserExpenses(loggedInUser.email));
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentUser(null);
    setExpenses([]);
    setView('LOGIN');
  };

  const handleNavigate = (newView: AppView) => {
    if (newView !== 'EDIT_EXPENSE') {
      setEditingExpense(null);
    }
    setView(newView);
  };

  const handleAddExpense = (amount: number, category: Category, description: string) => {
    if (!user) return;
    const newExpense: Expense = {
      id: Date.now().toString(),
      userId: user.email,
      amount,
      category,
      description,
      timestamp: Date.now(),
    };
    saveExpense(newExpense);
    setExpenses(getUserExpenses(user.email));
    setView('DASHBOARD');
  };

  const handleUpdateExpense = (amount: number, category: Category, description: string) => {
    if (!user || !editingExpense) return;
    const updated: Expense = {
      ...editingExpense,
      amount,
      category,
      description,
    };
    updateExpense(updated);
    setExpenses(getUserExpenses(user.email));
    setEditingExpense(null);
    setView('DASHBOARD');
  };

  const handleDeleteExpense = (id: string) => {
    if (!user) return;
    if (confirm('確定要刪除這筆消費紀錄嗎？')) {
      deleteExpense(id);
      setExpenses(getUserExpenses(user.email));
    }
  };

  const startEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setView('EDIT_EXPENSE');
  };

  const renderContent = () => {
    switch (view) {
      case 'LOGIN':
        return <Login onLogin={handleLogin} onNavigate={handleNavigate} />;
      case 'REGISTER':
        return <Register onRegister={handleLogin} onNavigate={handleNavigate} />;
      case 'DASHBOARD':
        return (
          <Dashboard 
            expenses={expenses} 
            onDelete={handleDeleteExpense} 
            onEdit={startEdit} 
            onNavigateToAdd={() => setView('ADD_EXPENSE')} 
          />
        );
      case 'REPORT':
        return <Report expenses={expenses} />;
      case 'ADD_EXPENSE':
        return (
          <ExpenseForm 
            title="新增消費" 
            onSave={handleAddExpense} 
          />
        );
      case 'EDIT_EXPENSE':
        return (
          <ExpenseForm 
            title="修改消費" 
            initialExpense={editingExpense || undefined} 
            onSave={handleUpdateExpense} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout 
      user={user} 
      currentView={view} 
      onNavigate={handleNavigate} 
      onLogout={handleLogout}
      title={view === 'ADD_EXPENSE' ? '新增消費' : view === 'EDIT_EXPENSE' ? '修改消費' : undefined}
      showBack={view === 'ADD_EXPENSE' || view === 'EDIT_EXPENSE'}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;

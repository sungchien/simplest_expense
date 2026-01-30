
import { User, Expense } from '../types';

const USERS_KEY = 'tracker_users';
const EXPENSES_KEY = 'tracker_expenses';
const CURRENT_USER_KEY = 'tracker_current_user';

export const saveUser = (user: User): void => {
  const users = getUsers();
  if (users.find(u => u.email === user.email)) return;
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
};

export const getUsers = (): User[] => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
};

export const saveExpense = (expense: Expense): void => {
  const expenses = getExpenses();
  localStorage.setItem(EXPENSES_KEY, JSON.stringify([expense, ...expenses]));
};

export const updateExpense = (updatedExpense: Expense): void => {
  const expenses = getExpenses();
  const index = expenses.findIndex(e => e.id === updatedExpense.id);
  if (index !== -1) {
    expenses[index] = updatedExpense;
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  }
};

export const deleteExpense = (id: string): void => {
  const expenses = getExpenses();
  const filtered = expenses.filter(e => e.id !== id);
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(filtered));
};

export const getExpenses = (): Expense[] => {
  const data = localStorage.getItem(EXPENSES_KEY);
  return data ? JSON.parse(data) : [];
};

export const getUserExpenses = (email: string): Expense[] => {
  return getExpenses().filter(e => e.userId === email);
};

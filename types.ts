
export enum Category {
  FOOD = '飲食',
  TRANSPORT = '交通',
  LEARNING = '學習',
  ENTERTAINMENT = '娛樂',
  SHOPPING = '購物',
  RENT = '房租',
  SUBSCRIPTION = '訂閱',
  OTHER = '其他'
}

export interface User {
  email: string;
  password?: string;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: Category;
  description: string;
  timestamp: number;
}

export type AppView = 'LOGIN' | 'REGISTER' | 'DASHBOARD' | 'REPORT' | 'ADD_EXPENSE' | 'EDIT_EXPENSE';

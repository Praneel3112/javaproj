export type Category = 'FOOD' | 'TRAVEL' | 'ENTERTAINMENT' | 'UTILITIES' | 'OTHER';

export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  description: string;
  category?: Category;
  source?: string;
}

export type Budgets = Record<Category, number>;

export const CATEGORY_COLORS: Record<Category, string> = {
  FOOD: '#22c55e', // green-500
  TRAVEL: '#3b82f6', // blue-500
  ENTERTAINMENT: '#a855f7', // purple-500
  UTILITIES: '#f97316', // orange-500
  OTHER: '#6b7280', // gray-500
};

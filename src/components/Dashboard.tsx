import React from 'react';
import { Transaction, Budgets, CATEGORY_COLORS, Category } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  transactions: Transaction[];
  budgets: Budgets;
}

export default function Dashboard({ transactions, budgets }: DashboardProps) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const currentMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalIncome = currentMonthTransactions
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = currentMonthTransactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + t.amount, 0);

  const expensesByCategory = currentMonthTransactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((acc, t) => {
      const cat = t.category as Category;
      acc[cat] = (acc[cat] || 0) + t.amount;
      return acc;
    }, {} as Record<Category, number>);

  const overBudgetCategories = (Object.keys(budgets) as Category[]).filter(
    cat => (expensesByCategory[cat] || 0) > budgets[cat]
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Income</span>
            <div className="p-2 bg-green-50 rounded-full">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-light text-gray-900">{formatCurrency(totalIncome)}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Expenses</span>
            <div className="p-2 bg-red-50 rounded-full">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <p className="text-3xl font-light text-gray-900">{formatCurrency(totalExpenses)}</p>
        </motion.div>
      </div>

      {overBudgetCategories.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-700"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">
            Warning: You have exceeded your budget in: {overBudgetCategories.join(', ')}
          </p>
        </motion.div>
      )}

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Budget Progress</h3>
        <div className="space-y-6">
          {(Object.keys(budgets) as Category[]).map((cat) => {
            const spent = expensesByCategory[cat] || 0;
            const budget = budgets[cat];
            const percent = Math.min((spent / budget) * 100, 100);
            const isOver = spent > budget;

            return (
              <div key={cat} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700 capitalize">{cat.toLowerCase()}</span>
                  <span className="text-gray-500">
                    {formatCurrency(spent)} / {formatCurrency(budget)}
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={cn(
                      "h-full rounded-full",
                      isOver ? "bg-red-500" : "bg-green-500"
                    )}
                    style={{ backgroundColor: isOver ? undefined : CATEGORY_COLORS[cat] }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

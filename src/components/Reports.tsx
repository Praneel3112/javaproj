import React, { useMemo } from 'react';
import { Transaction, CATEGORY_COLORS, Category } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface ReportsProps {
  transactions: Transaction[];
}

export default function Reports({ transactions }: ReportsProps) {
  const chartData = useMemo(() => {
    const data = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((acc, t) => {
        const cat = t.category as Category;
        acc[cat] = (acc[cat] || 0) + t.amount;
        return acc;
      }, {} as Record<Category, number>);

    return (Object.keys(data) as Category[]).map(cat => ({
      name: cat.charAt(0) + cat.slice(1).toLowerCase(),
      value: data[cat],
      color: CATEGORY_COLORS[cat]
    }));
  }, [transactions]);

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400 space-y-4">
        <div className="p-4 bg-gray-50 rounded-full">
          <PieChart className="w-12 h-12 opacity-20" />
        </div>
        <p className="text-lg font-light">No transactions yet. Start by adding one!</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-8">Spending by Category</h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={140}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-bottom border-gray-100">
          <h3 className="text-lg font-medium text-gray-900">Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Category/Source</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {format(new Date(t.date), 'MMM dd, yyyy')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tight",
                      t.type === 'INCOME' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                    )}>
                      {t.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                    {t.type === 'EXPENSE' ? (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[t.category as Category] }} />
                        {t.category?.toLowerCase()}
                      </div>
                    ) : (
                      <span className="text-gray-500 italic">{t.source || 'Income'}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{t.description}</td>
                  <td className={cn(
                    "px-6 py-4 text-sm font-semibold text-right",
                    t.type === 'INCOME' ? "text-green-600" : "text-gray-900"
                  )}>
                    {t.type === 'INCOME' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

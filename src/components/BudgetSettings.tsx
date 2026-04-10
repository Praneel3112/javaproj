import React, { useState } from 'react';
import { Budgets, Category, CATEGORY_COLORS } from '../types';
import { Save } from 'lucide-react';
import { motion } from 'motion/react';

interface BudgetSettingsProps {
  budgets: Budgets;
  onUpdate: (budgets: Budgets) => void;
}

export default function BudgetSettings({ budgets, onUpdate }: BudgetSettingsProps) {
  const [localBudgets, setLocalBudgets] = useState<Budgets>(budgets);

  const handleChange = (cat: Category, value: string) => {
    setLocalBudgets(prev => ({
      ...prev,
      [cat]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(localBudgets);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-light text-gray-900">Budget Settings</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          {(Object.keys(localBudgets) as Category[]).map((cat) => (
            <div key={cat} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${CATEGORY_COLORS[cat]}15` }}>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[cat] }} />
              </div>
              <div className="flex-grow">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                  {cat.toLowerCase()}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <input
                    type="number"
                    value={localBudgets[cat]}
                    onChange={(e) => handleChange(cat, e.target.value)}
                    className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2 active:scale-[0.98] mt-8"
        >
          <Save className="w-5 h-5" />
          Save Budget Limits
        </button>
      </form>
    </motion.div>
  );
}

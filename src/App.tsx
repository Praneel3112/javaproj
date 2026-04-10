import React, { useState, useEffect } from 'react';
import { Transaction, Budgets, Category } from './types';
import Dashboard from './components/Dashboard';
import AddTransaction from './components/AddTransaction';
import Reports from './components/Reports';
import BudgetSettings from './components/BudgetSettings';
import { LayoutDashboard, PlusCircle, PieChart, Settings, Wallet } from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

type View = 'dashboard' | 'add' | 'reports' | 'settings';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budgets>({
    FOOD: 500,
    TRAVEL: 300,
    ENTERTAINMENT: 200,
    UTILITIES: 150,
    OTHER: 100,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [txRes, bRes] = await Promise.all([
          fetch('/api/transactions'),
          fetch('/api/budgets')
        ]);
        const txData = await txRes.json();
        const bData = await bRes.json();
        setTransactions(txData);
        setBudgets(bData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddTransaction = async (tx: any) => {
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tx),
      });
      const newTx = await res.json();
      setTransactions(prev => [...prev, newTx]);
      setView('dashboard');
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const handleUpdateBudgets = async (newBudgets: Budgets) => {
    try {
      const res = await fetch('/api/budgets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBudgets),
      });
      const updatedBudgets = await res.json();
      setBudgets(updatedBudgets);
      setView('dashboard');
    } catch (error) {
      console.error('Error updating budgets:', error);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'add', label: 'Add', icon: PlusCircle },
    { id: 'reports', label: 'Reports', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full" />
          <div className="w-32 h-4 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:bottom-0 md:w-24 bg-white border-t md:border-t-0 md:border-r border-gray-100 z-50 flex md:flex-col items-center justify-around md:justify-center gap-8 py-4 md:py-8">
        <div className="hidden md:flex items-center justify-center w-12 h-12 bg-gray-900 rounded-2xl mb-auto">
          <Wallet className="w-6 h-6 text-white" />
        </div>
        
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={cn(
              "p-3 rounded-2xl transition-all duration-300 group relative",
              view === item.id 
                ? "bg-gray-900 text-white shadow-lg shadow-gray-200" 
                : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
            )}
          >
            <item.icon className="w-6 h-6" />
            <span className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
              {item.label}
            </span>
          </button>
        ))}
        
        <div className="hidden md:block mt-auto" />
      </nav>

      {/* Main Content Area */}
      <main className="pb-24 md:pb-8 md:pl-24 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <header className="mb-12">
            <h1 className="text-4xl font-light tracking-tight text-gray-900">
              {navItems.find(i => i.id === view)?.label}
            </h1>
            <p className="text-gray-500 mt-2 font-light">
              Manage your finances with precision and clarity.
            </p>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {view === 'dashboard' && <Dashboard transactions={transactions} budgets={budgets} />}
              {view === 'add' && <AddTransaction onAdd={handleAddTransaction} />}
              {view === 'reports' && <Reports transactions={transactions} />}
              {view === 'settings' && <BudgetSettings budgets={budgets} onUpdate={handleUpdateBudgets} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

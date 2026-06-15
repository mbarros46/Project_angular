import { Injectable, signal, computed, effect } from '@angular/core';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  notes?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

const LOCAL_STORAGE_TX_KEY = 'zentracker_transactions';
const LOCAL_STORAGE_GOALS_KEY = 'zentracker_goals';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Salário Mensal', amount: 5500.00, type: 'income', category: 'Trabalho', date: '2026-06-01' },
  { id: '2', description: 'Supermercado Mensal', amount: 650.00, type: 'expense', category: 'Alimentação', date: '2026-06-02' },
  { id: '3', description: 'Assinatura Netflix', amount: 55.90, type: 'expense', category: 'Entretenimento', date: '2026-06-05' },
  { id: '4', description: 'Desenvolvimento Freelance', amount: 1200.00, type: 'income', category: 'Trabalho', date: '2026-06-10' },
  { id: '5', description: 'Mensalidade Academia', amount: 119.90, type: 'expense', category: 'Saúde', date: '2026-06-12' },
  { id: '6', description: 'Jantar com Amigos', amount: 180.00, type: 'expense', category: 'Lazer', date: '2026-06-13' }
];

const MOCK_GOALS: SavingsGoal[] = [
  { id: 'g1', name: 'MacBook Pro M4', targetAmount: 15000, currentAmount: 8500, deadline: '2026-12-31' },
  { id: 'g2', name: 'Viagem para o Japão', targetAmount: 20000, currentAmount: 4000, deadline: '2027-05-15' }
];

@Injectable({
  providedIn: 'root'
})
export class FinanceService {
  // Signals for storing state
  readonly transactions = signal<Transaction[]>([]);
  readonly savingsGoals = signal<SavingsGoal[]>([]);

  // Computed properties
  readonly totalIncome = computed(() => {
    return this.transactions()
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  });

  readonly totalExpenses = computed(() => {
    return this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  });

  readonly balance = computed(() => {
    return this.totalIncome() - this.totalExpenses();
  });

  readonly recentTransactions = computed(() => {
    // Return last 5 transactions sorted by date descending
    return [...this.transactions()]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  });

  constructor() {
    this.loadFromStorage();

    // Automatically sync state back to localStorage when it changes
    effect(() => {
      localStorage.setItem(LOCAL_STORAGE_TX_KEY, JSON.stringify(this.transactions()));
    });

    effect(() => {
      localStorage.setItem(LOCAL_STORAGE_GOALS_KEY, JSON.stringify(this.savingsGoals()));
    });
  }

  private loadFromStorage() {
    const savedTx = localStorage.getItem(LOCAL_STORAGE_TX_KEY);
    const savedGoals = localStorage.getItem(LOCAL_STORAGE_GOALS_KEY);

    if (savedTx) {
      this.transactions.set(JSON.parse(savedTx));
    } else {
      this.transactions.set(MOCK_TRANSACTIONS);
    }

    if (savedGoals) {
      this.savingsGoals.set(JSON.parse(savedGoals));
    } else {
      this.savingsGoals.set(MOCK_GOALS);
    }
  }

  // Transaction Actions
  addTransaction(t: Omit<Transaction, 'id'>) {
    const newTx: Transaction = {
      ...t,
      id: Math.random().toString(36).substring(2, 9)
    };
    this.transactions.update(prev => [newTx, ...prev]);
  }

  updateTransaction(updated: Transaction) {
    this.transactions.update(prev => 
      prev.map(t => t.id === updated.id ? updated : t)
    );
  }

  deleteTransaction(id: string) {
    this.transactions.update(prev => prev.filter(t => t.id !== id));
  }

  getTransactionById(id: string): Transaction | undefined {
    return this.transactions().find(t => t.id === id);
  }

  // Savings Goal Actions
  addSavingsGoal(g: Omit<SavingsGoal, 'id'>) {
    const newGoal: SavingsGoal = {
      ...g,
      id: Math.random().toString(36).substring(2, 9)
    };
    this.savingsGoals.update(prev => [...prev, newGoal]);
  }

  updateSavingsGoal(updated: SavingsGoal) {
    this.savingsGoals.update(prev =>
      prev.map(g => g.id === updated.id ? updated : g)
    );
  }

  deleteSavingsGoal(id: string) {
    this.savingsGoals.update(prev => prev.filter(g => g.id !== id));
  }
}

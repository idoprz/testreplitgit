import { 
  type Transaction, 
  type InsertTransaction,
  type Budget,
  type InsertBudget 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Transactions
  getAllTransactions(): Promise<Transaction[]>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  updateTransaction(id: string, transaction: InsertTransaction): Promise<Transaction | undefined>;
  deleteTransaction(id: string): Promise<boolean>;
  
  // Budgets
  getAllBudgets(): Promise<Budget[]>;
  getBudget(id: string): Promise<Budget | undefined>;
  getBudgetByCategory(category: string): Promise<Budget | undefined>;
  createBudget(budget: InsertBudget): Promise<Budget>;
  updateBudget(id: string, budget: InsertBudget): Promise<Budget | undefined>;
  deleteBudget(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private transactions: Map<string, Transaction>;
  private budgets: Map<string, Budget>;

  constructor() {
    this.transactions = new Map();
    this.budgets = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed some sample transactions
    const sampleTransactions: InsertTransaction[] = [
      {
        type: "income",
        amount: "5000.00",
        category: "Salary",
        description: "Monthly salary",
        date: new Date("2024-11-01"),
      },
      {
        type: "expense",
        amount: "850.00",
        category: "Food & Dining",
        description: "Grocery shopping",
        date: new Date("2024-11-05"),
      },
      {
        type: "expense",
        amount: "120.00",
        category: "Transportation",
        description: "Gas and parking",
        date: new Date("2024-11-10"),
      },
      {
        type: "expense",
        amount: "200.00",
        category: "Entertainment",
        description: "Concert tickets",
        date: new Date("2024-11-12"),
      },
      {
        type: "income",
        amount: "500.00",
        category: "Freelance",
        description: "Website design project",
        date: new Date("2024-11-15"),
      },
      {
        type: "expense",
        amount: "350.00",
        category: "Bills & Utilities",
        description: "Electric and internet",
        date: new Date("2024-11-18"),
      },
    ];

    sampleTransactions.forEach((t) => {
      const id = randomUUID();
      this.transactions.set(id, { ...t, id });
    });

    // Seed some sample budgets
    const sampleBudgets: InsertBudget[] = [
      {
        category: "Food & Dining",
        limit: "1000.00",
        period: "monthly",
      },
      {
        category: "Transportation",
        limit: "300.00",
        period: "monthly",
      },
      {
        category: "Entertainment",
        limit: "250.00",
        period: "monthly",
      },
    ];

    sampleBudgets.forEach((b) => {
      const id = randomUUID();
      this.budgets.set(id, { ...b, id });
    });
  }

  // Transaction methods
  async getAllTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = { 
      ...insertTransaction, 
      id,
      date: new Date(insertTransaction.date),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async updateTransaction(id: string, insertTransaction: InsertTransaction): Promise<Transaction | undefined> {
    const existing = this.transactions.get(id);
    if (!existing) return undefined;
    
    const updated: Transaction = {
      ...insertTransaction,
      id,
      date: new Date(insertTransaction.date),
    };
    this.transactions.set(id, updated);
    return updated;
  }

  async deleteTransaction(id: string): Promise<boolean> {
    return this.transactions.delete(id);
  }

  // Budget methods
  async getAllBudgets(): Promise<Budget[]> {
    return Array.from(this.budgets.values());
  }

  async getBudget(id: string): Promise<Budget | undefined> {
    return this.budgets.get(id);
  }

  async getBudgetByCategory(category: string): Promise<Budget | undefined> {
    return Array.from(this.budgets.values()).find(b => b.category === category);
  }

  async createBudget(insertBudget: InsertBudget): Promise<Budget> {
    // Check if budget for this category already exists
    const existing = await this.getBudgetByCategory(insertBudget.category);
    if (existing) {
      throw new Error(`Budget for ${insertBudget.category} already exists`);
    }

    const id = randomUUID();
    const budget: Budget = { ...insertBudget, id };
    this.budgets.set(id, budget);
    return budget;
  }

  async updateBudget(id: string, insertBudget: InsertBudget): Promise<Budget | undefined> {
    const existing = this.budgets.get(id);
    if (!existing) return undefined;
    
    const updated: Budget = {
      ...insertBudget,
      id,
    };
    this.budgets.set(id, updated);
    return updated;
  }

  async deleteBudget(id: string): Promise<boolean> {
    return this.budgets.delete(id);
  }
}

export const storage = new MemStorage();

import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTransactionSchema, insertBudgetSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Transaction routes
  app.get("/api/transactions", async (req, res) => {
    try {
      const transactions = await storage.getAllTransactions();
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.get("/api/transactions/:id", async (req, res) => {
    try {
      const transaction = await storage.getTransaction(req.params.id);
      if (!transaction) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transaction" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(validatedData);
      res.status(201).json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid transaction data" });
    }
  });

  app.put("/api/transactions/:id", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.updateTransaction(req.params.id, validatedData);
      if (!transaction) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid transaction data" });
    }
  });

  app.delete("/api/transactions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTransaction(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete transaction" });
    }
  });

  // Budget routes
  app.get("/api/budgets", async (req, res) => {
    try {
      const budgets = await storage.getAllBudgets();
      const transactions = await storage.getAllTransactions();

      // Calculate spending for each budget
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const budgetsWithSpending = budgets.map((budget) => {
        // Filter transactions by category and period
        const relevantTransactions = transactions.filter((t) => {
          if (t.type !== "expense" || t.category !== budget.category) return false;
          
          const transactionDate = new Date(t.date);
          if (budget.period === "monthly") {
            return (
              transactionDate.getMonth() === currentMonth &&
              transactionDate.getFullYear() === currentYear
            );
          } else {
            // yearly
            return transactionDate.getFullYear() === currentYear;
          }
        });

        const spent = relevantTransactions.reduce(
          (sum, t) => sum + parseFloat(t.amount),
          0
        );

        const limit = parseFloat(budget.limit);
        const percentage = limit > 0 ? (spent / limit) * 100 : 0;

        return {
          ...budget,
          spent,
          percentage,
        };
      });

      res.json(budgetsWithSpending);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch budgets" });
    }
  });

  app.get("/api/budgets/:id", async (req, res) => {
    try {
      const budget = await storage.getBudget(req.params.id);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      res.json(budget);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch budget" });
    }
  });

  app.post("/api/budgets", async (req, res) => {
    try {
      const validatedData = insertBudgetSchema.parse(req.body);
      const budget = await storage.createBudget(validatedData);
      res.status(201).json(budget);
    } catch (error: any) {
      if (error.message && error.message.includes("already exists")) {
        return res.status(409).json({ error: error.message });
      }
      res.status(400).json({ error: error.message || "Invalid budget data" });
    }
  });

  app.put("/api/budgets/:id", async (req, res) => {
    try {
      const validatedData = insertBudgetSchema.parse(req.body);
      const budget = await storage.updateBudget(req.params.id, validatedData);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      res.json(budget);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid budget data" });
    }
  });

  app.delete("/api/budgets/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBudget(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Budget not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete budget" });
    }
  });

  // Summary statistics
  app.get("/api/summary", async (req, res) => {
    try {
      const transactions = await storage.getAllTransactions();
      const budgets = await storage.getAllBudgets();

      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      // Filter transactions for current month
      const currentMonthTransactions = transactions.filter((t) => {
        const transactionDate = new Date(t.date);
        return (
          transactionDate.getMonth() === currentMonth &&
          transactionDate.getFullYear() === currentYear
        );
      });

      const totalIncome = currentMonthTransactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

      const totalExpenses = currentMonthTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

      const balance = totalIncome - totalExpenses;

      // Calculate budget utilization
      const totalBudgetLimit = budgets
        .filter((b) => b.period === "monthly")
        .reduce((sum, b) => sum + parseFloat(b.limit), 0);

      const budgetUtilization =
        totalBudgetLimit > 0 ? (totalExpenses / totalBudgetLimit) * 100 : 0;

      res.json({
        totalIncome,
        totalExpenses,
        balance,
        budgetUtilization,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch summary" });
    }
  });

  // Spending by category
  app.get("/api/spending-by-category", async (req, res) => {
    try {
      const transactions = await storage.getAllTransactions();

      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      // Filter expense transactions for current month
      const currentMonthExpenses = transactions.filter((t) => {
        if (t.type !== "expense") return false;
        const transactionDate = new Date(t.date);
        return (
          transactionDate.getMonth() === currentMonth &&
          transactionDate.getFullYear() === currentYear
        );
      });

      // Group by category
      const categoryMap = new Map<string, number>();
      currentMonthExpenses.forEach((t) => {
        const current = categoryMap.get(t.category) || 0;
        categoryMap.set(t.category, current + parseFloat(t.amount));
      });

      const categoryData = Array.from(categoryMap.entries()).map(
        ([category, amount]) => ({
          category,
          amount,
          color: "hsl(var(--chart-1))",
        })
      );

      res.json(categoryData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch spending by category" });
    }
  });

  // Monthly trends
  app.get("/api/monthly-trends", async (req, res) => {
    try {
      const transactions = await storage.getAllTransactions();

      // Get last 6 months
      const now = new Date();
      const months: { month: string; income: number; expenses: number }[] = [];

      for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthName = date.toLocaleDateString("en-US", { month: "short" });
        const month = date.getMonth();
        const year = date.getFullYear();

        const monthTransactions = transactions.filter((t) => {
          const transactionDate = new Date(t.date);
          return (
            transactionDate.getMonth() === month &&
            transactionDate.getFullYear() === year
          );
        });

        const income = monthTransactions
          .filter((t) => t.type === "income")
          .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const expenses = monthTransactions
          .filter((t) => t.type === "expense")
          .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        months.push({
          month: monthName,
          income,
          expenses,
        });
      }

      res.json(months);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch monthly trends" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

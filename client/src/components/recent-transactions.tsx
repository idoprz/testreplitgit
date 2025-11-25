import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpRight, ArrowDownRight, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import type { Transaction } from "@shared/schema";
import { format } from "date-fns";
import { predefinedCategories } from "@shared/schema";

type RecentTransactionsProps = {
  transactions: Transaction[];
  isLoading: boolean;
  limit?: number;
};

export function RecentTransactions({ transactions, isLoading, limit = 5 }: RecentTransactionsProps) {
  const formatCurrency = (amount: string | number) => {
    const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(numAmount);
  };

  const getCategoryColor = (category: string, type: string) => {
    const categories = type === "income" ? predefinedCategories.income : predefinedCategories.expense;
    const found = categories.find(c => c.name === category);
    return found?.color || "chart-1";
  };

  const recentTransactions = transactions?.slice(0, limit) || [];

  return (
    <Card data-testid="card-recent-transactions">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <div>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest financial activity</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild data-testid="link-view-all">
          <Link href="/transactions">
            <span className="mr-1">View all</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
            ))}
          </div>
        ) : recentTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No transactions yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start tracking your finances by adding your first transaction
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentTransactions.map((transaction) => {
              const isIncome = transaction.type === "income";
              const amount = parseFloat(transaction.amount);
              
              return (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between gap-4 rounded-lg border p-4 hover-elevate"
                  data-testid={`transaction-${transaction.id}`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      isIncome 
                        ? "bg-green-50 dark:bg-green-950/30" 
                        : "bg-red-50 dark:bg-red-950/30"
                    }`}>
                      {isIncome ? (
                        <ArrowUpRight className="h-5 w-5 text-green-600 dark:text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-5 w-5 text-red-600 dark:text-red-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate" data-testid={`text-description-${transaction.id}`}>
                        {transaction.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge 
                          variant="secondary" 
                          className="text-xs"
                          data-testid={`badge-category-${transaction.id}`}
                        >
                          {transaction.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(transaction.date), "MMM d, yyyy")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`text-lg font-semibold tabular-nums ${
                    isIncome 
                      ? "text-green-600 dark:text-green-500" 
                      : "text-red-600 dark:text-red-500"
                  }`} data-testid={`text-amount-${transaction.id}`}>
                    {isIncome ? "+" : "-"}{formatCurrency(amount)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

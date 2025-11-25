import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";
import { SpendingChart } from "@/components/spending-chart";
import { TrendsChart } from "@/components/trends-chart";
import { RecentTransactions } from "@/components/recent-transactions";
import type { Transaction } from "@shared/schema";

type SummaryData = {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  budgetUtilization: number;
};

export default function Dashboard() {
  const { data: summary, isLoading: summaryLoading } = useQuery<SummaryData>({
    queryKey: ["/api/summary"],
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const summaryCards = [
    {
      title: "Total Income",
      value: summary?.totalIncome || 0,
      icon: TrendingUp,
      trend: "+12.5%",
      color: "text-green-600 dark:text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/30",
    },
    {
      title: "Total Expenses",
      value: summary?.totalExpenses || 0,
      icon: TrendingDown,
      trend: "+8.2%",
      color: "text-red-600 dark:text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950/30",
    },
    {
      title: "Balance",
      value: summary?.balance || 0,
      icon: Wallet,
      trend: "+4.3%",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Budget Usage",
      value: summary?.budgetUtilization || 0,
      icon: Target,
      suffix: "%",
      color: "text-blue-600 dark:text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your financial activity
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title} data-testid={`card-summary-${card.title.toLowerCase().replace(/\s/g, "-")}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.bgColor}`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <Skeleton className="h-9 w-32" />
              ) : (
                <>
                  <div className="text-3xl font-semibold tabular-nums" data-testid={`text-${card.title.toLowerCase().replace(/\s/g, "-")}`}>
                    {card.suffix 
                      ? `${card.value.toFixed(1)}${card.suffix}` 
                      : formatCurrency(card.value)
                    }
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {card.trend} from last month
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <SpendingChart />
        <TrendsChart />
      </div>

      <RecentTransactions 
        transactions={transactions || []} 
        isLoading={transactionsLoading} 
      />
    </div>
  );
}

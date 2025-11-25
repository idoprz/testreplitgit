import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

type MonthlyTrend = {
  month: string;
  income: number;
  expenses: number;
};

export function TrendsChart() {
  const { data: trendData, isLoading } = useQuery<MonthlyTrend[]>({
    queryKey: ["/api/monthly-trends"],
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(value);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Income vs Expenses</CardTitle>
          <CardDescription>Monthly financial trends</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center" style={{ minHeight: "400px" }}>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  const hasData = trendData && trendData.length > 0;

  return (
    <Card data-testid="card-trends-chart">
      <CardHeader>
        <CardTitle>Income vs Expenses</CardTitle>
        <CardDescription>Monthly financial trends over time</CardDescription>
      </CardHeader>
      <CardContent style={{ minHeight: "400px" }}>
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <p className="text-muted-foreground">No trend data yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Track your finances over time to see trends
              </p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="month" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: "12px" }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: "12px" }}
                tickFormatter={formatCurrency}
              />
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="income" 
                stroke="#2d9a5a" 
                strokeWidth={2}
                dot={{ fill: "#2d9a5a" }}
                name="Income"
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#0891b2" 
                strokeWidth={2}
                dot={{ fill: "#0891b2" }}
                name="Expenses"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

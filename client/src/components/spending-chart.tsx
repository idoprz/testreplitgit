import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

type CategorySpending = {
  category: string;
  amount: number;
  color: string;
};

const COLORS = [
  "#2d9a5a", // chart-1 green
  "#0891b2", // chart-2 cyan
  "#e5a50a", // chart-3 yellow
  "#9333ea", // chart-4 purple
  "#ea580c", // chart-5 orange
];

export function SpendingChart() {
  const { data: categoryData, isLoading } = useQuery<CategorySpending[]>({
    queryKey: ["/api/spending-by-category"],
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
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>Your expense distribution</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center" style={{ minHeight: "400px" }}>
          <Skeleton className="h-64 w-64 rounded-full" />
        </CardContent>
      </Card>
    );
  }

  const hasData = categoryData && categoryData.length > 0;

  return (
    <Card data-testid="card-spending-chart">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>Your expense distribution this month</CardDescription>
      </CardHeader>
      <CardContent style={{ minHeight: "400px" }}>
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <p className="text-muted-foreground">No expense data yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some expenses to see your spending breakdown
              </p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="amount"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

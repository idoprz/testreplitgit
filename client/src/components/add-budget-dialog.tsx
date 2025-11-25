import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { insertBudgetSchema, predefinedCategories, type Budget, type InsertBudget } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

type AddBudgetDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  budget?: Budget;
};

export function AddBudgetDialog({ open, onOpenChange, budget }: AddBudgetDialogProps) {
  const { toast } = useToast();
  const isEditing = !!budget;

  const form = useForm<InsertBudget>({
    resolver: zodResolver(insertBudgetSchema),
    defaultValues: {
      category: "",
      limit: "",
      period: "monthly",
    },
  });

  useEffect(() => {
    if (budget) {
      form.reset({
        category: budget.category,
        limit: budget.limit,
        period: budget.period as "monthly" | "yearly",
      });
    } else {
      form.reset({
        category: "",
        limit: "",
        period: "monthly",
      });
    }
  }, [budget, form]);

  const mutation = useMutation({
    mutationFn: async (data: InsertBudget) => {
      if (isEditing) {
        return await apiRequest("PUT", `/api/budgets/${budget.id}`, data);
      }
      return await apiRequest("POST", "/api/budgets", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/budgets"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
      toast({
        title: isEditing ? "Budget updated" : "Budget added",
        description: isEditing 
          ? "Your budget limit has been updated successfully."
          : "Your budget limit has been added successfully.",
      });
      onOpenChange(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save budget. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBudget) => {
    mutation.mutate(data);
  };

  const expenseCategories = predefinedCategories.expense;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg" data-testid="dialog-add-budget">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Budget" : "Add Budget"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update your budget limit for this category." : "Set a spending limit for a category."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-budget-category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {expenseCategories.map((cat) => (
                        <SelectItem key={cat.name} value={cat.name}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="limit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Limit</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        {...field}
                        type="text"
                        placeholder="0.00"
                        className="pl-7 text-2xl font-semibold tabular-nums"
                        data-testid="input-budget-limit"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="period"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Period</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-budget-period">
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-3 justify-end">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel-budget"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={mutation.isPending}
                data-testid="button-save-budget"
              >
                {mutation.isPending ? "Saving..." : isEditing ? "Update" : "Add Budget"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

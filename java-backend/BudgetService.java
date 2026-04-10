package backend;

import java.time.Month;

public class BudgetService {
    public double totalExpensesByCategory(User user, Category category) {
        return user.getTransactions().stream()
                .filter(t -> t instanceof Expense)
                .map(t -> (Expense) t)
                .filter(e -> e.getCategory() == category)
                .mapToDouble(Transaction::getAmount)
                .sum();
    }

    public double getRemainingBudget(User user, Category category) {
        double budget = user.getMonthlyBudgets().getOrDefault(category, 0.0);
        double spent = totalExpensesByCategory(user, category);
        return budget - spent;
    }

    public boolean isOverBudget(User user, Category category) {
        return getRemainingBudget(user, category) < 0;
    }
}

package backend;

import java.time.Month;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

public class ReportService {
    public String monthlySummary(User user, Month month) {
        double totalIncome = user.getTransactions().stream()
                .filter(t -> t instanceof Income && t.getDate().getMonth() == month)
                .mapToDouble(Transaction::getAmount)
                .sum();

        double totalExpense = user.getTransactions().stream()
                .filter(t -> t instanceof Expense && t.getDate().getMonth() == month)
                .mapToDouble(Transaction::getAmount)
                .sum();

        return String.format("Summary for %s:\nTotal Income: %.2f\nTotal Expense: %.2f\nNet: %.2f",
                month.name(), totalIncome, totalExpense, totalIncome - totalExpense);
    }

    public Map<Category, Double> pieChartData(User user) {
        Map<Category, Double> data = new HashMap<>();
        for (Category cat : Category.values()) {
            double total = user.getTransactions().stream()
                    .filter(t -> t instanceof Expense)
                    .map(t -> (Expense) t)
                    .filter(e -> e.getCategory() == cat)
                    .mapToDouble(Transaction::getAmount)
                    .sum();
            if (total > 0) {
                data.put(cat, total);
            }
        }
        return data;
    }
}

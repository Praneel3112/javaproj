package backend;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class User implements Serializable {
    private String name;
    private String email;
    private List<Transaction> transactions;
    private Map<Category, Double> monthlyBudgets;

    public User(String name, String email) {
        this.name = name;
        this.email = email;
        this.transactions = new ArrayList<>();
        this.monthlyBudgets = new HashMap<>();
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public List<Transaction> getTransactions() { return transactions; }

    public void addTransaction(Transaction transaction) {
        this.transactions.add(transaction);
    }

    public Map<Category, Double> getMonthlyBudgets() { return monthlyBudgets; }

    public void setMonthlyBudget(Category category, double amount) {
        this.monthlyBudgets.put(category, amount);
    }
}

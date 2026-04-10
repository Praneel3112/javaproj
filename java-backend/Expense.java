package backend;

import java.time.LocalDate;

public class Expense extends Transaction {
    private Category category;

    public Expense(double amount, LocalDate date, String description, Category category) {
        super(amount, date, description);
        this.category = category;
    }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    @Override
    public String getType() {
        return "EXPENSE";
    }
}

package backend;

import java.io.Serializable;
import java.time.LocalDate;

public abstract class Transaction implements Serializable {
    private double amount;
    private LocalDate date;
    private String description;

    public Transaction(double amount, LocalDate date, String description) {
        this.amount = amount;
        this.date = date;
        this.description = description;
    }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public abstract String getType();
}

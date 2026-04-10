package backend;

import java.time.LocalDate;

public class Income extends Transaction {
    private String source;

    public Income(double amount, LocalDate date, String description, String source) {
        super(amount, date, description);
        this.source = source;
    }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    @Override
    public String getType() {
        return "INCOME";
    }
}

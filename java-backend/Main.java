package backend;

import java.time.LocalDate;
import java.time.Month;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System. thoseSystem.in);
        User user = new User("John Doe", "john@example.com");
        BudgetService budgetService = new BudgetService();
        ReportService reportService = new ReportService();
        FileStorage storage = new FileStorage();
        String filePath = "user_data.ser";

        while (true) {
            System.out.println("\n--- Personal Budget Tracker ---");
            System.out.println("1. Add Income");
            System.out.println("2. Add Expense");
            System.out.println("3. View Report");
            System.out.println("4. Set Budget");
            System.out.println("5. Save");
            System.out.println("6. Load");
            System.out.println("0. Exit");
            System.out.print("Choice: ");

            int choice = scanner.nextInt();
            scanner.nextLine(); // consume newline

            try {
                switch (choice) {
                    case 1:
                        System.out.print("Amount: ");
                        double incAmt = scanner.nextDouble();
                        scanner.nextLine();
                        System.out.print("Description: ");
                        String incDesc = scanner.nextLine();
                        System.out.print("Source: ");
                        String incSrc = scanner.nextLine();
                        user.addTransaction(new Income(incAmt, LocalDate.now(), incDesc, incSrc));
                        break;
                    case 2:
                        System.out.print("Amount: ");
                        double expAmt = scanner.nextDouble();
                        scanner.nextLine();
                        System.out.print("Description: ");
                        String expDesc = scanner.nextLine();
                        System.out.println("Category (FOOD, TRAVEL, ENTERTAINMENT, UTILITIES, OTHER): ");
                        Category cat = Category.valueOf(scanner.nextLine().toUpperCase());
                        user.addTransaction(new Expense(expAmt, LocalDate.now(), expDesc, cat));
                        if (budgetService.isOverBudget(user, cat)) {
                            System.out.println("WARNING: You are over budget for " + cat);
                        }
                        break;
                    case 3:
                        System.out.println(reportService.monthlySummary(user, LocalDate.now().getMonth()));
                        System.out.println("Spending by Category: " + reportService.pieChartData(user));
                        break;
                    case 4:
                        System.out.println("Category: ");
                        Category bCat = Category.valueOf(scanner.nextLine().toUpperCase());
                        System.out.print("Limit: ");
                        double limit = scanner.nextDouble();
                        user.setMonthlyBudget(bCat, limit);
                        break;
                    case 5:
                        storage.save(user, filePath);
                        System.out.println("Saved successfully.");
                        break;
                    case 6:
                        user = storage.load(filePath);
                        System.out.println("Loaded user: " + user.getName());
                        break;
                    case 0:
                        System.exit(0);
                    default:
                        System.out.println("Invalid choice.");
                }
            } catch (Exception e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }
}

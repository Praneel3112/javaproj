import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store
  let transactions: any[] = [];
  let budgets: Record<string, number> = {
    FOOD: 500,
    TRAVEL: 300,
    ENTERTAINMENT: 200,
    UTILITIES: 150,
    OTHER: 100,
  };

  // API Routes
  app.get("/api/transactions", (req, res) => {
    res.json(transactions);
  });

  app.post("/api/transactions", (req, res) => {
    const transaction = {
      id: Math.random().toString(36).substr(2, 9),
      ...req.body,
      date: req.body.date || new Date().toISOString(),
    };
    transactions.push(transaction);
    res.status(201).json(transaction);
  });

  app.get("/api/budgets", (req, res) => {
    res.json(budgets);
  });

  app.post("/api/budgets", (req, res) => {
    budgets = { ...budgets, ...req.body };
    res.json(budgets);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

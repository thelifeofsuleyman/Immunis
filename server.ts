import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const LOG_FILE = path.join(process.cwd(), "results.json");

  // Initialize results.json if it doesn't exist
  if (!fs.existsSync(LOG_FILE)) {
    fs.writeFileSync(LOG_FILE, JSON.stringify([], null, 2));
  }

  // API Route for logging actions
  app.post("/api/log", (req, res) => {
    const { action_type } = req.body;
    const user_agent = req.headers["user-agent"] || "unknown";
    const timestamp = new Date().toISOString();

    const logEntry = {
      timestamp,
      user_agent,
      action_type,
    };

    try {
      const data = JSON.parse(fs.readFileSync(LOG_FILE, "utf-8"));
      data.push(logEntry);
      fs.writeFileSync(LOG_FILE, JSON.stringify(data, null, 2));
      console.log(`[LOG] ${action_type} recorded at ${timestamp}`);
      res.json({ status: "success" });
    } catch (error) {
      console.error("Error writing to log file:", error);
      res.status(500).json({ error: "Failed to log action" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

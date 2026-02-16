import express, { type Application } from "express";
import { config } from "./config";
import { startScheduler } from "./jobs/scheduler";
import { registerRoutes } from "./routes";

const app: Application = express();

app.use(express.json());
registerRoutes(app);

app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

const server = app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
    startScheduler();
});

export { app, server };

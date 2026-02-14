import express, { type Application } from "express";
import { config } from "./config";

const app: Application = express();

app.use(express.json());

app.get("/", (_req, res) => {
    res.json({ message: "Mail campaigns API", ok: true });
});

app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

const server = app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
});

export { app, server };

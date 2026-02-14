import type { Application, IRouter } from "express";
import { router as campaignRouter } from "./campaign.router";
import { router as templateRouter } from "./templates.router";
import { router as userRouter } from "./user.router";

export type RouteConfig = { path: string; router: IRouter };

const API_BASE = "/api/v1";

export const routes: RouteConfig[] = [
    { path: "/campaigns", router: campaignRouter },
    { path: "/templates", router: templateRouter },
    { path: "/users", router: userRouter },
];

export function registerRoutes(app: Application): void {
    for (const { path, router } of routes) {
        app.use(`${API_BASE}${path}`, router);
    }
}
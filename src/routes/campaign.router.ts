import { Router, type IRouter } from "express";
import { createCampaignController } from "src/controllers/campaign.controller";

export const path = "/campaigns";
export const router: IRouter = Router();

router.post("/create", createCampaignController);
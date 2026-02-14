import { Router, type IRouter } from "express";
import { createCampaignController } from "src/controllers/campaign.controller";
import { createCampaignSchema } from "src/schemas";
import { validate } from "src/lib/validate";

export const path = "/campaigns";
export const router: IRouter = Router();

router.post("/create", validate(createCampaignSchema), createCampaignController);
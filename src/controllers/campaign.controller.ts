import { Request, Response } from "express";
import { campaingsTable } from "src/db/schema";
import { db } from "src/lib/db";

export const createCampaignController = async (req: Request, res: Response) => {
    try {
        const { name, description, userTags, templateId, scheduledAt } = req.body;

        const campaign = await db.insert(campaingsTable).values({ name, description, userTags, templateId, scheduledAt }).returning();
        return res.json(campaign);
    } catch (error: unknown) {
        console.error(error);
        if (error instanceof Error) {
            return res.status(500).json({ error: error.message });
        }
        return res.status(500).json({ error: "An unknown error occurred" });
    }
}
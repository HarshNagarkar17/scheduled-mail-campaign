import { Request, Response } from "express";
import { templatesTable } from "src/db/schema";
import { db } from "src/lib/db";

export const createTemplateController = async (req: Request, res: Response) => {
    try {
        const { name, description, html } = req.body;
        const template = await db.insert(templatesTable).values({ name, description, html }).returning();
        return res.json(template);
    } catch (error: unknown) {
        console.error(error);
        if (error instanceof Error) {
            return res.status(500).json({ error: error.message });
        }
        return res.status(500).json({ error: "An unknown error occurred" });
    }
}
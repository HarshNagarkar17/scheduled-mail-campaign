import { Request, Response } from "express";
import { usersTable } from "src/db/schema";
import { db } from "src/lib/db";

export const createUserController = async (req: Request, res: Response) => {
    try {
        const { email, name, age, occupation, location, maritalStatus, gender, tags, metaData } = req.body;

        const user = await db.insert(usersTable).values({ email, name, age, occupation, location, maritalStatus, gender, tags: tags ?? [], metaData }).returning();
        return res.json(user);
    } catch (error: unknown) {
        console.error(error);
        if (error instanceof Error) {
            return res.status(500).json({ error: error.message });
        }
        return res.status(500).json({ error: "An unknown error occurred" });
    }
}

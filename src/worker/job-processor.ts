import { and, asc, eq, lt, lte, sql } from "drizzle-orm";
import { jobsTable, templatesTable, usersTable } from "src/db/schema";
import { db } from "src/lib/db";
import { sendEmail } from "src/lib/email";
import { renderTemplate } from "src/lib/render-template";

export async function processNextJob(): Promise<boolean> {
    const now = new Date();

    const job = await db.transaction(async (tx) => {
        const [pendingJob] = await tx
            .select()
            .from(jobsTable)
            .where(
                and(
                    eq(jobsTable.status, "pending"),
                    lte(jobsTable.scheduledAt, now),
                    lt(jobsTable.attempts, 3)
                )
            )
            .orderBy(asc(jobsTable.scheduledAt))
            .limit(1)
            .for("update", { skipLocked: true });

        if (!pendingJob) return null;

        await tx
            .update(jobsTable)
            .set({ status: "processing", startedAt: now, updatedAt: now })
            .where(eq(jobsTable.id, pendingJob.id));

        return pendingJob;
    });

    if (!job) return false;

    console.log(`[worker] Processing job ${job.id} (attempt ${job.attempts + 1}/3)`);

    try {
        const [template] = await db
            .select()
            .from(templatesTable)
            .where(eq(templatesTable.id, job.templateId));

        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, job.userId));

        if (!template || !user) {
            throw new Error(`Template or user not found for job ${job.id}`);
        }

        console.log(`[worker] Job ${job.id}: rendering template "${template.name}" for ${user.email}`);

        const templateData: Record<string, unknown> = {
            name: user.name,
            email: user.email,
            age: user.age,
            occupation: user.occupation,
            location: user.location,
            maritalStatus: user.maritalStatus,
            gender: user.gender,
            ...(typeof user.metaData === "object" && user.metaData !== null ? user.metaData : {}),
        };

        const html = renderTemplate(template.html, templateData);
        await sendEmail(user.email, template.name, html);

        console.log(`[worker] Job ${job.id}: email sent, marking as completed`);

        await db
            .update(jobsTable)
            .set({
                status: "completed",
                completedAt: new Date(),
                updatedAt: new Date(),
            })
            .where(eq(jobsTable.id, job.id));

        console.log(`[worker] Job ${job.id} completed - email sent to ${user.email}`);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(`[worker] Job ${job.id} failed (attempt ${job.attempts + 1}/3):`, errorMessage);

        await db
            .update(jobsTable)
            .set({
                status: "failed",
                error: errorMessage,
                completedAt: new Date(),
                updatedAt: new Date(),
                attempts: sql`${jobsTable.attempts} + 1`,
            })
            .where(eq(jobsTable.id, job.id));
    }

    return true;
}

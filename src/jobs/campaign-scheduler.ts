import { and, eq, lte, sql } from "drizzle-orm";
import { campaingsTable, jobsTable, usersTable } from "src/db/schema";
import { db } from "src/lib/db";

export async function processScheduledCampaigns(): Promise<void> {
    const now = new Date();

    const dueCampaigns = await db
        .select()
        .from(campaingsTable)
        .where(
            and(
                eq(campaingsTable.status, "pending"),
                sql`${campaingsTable.scheduledAt} IS NOT NULL`,
                lte(campaingsTable.scheduledAt, now),
                sql`${campaingsTable.templateId} IS NOT NULL`
            )
        );

    for (const campaign of dueCampaigns) {
        if (!campaign.templateId) continue;

        await db.transaction(async (tx) => {
            const matchingUsers = await tx
                .select({ id: usersTable.id })
                .from(usersTable)
                .where(sql`${usersTable.tags} && ${campaign.userTags}`);

            const jobsToInsert = matchingUsers.map((user) => ({
                userId: user.id,
                templateId: campaign.templateId!,
                campaignId: campaign.id,
                status: "pending" as const,
                scheduledAt: now,
            }));

            if (jobsToInsert.length > 0) {
                await tx.insert(jobsTable).values(jobsToInsert);
                await tx
                    .update(campaingsTable)
                    .set({ status: "processing", updatedAt: now })
                    .where(eq(campaingsTable.id, campaign.id));
            }
        });
    }
}

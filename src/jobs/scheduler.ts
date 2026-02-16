import cron from "node-cron";
import { processScheduledCampaigns } from "./campaign-scheduler";

export function startScheduler(): void {
    cron.schedule("* * * * *", async () => {
        try {
            await processScheduledCampaigns();
        } catch (error) {
            console.error("[scheduler] Error processing campaigns:", error);
        }
    });
    console.log("[scheduler] Cron job started (runs every minute)");
}

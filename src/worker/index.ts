import "dotenv/config";
import { processNextJob } from "./job-processor";

const POLL_INTERVAL_MS = 2_000;

async function run(): Promise<void> {
    console.log("[worker] Starting job worker...");

    while (true) {
        try {
            const processed = await processNextJob();
            if (!processed) {
                console.log("[worker] No pending jobs, waiting", POLL_INTERVAL_MS, "ms...");
                await sleep(POLL_INTERVAL_MS);
            }
        } catch (error) {
            console.error("[worker] Unexpected error:", error);
            await sleep(POLL_INTERVAL_MS);
        }
    }
}

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

run();

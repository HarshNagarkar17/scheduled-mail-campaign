import "dotenv/config";

export const config = {
    port: process.env.PORT ? parseInt(process.env.PORT) : 4000,
    smtp: {
        host: process.env.SMTP_HOST ?? "localhost",
        port: parseInt(process.env.SMTP_PORT ?? "1025"),
        secure: process.env.SMTP_SECURE === "true",
        auth: process.env.SMTP_USER
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ?? "" }
            : undefined,
    },
};
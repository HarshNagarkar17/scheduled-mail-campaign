import nodemailer from "nodemailer";
import { config } from "src/config";

const transporter = nodemailer.createTransport(config.smtp);

export async function sendEmail(to: string, subject: string, html: string): Promise<void> {
    await transporter.sendMail({
        from: process.env.SMTP_FROM ?? "noreply@mail-campaign.local",
        to,
        subject,
        html,
    });
}

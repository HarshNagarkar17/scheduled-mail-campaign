import { z } from "zod";

const uuidSchema = z.string().uuid().optional();

export const createCampaignSchema = z.object({
    name: z.string().min(1),
    description: z.string().min(1),
    userTags: z.array(z.string()),
    templateId: uuidSchema,
    scheduledAt: z.coerce.date(),
});

export const createTemplateSchema = z.object({
    name: z.string().min(1),
    description: z.string().min(1),
    html: z.string().min(1),
});

export const createUserSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1),
    age: z.coerce.number().int().positive(),
    occupation: z.string().min(1),
    location: z.string().min(1),
    maritalStatus: z.string().min(1),
    gender: z.string().min(1),
    tags: z.array(z.string()).default([]),
    metaData: z.record(z.string(), z.unknown()),
});

export type CreateCampaignInput = z.infer<typeof createCampaignSchema>;
export type CreateTemplateInput = z.infer<typeof createTemplateSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;

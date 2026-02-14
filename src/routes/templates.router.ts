import { Router, type IRouter } from "express";
import { createTemplateController } from "src/controllers/template.controller";
import { createTemplateSchema } from "src/schemas";
import { validate } from "src/lib/validate";

export const path = "/templates";
export const router: IRouter = Router();

router.post("/create", validate(createTemplateSchema), createTemplateController);
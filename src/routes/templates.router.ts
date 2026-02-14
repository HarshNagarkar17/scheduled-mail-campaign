import { Router, type IRouter } from "express";
import { createTemplateController } from "src/controllers/template.controller";

export const path = "/templates";
export const router: IRouter = Router();

router.post("/create", createTemplateController);
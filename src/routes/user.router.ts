import { Router, type IRouter } from "express";
import { createUserController } from "src/controllers/user.controller";
import { createUserSchema } from "src/schemas";
import { validate } from "src/lib/validate";

export const path = "/users";
export const router: IRouter = Router();

router.post("/create", validate(createUserSchema), createUserController);

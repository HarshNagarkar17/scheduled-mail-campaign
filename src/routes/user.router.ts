import { Router, type IRouter } from "express";
import { createUserController } from "src/controllers/user.controller";

export const path = "/users";
export const router: IRouter = Router();

router.post("/create", createUserController);

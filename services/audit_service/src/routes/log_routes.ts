import {Router} from "express";
import type {LogController} from "../controllers/log_controller";

export function logRoutes(controller: LogController) {
    const router = Router();

    router.get("/", controller.list);
    router.post("/", controller.create);

    return router;
}
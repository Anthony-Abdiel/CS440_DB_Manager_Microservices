import {LogService} from "../services/log_services";
import type {Request, Response} from "express";

export class LogController {
    constructor(private logService: LogService){}

    list = (req: Request, res: Response) => {
        const logs = this.logService.getLogs();
        res.json(logs);
    }

    create = (req: Request, res: Response) => {
        const {serviceName, actionType, userName, message} = req.body;
        this.logService.addLog({serviceName, actionType, userName, message});

        res.status(201);
    }
}
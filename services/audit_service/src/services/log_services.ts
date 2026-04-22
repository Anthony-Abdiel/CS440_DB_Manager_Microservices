import type {Log, LogRepo} from "../repos/log_repo";

export type CreateLogInput = Omit<Log, "id" | "timeStamp">;

export class LogService {
    constructor(private repo: LogRepo) {}

    addLog(input: CreateLogInput):void {
        this.repo.addLog(input);
    }

    getLogs():Log[] {
        return this.repo.getLogs();
    }
}
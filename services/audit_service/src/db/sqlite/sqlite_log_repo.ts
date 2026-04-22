import {db} from "../sqlite";
import type {Log, LogRepo} from "../../repos/log_repo";

export class SqliteLogRepo implements LogRepo {

    addLog(input: Omit<Log, "id" | "timeStamp">):void {
        const stmt = db.query(`
            INSERT INTO logs (service_name, action_type, user_name, message)
            VALUES (?, ?, ?, ?)`);

        const info = stmt.run(input.serviceName, input.actionType, input.userName, input.message);
    }

    getLogs():Log[] {
        const stmt = db.query(`
            SELECT * FROM logs`);

        const rows = stmt.all() as Log[];

        return rows;
    }
}
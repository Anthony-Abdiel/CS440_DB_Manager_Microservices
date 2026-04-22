export type Log = {
    id: number;
    timeStamp: Date;
    serviceName: string;
    actionType: string;
    userName: string;
    message: string;
}

export interface LogRepo {
    addLog(input: Omit<Log, "id" | "timeStamp">):void;
    getLogs():Log[];
}
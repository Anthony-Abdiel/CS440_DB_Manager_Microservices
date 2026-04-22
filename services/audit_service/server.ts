import { initSchema } from "./src/db/init_schema";
import express from "express";
import cors from "cors";

import { SqliteLogRepo } from "./src/db/sqlite/sqlite_log_repo";
import { LogService } from "./src/services/log_services";
import { LogController } from "./src/controllers/log_controller";
import { logRoutes } from "./src/routes/log_routes";


//creating the express app
const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT) || 3001;
export const AUDIT_URL = process.env.AUDIT_URL || "http://localhost:3001";


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

const logRepo = new SqliteLogRepo();
const logService = new LogService(logRepo);
const logController = new LogController(logService);


//setting up the database with the Log table
initSchema();

//routes
app.use("/logs", logRoutes(logController));


//begin listening on selected port;
app.listen(PORT, ()=>{
    console.log(`Audit Log Service Running on: ${PORT}`);
});


import { initSchema } from "./src/db/init_schema";
import express from "express";
import cors from "cors";

import { SqliteEmployeeRepo } from "./src/db/sqlite/sqlite_employee_repo";
import { EmployeeService } from "./src/services/employee_services";
import { EmployeesController } from "./src/controllers/employees_controller";
import {employeeRoutes} from "./src/routes/employee_routes";


//creating the express app
const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT) || 3002;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


//manually wiring dependencies
const employeeRepo = new SqliteEmployeeRepo();
const employeeService = new EmployeeService(employeeRepo);
const employeesController = new EmployeesController(employeeService);


//setting up the database with the Users and Employees tables
initSchema();

//routes
app.use("/employees", employeeRoutes(employeesController));


//Begin listening on selected port
app.listen(PORT, () => {
    console.log(`Employee Service Running on: ${PORT}`);
});
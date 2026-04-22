import { initSchema } from "./src/db/init_schema";
import express from "express";
import cors from "cors";

import { SqliteUserRepo } from "./src/db/sqlite/sqlite_user_repo";
import { LoginService } from "./src/services/login_services";
import { LoginController } from "./src/controllers/login_controller";
import { loginRoutes } from "./src/routes/login_routes";


//creating the express app
const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT) || 3003;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


//manually wiring dependencies
const userRepo = new SqliteUserRepo();
const loginService = new LoginService(userRepo);
const loginController = new LoginController(loginService);


//setting up the database with the Users and Employees tables
initSchema();

//routes
app.use("/login", loginRoutes(loginController));


//Begin listening on selected port
app.listen(PORT, () => {
    console.log(`Login Service Running on: ${PORT}`);
});
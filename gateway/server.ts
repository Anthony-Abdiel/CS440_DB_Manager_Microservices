import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

const PORT = Number(process.env.PORT) || 3000;

const AUDIT_URL = process.env.AUDIT_URL || "http://localhost:3001";
const EMPLOYEE_URL = process.env.EMPLOYEE_URL || "http://localhost:3002";
const AUTH_URL = process.env.AUTH_URL || "http://localhost:3003";


//login 
app.post("/login", async (req, res) => {
    try {
        const response = await fetch(`${AUTH_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        console.error("Gateway error contacting auth service:", err);
        res.status(502).json({ error: "Auth service unavailable" });
    }
});

//Employees
app.get("/employees", async (req, res) => {
    try {
        const response = await fetch(`${EMPLOYEE_URL}/employees`);
        const data = await response.json();

        res.status(response.status).json(data);
    } catch (err) {
        console.error("Gateway error contacting employee service:", err);
        res.status(502).json({ error: "Employee service unavailable" });
    }
});

app.post("/employees", async (req, res) => {
    try {
        const response = await fetch(`${EMPLOYEE_URL}/employees`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        console.error("Gateway error contacting employee service:", err);
        res.status(502).json({ error: "Employee service unavailable" });
    }
});

app.delete("/employees/:id", async (req, res) => {
    try {
        const response = await fetch(`${EMPLOYEE_URL}/employees/${req.params.id}`, {
            method: "DELETE"
        });

        res.sendStatus(response.status);
    } catch (err) {
        console.error("Gateway error contacting employee service:", err);
        res.status(502).json({ error: "Employee service unavailable" });
    }
});

//Logs
app.get("/logs", async (req, res) => {
    try {
        const response = await fetch(`${AUDIT_URL}/logs`);
        const data = await response.json();

        res.status(response.status).json(data);
    } catch (err) {
        console.error("Gateway error contacting audit service:", err);
        res.status(502).json({ error: "Audit service unavailable" });
    }
});

app.post("/logs", async (req, res) => {
    try {
        const response = await fetch(`${AUDIT_URL}/logs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        console.error("Gateway error contacting audit service:", err);
        res.status(502).json({ error: "Audit service unavailable" });
    }
});

app.listen(PORT, () => {
    console.log(`Gateway running on ${PORT}`);
});
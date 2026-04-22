import {db} from "./sqlite";

export function initSchema() {
    db.run(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      service_name TEXT NOT NULL,
      action_type TEXT NOT NULL,
      user_name TEXT,
      message TEXT NOT NULL
    )
  `);
}
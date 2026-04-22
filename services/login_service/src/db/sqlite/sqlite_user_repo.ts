import {db} from "../sqlite";
import type {User, UserRepo} from "../../repos/users_repo";

export class SqliteUserRepo implements UserRepo {
    findByUsername(username: string): User | undefined {
        const stmt = db.query(`
            SELECT id, username, password FROM users WHERE username = ?`
        );
        const success = stmt.get(username) as User | undefined;

        return success;
    }
}
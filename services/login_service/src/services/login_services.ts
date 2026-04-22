import type { User, UserRepo } from "../repos/users_repo";

const AUDIT_URL = process.env.AUDIT_URL || "http://localhost:3001";


export class LoginService {
    constructor(private repo: UserRepo) {}
    
    validateCredentials(username: string, password: string): boolean{
        const user = this.repo.findByUsername(username);

        if(!user) {

            //log the failed login
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "auth-service",
                    actionType: "LOGIN_FAILURE",
                    userName: "",
                    message: "Failed Login Attempt"
                })
            }).catch(err=>console.error("Audit log failed: ", err));

            return false;
        }

        if( password != user.password) {

            //log the failed login
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "auth-service",
                    actionType: "LOGIN_FAILURE",
                    userName: username,
                    message: "Failed Login Attempt"
                })
            }).catch(err=>console.error("Audit log failed: ", err));


            return false;
        }

        //log the successful login
        fetch(AUDIT_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                serviceName: "auth-service",
                actionType: "LOGIN_SUCCESS",
                userName: username,
                message: "Successfully logged In"
            })
        }).catch(err=>console.error("Audit log failed: ", err));

        return true;
    }
}
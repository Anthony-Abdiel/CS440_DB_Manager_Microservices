import type {Employee, EmployeeRepo} from "../repos/employee_repo";


const AUDIT_URL = process.env.AUDIT_URL || "http://localhost:3001";


export type CreateEmployeeInput = Omit<Employee, "id">;

export class EmployeeService {
    constructor(private repo: EmployeeRepo) {}

    addEmployee(input: CreateEmployeeInput): Employee {
        //validate name and email
        if(!input.name?.trim()) {

            //log the failed employee creation
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "employee-creation-service",
                    actionType: "CREATE_FAILURE",
                    userName: "",
                    message: "Failed to create employee: Invalid Name"
                })
            }).catch(err=>console.error("Audit log failed: ", err));

            throw new Error("Name is required");
        }
        if(!input.email?.trim()) {

            //log the failed employee creation
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "employee-creation-service",
                    actionType: "CREATE_FAILURE",
                    userName: "",
                    message: "Failed to create employee: Invalid Email"
                })
            }).catch(err=>console.error("Audit log failed: ", err));


            throw new Error("Email is required");
        }


        const employee =  this.repo.addEmployee({
            name: input.name.trim(),
            email: input.email.trim().toLowerCase(),
        });

        //log the successful employee creation
        fetch(AUDIT_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                serviceName: "employee-creation-service",
                actionType: "CREATE_SUCCESS",
                userName: "",
                message: `Successfully Created Employee: ${input.name}`
            })
        }).catch(err=>console.error("Audit log failed: ", err));

        return employee;
    }

    removeEmployee(id: number): boolean {
        //validate proper Id
        if(!Number.isInteger(id) || id <= 0) {

            //log remove failure
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "employee-removal-service",
                    actionType: "REMOVE_FAILURE",
                    userName: "",
                    message: "Failed to remove employee: Invalid ID"
                })
            }).catch(err=>console.error("Audit log failed: ", err));


            throw new Error("Invalid employee id");
        }

        const success =  this.repo.removeEmployee(id);

        if(success) {
            //log remove success
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "employee-removal-service",
                    actionType: "REMOVE_SUCCESS",
                    userName: "",
                    message: `Successfully removed employee: ${id}`
                })
            }).catch(err=>console.error("Audit log failed: ", err));
        } else {
            //log remove failure
            fetch(AUDIT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    serviceName: "employee-removal-service",
                    actionType: "REMOVE_FAILURE",
                    userName: "",
                    message: `Failed to removed employee: Repo Failure`
                })
            }).catch(err=>console.error("Audit log failed: ", err));
        }

        return success;
    }

    getEmployees():Employee[]{

        //log employee fetching operation:
        fetch(AUDIT_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                serviceName: "employee-list-service",
                actionType: "EMPLOYEE_LIST_FETCH",
                userName: "",
                message: `Fetching Employee List...`
            })
        }).catch(err=>console.error("Audit log failed: ", err));

        return this.repo.getEmployees();
    }
}
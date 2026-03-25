import axios from "axios";

const API_URL = "http://localhost:5164/api/employees";

export interface Employee {
    employeeId: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    joinDate: string;
    designation: string;
    salary: number;
    leaveBalance: number;
    departmentId: number;
    departmentName?: string;
    isActive?: boolean;
    createdAt?: string;
}

export type AddEmployeeDto = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    joinDate: string;
    designation: string;
    salary: number;
    departmentId: number;
    leaveBalance?: number;
};

export const getEmployees = async (): Promise<Employee[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const addEmployee = async (employee: AddEmployeeDto) => {
    const payload = {
        ...employee,
        leaveBalance: employee.leaveBalance ?? 20
    };

    return await axios.post(API_URL, payload);
};

export const deleteEmployee = async (id: number, password: string) => {
    return await axios.delete(`${API_URL}/${id}`, {
        data: { password }
    });
};
import axios from "axios";

const API_URL = "http://localhost:5164/api/departments";

export interface Department {
    departmentId: number;
    departmentName: string;
    departmentCode: string;
}

export const getDepartments = async (): Promise<Department[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};
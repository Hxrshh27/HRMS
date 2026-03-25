import axios from "axios";

const API_URL = "http://localhost:5164/api/LeaveRequests";

export interface LeaveRequest {
    leaveRequestId: number;
    employeeId: number;
    employeeName?: string;
    leaveType: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    reason: string;
    status: string;
    appliedDate: string;
    approvedBy?: string;
    approvedDate?: string;
}

export interface LeaveRequestCreateDto {
    employeeId: number;
    leaveType: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    reason: string;
}

export const getLeaveRequests = async (): Promise<LeaveRequest[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const applyLeave = async (data: LeaveRequestCreateDto) => {
    return await axios.post(API_URL, data);
};

export const approveLeave = async (id: number) => {
    return await axios.put(`${API_URL}/approve/${id}`);
};

export const rejectLeave = async (id: number) => {
    return await axios.put(`${API_URL}/reject/${id}`);
};
import axios from "axios";

const API_URL = "http://localhost:5164/api/LeaveRequests";

export interface LeaveRequest {
    leaveRequestId: number;
    employeeId: number;
    leaveType: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    reason?: string;
    status: string;
    appliedDate: string;
    approvedBy?: string;
    approvedDate?: string;
}

export interface CreateLeaveRequestDto {
    employeeId: number;
    leaveType: string;
    startDate: string;
    endDate: string;
    reason: string;
}

export const getLeaveRequests = async (): Promise<LeaveRequest[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const applyLeave = async (leave: CreateLeaveRequestDto) => {
    const response = await axios.post(API_URL, leave);
    return response.data;
};

export const approveLeave = async (id: number) => {
    const response = await axios.put(`${API_URL}/approve/${id}`);
    return response.data;
};

export const rejectLeave = async (id: number) => {
    const response = await axios.put(`${API_URL}/reject/${id}`);
    return response.data;
};
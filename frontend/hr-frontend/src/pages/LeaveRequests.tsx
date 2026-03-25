import { useEffect, useState } from "react";
import axios from "axios";
import {
    getLeaveRequests,
    approveLeave,
    rejectLeave
} from "../services/leaveRequestService";
import type { LeaveRequest } from "../services/leaveRequestService";

function LeaveRequests() {
    const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
    const [loading, setLoading] = useState(true);

    const loadLeaveRequests = async () => {
        try {
            setLoading(true);
            const data = await getLeaveRequests();
            setLeaveRequests(data);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                console.error("Load leave requests error:", error.response?.data || error.message);
                alert(error.response?.data?.message || "Failed to load requests");
            } else {
                console.error("Load leave requests error:", error);
                alert("Failed to load requests");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLeaveRequests();
    }, []);

    const handleApprove = async (id: number) => {
        try {
            await approveLeave(id);
            alert("Leave approved successfully");
            loadLeaveRequests();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Failed to approve leave");
            } else {
                alert("Failed to approve leave");
            }
        }
    };

    const handleReject = async (id: number) => {
        try {
            await rejectLeave(id);
            alert("Leave rejected successfully");
            loadLeaveRequests();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Failed to reject leave");
            } else {
                alert("Failed to reject leave");
            }
        }
    };

    if (loading) {
        return <h3 className="text-center mt-4">Loading leave requests...</h3>;
    }

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-body">
                    <h2 className="mb-3">Leave Requests</h2>

                    {leaveRequests.length === 0 ? (
                        <p>No leave requests found</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-bordered table-hover">
                                <thead className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        <th>Employee ID</th>
                                        <th>Type</th>
                                        <th>Start Date</th>
                                        <th>End Date</th>
                                        <th>Total Days</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                        <th>Applied Date</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {leaveRequests.map((leave) => (
                                        <tr key={leave.leaveRequestId}>
                                            <td>{leave.leaveRequestId}</td>
                                            <td>{leave.employeeId}</td>
                                            <td>{leave.leaveType}</td>
                                            <td>{leave.startDate?.split("T")[0]}</td>
                                            <td>{leave.endDate?.split("T")[0]}</td>
                                            <td>{leave.totalDays}</td>
                                            <td>{leave.reason}</td>
                                            <td>{leave.status}</td>
                                            <td>{leave.appliedDate?.split("T")[0]}</td>
                                            <td>
                                                <button
                                                    className="btn btn-success btn-sm me-2"
                                                    onClick={() => handleApprove(leave.leaveRequestId)}
                                                    disabled={leave.status !== "Pending"}
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleReject(leave.leaveRequestId)}
                                                    disabled={leave.status !== "Pending"}
                                                >
                                                    Reject
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default LeaveRequests;
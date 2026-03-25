import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { applyLeave } from "../services/leaveRequestService";

function ApplyLeave() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        employeeId: 0,
        leaveType: "",
        startDate: "",
        endDate: "",
        totalDays: 1,
        reason: ""
    });

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "employeeId" || name === "totalDays"
                    ? Number(value)
                    : value
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await applyLeave(formData);
            alert("Leave applied successfully");
            navigate("/leave-requests");
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Failed to apply leave");
            } else {
                alert("Failed to apply leave");
            }
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-4">
                    <h2 className="fw-bold mb-4">Apply Leave</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Employee ID</label>
                            <input
                                type="number"
                                name="employeeId"
                                className="form-control"
                                value={formData.employeeId}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Leave Type</label>
                            <select
                                name="leaveType"
                                className="form-select"
                                value={formData.leaveType}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Leave Type</option>
                                <option value="Sick Leave">Sick Leave</option>
                                <option value="Casual Leave">Casual Leave</option>
                                <option value="Emergency Leave">Emergency Leave</option>
                                <option value="Paid Leave">Paid Leave</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Start Date</label>
                            <input
                                type="date"
                                name="startDate"
                                className="form-control"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">End Date</label>
                            <input
                                type="date"
                                name="endDate"
                                className="form-control"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Total Days</label>
                            <input
                                type="number"
                                name="totalDays"
                                className="form-control"
                                value={formData.totalDays}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Reason</label>
                            <textarea
                                name="reason"
                                className="form-control"
                                rows={4}
                                value={formData.reason}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary me-2">
                            Apply Leave
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/dashboard")}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ApplyLeave;
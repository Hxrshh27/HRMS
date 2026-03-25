import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { addEmployee } from "../services/employeeService";
import type { AddEmployeeDto } from "../services/employeeService";
import { getDepartments } from "../services/departmentService";
import type { Department } from "../services/departmentService";

function AddEmployee() {
    const navigate = useNavigate();

    const [departments, setDepartments] = useState<Department[]>([]);
    const [loadingDepartments, setLoadingDepartments] = useState(true);

    const [formData, setFormData] = useState<AddEmployeeDto>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        joinDate: "",
        designation: "",
        salary: 0,
        departmentId: 0,
        leaveBalance: 20
    });

    useEffect(() => {
        const loadDepartments = async () => {
            try {
                const data = await getDepartments();
                setDepartments(data);
            } catch (error) {
                console.error("Failed to load departments", error);
            } finally {
                setLoadingDepartments(false);
            }
        };

        loadDepartments();
    }, []);

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "salary" || name === "departmentId" || name === "leaveBalance"
                    ? Number(value)
                    : value
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await addEmployee(formData);
            alert("Employee added successfully");
            navigate("/employees");
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Failed to add employee");
            } else {
                alert("Failed to add employee");
            }
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-4">
                    <h2 className="fw-bold mb-4">Add Employee</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    className="form-control"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    className="form-control"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Phone</label>
                                <input
                                    type="text"
                                    name="phone"
                                    className="form-control"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Joining Date</label>
                                <input
                                    type="date"
                                    name="joinDate"
                                    className="form-control"
                                    value={formData.joinDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Department</label>
                                <select
                                    name="departmentId"
                                    className="form-select"
                                    value={formData.departmentId}
                                    onChange={handleChange}
                                    required
                                    disabled={loadingDepartments}
                                >
                                    <option value={0}>Select Department</option>
                                    {departments.map((dept) => (
                                        <option key={dept.departmentId} value={dept.departmentId}>
                                            {dept.departmentName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Designation</label>
                                <select
                                    name="designation"
                                    className="form-select"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Designation</option>
                                    <option value="Software Developer">Software Developer</option>
                                    <option value="HR Executive">HR Executive</option>
                                    <option value="Accountant">Accountant</option>
                                    <option value="Marketing Analyst">Marketing Analyst</option>
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Salary</label>
                                <input
                                    type="number"
                                    name="salary"
                                    className="form-control"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Leave Balance</label>
                                <input
                                    type="number"
                                    name="leaveBalance"
                                    className="form-control"
                                    value={formData.leaveBalance ?? 20}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-success me-2">
                            Add Employee
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/employees")}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddEmployee;
import { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/employeeService";
import type { Employee } from "../services/employeeService";
import { Link } from "react-router-dom";
import axios from "axios";

function Employees() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);

    const loadEmployees = async () => {
        try {
            setLoading(true);
            const data = await getEmployees();
            setEmployees(data);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Failed to load employees");
            } else {
                alert("Failed to load employees");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleDelete = async (id: number) => {
        const password = prompt("Enter delete password");
        if (!password) return;

        try {
            await deleteEmployee(id, password);
            alert("Employee deleted successfully");
            loadEmployees();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Failed to delete employee");
            } else {
                alert("Failed to delete employee");
            }
        }
    };

    if (loading) {
        return <h3 className="text-center mt-4">Loading employees...</h3>;
    }

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fw-bold">Employees</h2>
                <Link to="/add-employee" className="btn btn-primary">
                    Add Employee
                </Link>
            </div>

            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body">
                    {employees.length === 0 ? (
                        <p>No employees found</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-bordered table-hover align-middle">
                                <thead className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        <th>First Name</th>
                                        <th>Last Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Joining Date</th>
                                        <th>Designation</th>
                                        <th>Salary</th>
                                        <th>Department</th>
                                        <th>Leave Balance</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.map((emp) => (
                                        <tr key={emp.employeeId}>
                                            <td>{emp.employeeId}</td>
                                            <td>{emp.firstName}</td>
                                            <td>{emp.lastName}</td>
                                            <td>{emp.email}</td>
                                            <td>{emp.phone}</td>
                                            <td>{emp.joinDate ? emp.joinDate.split("T")[0] : ""}</td>
                                            <td>{emp.designation}</td>
                                            <td>{emp.salary}</td>
                                            <td>{emp.departmentName || emp.departmentId}</td>
                                            <td>{emp.leaveBalance}</td>
                                            <td>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(emp.employeeId)}
                                                >
                                                    Delete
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

export default Employees;
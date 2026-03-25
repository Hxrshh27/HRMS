import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="container mt-4">
            <div className="dashboard-hero p-4 p-md-5 rounded-4 shadow-lg text-white">
                <h1 className="fw-bold mb-3">HR Management Dashboard</h1>
                <p className="mb-4">
                    Manage employees, apply leaves, approve requests, and track leave balance easily.
                </p>

                <div className="row g-4 mt-2">
                    <div className="col-md-3">
                        <Link to="/employees" className="dashboard-card text-decoration-none">
                            <div className="dashboard-card-inner">
                                <h4>Employees</h4>
                                <p>View all employee records with salary and joining date.</p>
                            </div>
                        </Link>
                    </div>

                    <div className="col-md-3">
                        <Link to="/add-employee" className="dashboard-card text-decoration-none">
                            <div className="dashboard-card-inner">
                                <h4>Add Employee</h4>
                                <p>Register new employees into the HR system.</p>
                            </div>
                        </Link>
                    </div>

                    <div className="col-md-3">
                        <Link to="/apply-leave" className="dashboard-card text-decoration-none">
                            <div className="dashboard-card-inner">
                                <h4>Apply Leave</h4>
                                <p>Employees can apply for leave with reason and dates.</p>
                            </div>
                        </Link>
                    </div>

                    <div className="col-md-3">
                        <Link to="/leave-requests" className="dashboard-card text-decoration-none">
                            <div className="dashboard-card-inner">
                                <h4>Leave Requests</h4>
                                <p>HR can approve or reject leave applications here.</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
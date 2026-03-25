import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="custom-navbar navbar navbar-expand-lg">
            <div className="container">
                <NavLink className="navbar-brand brand-text" to="/dashboard">
                    HRMS
                </NavLink>

                <button
                    className="navbar-toggler bg-light"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-2">
                        <li className="nav-item">
                            <NavLink className="nav-link fancy-link" to="/dashboard">
                                Dashboard
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link fancy-link" to="/employees">
                                Employees
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link fancy-link" to="/add-employee">
                                Add Employee
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link fancy-link" to="/apply-leave">
                                Apply Leave
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link fancy-link" to="/leave-requests">
                                Leave Requests
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
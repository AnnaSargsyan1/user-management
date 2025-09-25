import { NavLink } from "react-router-dom";

export const Header = () => {
    return <header className="header">
        <h1 className="header-title">User Management</h1>
        <nav className="nav">
            <NavLink to="/" className="nav-link">Users</NavLink>
            <NavLink to="/add" className="nav-link">Add User</NavLink>
        </nav>
    </header>
};
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Sidebar() {
  const { user } = useContext(AuthContext);

  const linkClass = ({ isActive }) =>
    "nav-link rounded mb-2 px-3 py-2 " +
    (isActive
      ? "bg-primary text-white"
      : "text-dark");

  return (
    <div
      className="bg-white shadow-sm p-3"
      style={{ width: "240px" }}
    >
      <h4 className="mb-4 text-primary fw-bold">
        🏥 HMS
      </h4>

      {user?.role === "admin" && (
        <>
          <NavLink to="/admin" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/doctors" className={linkClass}>
            Doctors
          </NavLink>
          <NavLink to="/patients" className={linkClass}>
            Patients
          </NavLink>
          <NavLink to="/appointments" className={linkClass}>
            Appointments
          </NavLink>
          <NavLink to="/billing" className={linkClass}>
            Billing
          </NavLink>
        </>
      )}

      {user?.role === "doctor" && (
        <NavLink to="/doctor" className={linkClass}>
          My Appointments
        </NavLink>
      )}

      {user?.role === "patient" && (
        <>
          <NavLink to="/patient" className={linkClass}>
            Book Appointment
          </NavLink>
          <NavLink to="/my-bills" className={linkClass}>
            My Bills
          </NavLink>
        </>
      )}
    </div>
  );
}
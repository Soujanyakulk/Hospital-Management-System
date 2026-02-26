import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="bg-white shadow-sm px-4 py-3 d-flex justify-content-between align-items-center">
      <h5 className="m-0 fw-semibold">
        Welcome, {user?.name}
      </h5>

      <button
        className="btn btn-outline-danger btn-sm"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}
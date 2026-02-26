import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value.trim(),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.get("/users", {
        params: {
          email: form.email,
          password: form.password,
        },
      });

      if (res.data.length === 0) {
        setError("Invalid email or password");
        return;
      }

      const user = res.data[0];

      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(user));

      // Update context
      setUser(user);

      // Navigate by role
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "doctor") {
        navigate("/doctor");
      } else {
        navigate("/patient");
      }

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #007bff, #00c6ff)",
      }}
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{ width: "400px" }}
      >
        <h3 className="text-center mb-4 fw-bold text-primary">
          Login
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          {error && (
            <div className="alert alert-danger py-2">
              {error}
            </div>
          )}

          <button className="btn btn-primary w-100 rounded-3">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-1">
    Don’t have an account?{" "}
    <Link to="/register" className="fw-semibold text-primary">
      Register
    </Link>
  </p>

        
          <Link to="/" className="fw-semibold text-dark text-decoration-none">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
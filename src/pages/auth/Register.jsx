import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    age: "",
    gender: "",
    phone: "",
    specialization: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value.trim(),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/users", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });

      const createdUser = res.data;

      // Create role-specific record
      if (form.role === "doctor") {
        await API.post("/doctors", {
          userId: createdUser.id,
          name: form.name,
          email: form.email,
          specialization: form.specialization,
        });
      }

      if (form.role === "patient") {
        await API.post("/patients", {
          userId: createdUser.id,
          name: form.name,
          age: form.age,
          gender: form.gender,
          phone: form.phone,
        });
      }

      alert("Registered Successfully!");
      navigate("/login");

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #007bff, #00c6ff)",
      }}
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{ width: "450px" }}
      >
        <h3 className="text-center mb-4 fw-bold text-primary">
          Register
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <input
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

          <select
            name="role"
            className="form-control mb-3"
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>
            <option value="doctor">Doctor</option>
            <option value="patient">Patient</option>
          </select>

          {form.role === "patient" && (
            <>
              <input
                name="age"
                type="number"
                placeholder="Age"
                className="form-control mb-3"
                onChange={handleChange}
              />
              <select
                name="gender"
                className="form-control mb-3"
                onChange={handleChange}
              >
                <option value="">Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <input
                name="phone"
                placeholder="Phone"
                className="form-control mb-3"
                onChange={handleChange}
              />
            </>
          )}

          {form.role === "doctor" && (
            <input
              name="specialization"
              placeholder="Specialization"
              className="form-control mb-3"
              onChange={handleChange}
            />
          )}

          <button className="btn btn-primary w-100 rounded-3">
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-1">
    Already have an account?{" "}
    <Link to="/login" className="fw-semibold text-primary">
      Login
    </Link>
  </p>
   <Link
    to="/"
    className="fw-semibold text-dark text-decoration-none"
  >
    ← Back to Home
  </Link>
</div>
      </div>
    </div>
  );
}
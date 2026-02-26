import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    email: "",
  });

  const fetchDoctors = async () => {
    const res = await API.get("/doctors");
    setDoctors(res.data);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/doctors", form);
    setForm({ name: "", specialization: "", email: "" });
    fetchDoctors();
  };

  const handleDelete = async (id) => {
    await API.delete(`/doctors/${id}`);
    fetchDoctors();
  };

  return (
    <div>
      <h3>Doctors Management</h3>

      <form onSubmit={handleSubmit} className="row g-2 mb-4">
        <div className="col">
          <input
            name="name"
            placeholder="Doctor Name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="col">
          <input
            name="specialization"
            placeholder="Specialization"
            className="form-control"
            value={form.specialization}
            onChange={handleChange}
          />
        </div>
        <div className="col">
          <input
            name="email"
            placeholder="Email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="col">
          <button className="btn btn-primary w-100">Add</button>
        </div>
      </form>

      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              <td>{doc.name}</td>
              <td>{doc.specialization}</td>
              <td>{doc.email}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(doc.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
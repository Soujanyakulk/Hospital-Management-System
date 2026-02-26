import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
  });

  const fetchPatients = async () => {
    const res = await API.get("/patients");
    setPatients(res.data);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/patients", form);
    setForm({ name: "", age: "", gender: "", phone: "" });
    fetchPatients();
  };

  const handleDelete = async (id) => {
    await API.delete(`/patients/${id}`);
    fetchPatients();
  };

  return (
    <div>
      <h3>Patients Management</h3>

      <form onSubmit={handleSubmit} className="row g-2 mb-4">
        <div className="col-md-3">
          <input
            name="name"
            placeholder="Patient Name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-2">
          <input
            name="age"
            type="number"
            placeholder="Age"
            className="form-control"
            value={form.age}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-2">
          <select
            name="gender"
            className="form-control"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="col-md-3">
          <input
            name="phone"
            placeholder="Phone"
            className="form-control"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100">Add</button>
        </div>
      </form>

      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.gender}</td>
              <td>{patient.phone}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(patient.id)}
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
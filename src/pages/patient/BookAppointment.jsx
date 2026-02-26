import { useEffect, useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

export default function BookAppointment() {
  const { user } = useContext(AuthContext);

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    doctorId: "",
    date: "",
    time: "",
  });

  // Fetch doctors
  const fetchDoctors = async () => {
    const res = await API.get("/doctors");
    setDoctors(res.data);
  };

  // Fetch only logged-in patient's appointments
  const fetchAppointments = async () => {
    if (!user) return; // 🔥 prevent crash if user not ready

    const res = await API.get("/appointments", {
      params: { patientId: user.id },
    });

    setAppointments(res.data);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // 🔥 Run only when user becomes available
  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 Basic validation
    if (!form.doctorId || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    if (!user) {
      alert("User not loaded. Please login again.");
      return;
    }

    const selectedDoctor = doctors.find(
      (doc) => String(doc.id) === String(form.doctorId)
    );

    if (!selectedDoctor) {
      alert("Invalid doctor selected");
      return;
    }

    await API.post("/appointments", {
      doctorId: selectedDoctor.id,
      doctorUserId: selectedDoctor.userId,
      doctorName: selectedDoctor.name,
      patientId: user.id,
      patientName: user.name,
      date: form.date,
      time: form.time,
      status: "Pending",
    });

    alert("Appointment booked!");

    setForm({ doctorId: "", date: "", time: "" });

    fetchAppointments(); // refresh list
  };

  return (
    <div>
      <h3>Book Appointment</h3>

      <form onSubmit={handleSubmit} className="row g-3 mb-4">
        <div className="col-md-4">
          <select
            name="doctorId"
            className="form-control"
            value={form.doctorId}
            onChange={handleChange}
          >
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} ({doc.specialization})
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <input
            type="date"
            name="date"
            className="form-control"
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-3">
          <input
            type="time"
            name="time"
            className="form-control"
            value={form.time}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-success w-100">
            Book
          </button>
        </div>
      </form>

      <h4>My Appointments</h4>

      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((app) => (
            <tr key={app.id}>
              <td>{app.doctorName}</td>
              <td>{app.date}</td>
              <td>{app.time}</td>
              <td>
                <span
                  className={
                    app.status === "Approved"
                      ? "badge bg-success"
                      : app.status === "Cancelled"
                      ? "badge bg-danger"
                      : app.status === "Completed"
                      ? "badge bg-primary"
                      : "badge bg-warning"
                  }
                >
                  {app.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
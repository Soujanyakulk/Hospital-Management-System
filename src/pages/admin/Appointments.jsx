import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    const res = await API.get("/appointments");
    setAppointments(res.data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    await API.patch(`/appointments/${id}`, { status });
    fetchAppointments();
  };

  const handleDelete = async (id) => {
    await API.delete(`/appointments/${id}`);
    fetchAppointments();
  };

  return (
    <div>
      <h3>All Appointments</h3>

      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Patient</th>
            <th>Doctor ID</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((app) => (
            <tr key={app.id}>
              <td>{app.patientName}</td>
              <td>{app.doctorId}</td>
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
              <td>
                <button
                  className="btn btn-sm btn-success me-2"
                  onClick={() => updateStatus(app.id, "Completed")}
                >
                  Complete
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(app.id)}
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
import { useEffect, useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

export default function MyAppointments() {
  console.log("Rendering MyAppointments..."); // Debugging line to check component rendering
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  console.log("Logged in user object:", user);
console.log("User ID:", user?.id);
console.log("User ID type:", typeof user?.id);

  const fetchAppointments = async () => {
  if (!user) return;

  console.log("Logged in doctor:", user);

  const res = await API.get("/appointments", {
    params: { doctorUserId: Number(user.id) }  // 🔥 CRITICAL FIX
  });

  console.log("Appointments received:", res.data);

  setAppointments(res.data);
};

  useEffect(() => {
  if (user) {
    fetchAppointments();
  }
}, [user]);

  const updateStatus = async (id, status) => {
    await API.patch(`/appointments/${id}`, { status });
    fetchAppointments();
  };

  return (
    <div>
      <div>
      <h3>Doctor Dashboard</h3>
      <p>Here you can manage your appointments.</p>
    </div>
      <h3>My Appointments</h3>

    <p>Total appointments: {appointments.length}</p>
      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((app) => (
            <tr key={app.id}>
              <td>{app.patientName}</td>
              <td>{app.date}</td>
              <td>{app.time}</td>
              <td>
                <span
                  className={
                    app.status === "Approved"
                      ? "badge bg-success"
                      : app.status === "Completed"
                      ? "badge bg-primary"
                      : "badge bg-warning"
                  }
                >
                  {app.status}
                </span>
              </td>
              <td>
                {app.status === "Pending" && (
                  <>
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => updateStatus(app.id, "Approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => updateStatus(app.id, "Cancelled")}
                    >
                      Cancel
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Billing() {
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);
  const [amounts, setAmounts] = useState({});

  // 🔥 Fetch completed appointments + existing bills
  const fetchData = async () => {
    const [appsRes, billsRes] = await Promise.all([
      API.get("/appointments", {
        params: { status: "Completed" },
      }),
      API.get("/bills"),
    ]);

    setAppointments(appsRes.data);
    setBills(billsRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 Check if bill already exists for appointment
  const billExists = (appointmentId) => {
    return bills.some(
      (bill) => bill.appointmentId === appointmentId
    );
  };

  const handleAmountChange = (id, value) => {
    setAmounts({ ...amounts, [id]: value });
  };

  const generateBill = async (appointment) => {
    // 🔒 Safety check
    if (billExists(appointment.id)) {
      alert("Bill already exists for this appointment.");
      return;
    }

    const amount = amounts[appointment.id] || 0;

    if (!amount || amount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    await API.post("/bills", {
      appointmentId: appointment.id,
      patientId: appointment.patientId,
      patientName: appointment.patientName,
      doctorName: appointment.doctorName,
      amount: Number(amount),
      status: "Unpaid",
      createdDate: new Date().toISOString().split("T")[0],
      paidDate: null,
    });

    alert("Bill Generated Successfully!");

    fetchData(); // 🔄 refresh list
  };

  return (
    <div>
      <h3>Billing</h3>

      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((app) => (
            <tr key={app.id}>
              <td>{app.patientName}</td>
              <td>{app.doctorName}</td>
              <td>{app.date}</td>

              <td>
                {billExists(app.id) ? (
                  <span className="text-muted">
                    Bill Already Created
                  </span>
                ) : (
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Amount"
                    onChange={(e) =>
                      handleAmountChange(app.id, e.target.value)
                    }
                  />
                )}
              </td>

              <td>
                {billExists(app.id) ? (
                  <span className="badge bg-success">
                    Bill Generated
                  </span>
                ) : (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => generateBill(app)}
                  >
                    Generate
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
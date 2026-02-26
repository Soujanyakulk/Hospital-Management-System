import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
    revenue: 0,
  });

  const [revenueHistory, setRevenueHistory] = useState([]);

  const fetchStats = async () => {
    const [docs, pats, apps, bills] = await Promise.all([
      API.get("/doctors"),
      API.get("/patients"),
      API.get("/appointments"),
      API.get("/bills"),
    ]);

    // Only count PAID bills
    const paidBills = bills.data.filter(
      (b) => b.status === "Paid"
    );

    const totalRevenue = paidBills.reduce(
      (sum, b) => sum + (Number(b.amount) || 0),
      0
    );

    // Group revenue by paidDate
    const revenueByDate = {};

    paidBills.forEach((bill) => {
      if (!bill.paidDate) return;

      if (!revenueByDate[bill.paidDate]) {
        revenueByDate[bill.paidDate] = 0;
      }

      revenueByDate[bill.paidDate] += Number(bill.amount) || 0;
    });

    const historyArray = Object.entries(revenueByDate).map(
      ([date, amount]) => ({
        date,
        amount,
      })
    );

    setStats({
      doctors: docs.data.length,
      patients: pats.data.length,
      appointments: apps.data.length,
      revenue: totalRevenue,
    });

    setRevenueHistory(historyArray);
  };

  useEffect(() => {
    fetchStats();

    const handleRefresh = () => {
      fetchStats();
    };

    window.addEventListener("billPaid", handleRefresh);

    return () => {
      window.removeEventListener("billPaid", handleRefresh);
    };
  }, []);

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark">
        Admin Dashboard
      </h3>

      {/* Stats Cards */}
      <div className="row g-4">
        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 p-3">
            <h6 className="text-muted">Total Doctors</h6>
            <h2 className="fw-bold text-primary">
              {stats.doctors}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 p-3">
            <h6 className="text-muted">Total Patients</h6>
            <h2 className="fw-bold text-success">
              {stats.patients}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 p-3">
            <h6 className="text-muted">Appointments</h6>
            <h2 className="fw-bold text-warning">
              {stats.appointments}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 p-3">
            <h6 className="text-muted">Total Revenue</h6>
            <h2 className="fw-bold text-danger">
              ₹ {stats.revenue}
            </h2>
          </div>
        </div>
      </div>

      {/* Revenue History */}
      <div className="mt-5">
        <div className="card shadow border-0 rounded-4 p-4">
          <h5 className="fw-semibold mb-3">
            Revenue History
          </h5>

          {revenueHistory.length === 0 ? (
            <p className="text-muted">
              No revenue recorded yet.
            </p>
          ) : (
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {revenueHistory.map((item, index) => (
                  <tr key={index}>
                    <td>{item.date}</td>
                    <td className="fw-semibold text-success">
                      ₹ {item.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
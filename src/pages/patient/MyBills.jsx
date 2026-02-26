import { useEffect, useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

export default function MyBills() {
  const { user } = useContext(AuthContext);
  const [bills, setBills] = useState([]);

  const fetchBills = async () => {
    const res = await API.get("/bills", {
      params: { patientId: user.id },
    });
    setBills(res.data);
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const payBill = async (bill) => {
  await API.patch(`/bills/${bill.id}`, {
    status: "Paid",
    paidDate: new Date().toISOString().split("T")[0],
  });

  window.dispatchEvent(new Event("billPaid"));  // 🔥 triggers dashboard refresh

  fetchBills();
};

  return (
    <div>
      <h3>My Bills</h3>

      <table className="table table-hover shadow-sm">
        <thead className="table-light">
          <tr>
            <th>Doctor</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bills.map((bill) => (
            <tr key={bill.id}>
              <td>{bill.doctorName}</td>
              <td>₹ {bill.amount}</td>
              <td>
                <span
                  className={
                    bill.status === "Paid"
                      ? "badge bg-success"
                      : "badge bg-warning"
                  }
                >
                  {bill.status}
                </span>
              </td>
              <td>
                {bill.status === "Unpaid" && (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => payBill(bill)}
                  >
                    Pay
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
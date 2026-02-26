import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f4f6f9" }}>
      
      <Sidebar />

      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />

        <div className="p-4" style={{ flex: 1 }}>
          {children}
        </div>
      </div>

    </div>
  );
}
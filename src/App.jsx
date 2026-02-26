import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Doctors from "./pages/admin/Doctors";
import Billing from "./pages/admin/Billing";
import Patients from "./pages/admin/Patients";

// import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import PatientDashboard from "./pages/patient/PatientDashboard";
import MyBills from "./pages/patient/MyBills";
import BookAppointments from "./pages/patient/BookAppointment";
import Appointments from "./pages/admin/Appointments";
import MyAppointments from "./pages/doctor/MyAppointments";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={
            <div style={{ background: "#f4f6f9" }}>

              {/* HERO SECTION */}
              <div
                className="container-fluid py-5"
                style={{
                  background: "linear-gradient(135deg, #007bff, #00c6ff)",
                  color: "white",
                }}
              >
                <div className="container">
                  <div className="row align-items-center">

                    <div className="col-md-6">
                      <h1 className="fw-bold display-4">
                        Smart Hospital Management
                      </h1>
                      <p className="lead mt-3">
                        Streamline appointments, billing, doctors,
                        and patients in one powerful platform.
                      </p>

                      <div className="mt-4">
                        <a href="/login" className="btn btn-light btn-lg me-3">
                          Login
                        </a>
                        <a href="/register" className="btn btn-outline-light btn-lg">
                          Get Started
                        </a>
                      </div>
                    </div>

                    <div className="col-md-6 text-center">
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/2966/2966481.png"
                        alt="Hospital Illustration"
                        style={{ width: "300px" }}
                      />
                    </div>

                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="container py-5">
                <h2 className="text-center fw-bold mb-5">
                  Powerful Features
                </h2>

                <div className="row g-4">

                  <div className="col-md-4">
                    <div className="card shadow border-0 rounded-4 p-4 h-100 text-center">
                      <div className="mb-3 fs-1 text-primary">📅</div>
                      <h5 className="fw-semibold">Smart Appointments</h5>
                      <p className="text-muted">
                        Patients book easily. Doctors approve.
                        Full lifecycle management.
                      </p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="card shadow border-0 rounded-4 p-4 h-100 text-center">
                      <div className="mb-3 fs-1 text-success">💰</div>
                      <h5 className="fw-semibold">Secure Billing</h5>
                      <p className="text-muted">
                        Generate bills, track payments,
                        and monitor revenue in real-time.
                      </p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="card shadow border-0 rounded-4 p-4 h-100 text-center">
                      <div className="mb-3 fs-1 text-danger">📊</div>
                      <h5 className="fw-semibold">Analytics Dashboard</h5>
                      <p className="text-muted">
                        Get insights into appointments,
                        revenue, and hospital performance.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* CTA */}
              <div
                className="py-5 text-center"
                style={{
                  background: "linear-gradient(135deg, #007bff, #0056b3)",
                  color: "white",
                }}
              >
                <h2 className="fw-bold">
                  Ready to Modernize Your Hospital?
                </h2>
                <p className="lead mt-3">
                  Join now and simplify healthcare management.
                </p>
                <a href="/register" className="btn btn-light btn-lg mt-3">
                  Create Account
                </a>
              </div>

            </div>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoute role="admin">
              <DashboardLayout>``
                <Doctors />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
  path="/appointments"
  element={
    <ProtectedRoute role="admin">
      <DashboardLayout>
        <Appointments />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>
        <Route
          path="/billing"
          element={
            <ProtectedRoute role="admin">
              <DashboardLayout>
                <Billing />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= DOCTOR ROUTES ================= */}

        <Route
  path="/doctor"
  element={
    <ProtectedRoute role="doctor">
      <DashboardLayout>
        <MyAppointments />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>

        {/* ================= PATIENT ROUTES ================= */}

   <Route
  path="/patients"
  element={
    <ProtectedRoute role="admin">
      <DashboardLayout>
        <Patients />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>     
        <Route
  path="/patient"
  element={
    <ProtectedRoute role="patient">
      <DashboardLayout>
        <BookAppointments />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>

        <Route
          path="/my-bills"
          element={
            <ProtectedRoute role="patient">
              <DashboardLayout>
                <MyBills />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import FamilyReports from "./pages/FamilyReports";
import Appointments from "./pages/Appointments";
import AddPatient from "./pages/AddPatient";
import DoctorReports from "./pages/DoctorReports";
import DoctorPatients from "./pages/DoctorPatients";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import SignIn from "./pages/SignIn";
import ForgotPassword from "./pages/ForgotPassword";
import CreateAccount from "./pages/CreateAccount";

import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import FamilyDashboard from "./pages/FamilyDashboard";

import ReportsPage from "./pages/ReportsPage";
import Consultation from "./pages/Consultation";
import Profile from "./pages/Profile";
import PatientDetail from "./pages/PatientDetail";

import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children, allowed }) {
  const { role } = useAuth();

  if (!role) {
    return <Navigate to="/" />;
  }

  if (!allowed.includes(role)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}

        <Route path="/" element={<Login />} />

        <Route
          path="/signin"
          element={<SignIn />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/create-account"
          element={<CreateAccount />}
        />

        {/* Patient Dashboard */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowed={["patient"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        {/* Doctor Dashboard */}

        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute allowed={["doctor"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
<Route
  path="/add-patient"
  element={
    <ProtectedRoute allowed={["doctor"]}>
      <AddPatient />
    </ProtectedRoute>
  }
/>
        {/* Family Dashboard */}

        <Route
          path="/family-dashboard"
          element={
            <ProtectedRoute allowed={["family"]}>
              <FamilyDashboard />
            </ProtectedRoute>
          }
        />
        
        <Route
  path="/family-reports"
  element={
    <ProtectedRoute allowed={["family"]}>
      <FamilyReports />
    </ProtectedRoute>
  }
/> 

        {/* Reports */}

        <Route
          path="/reports"
          element={
            <ProtectedRoute
              allowed={["patient", "doctor"]}
            >
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
           path="/doctor-reports"
           element={
            <ProtectedRoute allowed={["doctor"]}>
             <DoctorReports />
            </ProtectedRoute>
           }
        />
        {/* Consultation */}

        <Route
          path="/consultation"
          element={
            <ProtectedRoute
              allowed={["patient", "doctor"]}
            >
              <Consultation />
            </ProtectedRoute>
          }
        />
        
        <Route
  path="/appointments"
  element={
    <ProtectedRoute
      allowed={["patient", "doctor", "family"]}
    >
      <Appointments />
    </ProtectedRoute>
  }
/>
        {/* Profile */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute
              allowed={[
                "patient",
                "doctor",
                "family",
              ]}
            >
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
            path="/patients"
            element={
           <ProtectedRoute allowed={["doctor"]}>
           <DoctorPatients />
           </ProtectedRoute>
           }
          />
        {/* Patient Detail Page */}

        <Route
          path="/patient-detail/:id"
          element={
            <ProtectedRoute allowed={["doctor"]}>
              <PatientDetail />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
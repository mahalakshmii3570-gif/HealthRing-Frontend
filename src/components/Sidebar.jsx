import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Stethoscope,
  User,
  HeartPulse,
  Users,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { role } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <h2>HealthRing AI</h2>
        <p>Smart Monitoring Platform</p>
      </div>

      <nav className="sidebar-menu">

        {/* PATIENT */}
        {role === "patient" && (
          <>
            <Link to="/dashboard">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link to="/reports">
              <FileText size={18} />
              Reports
            </Link>

            <Link to="/appointments">
              <Stethoscope size={18} />
              Appointments
            </Link>

            <Link to="/profile">
              <User size={18} />
              Profile
            </Link>
          </>
        )}

        {/* DOCTOR */}
        {role === "doctor" && (
          <>
            <Link to="/doctor-dashboard">
              <HeartPulse size={18} />
              Doctor Dashboard
            </Link>

            <Link to="/patients">
              <Users size={18} />
              Patients
            </Link>

            <Link to="/doctor-reports">
              <FileText size={18} />
              Reports
            </Link>

            <Link to="/appointments">
              <Stethoscope size={18} />
              Appointments
            </Link>

            <Link to="/profile">
              <User size={18} />
              Profile
            </Link>

          </>
        )}

        {/* FAMILY */}
        {role === "family" && (
          <>
            <Link to="/family-dashboard">
              <Users size={18} />
              Family Dashboard
            </Link>

            <Link to="/family-reports">
              <FileText size={18} />
              Reports
            </Link>

            <Link to="/appointments">
             <Stethoscope size={18} />
              Appointments
            </Link>

            <Link to="/profile">
              <User size={18} />
              Profile
            </Link>
          </>
        )}

      </nav>
    </aside>
  );
}
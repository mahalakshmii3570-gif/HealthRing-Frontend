import DashboardLayout from "../layouts/DashboardLayout";
import MetricCard from "../components/MetricCard";
import { useAuth } from "../context/AuthContext";

import {
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

export default function Appointments() {
  const { role } = useAuth();

  const appointments = [
    {
      id: 1,
      patient: "Maha Lakshmi",
      doctor: "Dr. John",
      date: "25 Jun 2026",
      time: "09:00 AM",
      type: "Follow-up",
      status: "Confirmed",
    },
    {
      id: 2,
      patient: "Arun Kumar",
      doctor: "Dr. Sarah",
      date: "25 Jun 2026",
      time: "10:30 AM",
      type: "ECG Review",
      status: "Pending",
    },
    {
      id: 3,
      patient: "Rahul Das",
      doctor: "Dr. David",
      date: "25 Jun 2026",
      time: "02:00 PM",
      type: "Emergency",
      status: "Critical",
    },
  ];

  const totalAppointments = appointments.length;

  const pendingAppointments =
    appointments.filter(
      (a) => a.status === "Pending"
    ).length;

  const confirmedAppointments =
    appointments.filter(
      (a) => a.status === "Confirmed"
    ).length;

  const criticalAppointments =
    appointments.filter(
      (a) => a.status === "Critical"
    ).length;

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>
            {role === "doctor"
              ? "Appointments"
              : role === "family"
              ? "Patient Appointments"
              : "My Appointments"}
          </h1>

          <p>
            Manage healthcare appointments and
            schedules
          </p>
        </div>
      </div>

      {/* DOCTOR DASHBOARD METRICS */}

      {role === "doctor" && (
        <div className="metric-grid">
          <MetricCard
            title="Total Appointments"
            value={totalAppointments}
            icon={<Calendar size={32} />}
          />

          <MetricCard
            title="Pending"
            value={pendingAppointments}
            icon={<Clock size={32} />}
          />

          <MetricCard
            title="Confirmed"
            value={confirmedAppointments}
            icon={<CheckCircle size={32} />}
          />

          <MetricCard
            title="Critical"
            value={criticalAppointments}
            icon={<AlertTriangle size={32} />}
          />
        </div>
      )}

      {/* PATIENT */}

      {role === "patient" && (
        <div className="section-card">
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2>My Appointments</h2>

            <button className="save-btn">
              Book Appointment
            </button>
          </div>

          <div className="patient-table-wrapper">
            <table className="patient-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((item) => (
                  <tr key={item.id}>
                    <td>{item.doctor}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td>{item.type}</td>

                    <td>
                      <span
                        className={`status-badge-table ${
                          item.status ===
                          "Confirmed"
                            ? "stable"
                            : item.status ===
                              "Pending"
                            ? "warning"
                            : "critical"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DOCTOR */}

      {role === "doctor" && (
        <>
          <div className="section-card">
            <h2>Today's Schedule</h2>

            <div className="alert-item success">
              09:00 AM - Maha Lakshmi
            </div>

            <div className="alert-item warning">
              10:30 AM - Arun Kumar
            </div>

            <div className="alert-item warning">
              02:00 PM - Rahul Das
            </div>
          </div>

          <div className="section-card">
            <h2>Appointment Management</h2>

            <div className="patient-table-wrapper">
              <table className="patient-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((item) => (
                    <tr key={item.id}>
                      <td>{item.patient}</td>
                      <td>{item.date}</td>
                      <td>{item.time}</td>
                      <td>{item.type}</td>

                      <td>
                        <span
                          className={`status-badge-table ${
                            item.status ===
                            "Confirmed"
                              ? "stable"
                              : item.status ===
                                "Pending"
                              ? "warning"
                              : "critical"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="view-btn"
                          style={{
                            marginRight:
                              "10px",
                          }}
                        >
                          View
                        </button>

                        <button className="save-btn">
                          Approve
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* FAMILY */}

{role === "family" && (
<> <div className="section-card"> <h2>Request New Appointment</h2>

  <div className="profile-grid">
    <div>
      <label>Patient Name</label>
      <input
        type="text"
        value="Maha Lakshmi"
        className="form-input"
        readOnly
      />
    </div>

    <div>
      <label>Doctor</label>
      <select className="form-input">
        <option>Dr. Sarah Johnson</option>
        <option>Dr. John Smith</option>
        <option>Dr. David Wilson</option>
      </select>
    </div>

    <div>
      <label>Appointment Type</label>
      <select className="form-input">
        <option>General Checkup</option>
        <option>Heart Consultation</option>
        <option>Emergency Review</option>
        <option>Follow-up Visit</option>
      </select>
    </div>

    <div>
      <label>Preferred Date</label>
      <input
        type="date"
        className="form-input"
      />
    </div>
  </div>

  <button
    className="save-btn"
    style={{
      marginTop: "20px",
    }}
  >
    Request Appointment
  </button>
</div>

<div className="section-card">
  <h2>Upcoming Appointment</h2>

  <div className="patient-table-wrapper">
    <table className="patient-table">
      <thead>
        <tr>
          <th>Doctor</th>
          <th>Date</th>
          <th>Time</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Dr. Sarah Johnson</td>
          <td>25 Jun 2026</td>
          <td>10:30 AM</td>

          <td>
            <span className="status-badge-table stable">
              Confirmed
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div className="section-card">
  <h2>Appointment History</h2>

  <div className="patient-table-wrapper">
    <table className="patient-table">
      <thead>
        <tr>
          <th>Doctor</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Dr. John</td>
          <td>12 Jun 2026</td>
          <td>Completed</td>
        </tr>

        <tr>
          <td>Dr. Sarah</td>
          <td>30 May 2026</td>
          <td>Completed</td>
        </tr>

        <tr>
          <td>Dr. David</td>
          <td>14 May 2026</td>
          <td>Completed</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div className="section-card">
  <h2>Emergency Appointment Request</h2>

  <p>
    Need immediate medical attention for your
    loved one?
  </p>

  <button
    className="save-btn"
    style={{
      marginTop: "15px",
    }}
  >
    Request Emergency Consultation
  </button>
</div>

</>
)}

    </DashboardLayout>
  );
}
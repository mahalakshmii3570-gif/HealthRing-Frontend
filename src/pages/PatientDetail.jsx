import DashboardLayout from "../layouts/DashboardLayout";
import { useParams } from "react-router-dom";
import { usePatients } from "../context/PatientContext";

import {
  Heart,
  Activity,
  Moon,
  ShieldAlert,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { useState } from "react";

export default function PatientDetail() {
  const { id } = useParams();
  const { patients } = usePatients();

  const patient = patients.find(
    (p) => String(p.id) === String(id)
  );

  if (!patient) {
    return (
      <DashboardLayout>
        <div className="section-card">
          <h2>Patient Not Found</h2>
        </div>
      </DashboardLayout>
    );
  }

  const score =
    Number(patient.score.replace("%", ""));

  const heartData = [
    { day: "Mon", value: 76 },
    { day: "Tue", value: 78 },
    { day: "Wed", value: 80 },
    { day: "Thu", value: 77 },
    { day: "Fri", value: 79 },
    { day: "Sat", value: 81 },
    { day: "Sun", value: 78 },
  ];

  const sleepData = [
    { day: "Mon", value: 7.1 },
    { day: "Tue", value: 7.4 },
    { day: "Wed", value: 6.8 },
    { day: "Thu", value: 7.7 },
    { day: "Fri", value: 8.0 },
    { day: "Sat", value: 7.3 },
    { day: "Sun", value: 7.6 },
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>{patient.name}</h1>

          <p>
            Complete patient health profile and
            monitoring information
          </p>
        </div>
      </div>

      {/* TOP SUMMARY */}

      <div className="profile-grid">
        <div className="section-card health-score-card">
          <h2>Health Score</h2>

          <div className="health-score-circle">
            <div className="health-score-inner">
              {patient.score}
            </div>
          </div>

          <p
            style={{
              marginTop: "15px",
            }}
          >
            Overall Health Performance
          </p>
        </div>

        <div className="section-card">
          <h2>Emergency Status</h2>

          <div
            className={
              score < 60
                ? "alert-item warning"
                : "alert-item success"
            }
          >
            {score < 60
              ? "⚠ Requires Immediate Medical Review"
              : "✅ Patient Stable"}
          </div>

          <div
            style={{
              marginTop: "20px",
            }}
          >
            <p>
              HealthRing AI continuously monitors
              patient vitals and alerts doctors
              when abnormal conditions occur.
            </p>
          </div>
        </div>
      </div>

      {/* METRICS */}

      <div className="metric-grid">
        <div className="metric-card">
          <div className="metric-icon">
            <Heart size={28} />
          </div>

          <div>
            <h4>Heart Rate</h4>
            <h2>{patient.heart}</h2>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Activity size={28} />
          </div>

          <div>
            <h4>SpO₂</h4>
            <h2>{patient.spo2}</h2>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Moon size={28} />
          </div>

          <div>
            <h4>Sleep</h4>
            <h2>7.4 hrs</h2>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <ShieldAlert size={28} />
          </div>

          <div>
            <h4>Status</h4>
            <h2>{patient.status}</h2>
          </div>
        </div>
      </div>

      {/* PATIENT INFO */}

      <div className="profile-grid">
        <div className="section-card">
          <h2>Patient Information</h2>

          <p>
            <strong>Name:</strong> {patient.name}
          </p>

          <p>
            <strong>Age:</strong> {patient.age}
          </p>

          <p>
            <strong>Blood Group:</strong>{" "}
            {patient.bloodGroup}
          </p>

          <p>
            <strong>Patient ID:</strong>{" "}
            {patient.id}
          </p>
        </div>

        <div className="section-card">
          <h2>Current Health Status</h2>

          <p>
            <strong>Health Score:</strong>{" "}
            {patient.score}
          </p>

          <p>
            <strong>Heart Rate:</strong>{" "}
            {patient.heart}
          </p>

          <p>
            <strong>SpO₂:</strong>{" "}
            {patient.spo2}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {patient.status}
          </p>

          const [heartRange, setHeartRange] =
            useState("1d");

          const [spo2Range, setSpo2Range] =
            useState("1d");

          const [tempRange, setTempRange] =
            useState("1d");
        </div>
      </div>

      {/* TRENDS */}

      <div className="dashboard-grid">
        <div className="section-card">
          <h2>Heart Rate Trend</h2>

          <div style={{ height: "300px" }}>
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart data={heartData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ef4444"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="section-card">
          <h2>Sleep Trend</h2>

          <div style={{ height: "300px" }}>
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart data={sleepData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#06b6d4"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* REMARK HISTORY */}

      <div className="section-card">
        <h2>Doctor Remarks History</h2>

        <div className="alert-item success">
          <strong>20 Jun 2026</strong>
          <br />
          Dr. John
          <br />
          Health metrics are stable and improving.
        </div>

        <div className="alert-item warning">
          <strong>14 Jun 2026</strong>
          <br />
          Dr. Sarah
          <br />
          Monitor heart rate fluctuations.
        </div>

        <div className="alert-item success">
          <strong>05 Jun 2026</strong>
          <br />
          Dr. David
          <br />
          Continue daily exercise and hydration.
        </div>
      </div>

      {/* REPORTS */}

      <div className="section-card">
        <h2>Previous Medical Reports</h2>

        <button
          className="save-btn"
          style={{
            marginBottom: "20px",
          }}
        >
          Download Complete PDF Report
        </button>

        <div className="uploaded-reports">
          <div className="report-item">
            <div>
              <h4>Blood_Test_Report.pdf</h4>
              <p>12 June 2026</p>
            </div>

            <button className="view-btn">
              View
            </button>
          </div>

          <div className="report-item">
            <div>
              <h4>ECG_Report.pdf</h4>
              <p>18 June 2026</p>
            </div>

            <button className="view-btn">
              View
            </button>
          </div>

          <div className="report-item">
            <div>
              <h4>Heart_Scan_Report.pdf</h4>
              <p>22 June 2026</p>
            </div>

            <button className="view-btn">
              View
            </button>
          </div>
        </div>
      </div>

      {/* ADD REMARK */}

      <div className="section-card">
        <h2>Add New Remarks</h2>

        <textarea
          className="remarks-box"
          placeholder="Write doctor remarks..."
        />

        <button className="save-btn">
          Save Remarks
        </button>
      </div>
    </DashboardLayout>
  );
}


import DashboardLayout from "../layouts/DashboardLayout";
import MetricCard from "../components/MetricCard";

import {
  Users,
  AlertTriangle,
  Calendar,
  ClipboardList,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { useNavigate } from "react-router-dom";

export default function DoctorDashboard() {
  const navigate = useNavigate();

  const metrics = [
    {
      title: "Total Patients",
      value: "120",
      icon: <Users size={32} />,
    },
    {
      title: "Critical Cases",
      value: "5",
      icon: <AlertTriangle size={32} />,
    },
    {
      title: "Today's Consultations",
      value: "15",
      icon: <Calendar size={32} />,
    },
    {
      title: "Pending Reviews",
      value: "8",
      icon: <ClipboardList size={32} />,
    },
  ];

  const chartData = [
    { month: "Jan", score: 72 },
    { month: "Feb", score: 76 },
    { month: "Mar", score: 80 },
    { month: "Apr", score: 84 },
    { month: "May", score: 88 },
    { month: "Jun", score: 92 },
  ];

  const patients = [
    {
      id: 1,
      name: "Maha Lakshmi",
      score: "92%",
      heart: "78 BPM",
      spo2: "98%",
      status: "Stable",
    },
    {
      id: 2,
      name: "Arun Kumar",
      score: "68%",
      heart: "110 BPM",
      spo2: "92%",
      status: "Warning",
    },
    {
      id: 3,
      name: "Priya Sharma",
      score: "95%",
      heart: "74 BPM",
      spo2: "99%",
      status: "Stable",
    },
    {
      id: 4,
      name: "Rahul Das",
      score: "48%",
      heart: "125 BPM",
      spo2: "88%",
      status: "Critical",
    },
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>Doctor Dashboard</h1>
          <p>
            Monitor patients and manage healthcare
            operations
          </p>
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map((item) => (
          <MetricCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="section-card">
          <h2>Critical Cases</h2>

          <div className="alert-item warning">
            Rahul Das — High Heart Rate
          </div>

          <div className="alert-item warning">
            Arun Kumar — Low SpO₂
          </div>

          <div className="alert-item warning">
            Michael Brown — Sleep Risk
          </div>
        </div>

        <div className="section-card">
          <h2>Today's Schedule</h2>

          <p>09:00 AM - Maha Lakshmi</p>
          <p>10:30 AM - Arun Kumar</p>
          <p>01:00 PM - Priya Sharma</p>
          <p>03:30 PM - Rahul Das</p>
        </div>
      </div>

      <div className="section-card">
        <h2>Patient Health Trends</h2>

        <div style={{ height: "320px" }}>
          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="score"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="section-card">
        <h2>Patient Management</h2>

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Health Score</th>
                <th>Heart Rate</th>
                <th>SpO₂</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.name}</td>
                  <td>{patient.score}</td>
                  <td>{patient.heart}</td>
                  <td>{patient.spo2}</td>

                  <td>
                    <span
                      className={`status-badge-table ${patient.status.toLowerCase()}`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() =>
                      navigate(`/patient-detail/${patient.id}`)
                     }
                     >
                     View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
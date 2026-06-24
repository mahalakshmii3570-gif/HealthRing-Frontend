import DashboardLayout from "../layouts/DashboardLayout";
import MetricCard from "../components/MetricCard";

import {
  Heart,
  Activity,
  Moon,
  Thermometer,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import "../styles/Dashboard.css";

export default function PatientDashboard() {
  const metrics = [
    {
      title: "Heart Rate",
      value: "78 BPM",
      icon: <Heart size={32} />,
    },
    {
      title: "SpO₂",
      value: "98%",
      icon: <Activity size={32} />,
    },
    {
      title: "Temperature",
      value: "36.5°C",
      icon: <Thermometer size={32} />,
    },
    {
      title: "Sleep",
      value: "7.4 hrs",
      icon: <Moon size={32} />,
    },
  ];

  const healthData = [
    { day: "Mon", rate: 72 },
    { day: "Tue", rate: 78 },
    { day: "Wed", rate: 76 },
    { day: "Thu", rate: 80 },
    { day: "Fri", rate: 77 },
    { day: "Sat", rate: 82 },
    { day: "Sun", rate: 78 },
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>Patient Dashboard</h1>
          <p>
            Welcome back to your health
            monitoring platform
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
          <h2>Heart Rate Trend</h2>

          <div style={{ height: "300px" }}>
            <ResponsiveContainer
              width="100%"
              height={300}
              >
              <LineChart data={healthData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#2563eb"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="section-card">
          <h2>Recent Alerts</h2>

          <div className="alert-item success">
            Heart Rate Normal
          </div>

          <div className="alert-item success">
            Sleep Goal Achieved
          </div>

          <div className="alert-item warning">
            Temperature Slightly Elevated
          </div>
        </div>
      </div>

<div className="section-card">
  <h2>Health Improvement Analysis</h2>

  <div className="metric-grid">

    <div className="metric-card">
      <div>
        <h4>Sleep Quality</h4>
        <h2>60% → 88%</h2>
      </div>
    </div>

    <div className="metric-card">
      <div>
        <h4>Heart Stability</h4>
        <h2>72% → 92%</h2>
      </div>
    </div>

    <div className="metric-card">
      <div>
        <h4>Activity Level</h4>
        <h2>55% → 85%</h2>
      </div>
    </div>

    <div className="metric-card">
      <div>
        <h4>Stress Control</h4>
        <h2>50% → 82%</h2>
      </div>
    </div>

  </div>
</div>
      <div className="section-card">
        <h2>Upcoming Consultation</h2>

        <div className="consultation-card">
          <h3>Dr. Sarah Johnson</h3>

          <p>15 June 2026 • 10:30 AM</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
import DashboardLayout from "../layouts/DashboardLayout";
import MetricCard from "../components/MetricCard";
import { FileText, Clock, AlertTriangle, CheckCircle } from "lucide-react";

export default function DoctorReports() {
  const metrics = [
    {
      title: "Total Reports",
      value: "248",
      icon: <FileText size={32} />,
    },
    {
      title: "Pending Reviews",
      value: "12",
      icon: <Clock size={32} />,
    },
    {
      title: "Critical Reports",
      value: "5",
      icon: <AlertTriangle size={32} />,
    },
    {
      title: "Completed Reviews",
      value: "231",
      icon: <CheckCircle size={32} />,
    },
  ];

  const reports = [
    {
      id: 1,
      patient: "Maha Lakshmi",
      date: "12 Jun 2026",
      score: "92%",
      status: "Stable",
    },
    {
      id: 2,
      patient: "Arun Kumar",
      date: "12 Jun 2026",
      score: "68%",
      status: "Warning",
    },
    {
      id: 3,
      patient: "Rahul Das",
      date: "12 Jun 2026",
      score: "48%",
      status: "Critical",
    },
    {
      id: 4,
      patient: "Priya Sharma",
      date: "11 Jun 2026",
      score: "95%",
      status: "Stable",
    },
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>Doctor Reports</h1>
          <p>
            Review patient reports and monitor critical cases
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

      <div className="section-card">
        <h2>Critical Cases</h2>

        <div className="alert-item warning">
          Rahul Das — High Heart Rate Detected
        </div>

        <div className="alert-item warning">
          Arun Kumar — Low SpO₂ Alert
        </div>

        <div className="alert-item warning">
          Priya Sharma — Sleep Pattern Risk
        </div>
      </div>

      <div className="section-card">
        <h2>Patient Reports</h2>

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Health Score</th>
                <th>Status</th>
                <th>Review</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.patient}</td>
                  <td>{report.date}</td>
                  <td>{report.score}</td>

                  <td>
                    <span
                      className={`status-badge-table ${report.status.toLowerCase()}`}
                    >
                      {report.status}
                    </span>
                  </td>

                  <td>
                    <button className="view-btn">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section-card">
        <h2>Pending Reviews</h2>

        <p>12 reports are waiting for doctor approval.</p>
        <p>3 reports marked as critical priority.</p>
      </div>
    </DashboardLayout>
  );
}
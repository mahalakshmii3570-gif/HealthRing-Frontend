import DashboardLayout from "../layouts/DashboardLayout";
import MetricCard from "../components/MetricCard";

import {
Heart,
Bell,
Shield,
Clock,
} from "lucide-react";

export default function FamilyDashboard() {
const metrics = [
{
title: "Health Score",
value: "92%",
icon: <Heart size={32} />,
},
{
title: "Active Alerts",
value: "2",
icon: <Bell size={32} />,
},
{
title: "Health Status",
value: "Stable",
icon: <Shield size={32} />,
},
{
title: "Last Sync",
value: "2 min ago",
icon: <Clock size={32} />,
},
];

return ( <DashboardLayout> <div className="dashboard-header"> <div> <h1>Family Dashboard</h1> <p>
Monitor your loved one's health,
appointments, alerts and doctor updates. </p> </div> </div>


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
      <h2>Loved One Health Status</h2>

      <p>
        <strong>Name:</strong> Maha Lakshmi
      </p>

      <p>
        <strong>Age:</strong> 22
      </p>

      <p>
        <strong>Blood Group:</strong> O+
      </p>

      <p>
        <strong>Heart Rate:</strong> 78 BPM
      </p>

      <p>
        <strong>SpO₂:</strong> 98%
      </p>

      <p>
        <strong>Sleep:</strong> 7.4 Hours
      </p>

      <p>
        <strong>Status:</strong> Stable
      </p>
    </div>

    <div className="section-card">
      <h2>Recent Alerts</h2>

      <div className="alert-item success">
        Health metrics are within normal range
      </div>

      <div className="alert-item warning">
        Missed evening walk activity
      </div>

      <div className="alert-item success">
        Daily health synchronization completed
      </div>
    </div>
  </div>

  <div className="dashboard-grid">
    <div className="section-card">
      <h2>Upcoming Appointment</h2>

      <p>
        <strong>Doctor:</strong>
        {" "}Dr. Sarah Johnson
      </p>

      <p>
        <strong>Date:</strong>
        {" "}25 Jun 2026
      </p>

      <p>
        <strong>Time:</strong>
        {" "}10:30 AM
      </p>

      <p>
        <strong>Type:</strong>
        {" "}Follow-up Consultation
      </p>

      <p>
        <strong>Status:</strong>
        {" "}Confirmed
      </p>
    </div>

    <div className="section-card">
      <h2>Emergency Updates</h2>

      <p>
        <strong>Emergency Contact:</strong>
        {" "}+91 9876543210
      </p>

      <p>
        <strong>Nearest Hospital:</strong>
        {" "}City Care Hospital
      </p>

      <p>
        <strong>Last Emergency Alert:</strong>
        {" "}None
      </p>

      <p>
        <strong>Emergency Status:</strong>
        {" "}Normal
      </p>
    </div>
  </div>

  <div className="section-card">
    <h2>Doctor Remarks</h2>

    <div className="alert-item success">
      <strong>20 Jun 2026</strong>
      <br />
      Patient condition is stable.
      Continue daily exercise and
      health monitoring.
    </div>

    <div className="alert-item warning">
      <strong>14 Jun 2026</strong>
      <br />
      Monitor heart rate fluctuations
      and maintain hydration.
    </div>

    <div className="alert-item success">
      <strong>05 Jun 2026</strong>
      <br />
      Sleep quality has improved.
      Continue current routine.
    </div>
  </div>
</DashboardLayout>


);
}

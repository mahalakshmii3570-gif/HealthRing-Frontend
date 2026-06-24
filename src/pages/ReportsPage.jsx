import DashboardLayout from "../layouts/DashboardLayout";
import MetricCard from "../components/MetricCard";

import {
Heart,
Activity,
Moon,
Shield,
} from "lucide-react";

import {
ResponsiveContainer,
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
} from "recharts";

const healthData = [
{ day: "Mon", heart: 76, sleep: 7.1 },
{ day: "Tue", heart: 79, sleep: 7.4 },
{ day: "Wed", heart: 82, sleep: 6.9 },
{ day: "Thu", heart: 78, sleep: 7.8 },
{ day: "Fri", heart: 75, sleep: 8.0 },
{ day: "Sat", heart: 80, sleep: 7.2 },
{ day: "Sun", heart: 77, sleep: 7.6 },
];

export default function ReportsPage() {
const metrics = [
{
title: "Health Score",
value: "92%",
icon: <Shield size={32} />,
},
{
title: "Avg Heart Rate",
value: "78 BPM",
icon: <Heart size={32} />,
},
{
title: "Avg SpO₂",
value: "98%",
icon: <Activity size={32} />,
},
{
title: "Avg Sleep",
value: "7.4 hrs",
icon: <Moon size={32} />,
},
];

return ( <DashboardLayout> <div className="dashboard-header"> <div> <h1>Health Reports</h1> <p>
Monthly health analytics and monitoring
insights. </p> </div> </div>

```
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

      <div
        style={{
          width: "100%",
          height: "300px",
          minWidth: 0,
        }}
      >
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
              dataKey="heart"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="section-card">
      <h2>Sleep Analysis</h2>

      <div
        style={{
          width: "100%",
          height: "300px",
          minWidth: 0,
        }}
      >
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={healthData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="sleep"
              stroke="#06b6d4"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>

  <div className="section-card">
    <h2>Doctor Remarks</h2>

    <div
      style={{
        marginTop: "15px",
        lineHeight: "2",
      }}
    >
      <p>
        Patient health condition remains stable.
      </p>

      <p>
        Heart rate and oxygen saturation are
        within normal range.
      </p>

      <p>
        Continue daily monitoring and regular
        exercise.
      </p>

      <p>
        Next medical review recommended after
        30 days.
      </p>
    </div>
  </div>

  <div className="section-card">
    <h2>Emergency Alert History</h2>

    <div className="alert-item warning">
      12 June 2026 — High Heart Rate Detected
    </div>

    <div className="alert-item warning">
      18 June 2026 — Low Oxygen Level Alert
    </div>

    <div className="alert-item success">
      25 June 2026 — Health Status Restored
    </div>
  </div>

  <div className="section-card">
    <h2>Previous Medical Reports</h2>

    <div className="report-upload-area">
      <input
        type="file"
        id="reportUpload"
        hidden
      />

      <label
        htmlFor="reportUpload"
        className="upload-btn"
      >
        Upload Medical Report
      </label>
    </div>

    <div className="uploaded-reports">
      <div className="report-item">
        <div>
          <h4>Blood Test Report.pdf</h4>
          <p>Uploaded on 12 June 2026</p>
        </div>

        <button className="download-btn">
          View
        </button>
      </div>

      <div className="report-item">
        <div>
          <h4>ECG_Report.pdf</h4>
          <p>Uploaded on 18 June 2026</p>
        </div>

        <button className="download-btn">
          View
        </button>
      </div>
    </div>
  </div>
</DashboardLayout>

);
}

import DashboardLayout from "../layouts/DashboardLayout";

export default function Consultation() {
  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>Consultation Center</h1>
          <p>
            Manage appointments, consultations and
            doctor recommendations.
          </p>
        </div>
      </div>

      {/* Upcoming Consultation */}

      <div className="section-card">
        <h2>Upcoming Consultation</h2>

        <div
          style={{
            marginTop: "20px",
            lineHeight: "2",
          }}
        >
          <p>
            <strong>Doctor:</strong> Dr. Rajesh Kumar
          </p>

          <p>
            <strong>Specialization:</strong> Cardiology
          </p>

          <p>
            <strong>Date:</strong> 20 June 2026
          </p>

          <p>
            <strong>Time:</strong> 10:30 AM
          </p>

          <p>
            <strong>Status:</strong> Confirmed
          </p>
        </div>
      </div>

      {/* Consultation History */}

      <div className="section-card">
        <h2>Consultation History</h2>

        <div className="alert-item success">
          12 May 2026 - General Health Review
        </div>

        <div className="alert-item success">
          10 April 2026 - Sleep Analysis Review
        </div>

        <div className="alert-item success">
          08 March 2026 - Heart Health Monitoring
        </div>
      </div>

      {/* Doctor Notes */}

      <div className="section-card">
        <h2>Doctor Recommendations</h2>

        <div
          style={{
            marginTop: "15px",
            lineHeight: "2",
          }}
        >
          <p>
            • Maintain daily physical activity.
          </p>

          <p>
            • Continue monitoring heart rate and
            SpO₂ levels.
          </p>

          <p>
            • Improve sleep schedule for better
            recovery.
          </p>

          <p>
            • Schedule next review after 30 days.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
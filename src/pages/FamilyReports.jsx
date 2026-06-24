import DashboardLayout from "../layouts/DashboardLayout";

export default function FamilyReports() {
  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1>Family Reports</h1>
        <p>
          View health reports of your loved one
        </p>
      </div>

      <div className="section-card">
        <h2>Recent Reports</h2>

        <div className="report-item">
          <div>
            <h4>Blood Test Report.pdf</h4>
            <p>12 Jun 2026</p>
          </div>

          <button className="view-btn">
            View
          </button>
        </div>

        <div className="report-item">
          <div>
            <h4>ECG Report.pdf</h4>
            <p>18 Jun 2026</p>
          </div>

          <button className="view-btn">
            View
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
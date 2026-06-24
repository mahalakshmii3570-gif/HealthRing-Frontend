import DashboardLayout from "../layouts/DashboardLayout";
import { usePatients } from "../context/PatientContext";
import { useNavigate } from "react-router-dom";

export default function DoctorPatients() {
  const { patients } = usePatients();
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>Patient Management</h1>
          <p>
            Manage registered patients and monitor
            their health conditions
          </p>
        </div>

        <button
          className="add-patient-btn"
          onClick={() => navigate("/add-patient")}
        >
          + Add Patient
        </button>
      </div>

      {/* Summary Cards */}

      <div className="metric-grid">
        <div className="metric-card">
          <div>
            <h4>Total Patients</h4>
            <h2>{patients.length}</h2>
          </div>
        </div>

        <div className="metric-card">
          <div>
            <h4>Stable Patients</h4>
            <h2>
              {
                patients.filter(
                  (p) => p.status === "Stable"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="metric-card">
          <div>
            <h4>Warning Cases</h4>
            <h2>
              {
                patients.filter(
                  (p) => p.status === "Warning"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="metric-card">
          <div>
            <h4>Critical Cases</h4>
            <h2>
              {
                patients.filter(
                  (p) => p.status === "Critical"
                ).length
              }
            </h2>
          </div>
        </div>
      </div>

      {/* Patient Table */}

      <div className="section-card">
        <h2>Registered Patients</h2>

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Blood Group</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>

                  <td>{patient.name}</td>

                  <td>{patient.age}</td>

                  <td>{patient.bloodGroup}</td>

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
                        navigate(
                          `/patient-detail/${patient.id}`
                        )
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
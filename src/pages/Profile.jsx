import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { role } = useAuth();

  const profileData = {
    patient: {
      name: "Maha Lakshmi",
      role: "Patient",
      age: "22",
      bloodGroup: "O+",
      doctor: "Dr. Rajesh Kumar",
      emergency: "9876543210",
      ringId: "HR-2026-001",
      healthScore: "92%",
    },

    doctor: {
      name: "Dr. Rajesh Kumar",
      role: "Cardiologist",
      specialization: "Heart Specialist",
      patients: "120",
      experience: "8 Years",
      hospital: "HealthRing Medical Center",
    },

    family: {
      name: "Family Member",
      role: "Caregiver",
      relation: "Father",
      linkedPatient: "Maha Lakshmi",
      emergency: "9876543210",
    },
  };

  const data = profileData[role];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1>Profile</h1>
        <p>Manage your HealthRing account</p>
      </div>

      <div className="profile-container">

        {/* Profile Header */}

        <div className="profile-header-card">

          <div className="profile-left">

            <div className="profile-photo">
              {data.name.charAt(0)}
            </div>

            <div className="profile-info">
              <h2>{data.name}</h2>

              <p>{data.role}</p>

              <span className="status-badge">
                Smart Ring Connected
              </span>
            </div>

          </div>

          <button className="edit-btn">
            Edit Profile
          </button>

        </div>

        {/* Patient Health Score */}

        {role === "patient" && (
          <div className="section-card health-score-card">

            <h3>Overall Health Score</h3>

            <div className="health-score-circle">

              <div className="health-score-inner">
                {data.healthScore}
              </div>

            </div>

            <p
              style={{
                marginTop: "15px",
              }}
            >
              Excellent Health Condition
            </p>

          </div>
        )}

        {/* Patient */}

        {role === "patient" && (
          <div className="profile-grid">

            <div className="section-card">
              <h3>Patient Information</h3>

              <p><strong>Age:</strong> {data.age}</p>
              <p><strong>Blood Group:</strong> {data.bloodGroup}</p>
              <p><strong>Assigned Doctor:</strong> {data.doctor}</p>
              <p><strong>Emergency Contact:</strong> {data.emergency}</p>
            </div>

            <div className="section-card">
              <h3>Smart Ring Information</h3>

              <p><strong>Ring ID:</strong> {data.ringId}</p>
              <p><strong>Status:</strong> Connected</p>
              <p><strong>Battery:</strong> 86%</p>
              <p><strong>Last Sync:</strong> 2 mins ago</p>
            </div>

          </div>
        )}

        {/* Doctor */}

        {role === "doctor" && (
          <div className="profile-grid">

            <div className="section-card">
              <h3>Doctor Information</h3>

              <p><strong>Specialization:</strong> {data.specialization}</p>
              <p><strong>Experience:</strong> {data.experience}</p>
              <p><strong>Hospital:</strong> {data.hospital}</p>
            </div>

            <div className="section-card">
              <h3>Professional Summary</h3>

              <p><strong>Total Patients:</strong> {data.patients}</p>
              <p><strong>Consultations Today:</strong> 15</p>
              <p><strong>Pending Reports:</strong> 6</p>
            </div>

          </div>
        )}

        {/* Family */}

        {role === "family" && (
          <div className="profile-grid">

            <div className="section-card">
              <h3>Family Information</h3>

              <p><strong>Relation:</strong> {data.relation}</p>
              <p><strong>Linked Patient:</strong> {data.linkedPatient}</p>
              <p><strong>Emergency Contact:</strong> {data.emergency}</p>
            </div>

            <div className="section-card">
              <h3>Monitoring Access</h3>

              <p>Health Reports Access</p>
              <p>Emergency Alert Access</p>
              <p>Doctor Consultation Access</p>
            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
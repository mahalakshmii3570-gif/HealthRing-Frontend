import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { usePatients } from "../context/PatientContext";

export default function AddPatient() {
  const navigate = useNavigate();
  const { addPatient } = usePatients();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    bloodGroup: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    addPatient({
      name: formData.name,
      age: formData.age,
      bloodGroup: formData.bloodGroup,

      score: "85%",
      heart: "75 BPM",
      spo2: "98%",
      status: "Stable",
    });

    navigate("/patients");
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <div>
          <h1>Add Patient</h1>
          <p>
            Register a new patient into
            HealthRing AI
          </p>
        </div>
      </div>

      <div className="section-card">
        <h2>Patient Information</h2>

        <div className="form-grid">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            className="form-input"
            onChange={handleChange}
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            className="form-input"
            onChange={handleChange}
          />

          <input
            name="bloodGroup"
            type="text"
            placeholder="Blood Group"
            className="form-input"
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="section-card">
        <h2>Contact Information</h2>

        <div className="form-grid">
          <input
            name="phone"
            type="text"
            placeholder="Phone Number"
            className="form-input"
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="form-input"
            onChange={handleChange}
          />
        </div>
      </div>

      <button
        className="save-btn"
        onClick={handleSave}
      >
        Save Patient
      </button>
    </DashboardLayout>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import smartRing from "../assets/smart-ring.png";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    if (!password.trim()) {
      alert("Please enter your password");
      return;
    }

    const demoUsers = {
      patient: {
        email: "patient@healthring.com",
        password: "123456",
      },
      doctor: {
        email: "doctor@healthring.com",
        password: "123456",
      },
      family: {
        email: "family@healthring.com",
        password: "123456",
      },
    };

    const user = demoUsers[role];

    if (
      email !== user.email ||
      password !== user.password
    ) {
      alert("Invalid email or password");
      return;
    }

    login(email, password, role);

    if (role === "doctor") {
      navigate("/doctor-dashboard");
    } else if (role === "family") {
      navigate("/family-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-wrapper">
      {/* Left Side */}

      <div className="login-left">
        <img
          src={smartRing}
          alt="Smart Ring"
          className="ring-image"
        />

        <h1>
          HealthRing <span>AI</span>
        </h1>

        <p className="subtitle">
          Smart Health Monitoring Platform
        </p>

        <p className="tagline">
          Track heart rate, oxygen levels,
          temperature and sleep using
          wearable smart ring technology.
        </p>
      </div>

      {/* Right Side */}

      <div className="login-right">
        <div className="login-box">
          <h1>
            Welcome <span>Back</span>
          </h1>

          <p>Login to continue</p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "15px",
                borderRadius: "12px",
                fontSize: "15px",
              }}
            >
              <option value="patient">
                Patient
              </option>

              <option value="doctor">
                Doctor
              </option>

              <option value="family">
                Family Member
              </option>
            </select>

            <button
              className="signin-btn"
              type="submit"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
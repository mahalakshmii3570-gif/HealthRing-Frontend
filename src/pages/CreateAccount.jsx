import { Link } from "react-router-dom";
import "../styles/Login.css";
import ringImage from "../assets/smart-ring.png";

export default function CreateAccount() {
  return (
    <div className="login-wrapper">
      <div className="login-left">
        <img
          src={ringImage}
          alt="Smart Health Ring"
          className="ring-image"
        />

        <h1>
          HealthRing <span>AI</span>
        </h1>

        <p className="subtitle">
          Create your HealthRing account
        </p>

        <p className="tagline">
          Start monitoring your health smarter.
        </p>
      </div>

      <div className="login-right">
        <div className="login-box">
          <h1>
            Create <span>Account</span>
          </h1>

          <form autoComplete="off">
            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
              autoComplete="off"
            />

            <input
              type="password"
              placeholder="Password"
              autoComplete="new-password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              autoComplete="new-password"
            />

            <button
              type="submit"
              className="signin-btn"
            >
              Create Account
            </button>
          </form>

          <div className="create-account">
            Already have an account?{" "}
            <Link to="/">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
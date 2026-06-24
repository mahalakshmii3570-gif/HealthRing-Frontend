import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Moon,
  Sun,
  Bell,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

import { notifications } from "../data/notifications";
import { searchData } from "../data/searchData";

import "../styles/Dashboard.css";

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();
  const { role } = useAuth();

  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const roleNotifications =
    notifications[role] || [];

  const filteredResults =
    searchTerm.length > 0
      ? searchData.filter((item) =>
          item.name
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            )
        )
      : [];

  return (
    <div className="navbar">
      <div className="search-container">
        <Search
          size={18}
          className="search-icon"
        />

        <input
          type="text"
          placeholder="Search patients..."
          className="search-box"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

        {filteredResults.length > 0 && (
          <div className="search-dropdown">
            {filteredResults.map((item) => (
              <div
                key={item.id}
                className="search-item"
                onClick={() => {
                  navigate(item.route);
                  setSearchTerm("");
                }}
              >
                {item.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="navbar-right">
        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {dark ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}
        </button>

        <div className="notification-wrapper">
          <button
            className="notification-btn"
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
          >
            <Bell size={18} />

            {roleNotifications.length > 0 && (
              <span className="notification-badge">
                {roleNotifications.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <h4>Notifications</h4>

              {roleNotifications.map((item) => (
                <div
                  key={item.id}
                  className={`notification-item ${item.type}`}
                  onClick={() => {
                    if (
                      role === "doctor" &&
                      item.patientId
                    ) {
                      navigate(
                        `/patient-detail/${item.patientId}`
                      );
                    }

                    setShowNotifications(
                      false
                    );
                  }}
                >
                  {item.message}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="profile-avatar">
          M
        </div>
      </div>
    </div>
  );
}
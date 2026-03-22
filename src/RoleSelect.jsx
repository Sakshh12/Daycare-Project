import React from "react";
import "./RoleSelect.css";
import { useNavigate } from "react-router-dom";

const RoleSelect = () => {
  const navigate = useNavigate();

  return (
    <div className="main">
      <div className="overlay">

        <h2 className="logo">💙 Little Dreamers Daycare</h2>
        <p className="welcome">
          Welcome back! Please sign in to continue.
        </p>

        <h2 className="role-title">Select Your Role</h2>

        <div className="card-container">

          {/* Parent */}
          <div className="role-card">
            <div className="icon blue">❤️</div>
            <h3>Parent</h3>
            <p>Access your child's daily updates</p>
          </div>

          {/* Staff */}
          <div
            className="role-card"
            onClick={() => navigate("/signup")}
          >
            <div className="icon green">👤</div>
            <h3>Staff</h3>
            <p>Manage classroom activities</p>
          </div>

          {/* Management */}
          <div className="role-card">
            <div className="icon purple">🛡️</div>
            <h3>Management</h3>
            <p>Access admin dashboard</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default RoleSelect;
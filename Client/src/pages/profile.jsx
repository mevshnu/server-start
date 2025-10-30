import React from "react";
import { apiUrl2 } from "../api"; // adjust import path if needed

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning text-center">
          No user data found. Please log in first.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow-lg p-4" style={{ maxWidth: "600px", width: "100%" }}>
        <div className="text-center mb-4">
          {/* Multiple images (if array) */}
          {Array.isArray(user.profileimg) && user.profileimg.length > 0 ? (
            <div className="d-flex justify-content-center flex-wrap gap-3">
              {user.profileimg.map((img, index) => (
                <img
                  key={index}
                  src={`${apiUrl2}${img}`}
                  alt={`Profile ${index + 1}`}
                  className="rounded-circle border border-2"
                  width="100"
                  height="100"
                  style={{ objectFit: "cover" }}
                />
              ))}
            </div>
          ) : user.profileimg ? (
            // Single image
            <img
              src={`${apiUrl2}${user.profileimg}`}
              alt="Profile"
              className="rounded-circle border border-2"
              width="120"
              height="120"
              style={{ objectFit: "cover" }}
            />
          ) : (
            // Default image
            <img
              src="https://via.placeholder.com/120"
              alt="Default"
              className="rounded-circle border border-2"
              width="120"
              height="120"
            />
          )}
        </div>

        <h3 className="text-center mb-3 text-primary">{user.name}</h3>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>Email:</strong> {user.email}
          </li>
          <li className="list-group-item">
            <strong>Role:</strong>{" "}
            <span className={user.role === "admin" ? "text-danger" : "text-secondary"}>
              {user.role}
            </span>
          </li>
          <li className="list-group-item">
            <strong>Verified:</strong>{" "}
            {user.verified ? (
              <span className="badge bg-success">Yes</span>
            ) : (
              <span className="badge bg-danger">No</span>
            )}
          </li>
          <li className="list-group-item">
            <strong>Joined:</strong>{" "}
            {new Date(user.createadAt || user.createdAt).toLocaleDateString()}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Profile;
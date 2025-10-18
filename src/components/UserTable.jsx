import React from "react";

export default function UserTable({ users, role, onEdit, onDelete }) {
  if (!users || users.length === 0) {
    return <p>No users available.</p>;
  }

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "1rem",
      }}
    >
      <thead>
        <tr>
          <th style={thStyle}>ID</th>
          <th style={thStyle}>Name</th>
          <th style={thStyle}>Email</th>
          <th style={thStyle}>Role</th>
          {role === "Teacher" && <th style={thStyle}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.Id}>
            <td style={tdStyle}>{user.Id}</td>
            <td style={tdStyle}>{user.Name}</td>
            <td style={tdStyle}>{user.Email}</td>
            <td style={tdStyle}>{user.Designation || "Student"}</td>
            {role === "Teacher" && (
              <td style={tdStyle}>
                <button onClick={() => onEdit(user)} style={btnStyle}>
                  Edit
                </button>
                <button onClick={() => onDelete(user.Id)} style={btnStyle}>
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const thStyle = {
  border: "1px solid #ddd",
  padding: "8px",
  textAlign: "left",
  backgroundColor: "#f2f2f2",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "8px",
};

const btnStyle = {
  marginRight: "5px",
  padding: "4px 8px",
  cursor: "pointer",
};

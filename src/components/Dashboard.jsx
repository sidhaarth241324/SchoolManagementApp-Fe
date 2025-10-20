import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";
import "../styles.css";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [userName, setUserName] = useState(localStorage.getItem("name"));
  const [designation, setDesignation] = useState(localStorage.getItem("designation"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();



  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5091/api/User/allusers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

const handleAddUser = () => {
  const name = prompt("Enter name");
  const email = prompt("Enter email");
  const designation = prompt("Enter designation (Teacher/Student)");

  if (!name || !email || !designation) return;

  axios.post("http://localhost:5091/api/User/create", {
    name,
    email,
    designation,
    dob: "2004-02-24",
    passwordHash: "123456" // default password for new user
  }, {
    headers: { Authorization: `Bearer ${token}` }
  })
  .then(fetchUsers)
  .catch(err => console.error(err));
};

const handleEdit = (user) => {
  const newName = prompt("Enter new name", user.name);
 const newEmail = prompt("Enter new email", user.email);
  const newDesignation = prompt("Enter designation (Teacher/Student)", user.designation);
  const newDob = prompt("Enter DOB (YYYY-MM-DD)", user.dob?.split('T')[0] || "2000-01-01");
const [editingUserId, setEditingUserId] = useState(null);
const [editedUser, setEditedUser] = useState({});


  if (!newName || !newEmail || !newDesignation || !newDob) return;

  // Prepare the payload with exact backend property names
  const updatedUser = {
    Id: user.id,                // backend expects Id
    Name: newName,              // update Name
    Email: newEmail,          // keep existing Email
    Designation: newDesignation, // keep existing Designation
    Dob: newDob || "2004-02-24",  // provide a default if Dob is missing
    PasswordHash: user.passwordHash  // keep existing or default password
  };

  axios.put(
    `http://localhost:5091/api/User/update/${user.id}`,
    updatedUser,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  .then(() => {
    toast.success("User updated successfully!");
    fetchUsers(); // refresh the table
  })
  .catch(err => console.error("Edit failed:", err));
};

const handleDelete = (id) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;

  axios.delete(`http://localhost:5091/api/User/delete/${id}`, 
    { headers: { Authorization: `Bearer ${token}` } }
  )
  .then(fetchUsers)
  .catch(err => console.error(err));
};

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-800">
          Welcome, {userName || "User"} 👋
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
      
{designation === "Teacher" && (
  <button
    className="bg-green-500 text-white px-4 py-2 rounded mb-4 hover:bg-green-600"
    onClick={handleAddUser} // You will define this function later
  >
    Add New User
  </button>
)}

      <div className="bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">User Details</h2>

        {users.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
<tr className="bg-indigo-100">
  <th className="border p-2">ID</th>
  <th className="border p-2">Name</th>
  <th className="border p-2">Email</th>
  <th className="border p-2">Designation</th>
  <th className="border p-2">DOB</th>
  {designation === "Teacher" && <th className="border p-2">Actions</th>}
</tr>

            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-indigo-50 transition">
  <td className="border p-2">{u.id}</td>
  <td className="border p-2">{u.name}</td>
  <td className="border p-2">{u.email}</td>
  <td className="border p-2">{u.designation}</td>
  <td className="border p-2"> {u.dob ? new Date(u.dob).toLocaleDateString("en-CA") : "N/A"}</td> 
  {designation === "Teacher" && (
    <td className="border p-2">
      <button
        className="bg-yellow-400 px-2 py-1 rounded mr-2 hover:bg-yellow-500"
        onClick={() => handleEdit(u)}
      >
        Edit
      </button>
      <button
        className="bg-red-500 px-2 py-1 rounded hover:bg-red-600"
        onClick={() => handleDelete(u.id)}
      >
        Delete
      </button>
    </td>
  )}
</tr>

              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-600 text-center py-4">No users found.</p>
        )}
      </div>
    </div>
  );
}

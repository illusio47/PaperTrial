import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";


function ManageUsers() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    axios.get("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setUsers(res.data));
  };

  useEffect(() => { fetchUsers(); }, []);

  const suspend = async (id) => {
    await axios.put(`http://localhost:5000/api/admin/users/${id}/suspend`, {},
      { headers: { Authorization: `Bearer ${token}` } });
    fetchUsers();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    await axios.delete(`http://localhost:5000/api/admin/users/${id}`,
      { headers: { Authorization: `Bearer ${token}` } });
    fetchUsers();
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px" }}>
      <h2>Manage Users</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#F3F4F6" }}>
            {["ID","Name","Email","Role","Status","Actions"].map(h => (
              <th key={h} style={{ padding: "10px", textAlign: "left",
                border: "1px solid #E5E7EB" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{u.id}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{u.name}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{u.email}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{u.role}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>
                <span style={{ color: u.is_active ? "green" : "red" }}>
                  {u.is_active ? "Active" : "Suspended"}
                </span>
              </td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB", display: "flex", gap: "8px" }}>
                <button onClick={() => suspend(u.id)}>Suspend</button>
                <button onClick={() => remove(u.id)}
                  style={{ color: "red" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageUsers;
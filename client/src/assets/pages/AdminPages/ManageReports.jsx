import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";

function ManageReports() {
  const { token } = useAuth();
  const [reports, setReports] = useState([]);

  const fetchReports = () => {
    axios.get("http://localhost:5000/api/admin/reports", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setReports(res.data));
  };

  useEffect(() => { fetchReports(); }, []);

  const action = async (id, type) => {
    await axios.put(`http://localhost:5000/api/admin/reports/${id}/${type}`, {},
      { headers: { Authorization: `Bearer ${token}` } });
    fetchReports();
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px" }}>
      <h2>Manage Reports</h2>
      {reports.length === 0 ? (
        <p style={{ color: "#888" }}>No pending reports.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F3F4F6" }}>
              {["#","Reported By","Book","Reason","Date","Actions"].map(h => (
                <th key={h} style={{ padding: "10px", textAlign: "left",
                  border: "1px solid #E5E7EB" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reports.map(r => (
              <tr key={r.id}>
                <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{r.id}</td>
                <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{r.reported_by_name}</td>
                <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{r.book_title || "—"}</td>
                <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{r.reason}</td>
                <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>
                  {new Date(r.created_at).toLocaleDateString()}
                </td>
                <td style={{ padding: "10px", border: "1px solid #E5E7EB", display: "flex", gap: "8px" }}>
                  <button onClick={() => action(r.id, "resolve")}
                    style={{ color: "green" }}>Resolve</button>
                  <button onClick={() => action(r.id, "dismiss")}
                    style={{ color: "gray" }}>Dismiss</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ManageReports;
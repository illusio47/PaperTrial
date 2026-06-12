import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";

function Analytics() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/analytics", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setStats(res.data));
  }, []);

  if (!stats) return <p>Loading analytics...</p>;

  const items = [
    { label: "Total Users",     value: stats.totalUsers,     color: "#1F4D78" },
    { label: "Total Books",     value: stats.totalBooks,     color: "#D85A30" },
    { label: "Total Orders",    value: stats.totalOrders,    color: "#166A34" },
    { label: "Active Rentals",  value: stats.activeRentals,  color: "#6B21A8" },
    { label: "Pending Reports", value: stats.pendingReports, color: "#B91C1C" },
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px" }}>
      <h2>Analytics</h2>
      <div style={{ display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))", gap: "16px" }}>
        {items.map(item => (
          <div key={item.label} style={{ border: "1px solid #E5E7EB",
            borderRadius: "8px", padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: "36px", fontWeight: "bold", color: item.color }}>
              {item.value}
            </div>
            <div style={{ fontSize: "13px", color: "#666", marginTop: "8px" }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Analytics;
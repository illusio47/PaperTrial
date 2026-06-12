import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";

function ManageListings() {
  const { token } = useAuth();
  const [books, setBooks] = useState([]);

  const fetchBooks = () => {
    axios.get("http://localhost:5000/api/admin/listings", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setBooks(res.data));
  };

  useEffect(() => { fetchBooks(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Remove this listing?")) return;
    await axios.delete(`http://localhost:5000/api/admin/listings/${id}`,
      { headers: { Authorization: `Bearer ${token}` } });
    fetchBooks();
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px" }}>
      <h2>Manage Listings</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#F3F4F6" }}>
            {["ID","Title","Author","Seller","Price","Status","Action"].map(h => (
              <th key={h} style={{ padding: "10px", textAlign: "left",
                border: "1px solid #E5E7EB" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b.id}>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{b.id}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{b.title}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{b.author}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{b.seller_name}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>₹{b.price}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>{b.status}</td>
              <td style={{ padding: "10px", border: "1px solid #E5E7EB" }}>
                <button onClick={() => remove(b.id)}
                  style={{ color: "red" }}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageListings;
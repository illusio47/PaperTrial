import { Routes, Route, useLocation } from 'react-router-dom';

import Home from "./assets/pages/home";
import Login from "./assets/pages/Login";
import Register from "./assets/pages/Register";
import BookDetail from "./assets/pages/BookDetail";
import AddBook from "./assets/pages/AddBook";
import AdminDashboard from "./assets/pages/AdminPages/AdminDashboard";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";
import Userdashboard from "./assets/pages/UserDashboard";

function App() {
  const location = useLocation();
  // Checks if the user is visiting an administrative route path
  const isAdminRoute = location.pathname.startsWith('/admin');
 const isUserDashboard = location.pathname.startsWith('/user/dashboard');
  return (
    <AuthProvider>
      {/* Dynamic layout conditional toggles */}
      {!isAdminRoute && !isUserDashboard && <Navbar />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book/1" element={<BookDetail />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/user/dashboard" element={<Userdashboard />} />
      </Routes>
      
      {!isAdminRoute && !isUserDashboard && <Footer />}
    </AuthProvider>
  );
}

export default App;
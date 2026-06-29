import { Routes, Route, useLocation } from 'react-router-dom';

import Home from "./assets/pages/home";
import Login from "./assets/pages/Login";
import Register from "./assets/pages/Register";
import BookDetail from "./assets/pages/BookDetail";
import AddBook from "./assets/pages/AddBook";
import AdminDashboard from "./assets/pages/AdminPages/AdminDashboard";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./assets/components/Shared/Navbar";
import Footer from "./assets/components/Shared/Footer";
import Userdashboard from "./assets/pages/UserDashboard";
import MyListings from "./assets/pages/MyListings";
import Myorders from "./assets/pages/MyOrders";
import MyRentals from "./assets/pages/MyRentals";
import Wishlist from "./assets/pages/Wishlist";
import Userprofile from "./assets/pages/UserProfile";
import ManageUsers from "./assets/pages/AdminPages/ManageUsers";
import ManageReports from "./assets/pages/AdminPages/ManageReports";
import ManageListings from "./assets/pages/AdminPages/ManageListings";
import Analytics from "./assets/pages/AdminPages/Analytics";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  const location = useLocation();
  // Checks if the user is visiting an administrative route path
  const isAdminRoute = location.pathname.startsWith('/admin');
 const isUserDashboard = location.pathname.startsWith('/user/dashboard');
 
  return (
    <AuthProvider>

      <ToastContainer
          position="top-right"
          autoClose={3000}
        />
      {/* Dynamic layout conditional toggles */}
      {!isAdminRoute && !isUserDashboard  && <Navbar />}

       
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/reports" element={<ManageReports />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/listings" element={<ManageListings />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/user/dashboard" element={<Userdashboard />} />
        <Route path="/user/listings" element={<MyListings />} />
        <Route path="/user/orders" element={<Myorders />} />
        <Route path="/user/rentals" element={<MyRentals />} />
        <Route path="/user/wishlist" element={<Wishlist />} />
        <Route path="/user/profile" element={<Userprofile />} />
      </Routes>
      
      {!isAdminRoute && !isUserDashboard && <Footer />}
    </AuthProvider>
  );
}

export default App;
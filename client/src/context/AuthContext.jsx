import { createContext, useContext, useState, useEffect } from 'react';
import axios from "axios";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
useEffect(() => {

  const fetchCurrentUser = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/auth/me",
        {
          withCredentials: true,
        }
      );

      setUser(res.data);

    } catch (err) {

      setUser(null);

    } finally {

      setLoading(false);

    }

  };

  fetchCurrentUser();

}, []);
  

const login = (userData) => {
  setUser(userData);
  

  toast.success(`Welcome back, ${userData.name}!`, {
    position: "top-right",
    autoClose: 2000,
  });
};

 const logout = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      {
        withCredentials: true,
      }
    );
  } catch (err) {
    console.log(err);
  }

  // Clear auth state
  setUser(null);
  

  // Show success message
  toast.success("Logged out successfully!", {
    position: "top-right",
    autoClose: 2000,
  });
};
  

  const value = {
  user,
  loading,
  login,
  logout,
  isAuthenticated: !!user,
};

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
